export interface AttributionContext {
  service?: string;
  source_channel: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  referrer: string | null;
  landing_path: string | null;
}

export function parseAttributionFromSearchParams(
  params: URLSearchParams | Record<string, string | string[] | undefined>,
  fallbackReferrer: string | null = null,
  landingPath: string | null = null
): AttributionContext {
  const getParam = (key: string): string | null => {
    if (params instanceof URLSearchParams) {
      const val = params.get(key)?.trim();
      return val || null;
    }
    const raw = params[key];
    const val = Array.isArray(raw) ? raw[0] : raw;
    return val?.trim() || null;
  };

  const utm_source = getParam("utm_source");
  const utm_medium = getParam("utm_medium");
  const utm_campaign = getParam("utm_campaign");
  const utm_term = getParam("utm_term");
  const utm_content = getParam("utm_content");
  const service = getParam("service") ?? undefined;

  let source_channel = "direct";
  if (utm_source) {
    source_channel = utm_medium ? `${utm_source}/${utm_medium}` : utm_source;
  } else if (fallbackReferrer) {
    try {
      const host = new URL(fallbackReferrer).hostname;
      source_channel = host || "referral";
    } catch {
      source_channel = "referral";
    }
  }

  return {
    service,
    source_channel,
    utm_source,
    utm_medium,
    utm_campaign,
    utm_term,
    utm_content,
    referrer: fallbackReferrer,
    landing_path: landingPath,
  };
}

export function buildBookingHref(options?: {
  service?: string;
  sourceSection?: string;
}): string {
  const search = new URLSearchParams();
  if (options?.service) {
    search.set("service", options.service);
  }
  if (options?.sourceSection) {
    search.set("from", options.sourceSection);
  }
  const qs = search.toString();
  return qs ? `/book?${qs}` : "/book";
}
