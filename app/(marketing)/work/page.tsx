import type { Metadata } from "next";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { IndustryDemos } from "@/components/work/IndustryDemos";
import {
  CrmWorkflowDemo,
  MobileFlowArtifact,
} from "@/components/work/WorkArtifacts";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { getPublishedCaseStudies, getPublishedServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work & Demos",
  description:
    "Inspect DC Growth's own mobile contact flow, walk through an interactive CRM follow-up demo, and review published work.",
  alternates: { canonical: "/work" },
};

const DELIVERABLE_BLUEPRINTS = [
  {
    service: "Websites",
    href: "/services/websites",
    title: "Mobile quote flow & service site",
    description:
      "Clear service pages, fast mobile layout, and a short quote form so homeowners or local buyers can reach you in seconds.",
  },
  {
    service: "CRM & AI Automation",
    href: "/services/ai-automation",
    title: "Inquiry-to-CRM task & human-approved reply",
    description:
      "Every web or ad lead creates a structured CRM record, assigns a follow-up task, and drafts a reply for your team to approve.",
  },
  {
    service: "Meta Ads",
    href: "/services/paid-advertising",
    title: "Offer-led Meta Ads & tracked landing page",
    description:
      "Local Meta campaigns tied to one measurable offer, matched to a dedicated quote page with ad spend paid directly to Meta.",
  },
];

export default async function WorkIndexPage() {
  const [studies, services] = await Promise.all([
    getPublishedCaseStudies(),
    getPublishedServices(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          Work &amp; live demos
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Real working examples, honestly labeled.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Inspect our mobile consultation flow and try sample intake and follow-up workflows for HVAC, dental, and roofing businesses.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button href="#industry-demos" variant="primary" size="md">
            Try an industry demo
          </Button>
          <Button href="/book" variant="secondary" size="md">
            Request a consultation
          </Button>
        </div>
      </section>

      <IndustryDemos />

      {/* Working Example 1: DC Growth's own site */}
      <MobileFlowArtifact />

      {/* Working Example 2: Interactive fictional CRM workflow demo */}
      <CrmWorkflowDemo />

      {/* Published Client Case Studies (when approved & published in CMS) */}
      {studies.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
              Published client work
            </h2>
            <p className="text-sm text-[#4A5568]">
              Shared only with explicit client permission and verified context.
            </p>
          </div>
          <WorkFilterGrid studies={studies} services={services} />
        </section>
      )}

      {/* Concise scope reference below the live artifacts */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            What each engagement ships
          </h2>
          <p className="text-sm text-[#4A5568]">
            Concrete deliverables across websites, CRM automation, and Meta Ads.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {DELIVERABLE_BLUEPRINTS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
            >
              <div className="space-y-3">
                <Badge tone="neutral">{item.service}</Badge>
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
                  View {item.service} details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCta />
    </div>
  );
}
