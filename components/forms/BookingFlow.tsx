"use client";

import { AlertCircle, Calendar, CheckCircle2, ChevronDown, Clock, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { parseAttributionFromSearchParams } from "@/lib/attribution";
import type { ServiceWithPackages } from "@/lib/types";

interface BookingFlowProps {
  services: ServiceWithPackages[];
  bookingUrl: string | null;
  durationMins: number | null;
  meetingInstructions: string | null;
  responseTimeWording: string;
  policyVersion: string;
  previewMode: boolean;
}

export function BookingFlow({
  services,
  bookingUrl,
  durationMins,
  meetingInstructions,
  responseTimeWording,
  policyVersion,
  previewMode,
}: BookingFlowProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const hasLiveCalendar = Boolean(bookingUrl);

  const initialService = useMemo(() => {
    const param = searchParams.get("service")?.trim() || "";
    const matched = services.find((s) => s.slug === param);
    return matched ? matched.slug : "not-sure";
  }, [searchParams, services]);

  const [visitorTimezone] = useState<string>(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    } catch {
      return "UTC";
    }
  });

  const [idempotencyKey] = useState<string>(() => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `idemp_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [businessGoal, setBusinessGoal] = useState("");
  const [serviceInterest, setServiceInterest] = useState(initialService);
  const [company, setCompany] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [role, setRole] = useState("");
  const [budgetRange, setBudgetRange] = useState("not-sure");
  const [startTimeline, setStartTimeline] = useState("");
  const [alternativeTimesRequested, setAlternativeTimesRequested] =
    useState(!hasLiveCalendar);
  const [preferredTimes, setPreferredTimes] = useState("");
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [savedBooking, setSavedBooking] = useState<{
    bookingRef: string;
    confirmationToken: string;
    calcomUrl: string | null;
  } | null>(null);

  useEffect(() => {
    const attribution = parseAttributionFromSearchParams(searchParams);
    trackEvent("booking_started", {
      service: initialService || "unspecified",
      source: attribution.source_channel,
      campaign: attribution.utm_campaign,
    });
  }, [initialService, searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);

    const attribution = parseAttributionFromSearchParams(
      searchParams,
      typeof document !== "undefined" ? document.referrer || null : null,
      typeof window !== "undefined" ? window.location.pathname : "/book"
    );

    try {
      const response = await fetch("/api/leads/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          service_interest: serviceInterest || "not-sure",
          business_goal: businessGoal,
          website_url: websiteUrl,
          role,
          budget_range: budgetRange,
          start_timeline: startTimeline,
          alternative_times_requested: !hasLiveCalendar || alternativeTimesRequested,
          preferred_times: preferredTimes,
          consent_accepted: consentAccepted,
          policy_version: policyVersion,
          idempotency_key: idempotencyKey,
          honeypot,
          attribution,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
        bookingRef?: string;
        confirmationToken?: string;
        bookingUrl?: string | null;
      };

      if (!response.ok || !data.ok) {
        setFormError(data.error || "Please check your details and try again.");
        setFieldErrors(data.fieldErrors || {});
        trackEvent("form_error", {
          form: "consultation_booking",
          category: response.status === 400 ? "validation" : "server",
        });
        setSubmitting(false);
        return;
      }

      trackEvent("qualification_submitted", {
        service: serviceInterest || "not-sure",
        budget_band: budgetRange || "not-sure",
        timeline_band: startTimeline || "unspecified",
      });

      const ref = data.bookingRef || "";
      const token = data.confirmationToken || "";

      if (alternativeTimesRequested || !bookingUrl) {
        router.push(
          `/thank-you?type=consultation&ref=${encodeURIComponent(ref)}`
        );
        return;
      }

      const calUrl = new URL(bookingUrl);
      calUrl.searchParams.set("metadata[bookingRef]", ref);
      calUrl.searchParams.set("embed", "true");

      setSavedBooking({
        bookingRef: ref,
        confirmationToken: token,
        calcomUrl: calUrl.toString(),
      });
      setSubmitting(false);
    } catch {
      setFormError(
        "Network error while saving your request. Your entries are preserved—please try again."
      );
      setSubmitting(false);
    }
  };

  if (savedBooking) {
    const confirmedHref = `/booking-confirmed?ref=${encodeURIComponent(
      savedBooking.bookingRef
    )}&token=${encodeURIComponent(savedBooking.confirmationToken)}`;

    return (
      <div className="space-y-6 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEEE6] pb-6">
          <div className="space-y-1">
            <Badge tone="success">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Request saved
            </Badge>
            <h2 className="text-2xl font-bold text-[#0D1728]">
              Choose your consultation time
            </h2>
            <p className="text-sm text-[#4A5568]">
              Reference:{" "}
              <code className="font-mono text-xs text-[#0D1728]">
                {savedBooking.bookingRef}
              </code>{" "}
              · Time zone: <strong>{visitorTimezone}</strong>
            </p>
          </div>
          <Button href={confirmedHref} variant="secondary" size="sm">
            View booking status
          </Button>
        </div>

        {savedBooking.calcomUrl && (
          <div className="overflow-hidden rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3]">
            <iframe
              src={savedBooking.calcomUrl}
              title="Schedule a consultation with DC Growth"
              className="h-[640px] w-full border-0"
            />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#F7F8F3] p-4 text-sm">
          <p className="text-[#4A5568]">
            Already selected a time in the calendar above?
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={confirmedHref} variant="primary" size="sm">
              Continue to confirmation
            </Button>
            <Button href="/contact" variant="outline" size="sm">
              Need another time? Contact us
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left summary column */}
      <aside className="space-y-6 lg:col-span-4">
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#0D1728]">What happens next</h2>
          <p className="text-sm leading-relaxed text-[#4A5568]">
            {hasLiveCalendar
              ? "Share a quick summary of what you want to fix, then pick an open slot on the next screen."
              : "Jaya or Christian reads every request directly. We reply by email within one business day with 2–3 open call times and a few initial ideas—no sales deck."}
          </p>
          <ul className="space-y-3 border-t border-[#ECEEE6] pt-4 text-sm text-[#0D1728]">
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5568]" aria-hidden="true" />
              <span>{responseTimeWording}</span>
            </li>
            {durationMins && (
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5568]" aria-hidden="true" />
                <span>{durationMins}-minute focused call</span>
              </li>
            )}
            <li className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5568]" aria-hidden="true" />
              <span>
                Your local time zone: <strong>{visitorTimezone}</strong>
              </span>
            </li>
          </ul>
          {meetingInstructions && (
            <div className="rounded-xl bg-[#F7F8F3] p-3.5 text-xs leading-relaxed text-[#4A5568]">
              <strong className="text-[#0D1728]">How to prepare: </strong>
              {meetingInstructions}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#DDE1D5] bg-[#ECEEE6] p-5 text-sm">
          <p className="font-semibold text-[#0D1728]">
            Prefer to see an example first?
          </p>
          <p className="mt-1 text-xs text-[#4A5568]">
            Walk through our mobile quote flow and interactive CRM follow-up demo before reaching out.
          </p>
          <Link
            href="/work#demo"
            className="mt-3 inline-block text-xs font-semibold text-[#0D1728] underline"
          >
            See a demo →
          </Link>
        </div>
      </aside>

      {/* Right form column */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-8 lg:col-span-8"
      >
        {previewMode && (
          <div
            role="status"
            className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] p-4 text-xs text-[#92400E]"
          >
            <strong>Preview mode:</strong> Real submissions are disabled because
            database credentials are not configured. You can still test client
            validation and layout behavior.
          </div>
        )}

        {formError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEE2E2] p-4 text-sm text-[#991B1B]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="booking-website-confirm">Leave blank</label>
          <input
            id="booking-website-confirm"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* Core 3 fields first: Name, Email, Problem */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="book-name"
              className="block text-sm font-semibold text-[#0D1728]"
            >
              Your name <span className="text-[#991B1B]">*</span>
            </label>
            <input
              id="book-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
            />
            {fieldErrors.name?.[0] && (
              <p className="mt-1 text-xs text-[#991B1B]">{fieldErrors.name[0]}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="book-email"
              className="block text-sm font-semibold text-[#0D1728]"
            >
              Email <span className="text-[#991B1B]">*</span>
            </label>
            <input
              id="book-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
            />
            {fieldErrors.email?.[0] && (
              <p className="mt-1 text-xs text-[#991B1B]">{fieldErrors.email[0]}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="book-goal"
            className="block text-sm font-semibold text-[#0D1728]"
          >
            What problem are you trying to solve?{" "}
            <span className="text-[#991B1B]">*</span>
          </label>
          <textarea
            id="book-goal"
            name="business_goal"
            rows={3}
            required
            value={businessGoal}
            onChange={(e) => setBusinessGoal(e.target.value)}
            aria-invalid={Boolean(fieldErrors.business_goal)}
            placeholder="e.g., Customers struggle to request a quote on mobile, or new inquiries sit in our inbox too long."
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          />
          {fieldErrors.business_goal?.[0] && (
            <p className="mt-1 text-xs text-[#991B1B]">
              {fieldErrors.business_goal[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="book-service"
            className="block text-sm font-medium text-[#0D1728]"
          >
            Which area fits best?{" "}
            <span className="text-xs text-[#4A5568]">(optional)</span>
          </label>
          <select
            id="book-service"
            name="service_interest"
            value={serviceInterest}
            onChange={(e) => setServiceInterest(e.target.value)}
            aria-invalid={Boolean(fieldErrors.service_interest)}
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          >
            <option value="not-sure">Not sure yet — help me decide</option>
            {services.map((svc) => (
              <option key={svc.id} value={svc.slug}>
                {svc.name}
              </option>
            ))}
          </select>
          {fieldErrors.service_interest?.[0] && (
            <p className="mt-1 text-xs text-[#991B1B]">
              {fieldErrors.service_interest[0]}
            </p>
          )}
        </div>

        {/* Optional details tucked away so initial form stays quick */}
        <div className="rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3]">
          <button
            type="button"
            aria-expanded={showOptionalDetails}
            aria-controls="optional-project-details"
            onClick={() => setShowOptionalDetails((prev) => !prev)}
            className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium text-[#0D1728] cursor-pointer"
          >
            <span>
              Add optional details{" "}
              <span className="font-normal text-[#4A5568]">
                (website, company, preferred times, budget)
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#4A5568] transition-transform ${
                showOptionalDetails ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          {showOptionalDetails && (
            <div
              id="optional-project-details"
              className="space-y-4 border-t border-[#DDE1D5] px-4 py-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="book-company"
                    className="block text-sm font-medium text-[#0D1728]"
                  >
                    Business name{" "}
                    <span className="text-xs text-[#4A5568]">(optional)</span>
                  </label>
                  <input
                    id="book-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-website"
                    className="block text-sm font-medium text-[#0D1728]"
                  >
                    Website URL{" "}
                    <span className="text-xs text-[#4A5568]">(optional)</span>
                  </label>
                  <input
                    id="book-website"
                    name="website_url"
                    type="text"
                    inputMode="url"
                    placeholder="yourbusiness.com"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="book-alt-times"
                  className="block text-sm font-medium text-[#0D1728]"
                >
                  Preferred days or times ({visitorTimezone}){" "}
                  <span className="text-xs text-[#4A5568]">(optional)</span>
                </label>
                <input
                  id="book-alt-times"
                  type="text"
                  placeholder="e.g., Tuesdays or Thursdays between 10am and 2pm"
                  value={preferredTimes}
                  onChange={(e) => setPreferredTimes(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="book-role"
                    className="block text-sm font-medium text-[#0D1728]"
                  >
                    Your role{" "}
                    <span className="text-xs text-[#4A5568]">(optional)</span>
                  </label>
                  <input
                    id="book-role"
                    name="role"
                    type="text"
                    placeholder="e.g., Owner"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="book-budget"
                    className="block text-sm font-medium text-[#0D1728]"
                  >
                    Budget{" "}
                    <span className="text-xs text-[#4A5568]">(optional)</span>
                  </label>
                  <select
                    id="book-budget"
                    name="budget_range"
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                  >
                    <option value="not-sure">Not sure yet</option>
                    <option value="scoped-starter">Focused starter scope</option>
                    <option value="full-project">Full project scope</option>
                    <option value="ongoing-partner">Ongoing partnership</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="book-timeline"
                    className="block text-sm font-medium text-[#0D1728]"
                  >
                    Timeline{" "}
                    <span className="text-xs text-[#4A5568]">(optional)</span>
                  </label>
                  <select
                    id="book-timeline"
                    name="start_timeline"
                    value={startTimeline}
                    onChange={(e) => setStartTimeline(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
                  >
                    <option value="">Flexible</option>
                    <option value="immediately">As soon as possible</option>
                    <option value="this-month">Within 30 days</option>
                    <option value="next-quarter">Next 1–3 months</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {hasLiveCalendar && (
          <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
            <label className="flex cursor-pointer items-start gap-2.5 text-sm">
              <input
                type="checkbox"
                checked={alternativeTimesRequested}
                onChange={(e) => setAlternativeTimesRequested(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[#0D1728]"
              />
              <span>
                Skip the calendar picker and email me open times instead.
              </span>
            </label>
          </div>
        )}

        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4A5568]">
            <input
              type="checkbox"
              required
              checked={consentAccepted}
              onChange={(e) => setConsentAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#0D1728]"
            />
            <span>
              I agree to DC Growth storing my enquiry details to respond and prepare
              for a consultation, in accordance with the{" "}
              <Link href="/privacy" className="underline text-[#0D1728]">
                Privacy Policy
              </Link>
              . <span className="text-[#991B1B]">*</span>
            </span>
          </label>
          {fieldErrors.consent_accepted?.[0] && (
            <p className="mt-1 text-xs text-[#991B1B]">
              {fieldErrors.consent_accepted[0]}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting
            ? "Sending your request…"
            : hasLiveCalendar && !alternativeTimesRequested
              ? "Continue to scheduling"
              : "Request a consultation"}
        </Button>
      </form>
    </div>
  );
}
