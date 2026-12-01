import type { SupabaseClient } from "@supabase/supabase-js";
import type { AppointmentStatus } from "@/lib/types";

export interface NormalizedCalcomEvent {
  eventId: string;
  triggerEvent: "BOOKING_CREATED" | "BOOKING_RESCHEDULED" | "BOOKING_CANCELLED";
  providerEventId: string;
  bookingRef: string | null;
  startTime: string;
  endTime: string;
  displayTimezone: string;
  meetingLink: string | null;
  cancellationReason: string | null;
  eventTimestamp: string;
  rawPayload: Record<string, unknown>;
}

export function normalizeCalcomWebhookPayload(
  body: Record<string, unknown>
): NormalizedCalcomEvent | null {
  const triggerEvent = body.triggerEvent;
  if (
    triggerEvent !== "BOOKING_CREATED" &&
    triggerEvent !== "BOOKING_RESCHEDULED" &&
    triggerEvent !== "BOOKING_CANCELLED"
  ) {
    return null;
  }

  const payload = (body.payload ?? {}) as Record<string, unknown>;
  const metadata = (payload.metadata ?? {}) as Record<string, unknown>;
  const uid =
    (typeof payload.uid === "string" && payload.uid) ||
    (typeof payload.bookingId === "number" && String(payload.bookingId)) ||
    null;

  if (!uid) return null;

  const createdAt =
    (typeof body.createdAt === "string" && body.createdAt) ||
    new Date().toISOString();

  const bookingRef =
    (typeof metadata.bookingRef === "string" && metadata.bookingRef) ||
    (typeof metadata.booking_ref === "string" && metadata.booking_ref) ||
    null;

  const startTime =
    (typeof payload.startTime === "string" && payload.startTime) || createdAt;
  const endTime =
    (typeof payload.endTime === "string" && payload.endTime) || startTime;

  const organizer = (payload.organizer ?? {}) as Record<string, unknown>;
  const attendees = Array.isArray(payload.attendees)
    ? (payload.attendees as Array<Record<string, unknown>>)
    : [];
  const displayTimezone =
    (typeof attendees[0]?.timeZone === "string" && attendees[0].timeZone) ||
    (typeof organizer.timeZone === "string" && organizer.timeZone) ||
    "UTC";

  const meetingLink =
    (typeof payload.videoCallData === "object" &&
      payload.videoCallData !== null &&
      typeof (payload.videoCallData as Record<string, unknown>).url === "string" &&
      ((payload.videoCallData as Record<string, unknown>).url as string)) ||
    (typeof payload.location === "string" && payload.location.startsWith("http")
      ? payload.location
      : null);

  const cancellationReason =
    typeof payload.cancellationReason === "string"
      ? payload.cancellationReason
      : null;

  return {
    eventId: `${triggerEvent}:${uid}:${createdAt}`,
    triggerEvent,
    providerEventId: uid,
    bookingRef,
    startTime,
    endTime,
    displayTimezone,
    meetingLink,
    cancellationReason,
    eventTimestamp: createdAt,
    rawPayload: body,
  };
}

export async function processCalcomEvent(
  adminClient: SupabaseClient,
  event: NormalizedCalcomEvent
): Promise<{
  outcome: "processed" | "duplicate_ignored" | "unlinked" | "stale_ignored";
  appointmentId?: string;
}> {
  // 1. Idempotency check on (provider, event_id)
  const { data: existingEvent } = await adminClient
    .from("webhook_events")
    .select("id")
    .eq("provider", "calcom")
    .eq("event_id", event.eventId)
    .maybeSingle();

  if (existingEvent) {
    return { outcome: "duplicate_ignored" };
  }

  // 2. Find matching lead via booking_ref or existing appointment provider_event_id
  let leadId: string | null = null;
  let resolvedBookingRef = event.bookingRef;

  if (resolvedBookingRef) {
    const { data: lead } = await adminClient
      .from("leads")
      .select("id, booking_ref")
      .eq("booking_ref", resolvedBookingRef)
      .maybeSingle();
    if (lead) {
      leadId = lead.id;
    }
  }

  const { data: existingAppointment } = await adminClient
    .from("appointments")
    .select("id, lead_id, booking_ref, status, last_provider_event_at")
    .eq("provider_event_id", event.providerEventId)
    .maybeSingle();

  if (!leadId && existingAppointment) {
    leadId = existingAppointment.lead_id;
    resolvedBookingRef = existingAppointment.booking_ref;
  }

  if (!leadId || !resolvedBookingRef) {
    await adminClient.from("webhook_events").insert({
      provider: "calcom",
      event_id: event.eventId,
      event_type: event.triggerEvent,
      payload: event.rawPayload,
      status: "unlinked",
    });
    return { outcome: "unlinked" };
  }

  // 3. Prevent stale/older events from overwriting newer state or reopening cancelled bookings
  if (existingAppointment) {
    const prevTs = existingAppointment.last_provider_event_at
      ? Date.parse(existingAppointment.last_provider_event_at)
      : 0;
    const nextTs = Date.parse(event.eventTimestamp);

    if (prevTs > nextTs) {
      await adminClient.from("webhook_events").insert({
        provider: "calcom",
        event_id: event.eventId,
        event_type: event.triggerEvent,
        payload: event.rawPayload,
        status: "ignored",
      });
      return { outcome: "stale_ignored" };
    }

    if (
      (existingAppointment.status === "cancelled_by_prospect" ||
        existingAppointment.status === "cancelled_by_dc_growth" ||
        existingAppointment.status === "completed") &&
      event.triggerEvent === "BOOKING_CREATED"
    ) {
      await adminClient.from("webhook_events").insert({
        provider: "calcom",
        event_id: event.eventId,
        event_type: event.triggerEvent,
        payload: event.rawPayload,
        status: "ignored",
      });
      return { outcome: "stale_ignored" };
    }
  }

  const nextStatus: AppointmentStatus =
    event.triggerEvent === "BOOKING_CANCELLED"
      ? "cancelled_by_prospect"
      : event.triggerEvent === "BOOKING_RESCHEDULED"
        ? "rescheduled"
        : "confirmed";

  let appointmentId: string;

  if (existingAppointment) {
    const { data: updated, error } = await adminClient
      .from("appointments")
      .update({
        start_time: event.startTime,
        end_time: event.endTime,
        display_timezone: event.displayTimezone,
        status: nextStatus,
        meeting_link: event.meetingLink,
        cancellation_reason:
          event.triggerEvent === "BOOKING_CANCELLED"
            ? event.cancellationReason
            : null,
        cancelled_at:
          event.triggerEvent === "BOOKING_CANCELLED"
            ? event.eventTimestamp
            : null,
        rescheduled_at:
          event.triggerEvent === "BOOKING_RESCHEDULED"
            ? event.eventTimestamp
            : null,
        last_provider_event_at: event.eventTimestamp,
      })
      .eq("id", existingAppointment.id)
      .select("id")
      .single();

    if (error) throw error;
    appointmentId = updated.id;
  } else {
    const { data: inserted, error } = await adminClient
      .from("appointments")
      .insert({
        lead_id: leadId,
        booking_ref: resolvedBookingRef,
        provider: "calcom",
        provider_event_id: event.providerEventId,
        appointment_type: "consultation",
        start_time: event.startTime,
        end_time: event.endTime,
        display_timezone: event.displayTimezone,
        status: nextStatus,
        meeting_link: event.meetingLink,
        cancellation_reason: event.cancellationReason,
        cancelled_at:
          event.triggerEvent === "BOOKING_CANCELLED"
            ? event.eventTimestamp
            : null,
        last_provider_event_at: event.eventTimestamp,
      })
      .select("id")
      .single();

    if (error) throw error;
    appointmentId = inserted.id;
  }

  // Update lead status on confirmation
  if (nextStatus === "confirmed" || nextStatus === "rescheduled") {
    await adminClient
      .from("leads")
      .update({ status: "consultation_booked" })
      .eq("id", leadId);
  }

  // Append audit activity
  await adminClient.from("lead_activities").insert({
    lead_id: leadId,
    appointment_id: appointmentId,
    activity_type: `appointment_${nextStatus}`,
    summary: `Appointment ${nextStatus.replaceAll("_", " ")} via Cal.com (${event.displayTimezone})`,
    metadata: {
      provider_event_id: event.providerEventId,
      start_time: event.startTime,
      end_time: event.endTime,
    },
  });

  await adminClient.from("webhook_events").insert({
    provider: "calcom",
    event_id: event.eventId,
    event_type: event.triggerEvent,
    payload: event.rawPayload,
    status: "processed",
  });

  return { outcome: "processed", appointmentId };
}
