import { NextResponse, type NextRequest } from "next/server";
import {
  normalizeCalcomWebhookPayload,
  processCalcomEvent,
} from "@/lib/booking";
import { verifyCalcomSignature } from "@/lib/security";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export async function POST(request: NextRequest) {
  const secret = process.env.CALCOM_WEBHOOK_SECRET?.trim();
  if (!secret) {
    return NextResponse.json(
      { error: "Webhook secret is not configured." },
      { status: 503 }
    );
  }

  const rawBody = await request.text();
  const signature =
    request.headers.get("x-cal-signature-256") ||
    request.headers.get("x-cal-signature");

  if (!verifyCalcomSignature(rawBody, signature, secret)) {
    console.warn("[calcom-webhook] Rejected request with invalid or missing signature.");
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  let parsedBody: Record<string, unknown>;
  try {
    parsedBody = JSON.parse(rawBody) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const normalized = normalizeCalcomWebhookPayload(parsedBody);
  if (!normalized) {
    return NextResponse.json(
      { ok: true, status: "unsupported_event_ignored" },
      { status: 200 }
    );
  }

  const admin = createAdminSupabaseClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Database service is not configured." },
      { status: 503 }
    );
  }

  try {
    const result = await processCalcomEvent(admin, normalized);
    return NextResponse.json({ ok: true, ...result }, { status: 200 });
  } catch (err) {
    console.error("[calcom-webhook] Processing failed:", err);
    return NextResponse.json(
      { error: "Failed to process webhook event." },
      { status: 500 }
    );
  }
}
