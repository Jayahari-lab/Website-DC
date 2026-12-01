import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { getPublishedCaseStudies, getPublishedServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Explore DC Growth case studies, sample deliverables, and how we connect websites, AI automation, and paid advertising.",
  alternates: { canonical: "/work" },
};

const ILLUSTRATIVE_DELIVERABLES = [
  {
    service: "AI Automation",
    href: "/services/ai-automation",
    title: "Lead qualification, CRM routing & human-reviewed follow-up",
    description:
      "Illustrative workflow: incoming form and booking enquiries are validated, enriched with campaign attribution, logged in Postgres/CRM, and routed to staff with a draft summary.",
  },
  {
    service: "Website Design & Development",
    href: "/services/websites",
    title: "Conversion-focused service architecture & consultation funnel",
    description:
      "Illustrative deliverable: positioning rewrite, accessible responsive UI, structured pricing expectations, and a low-friction qualification + scheduling flow.",
  },
  {
    service: "Paid Advertising",
    href: "/services/paid-advertising",
    title: "Search campaign structure & end-to-end conversion tracking",
    description:
      "Illustrative deliverable: intent-grouped ad sets, dedicated landing page alignment, server-side attribution capture, and reporting that separates ad spend from fees.",
  },
];

export default async function WorkIndexPage() {
  const [studies, services] = await Promise.all([
    getPublishedCaseStudies(),
    getPublishedServices(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-5">
        <Badge tone="lime">Work &amp; deliverables</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Proof built on real context, not fabricated numbers.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          We publish client case studies only when metrics, context, and client
          attribution are explicitly approved.
        </p>
      </section>

      {studies.length > 0 ? (
        <WorkFilterGrid studies={studies} services={services} />
      ) : (
        <section className="space-y-8">
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
            <Badge tone="warning">No published client case studies yet</Badge>
            <h2 className="mt-4 text-2xl font-bold text-[#0D1728]">
              Illustrative deliverables &amp; engagement blueprints
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5568]">
              Rather than inventing placeholder client logos or unverified metrics,
              the examples below show the exact types of deliverables we build in
              each practice area.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/process" variant="ink" size="md">
                See how we work
              </Button>
              <Button href="/book" variant="secondary" size="md">
                Discuss a pilot engagement
              </Button>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ILLUSTRATIVE_DELIVERABLES.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Badge tone="neutral">Sample deliverable</Badge>
                    <Badge tone="lime">{item.service}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-[#0D1728]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#4A5568]">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#ECEEE6] pt-4">
                  <Link
                    href={item.href}
                    className="text-sm font-semibold text-[#0D1728] hover:underline"
                  >
                    Explore {item.service} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <FinalCta />
    </div>
  );
}
