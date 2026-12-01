import { NextResponse, type NextRequest } from "next/server";
import { getSiteSettings } from "@/lib/content";
import {
  sendInternalLeadAlert,
  sendProspectAcknowledgement,
} from "@/lib/email";
import { isPreviewMode } from "@/lib/env";
import { checkRateLimit, generateBookingRef } from "@/lib/security";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { contactSchema } from "@/lib/validation";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const rate = checkRateLimit(`contact:${ip}`, 8, 60_000);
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

  const parsed = contactSchema.safeParse(body);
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

  if (input.honeypot && input.honeypot.trim().length > 0) {
    return NextResponse.json({ ok: true, bookingRef: generateBookingRef() });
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
      service_interest: input.enquiry_type,
      business_goal: input.message,
      message: input.message,
      enquiry_type: "contact",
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
      { error: "Unable to save your enquiry. Please try again." },
      { status: 500 }
    );
  }

  await admin.from("lead_activities").insert({
    lead_id: lead.id,
    activity_type: "form_submitted",
    summary: `Contact enquiry submitted (${input.enquiry_type}).`,
    metadata: {
      enquiry_type: input.enquiry_type,
    },
  });

  const [internalRes, prospectRes] = await Promise.all([
    sendInternalLeadAlert({
      leadId: lead.id,
      bookingRef: lead.booking_ref,
      enquiryType: "contact",
      serviceInterest: input.enquiry_type,
    }),
    sendProspectAcknowledgement({
      to: input.email,
      name: input.name,
      bookingRef: lead.booking_ref,
      enquiryType: "contact",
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
        ? "Contact confirmation and internal alert processed."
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
  });
}
