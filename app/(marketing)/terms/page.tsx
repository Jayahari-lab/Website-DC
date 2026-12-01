import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Website and consultation terms for DC Growth.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-3">
        <Badge tone="warning">Draft terms · Version {settings.terms_version}</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1728] sm:text-4xl">
          Terms of Use
        </h1>
        <p className="text-sm text-[#4A5568]">
          General terms governing use of the {settings.business_name} website and
          consultation process.
        </p>
      </header>

      <div className="space-y-6 rounded-2xl border border-[#DDE1D5] bg-white p-6 text-sm leading-relaxed text-[#4A5568] sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            1. Informational content
          </h2>
          <p>
            Descriptions of services, illustrative deliverables, and pricing
            guidance on this website are provided for informational purposes and do
            not constitute a binding offer until a written scope is agreed upon.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            2. Consultations &amp; proposals
          </h2>
          <p>
            Booking a consultation does not create a client relationship or fee
            obligation. Specific deliverables, timelines, and payment schedules are
            governed by a separate written agreement.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            3. No guaranteed outcomes
          </h2>
          <p>
            While we design websites, automations, and ad campaigns around best
            practices and measurable tracking, external market and platform factors
            mean specific revenue or ROAS outcomes cannot be guaranteed.
          </p>
        </section>
      </div>
    </article>
  );
}
