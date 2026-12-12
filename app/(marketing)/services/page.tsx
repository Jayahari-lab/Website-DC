import type { Metadata } from "next";
import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { buildBookingHref } from "@/lib/attribution";
import {
  getPublishedFaqs,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites, CRM automation, and Meta Ads for local service businesses. We help customers find you, get in touch, and hear back faster.",
  alternates: { canonical: "/services" },
};

const PROBLEM_CHOOSER = [
  {
    slug: "websites",
    problem: "Customers look you up on their phone and leave without asking for a quote",
    recommendation: "Start with Websites",
    example:
      "We rebuild your service pages and mobile quote form so visitors know what you do and reach out in under 30 seconds.",
    detailLabel: "View website details",
  },
  {
    slug: "ai-automation",
    problem: "Inquiries sit in your inbox while you are on jobs and follow-up takes too long",
    recommendation: "Start with CRM & Automation",
    example:
      "Every inquiry logs straight into your CRM, creates a follow-up task, and prepares a draft reply for quick human approval.",
    detailLabel: "View automation details",
  },
  {
    slug: "paid-advertising",
    problem: "Your site and follow-up work, and you want steady local demand",
    recommendation: "Start with Meta Ads",
    example:
      "We pair a local Meta Ad offer with a matching quote page and clear conversion tracking—ad spend paid directly to Meta.",
    detailLabel: "View Meta Ads details",
  },
];

const DESKTOP_COMPARISON_ROWS = [
  {
    dimension: "Owner problem solved",
    web: "Visitors on phones cannot tell what you offer or request a quote",
    ai: "New inquiries sit in an inbox instead of becoming tracked CRM tasks",
    ads: "Inconsistent local lead flow or unmeasured Meta ad spend",
  },
  {
    dimension: "Concrete example",
    web: "Customer requests a quote on mobile in 30 seconds",
    ai: "Inquiry creates a CRM contact, follow-up task, and draft reply",
    ads: "Prospect sees a Meta Ad tied to a specific local offer",
  },
  {
    dimension: "Who leads delivery",
    web: "Jaya",
    ai: "Jaya",
    ads: "Christian",
  },
  {
    dimension: "Pricing model",
    web: "Fixed project scope after consultation",
    ai: "Audit + scoped workflow implementation",
    ads: "Setup + monthly management (Meta ad spend separate)",
  },
];

export default async function ServicesOverviewPage() {
  const [services, faqs, settings] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqs(),
    getSiteSettings(),
  ]);

  const hasLiveCalendar = Boolean(settings.booking_url);
  const primaryCtaLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";

  // Avoid duplicating the service chooser with the first "which service to start with" FAQ
  const serviceFaqs = faqs
    .filter((f) => !f.question.toLowerCase().includes("which dc growth service to start with"))
    .slice(0, 5);

  // Present Websites -> CRM & AI Automation -> Meta Ads in natural customer-journey order
  const orderedServices = [...services].sort((a, b) => {
    const rank: Record<string, number> = {
      websites: 1,
      "ai-automation": 2,
      "paid-advertising": 3,
    };
    return (rank[a.slug] ?? 99) - (rank[b.slug] ?? 99);
  });

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      {/* Owner-problem Hero */}
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          Services · Websites, CRM &amp; Meta Ads
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Websites, automation, and ads for local service businesses.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          We help customers find you, get in touch, and hear back faster. Start with
          one priority or connect all three so inquiries never slip through the cracks.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button href="/book" variant="primary" size="lg">
            {primaryCtaLabel}
          </Button>
          <Button href="/work#demo" variant="secondary" size="lg">
            See a demo
          </Button>
          <a
            href="#choose-service"
            className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-[#0D1728] hover:underline"
          >
            Find the right service
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Three Launch Services with Concrete Examples */}
      <section className="grid gap-6 lg:grid-cols-3">
        {orderedServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            ctaLabel={primaryCtaLabel}
            showIdealCustomer
          />
        ))}
      </section>

      {/* Single Problem-Led Service Chooser (replaces duplicated decision aids) */}
      <section
        id="choose-service"
        className="scroll-mt-24 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10"
      >
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
            Find the right service
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
            Pick the bottleneck costing you jobs right now
          </h2>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {PROBLEM_CHOOSER.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3] p-5"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  {item.recommendation}
                </p>
                <h3 className="text-base font-bold text-[#0D1728]">
                  &ldquo;{item.problem}&rdquo;
                </h3>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  {item.example}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE1D5] pt-4 text-sm">
                <Link
                  href={`/services/${item.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#0D1728] hover:underline"
                >
                  {item.detailLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={buildBookingHref({
                    service: item.slug,
                    sourceSection: "service_chooser",
                  })}
                  className="font-medium text-[#4A5568] underline hover:text-[#0D1728]"
                >
                  {primaryCtaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Optional desktop-only side-by-side detail (never forces horizontal scroll on phones) */}
        <details className="mt-8 hidden rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3] md:block">
          <summary className="cursor-pointer px-5 py-3.5 text-sm font-semibold text-[#0D1728]">
            Compare scope, concrete examples, and pricing model side-by-side
          </summary>
          <div className="border-t border-[#DDE1D5] bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#DDE1D5] bg-[#F7F8F3] text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                <tr>
                  <th className="px-5 py-3.5">Dimension</th>
                  <th className="px-5 py-3.5">Websites</th>
                  <th className="px-5 py-3.5">CRM &amp; AI Automation</th>
                  <th className="px-5 py-3.5">Meta Ads</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEE6]">
                {DESKTOP_COMPARISON_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <th scope="row" className="px-5 py-3.5 font-semibold text-[#0D1728]">
                      {row.dimension}
                    </th>
                    <td className="px-5 py-3.5 text-[#4A5568]">{row.web}</td>
                    <td className="px-5 py-3.5 text-[#4A5568]">{row.ai}</td>
                    <td className="px-5 py-3.5 text-[#4A5568]">{row.ads}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </section>

      {/* Non-duplicated Service FAQ */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          Practical questions
        </h2>
        <FaqAccordion items={serviceFaqs} />
      </section>

      <FinalCta />
    </div>
  );
}
