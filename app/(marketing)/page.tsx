import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  getPublishedCaseStudies,
  getPublishedFaqs,
  getPublishedServices,
  getPublishedTestimonials,
} from "@/lib/content";
import { formatPackagePrice } from "@/lib/pricing";

const BUSINESS_PROBLEMS = [
  {
    title: "Your website looks fine, but visitors don't book",
    description:
      "Unclear messaging, slow mobile pages, and buried calls to action cause qualified prospects to leave before starting a conversation.",
    solution: "Website Design & Development",
    href: "/services/websites",
  },
  {
    title: "Your team loses hours to manual follow-ups and data entry",
    description:
      "Enquiries sit in inboxes, CRM fields stay outdated, and repetitive coordination slows down delivery as volume grows.",
    solution: "AI Automation",
    href: "/services/ai-automation",
  },
  {
    title: "Ad spend feels unpredictable and hard to attribute",
    description:
      "Broad targeting, broken conversion tracking, and generic landing pages make it unclear which campaigns actually drive qualified calls.",
    solution: "Paid Advertising",
    href: "/services/paid-advertising",
  },
];

const PROCESS_PREVIEW = [
  {
    step: "01",
    title: "Fit & discovery",
    summary:
      "We review your current website, workflows, and acquisition channels to identify the highest-leverage bottleneck.",
  },
  {
    step: "02",
    title: "Clear scope & plan",
    summary:
      "You receive a written proposal with deliverables, timeline milestones, and transparent pricing drivers before work starts.",
  },
  {
    step: "03",
    title: "Build & review",
    summary:
      "We execute in structured milestones with plain-language check-ins, human review safeguards, and QA.",
  },
  {
    step: "04",
    title: "Launch & measure",
    summary:
      "We verify tracking, forms, and workflows in production, then refine based on real conversion data.",
  },
];

export default async function HomePage() {
  const [services, caseStudies, testimonials, faqs] = await Promise.all([
    getPublishedServices(),
    getPublishedCaseStudies(),
    getPublishedTestimonials(),
    getPublishedFaqs(),
  ]);

  const featuredStudy = caseStudies[0] ?? null;
  const previewFaqs = faqs.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section data-surface="ink" className="bg-[#0D1728] text-[#F7F8F3]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-3xl space-y-6">
            <Badge tone="lime">Websites · AI Automation · Paid Advertising</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Attract more customers and remove operational bottlenecks.
            </h1>
            <p className="text-base leading-relaxed text-[#B8C2D1] sm:text-lg">
              DC Growth helps service businesses connect high-converting websites,
              practical AI automation, and performance-driven advertising into one
              measurable growth system.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button
                href="/book"
                variant="primary"
                size="lg"
                analyticsEvent={{ label: "Book a consultation", section: "hero" }}
              >
                Book a consultation
              </Button>
              <Button
                href="/services"
                variant="outline"
                size="lg"
                className="border-[#334155] text-[#F7F8F3] hover:bg-white/10"
                analyticsEvent={{ label: "Explore services", section: "hero" }}
              >
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Neutral Trust / Commitments Strip */}
      <section className="border-b border-[#DDE1D5] bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:grid-cols-3 sm:px-6">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0D1728]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#0D1728]">
                Scoped around business outcomes
              </p>
              <p className="text-xs text-[#4A5568]">
                Clear deliverables, milestones, and ownership—never vague retainers.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0D1728]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#0D1728]">
                Human-reviewed AI &amp; honest marketing
              </p>
              <p className="text-xs text-[#4A5568]">
                Practical workflows with safeguards and transparent ad reporting.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Zap
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0D1728]"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#0D1728]">
                Built for remote service teams
              </p>
              <p className="text-xs text-[#4A5568]">
                Structured async updates, documented handoffs, and direct collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problems we solve */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
            Problems we solve
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-[#0D1728]">
            Where growth stalls for most service businesses
          </h2>
          <p className="text-base text-[#4A5568]">
            Disconnected websites, manual follow-up, and unmeasured ad spend create
            friction across your entire pipeline.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {BUSINESS_PROBLEMS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
            >
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-[#0D1728]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 border-t border-[#ECEEE6] pt-4">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
                >
                  Explore {item.solution}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Three Service Cards */}
      <section className="border-y border-[#DDE1D5] bg-[#ECEEE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                Core services
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0D1728]">
                Three focused capabilities, one execution partner
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Compare all services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Differentiation: Why they work better together */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <Badge tone="neutral">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Connected execution
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-[#0D1728]">
              Why websites, ads, and automation work better together
            </h2>
            <p className="text-base leading-relaxed text-[#4A5568]">
              Hiring separate vendors for your website, ad campaigns, and internal
              workflows leaves gaps where leads drop. When one team designs the
              conversion path, drives qualified traffic, and automates follow-up, every
              stage reinforces the next.
            </p>
            <div className="pt-2">
              <Button href="/services" variant="ink" size="md">
                See how services connect
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                1. Acquire
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                Paid advertising brings high-intent prospects to dedicated pages.
              </p>
            </div>
            <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                2. Convert
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                Clear website messaging and frictionless booking qualify the lead.
              </p>
            </div>
            <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                3. Follow through
              </p>
              <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                AI automation routes details to your CRM and notifies your team
                instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Case Study OR Empty-Proof Fallback */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        {featuredStudy ? (
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="lime">Featured case study</Badge>
              {featuredStudy.is_sample_project && (
                <Badge tone="warning">Sample project</Badge>
              )}
              {featuredStudy.industry && (
                <Badge tone="neutral">{featuredStudy.industry}</Badge>
              )}
            </div>
            <h2 className="mt-4 text-2xl font-bold text-[#0D1728] sm:text-3xl">
              {featuredStudy.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#4A5568]">
              {featuredStudy.summary}
            </p>
            <div className="mt-6">
              <Button href={`/work/${featuredStudy.slug}`} variant="ink">
                Read case study
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="neutral">Illustrative deliverables</Badge>
              <Badge tone="warning">Client case studies pending approval</Badge>
            </div>
            <h2 className="mt-4 text-2xl font-bold text-[#0D1728] sm:text-3xl">
              What we deliver in a typical engagement
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5568] sm:text-base">
              We only publish client case studies and metrics with explicit client
              approval. While our public portfolio is being finalized, explore the
              concrete deliverables and workflows we build.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
                <p className="text-xs font-semibold uppercase text-[#4A5568]">
                  Sample deliverable
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                  Lead-to-CRM qualification &amp; routing workflow
                </p>
              </div>
              <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
                <p className="text-xs font-semibold uppercase text-[#4A5568]">
                  Sample deliverable
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                  Conversion-focused service architecture &amp; booking funnel
                </p>
              </div>
              <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4">
                <p className="text-xs font-semibold uppercase text-[#4A5568]">
                  Sample deliverable
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0D1728]">
                  Attribution-clean paid search &amp; landing page setup
                </p>
              </div>
            </div>
            <div className="mt-6">
              <Button href="/work" variant="secondary">
                Explore work &amp; deliverables
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Working Process */}
      <section className="border-y border-[#DDE1D5] bg-[#ECEEE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                How we work
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0D1728]">
                Predictable execution from discovery to launch
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              View full 7-stage process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_PREVIEW.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DDE1D5] bg-white p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#4A5568]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#0D1728]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Expectation Teaser */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                Pricing expectations
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
                Transparent scope before you commit
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                Every business has different integration, content, and channel
                readiness. We scope engagements based on clear cost drivers rather
                than forcing you into an arbitrary fixed package.
              </p>
            </div>
            <Button href="/pricing" variant="ink" size="md">
              Explore pricing &amp; drivers
            </Button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {services.map((svc) => {
              const pkg = svc.packages[0];
              const price = pkg ? formatPackagePrice(pkg) : null;
              return (
                <div
                  key={svc.id}
                  className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-4"
                >
                  <p className="text-sm font-semibold text-[#0D1728]">{svc.name}</p>
                  <p className="mt-1 text-lg font-bold text-[#0D1728]">
                    {price?.label ?? "Custom quote"}
                  </p>
                  <p className="mt-1 text-xs text-[#4A5568]">
                    {price?.sublabel ?? "Scoped after consultation"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials (only if authentic published testimonials exist) */}
      {testimonials.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            Client perspectives
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote
                key={t.id}
                className="rounded-2xl border border-[#DDE1D5] bg-white p-6"
              >
                <p className="text-base leading-relaxed text-[#0D1728]">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm font-semibold text-[#4A5568]">
                  {t.person_display_name}
                  {t.role_company ? ` · ${t.role_company}` : ""}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      )}

      {/* FAQ Preview */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              Common questions
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
          >
            View all FAQs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <FaqAccordion items={previewFaqs} />
      </section>

      {/* Final CTA */}
      <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <FinalCta />
      </div>
    </div>
  );
}
