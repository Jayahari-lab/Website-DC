import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { ArrowRight, Check, ShieldAlert, ShieldCheck, X } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { buildBookingHref } from "@/lib/attribution";
import {
  getPublishedCaseStudies,
  getPublishedFaqs,
  getPublishedServiceBySlug,
  getPublishedServices,
  getSlugRedirect,
} from "@/lib/content";
import { formatPackagePrice } from "@/lib/pricing";
import { SEED_SERVICES } from "@/lib/seed-data";

export async function generateStaticParams() {
  const services = await getPublishedServices();
  const list = services.length > 0 ? services : SEED_SERVICES;
  return list.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);
  if (!service) {
    return { title: "Service not found" };
  }
  return {
    title: service.seo_title || service.name,
    description: service.seo_description || service.short_summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

function AiAutomationExtras() {
  return (
    <>
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#166534]">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            <span>What should be automated</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A5568]">
            <li>• Lead capture, enrichment, and instant CRM routing</li>
            <li>• Meeting prep summaries and internal Slack/email notifications</li>
            <li>• Invoice/intake document extraction with structured validation</li>
            <li>• Scheduled weekly operational and pipeline reporting</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#92400E]">
            <ShieldAlert className="h-5 w-5" aria-hidden="true" />
            <span>What should keep human review</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-[#4A5568]">
            <li>• High-stakes customer commitments, pricing, and contracts</li>
            <li>• Sensitive financial, legal, or compliance decisions</li>
            <li>• Unreviewed outbound messaging to prospects or clients</li>
            <li>• Edge-case exceptions flagged by validation rules</li>
          </ul>
        </div>
      </section>

      <section className="rounded-3xl border border-[#DDE1D5] bg-white p-8">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          Before &amp; after workflow example
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-5">
            <Badge tone="neutral">Before automation</Badge>
            <ol className="mt-3 space-y-2 text-sm text-[#4A5568]">
              <li>1. Enquiry arrives in a shared inbox.</li>
              <li>2. Staff manually copy-pastes details into CRM and spreadsheets.</li>
              <li>3. Follow-up waits hours or gets missed during busy periods.</li>
            </ol>
          </div>
          <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-5">
            <Badge tone="success">After CRM automation</Badge>
            <ol className="mt-3 space-y-2 text-sm text-[#0D1728]">
              <li>1. Validated quote form creates a CRM contact immediately.</li>
              <li>2. A follow-up task is assigned with full source and service context.</li>
              <li>3. Team receives an alert with a draft reply ready for one-click human approval.</li>
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}

function WebsitesExtras() {
  const engagementTypes = [
    {
      title: "Focused landing page",
      desc: "Single conversion-focused page aligned to a specific offer or ad campaign.",
    },
    {
      title: "Multi-page marketing site",
      desc: "Complete positioning, service pages, work index, FAQ, and booking flow.",
    },
    {
      title: "Strategic redesign",
      desc: "Modernize messaging, mobile UX, speed, and conversion paths without losing SEO equity.",
    },
    {
      title: "Custom web application",
      desc: "Tailored portals, calculators, or CMS-backed tools built on Next.js and Postgres.",
    },
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
        Engagement types we build
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {engagementTypes.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#DDE1D5] bg-white p-6"
          >
            <h3 className="text-lg font-semibold text-[#0D1728]">{item.title}</h3>
            <p className="mt-2 text-sm text-[#4A5568]">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PaidAdvertisingExtras() {
  return (
    <section className="grid gap-6 md:grid-cols-2">
      <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0D1728]">Meta Ads readiness checklist</h2>
        <p className="mt-1 text-sm text-[#4A5568]">
          Local Meta Ads perform best when these four foundations are in place:
        </p>
        <ul className="mt-4 space-y-2.5 text-sm text-[#0D1728]">
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
            <span>A specific, measurable local offer (e.g., seasonal tune-up or free estimate)</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
            <span>A mobile-first quote page matching the ad promise</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
            <span>Clean conversion tracking from Meta click to CRM lead</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
            <span>Dedicated Meta ad budget separate from management fees</span>
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6">
        <h2 className="text-xl font-bold text-[#0D1728]">
          Meta ad spend vs. management fee
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
          You pay Meta directly from your own ad account—we never mark up media spend.
          Christian manages offer framing, campaign structure, conversion tracking,
          ongoing testing, and plain-language reporting tied to real inquiries.
        </p>
      </div>
    </section>
  );
}

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);

  if (!service) {
    const redirectedSlug = await getSlugRedirect("service", slug);
    if (redirectedSlug) {
      permanentRedirect(`/services/${redirectedSlug}`);
    }
    notFound();
  }

  const [faqs, caseStudies] = await Promise.all([
    getPublishedFaqs(service.id),
    getPublishedCaseStudies(),
  ]);

  const relatedStudies = caseStudies.filter((c) =>
    c.service_ids.includes(service.id)
  );
  const displayTitle =
    service.slug === "ai-automation"
      ? "CRM & AI Automation"
      : service.slug === "websites"
        ? "Websites"
        : service.slug === "paid-advertising"
          ? "Meta Ads"
          : service.name;
  const ctaLabel = "Request a consultation";

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      {/* Hero */}
      <section className="rounded-3xl bg-[#0D1728] p-8 text-[#F7F8F3] sm:p-12">
        <div className="max-w-3xl space-y-5">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8C2D1] hover:text-[#F7F8F3] hover:underline"
          >
            ← All services
          </Link>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            {displayTitle}
          </h1>
          <p className="text-base leading-relaxed text-[#B8C2D1] sm:text-lg">
            {service.full_description}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              href={buildBookingHref({
                service: service.slug,
                sourceSection: "service_hero",
              })}
              variant="primary"
              size="lg"
              analyticsEvent={{
                label: ctaLabel,
                service: service.slug,
                section: "service_hero",
              }}
            >
              {ctaLabel}
            </Button>
            <Button
              href="/work#demo"
              variant="outline"
              size="lg"
              className="border-[#334155] text-[#F7F8F3] hover:bg-white/10"
            >
              See a demo
            </Button>
          </div>
        </div>
      </section>

      {/* Problems & Outcomes */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">Problems we address</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#4A5568]">
            {service.target_problems.map((p) => (
              <li key={p} className="flex items-start gap-2.5">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-[#991B1B]" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">Outcomes we target</h2>
          <ul className="mt-4 space-y-3 text-sm text-[#0D1728]">
            {service.target_outcomes.map((o) => (
              <li key={o} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                  aria-hidden="true"
                />
                <span>{o}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Service-specific deep-dive blocks */}
      {service.slug === "ai-automation" && <AiAutomationExtras />}
      {service.slug === "websites" && <WebsitesExtras />}
      {service.slug === "paid-advertising" && <PaidAdvertisingExtras />}

      {/* Packages & Pricing Drivers */}
      {service.packages.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            Scope &amp; pricing approach
          </h2>
          <div className="grid gap-6">
            {service.packages.map((pkg) => {
              const price = formatPackagePrice(pkg);
              return (
                <div
                  key={pkg.id}
                  className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#ECEEE6] pb-6 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-xl font-bold text-[#0D1728]">{pkg.name}</h3>
                      <p className="mt-1 text-sm text-[#4A5568]">{pkg.description}</p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="text-2xl font-bold text-[#0D1728]">{price.label}</p>
                      {price.sublabel && (
                        <p className="text-xs text-[#4A5568]">{price.sublabel}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-6 md:grid-cols-3">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                        Included
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#0D1728]">
                        {pkg.included_items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                        Excluded
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#4A5568]">
                        {pkg.excluded_items.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                        What drives scope &amp; cost
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#4A5568]">
                        {pkg.cost_drivers.map((driver) => (
                          <li key={driver}>• {driver}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Related Case Studies (if any published) */}
      {relatedStudies.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            Related work
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {relatedStudies.map((study) => (
              <Link
                key={study.id}
                href={`/work/${study.slug}`}
                className="rounded-2xl border border-[#DDE1D5] bg-white p-6 hover:shadow-md"
              >
                <div className="flex items-center gap-2">
                  {study.is_sample_project && <Badge tone="warning">Sample</Badge>}
                  <span className="text-xs text-[#4A5568]">{study.industry}</span>
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#0D1728]">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm text-[#4A5568]">{study.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#0D1728]">
                  View case study <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Service FAQ */}
      {faqs.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            {service.name} FAQ
          </h2>
          <FaqAccordion items={faqs} />
        </section>
      )}

      <FinalCta serviceSlug={service.slug} />
    </div>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-14 text-sm text-[#4A5568] sm:px-6 sm:py-20">
          Loading service details…
        </div>
      }
    >
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}
