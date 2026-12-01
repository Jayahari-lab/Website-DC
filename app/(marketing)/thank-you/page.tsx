import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { Suspense } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Thank You",
  robots: { index: false, follow: false },
};

async function ThankYouContent({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; ref?: string }>;
}) {
  const [{ type, ref }, settings] = await Promise.all([
    searchParams,
    getSiteSettings(),
  ]);

  const isConsultation = type === "consultation";

  return (
    <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-12 space-y-6">
      <Badge tone="success">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        {isConsultation ? "Consultation request saved" : "Enquiry received"}
      </Badge>

      <h1 className="text-3xl font-bold tracking-tight text-[#0D1728] sm:text-4xl">
        {isConsultation
          ? "We have received your consultation details."
          : "Thank you for reaching out to DC Growth."}
      </h1>

      <p className="text-base leading-relaxed text-[#4A5568]">
        {settings.response_time_wording}
        {isConsultation
          ? " Our team will review your goals and follow up with available times by email."
          : ""}
      </p>

      {ref && (
        <div className="rounded-xl bg-[#F7F8F3] p-4 text-sm text-[#0D1728]">
          <span className="text-[#4A5568]">Reference ID: </span>
          <code className="font-mono font-semibold">{ref}</code>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/" variant="primary" size="md">
          Return home
        </Button>
        <Button href="/services" variant="secondary" size="md">
          View services
        </Button>
      </div>
    </div>
  );
}

export default function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; ref?: string }>;
}) {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <Suspense
        fallback={
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 text-sm text-[#4A5568]">
            Loading confirmation…
          </div>
        }
      >
        <ThankYouContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
