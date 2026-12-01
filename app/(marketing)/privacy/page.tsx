import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DC Growth collects, stores, and protects enquiry and consultation data.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const settings = await getSiteSettings();

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-3">
        <Badge tone="warning">
          Draft policy · Version {settings.privacy_policy_version}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1728] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#4A5568]">
          This policy describes how {settings.business_name} handles personal
          information submitted through our consultation booking and contact forms.
        </p>
      </header>

      <div className="space-y-6 rounded-2xl border border-[#DDE1D5] bg-white p-6 text-sm leading-relaxed text-[#4A5568] sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            1. Information we collect
          </h2>
          <p>
            When you submit a consultation request or contact enquiry, we collect
            only the details needed to respond and prepare: your name, email
            address, company name (if provided), service interest, business goal,
            and optional context such as website URL, budget range, and timeline.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            2. How we use your information
          </h2>
          <p>
            We use your enquiry details to evaluate project fit, schedule and
            confirm consultations, send requested follow-up notifications, and
            maintain internal lead activity records. We do not sell your personal
            data.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            3. Scheduling &amp; service providers
          </h2>
          <p>
            When scheduling is enabled, an opaque booking reference links your
            enquiry to your selected calendar appointment without placing personal
            data in public URLs. Transactional email notifications are sent only to
            acknowledge enquiries and alert our team.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            4. Data retention &amp; deletion
          </h2>
          <p>
            We retain enquiry records only as long as necessary for sales follow-up,
            active engagements, and legal compliance. You may request access to or
            deletion of your enquiry data via our contact page.
          </p>
        </section>
      </div>
    </article>
  );
}
