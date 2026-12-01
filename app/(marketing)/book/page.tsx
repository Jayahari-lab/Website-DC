import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/forms/BookingFlow";
import { Badge } from "@/components/ui/Badge";
import { getPublishedServices, getSiteSettings } from "@/lib/content";
import { isPreviewMode } from "@/lib/env";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Tell us about your website, AI automation, or paid advertising goals and choose a consultation time.",
  alternates: { canonical: "/book" },
};

export default async function BookPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 sm:py-20">
      <header className="max-w-3xl space-y-4">
        <Badge tone="lime">Consultation</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Book a consultation
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Share a few details about your goals so we can come prepared, then choose
          an available time or request alternative times.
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
          policyVersion={settings.privacy_policy_version}
          previewMode={isPreviewMode()}
        />
      </Suspense>
    </div>
  );
}
