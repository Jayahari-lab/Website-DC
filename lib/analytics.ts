import { isAnalyticsEnabled } from "@/lib/env";

export type AnalyticsEventName =
  | "cta_clicked"
  | "service_viewed"
  | "case_study_viewed"
  | "pricing_viewed"
  | "booking_started"
  | "qualification_submitted"
  | "time_selected"
  | "booking_confirmed"
  | "contact_submitted"
  | "form_error";

export type SafeAnalyticsProps = Record<
  string,
  string | number | boolean | null | undefined
>;

const CONSENT_STORAGE_KEY = "dc_growth_consent_v1";

export interface ConsentPreferences {
  necessary: true;
  analytics: boolean;
  updatedAt: string;
}

export function getStoredConsent(): ConsentPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function saveStoredConsent(analytics: boolean): ConsentPreferences {
  const prefs: ConsentPreferences = {
    necessary: true,
    analytics,
    updatedAt: new Date().toISOString(),
  };
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota/private mode errors
    }
  }
  return prefs;
}

/**
 * Emits a funnel event only when analytics is configured/enabled AND the visitor
 * has opted in. Never includes PII (names, emails, messages, company names).
 */
export function trackEvent(
  event: AnalyticsEventName,
  props: SafeAnalyticsProps = {}
): void {
  if (typeof window === "undefined") return;
  if (!isAnalyticsEnabled()) return;

  const consent = getStoredConsent();
  if (!consent?.analytics) return;

  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER?.trim();
  const win = window as unknown as {
    plausible?: (name: string, options?: { props?: SafeAnalyticsProps }) => void;
    gtag?: (
      command: string,
      eventName: string,
      params?: SafeAnalyticsProps
    ) => void;
  };

  if (provider === "plausible" && typeof win.plausible === "function") {
    win.plausible(event, { props });
  } else if (provider === "ga4" && typeof win.gtag === "function") {
    win.gtag("event", event, props);
  }
}
