export type AppEnvironment = "development" | "preview" | "staging" | "production";

export function getSiteUrl(): string {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!url) return "http://localhost:3000";
  return url.replace(/\/+$/, "");
}

export function getAppEnvironment(): AppEnvironment {
  const env = process.env.NEXT_PUBLIC_ENVIRONMENT?.trim().toLowerCase();
  if (env === "production" || env === "staging" || env === "preview") {
    return env;
  }
  return "development";
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

export function isAdminSupabaseConfigured(): boolean {
  return Boolean(
    isSupabaseConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function isCalcomConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL?.trim());
}

export function isEmailConfigured(): boolean {
  const provider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();
  if (provider === "resend") {
    return Boolean(
      process.env.RESEND_API_KEY?.trim() &&
        process.env.EMAIL_FROM?.trim() &&
        process.env.LEAD_NOTIFICATION_RECIPIENT?.trim()
    );
  }
  return false;
}

export function isAnalyticsEnabled(): boolean {
  return (
    process.env.NEXT_PUBLIC_ANALYTICS_ENABLED?.trim().toLowerCase() === "true" &&
    Boolean(process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim())
  );
}

export function isPreviewMode(): boolean {
  // Credentials-free local preview when Supabase is not configured in non-production
  return !isSupabaseConfigured() && getAppEnvironment() !== "production";
}

export function getMeetingConfig() {
  const durationRaw = Number(process.env.CALCOM_MEETING_DURATION_MINS);
  const durationMins =
    Number.isFinite(durationRaw) && durationRaw > 0 ? durationRaw : null;
  const instructions = process.env.CALCOM_MEETING_INSTRUCTIONS?.trim() || null;
  const bookingUrl = process.env.NEXT_PUBLIC_CALCOM_BOOKING_URL?.trim() || null;

  return {
    bookingUrl,
    durationMins,
    instructions,
  };
}
