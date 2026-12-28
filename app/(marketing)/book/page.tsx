import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/forms/BookingFlow";
import { getPublishedServices, getSiteSettings } from "@/lib/content";
import { isPreviewMode } from "@/lib/env";

export const metadata: Metadata = {
  title: "Request a Consultation",
  description:
    "Tell us what you want to improve with your website, CRM automation, or Meta Ads. We reply by email within one business day with call times.",
  alternates: { canonical: "/book" },
};

export default async function BookPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getSiteSettings(),
  ]);

  const hasLiveCalendar = Boolean(settings.booking_url);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 sm:py-20">
      <header className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          Consultation
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          {hasLiveCalendar ? "Book a consultation" : "Request a consultation"}
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          {hasLiveCalendar
            ? "Start with your name, email, and what you want to fix, then choose an open call time."
            : "Start with your name, email, and a short note on what you want to fix. We reply by email within one business day with open call times and a few practical next steps."}
        </p>
        <p className="text-sm leading-relaxed text-[#4A5568]">
          On the call, we’ll review where customers get stuck, identify what to fix
          first, and outline what a focused project could include.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 text-sm text-[#4A5568]">
            Loading consultation form…
          </div>
        }
      >
        <BookingFlow
          services={services}
          bookingUrl={settings.booking_url}
          durationMins={settings.meeting_duration_mins}
          meetingInstructions={settings.meeting_instructions}
          responseTimeWording={settings.response_time_wording}
          policyVersion={settings.privacy_policy_version}
          previewMode={isPreviewMode()}
        />
      </Suspense>
    </div>
  );
}
