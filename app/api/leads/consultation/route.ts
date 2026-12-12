import { NextResponse, type NextRequest } from "next/server";
import { getSiteSettings } from "@/lib/content";
import {
  sendInternalLeadAlert,
  sendProspectAcknowledgement,
} from "@/lib/email";
import { isPreviewMode } from "@/lib/env";
import {
  checkRateLimit,
  createConfirmationToken,
  generateBookingRef,
} from "@/lib/security";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { consultationSchema } from "@/lib/validation";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`consultation:${ip}`, 8, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const input = parsed.data;

  // Honeypot quarantine without revealing detection rules
  if (input.honeypot && input.honeypot.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      bookingRef: generateBookingRef(),
      confirmationToken: "",
    });
  }

  if (isPreviewMode()) {
    return NextResponse.json(
      {
        previewMode: true,
        error:
          "Real submissions are disabled in local preview mode. Configure Supabase credentials to save enquiries.",
      },
      { status: 503 }
    );
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Database service is not configured." },
      { status: 503 }
    );
  }

  // Idempotency check
  if (input.idempotency_key) {
    const { data: existing } = await admin
      .from("leads")
      .select("id, booking_ref")
      .eq("idempotency_key", input.idempotency_key)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({
        ok: true,
        duplicate: true,
        leadId: existing.id,
        bookingRef: existing.booking_ref,
        confirmationToken: createConfirmationToken(existing.booking_ref),
      });
    }
  }

  const bookingRef = generateBookingRef();
  const settings = await getSiteSettings();

  const { data: lead, error: insertError } = await admin
    .from("leads")
    .insert({
      booking_ref: bookingRef,
      idempotency_key: input.idempotency_key || null,
      name: input.name,
      email: input.email,
      company: input.company || null,
      website_url: input.website_url || null,
      role: input.role || null,
      service_interest: input.service_interest || "not-sure",
      business_goal: input.business_goal,
      budget_range: input.budget_range || null,
      start_timeline: input.start_timeline || null,
      message: input.preferred_times
        ? `Alternative times requested: ${input.preferred_times}`
        : null,
      enquiry_type: input.alternative_times_requested
        ? "consultation_alternative_times"
        : "consultation",
      source_channel: input.attribution?.source_channel ?? "direct",
      utm_source: input.attribution?.utm_source ?? null,
      utm_medium: input.attribution?.utm_medium ?? null,
      utm_campaign: input.attribution?.utm_campaign ?? null,
      utm_term: input.attribution?.utm_term ?? null,
      utm_content: input.attribution?.utm_content ?? null,
      referrer: input.attribution?.referrer ?? null,
      landing_path: input.attribution?.landing_path ?? null,
      consent_accepted: true,
      consent_timestamp: new Date().toISOString(),
      policy_version: input.policy_version || settings.privacy_policy_version,
      status: "new",
    })
    .select("id, booking_ref")
    .single();

  if (insertError || !lead) {
    return NextResponse.json(
      { error: "Unable to save your consultation request. Please try again." },
      { status: 500 }
    );
  }

  await admin.from("lead_activities").insert({
    lead_id: lead.id,
    activity_type: "form_submitted",
    summary: input.alternative_times_requested
      ? "Consultation qualification submitted with alternative time request."
      : "Consultation qualification submitted.",
    metadata: {
      service_interest: input.service_interest,
      source_channel: input.attribution?.source_channel ?? "direct",
    },
  });

  // Notifications (non-blocking: failures are logged for staff retry)
  const [internalRes, prospectRes] = await Promise.all([
    sendInternalLeadAlert({
      leadId: lead.id,
      bookingRef: lead.booking_ref,
      enquiryType: "consultation",
      serviceInterest: input.service_interest,
    }),
    sendProspectAcknowledgement({
      to: input.email,
      name: input.name,
      bookingRef: lead.booking_ref,
      enquiryType: "consultation",
    }),
  ]);

  await admin.from("lead_activities").insert({
    lead_id: lead.id,
    activity_type:
      internalRes.sent && prospectRes.sent
        ? "email_notification_sent"
        : "email_notification_failed",
    summary:
      internalRes.sent && prospectRes.sent
        ? "Confirmation and internal alert emails processed."
        : "One or more notification emails failed; queued for retry.",
    metadata: {
      internal: internalRes,
      prospect: prospectRes,
    },
  });

  return NextResponse.json({
    ok: true,
    leadId: lead.id,
    bookingRef: lead.booking_ref,
    confirmationToken: createConfirmationToken(lead.booking_ref),
    bookingUrl: settings.booking_url,
  });
}
