import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { getPublishedFaqs, getPublishedServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Compare DC Growth services across AI automation, website design and development, and paid advertising.",
  alternates: { canonical: "/services" },
};

const COMPARISON_ROWS = [
  {
    dimension: "Primary problem",
    ai: "Manual, slow, inconsistent operations",
    web: "Weak digital presence or conversion",
    ads: "Insufficient or inefficient customer acquisition",
  },
  {
    dimension: "Main outcome",
    ai: "Saved time, faster response, fewer handoff errors",
    web: "Better clarity, trust, usability, and conversion",
    ads: "More measurable qualified traffic and leads",
  },
  {
    dimension: "Typical engagement",
    ai: "Workflow audit plus implementation",
    web: "Strategy, design, build, and launch",
    ads: "Setup plus ongoing management",
  },
  {
    dimension: "Key dependency",
    ai: "Process clarity and tool/data access",
    web: "Approved content, feedback, and technical access",
    ads: "Valid offer, budget, creative, tracking, and landing page",
  },
  {
    dimension: "Common pricing model",
    ai: "Scoped project or retainer",
    web: "Fixed project or milestone plan",
    ads: "Setup fee plus monthly management; ad spend separate",
  },
];

export default async function ServicesOverviewPage() {
  const [services, faqs] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqs(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      {/* Hero */}
      <section className="max-w-3xl space-y-5">
        <Badge tone="lime">Services overview</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Practical execution across automation, websites, and acquisition.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Engage DC Growth for a single priority or combine services so your
          website, campaigns, and internal operations work as one system.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button href="/book" variant="primary" size="lg">
            Find the right service
          </Button>
          <Button href="/pricing" variant="secondary" size="lg">
            View pricing approach
          </Button>
        </div>
      </section>

      {/* Service Cards */}
      <section className="grid gap-6 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} showIdealCustomer />
        ))}
      </section>

      {/* Outcome-based Comparison Matrix */}
      <section className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
            How each service compares
          </h2>
          <p className="text-sm text-[#4A5568] sm:text-base">
            A side-by-side view of problems, outcomes, dependencies, and engagement
            structure.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#DDE1D5] bg-white">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-[#DDE1D5] bg-[#F7F8F3] text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              <tr>
                <th className="px-5 py-4">Dimension</th>
                <th className="px-5 py-4">AI Automation</th>
                <th className="px-5 py-4">Websites</th>
                <th className="px-5 py-4">Paid Advertising</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEEE6]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension}>
                  <th
                    scope="row"
                    className="px-5 py-4 font-semibold text-[#0D1728]"
                  >
                    {row.dimension}
                  </th>
                  <td className="px-5 py-4 text-[#4A5568]">{row.ai}</td>
                  <td className="px-5 py-4 text-[#4A5568]">{row.web}</td>
                  <td className="px-5 py-4 text-[#4A5568]">{row.ads}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Decision Guide */}
      <section className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          Which service do I need first?
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="space-y-2 rounded-xl bg-[#F7F8F3] p-5">
            <p className="text-sm font-semibold text-[#0D1728]">
              Start with Websites if…
            </p>
            <p className="text-sm text-[#4A5568]">
              Prospects visit your site but leave confused about what you offer or how
              to book a call.
            </p>
            <Link
              href="/services/websites"
              className="inline-flex items-center gap-1 pt-2 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Discuss a website <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-2 rounded-xl bg-[#F7F8F3] p-5">
            <p className="text-sm font-semibold text-[#0D1728]">
              Start with AI Automation if…
            </p>
            <p className="text-sm text-[#4A5568]">
              Leads are coming in, but slow follow-up and manual CRM/inbox work are
              bottlenecking your team.
            </p>
            <Link
              href="/services/ai-automation"
              className="inline-flex items-center gap-1 pt-2 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Discuss automation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-2 rounded-xl bg-[#F7F8F3] p-5">
            <p className="text-sm font-semibold text-[#0D1728]">
              Start with Paid Advertising if…
            </p>
            <p className="text-sm text-[#4A5568]">
              Your offer and landing pages already convert, and you need consistent,
              measurable lead flow.
            </p>
            <Link
              href="/services/paid-advertising"
              className="inline-flex items-center gap-1 pt-2 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Discuss advertising <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          Service questions
        </h2>
        <FaqAccordion items={faqs.slice(0, 6)} />
      </section>

      <FinalCta />
    </div>
  );
}
