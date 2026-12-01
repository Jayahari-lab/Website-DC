import { NextResponse, type NextRequest } from "next/server";
import { getSiteSettings } from "@/lib/content";
import { verifyConfirmationToken } from "@/lib/security";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function GET(request: NextRequest) {
  const ref = request.nextUrl.searchParams.get("ref")?.trim() || "";
  const token = request.nextUrl.searchParams.get("token")?.trim() || "";

  if (!verifyConfirmationToken(ref, token)) {
    return NextResponse.json(
      { error: "Invalid or expired confirmation reference." },
      { status: 403 }
    );
  }

  const settings = await getSiteSettings();
  const admin = createAdminSupabaseClient();

  if (!admin) {
    return NextResponse.json({
      bookingRef: ref,
      status: "pending_confirmation",
      durationMins: settings.meeting_duration_mins,
      meetingInstructions: settings.meeting_instructions,
    });
  }

  const { data: appointment } = await admin
    .from("appointments")
    .select(
      "status, start_time, end_time, display_timezone, meeting_link, appointment_type"
    )
    .eq("booking_ref", ref)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!appointment) {
    return NextResponse.json({
      bookingRef: ref,
      status: "pending_confirmation",
      durationMins: settings.meeting_duration_mins,
      meetingInstructions: settings.meeting_instructions,
      bookingUrl: settings.booking_url,
    });
  }

  return NextResponse.json({
    bookingRef: ref,
    status: appointment.status,
    startTime: appointment.start_time,
    endTime: appointment.end_time,
    displayTimezone: appointment.display_timezone,
    meetingLink: appointment.meeting_link,
    appointmentType: appointment.appointment_type,
    durationMins: settings.meeting_duration_mins,
    meetingInstructions: settings.meeting_instructions,
    bookingUrl: settings.booking_url,
  });
}
