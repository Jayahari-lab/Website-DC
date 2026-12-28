import { ArrowRight, CalendarCheck, ClipboardCheck, Globe, Megaphone } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { HeroVisualAnchor } from "@/components/work/WorkArtifacts";
import {
  getPublishedCaseStudies,
  getPublishedFaqs,
  getPublishedServices,
  getPublishedTeamMembers,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/content";

const growthStages = [
  { icon: Megaphone, title: "Reach local customers", detail: "Meta Ads put a specific offer in front of people in your service area." },
  { icon: Globe, title: "Make it easy to inquire", detail: "A matching mobile landing page gives customers a clear way to request a quote." },
  { icon: ClipboardCheck, title: "Capture and follow up", detail: "Your CRM records the inquiry, assigns a task, and drafts a reply for your team to review." },
  { icon: CalendarCheck, title: "Book the next step", detail: "Your team can follow up, offer a time, and track which inquiries turn into appointments." },
];

export default async function HomePage() {
  const [services, caseStudies, testimonials, faqs, team, settings] =
    await Promise.all([
      getPublishedServices(),
      getPublishedCaseStudies(),
      getPublishedTestimonials(),
      getPublishedFaqs(),
      getPublishedTeamMembers(),
      getSiteSettings(),
    ]);

  const hasLiveCalendar = Boolean(settings.booking_url);
  const primaryCtaLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";

  const featuredStudy = caseStudies[0] ?? null;
  const previewFaqs = faqs.slice(0, 4);

  const orderedServices = [...services].sort((a, b) => {
    const rank: Record<string, number> = {
      websites: 1,
      "ai-automation": 2,
      "paid-advertising": 3,
    };
    return (rank[a.slug] ?? 99) - (rank[b.slug] ?? 99);
  });

  return (
    <div>
      {/* Hero with single honest visual anchor */}
      <section data-surface="ink" className="bg-[#0D1728] text-[#F7F8F3]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B8C2D1]">
              Websites · CRM Automation · Meta Ads
            </p>
            <h1 className="max-w-2xl text-balance text-[clamp(2.75rem,6vw,5.5rem)] font-bold leading-[0.98] tracking-[-0.065em]">
              Get more local leads. <span className="text-[#C7F36B]">Follow up faster.</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#B8C2D1] sm:text-lg">
              We connect your website, Meta Ads, and CRM so local customers can
              request a quote and your team knows who to follow up with next.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                href="/book"
                variant="primary"
                size="lg"
                analyticsEvent={{ label: primaryCtaLabel, section: "hero" }}
              >
                {primaryCtaLabel}
              </Button>
              <Button
                href="/work#demo"
                variant="outline"
                size="lg"
                className="border-[#334155] text-[#F7F8F3] hover:bg-white/10"
                analyticsEvent={{ label: "See a demo", section: "hero" }}
              >
                See a demo
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroVisualAnchor />
          </div>
        </div>
      </section>

      {/* Working Examples FIRST (above long service copy) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        {featuredStudy ? (
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-2">
              {featuredStudy.is_sample_project ? (
                <Badge tone="warning">Featured sample project</Badge>
              ) : (
                <Badge tone="ink">Featured client work</Badge>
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
          <div>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  See the work directly
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
                  See what we build
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
              >
                Open Work &amp; Demos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-[3fr_2fr]">
              <article className="flex min-w-0 flex-col rounded-2xl bg-[#E9EDE0] p-5 sm:p-7">
                <div aria-hidden="true" className="mb-6 flex h-48 items-start justify-center overflow-hidden rounded-xl bg-[#C7F36B] px-4 pt-5">
                  <div className="w-56 rounded-t-3xl border-4 border-[#0D1728] bg-[#F7F8F3] p-4 text-[#0D1728] shadow-xl">
                    <div className="mb-3 text-xs font-bold">DC Growth</div>
                    <div className="text-sm font-bold">Request a consultation</div>
                    {['Name', 'Email', 'What do you want to improve?'].map((label) => (
                      <div key={label} className="mt-2 rounded border border-[#DDE1D5] bg-white px-2 py-1 text-[10px]">{label}</div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Badge tone="ink">Team&apos;s own project</Badge>
                  <h3 className="text-lg font-bold text-[#0D1728]">
                    DC Growth mobile quote &amp; consultation flow
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5568]">
                    An annotated walkthrough of our own site: a single-row mobile
                    header tested down to 320px, service prefill, and a 3-field request
                    form with reference tracking.
                  </p>
                </div>
                <div className="mt-auto pt-5">
                  <Link
                    href="/work#own-project"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
                  >
                    Inspect mobile flow
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <article className="flex min-w-0 flex-col rounded-2xl bg-[#E9EDE0] p-5 sm:p-7">
                <div aria-hidden="true" className="mb-6 grid h-48 place-items-center rounded-xl bg-[#0D1728] p-4 text-[#F7F8F3]">
                  <div className="w-full max-w-xs rounded-lg border border-white/20 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#C7F36B]"><ClipboardCheck className="size-4 shrink-0" /> CRM follow-up task</div>
                    <div className="mt-3 text-base font-semibold">Spring AC tune-up</div>
                    <div className="mt-1 text-xs text-[#B8C2D1]">Assigned to Dispatch Desk</div>
                    <div className="mt-3 border-t border-white/20 pt-2 text-xs text-[#B8C2D1]">Draft reply ready for review</div>
                  </div>
                </div>
                <div className="space-y-2.5">
                  <Badge tone="warning">Interactive demo · Fictional data</Badge>
                  <h3 className="text-lg font-bold text-[#0D1728]">
                    Local inquiry → CRM follow-up task
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4A5568]">
                    Step through how a fictional HVAC, plumbing, or roofing inquiry
                    turns into a structured CRM record, an assigned callback task, and
                    a human-approved draft reply.
                  </p>
                </div>
                <div className="mt-auto pt-5">
                  <Link
                    href="/work#demo"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
                  >
                    Try the CRM demo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </div>
          </div>
        )}
      </section>

      <section aria-labelledby="growth-engine" className="bg-[#0D1728] py-14 text-[#F7F8F3] sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C7F36B]">DC Growth Engine</p>
          <h2 id="growth-engine" className="mt-3 max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-5xl">From first click to booked appointment</h2>
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {growthStages.map(({ icon: Icon, title, detail }) => (
              <li className="border-t border-white/25 pt-4" key={title}>
                <Icon className="size-6 text-[#C7F36B]" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C2D1]">{detail}</p>
              </li>
            ))}
          </ol>
          <Link href="/work#industry-demos" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#C7F36B] hover:underline">Try an industry demo <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
      </section>

      <section aria-labelledby="lead-gaps" className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 lg:grid-cols-[2fr_3fr]">
        <h2 id="lead-gaps" className="text-balance text-3xl font-bold tracking-tight text-[#0D1728] sm:text-4xl">Where are you losing leads?</h2>
        <dl className="divide-y divide-[#DDE1D5] border-y border-[#DDE1D5] text-sm">
          {[
            ["People visit but rarely ask for a quote", "Make your services and quote form easier to find on mobile."],
            ["Inquiries sit too long", "Give every inquiry an owner, a follow-up task, and a reply for your team to review."],
            ["You’re unsure which ads bring inquiries", "Connect each campaign to a matching quote page and track the leads it generates."],
          ].map(([problem, solution]) => (
            <div className="grid gap-1 py-3 sm:grid-cols-2 sm:gap-4" key={problem}>
              <dt className="font-semibold text-[#0D1728]">{problem}</dt>
              <dd className="text-[#4A5568]">{solution}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Three Launch Services */}
      <section className="border-y border-[#DDE1D5] bg-[#ECEEE6]/60 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                What we build
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0D1728]">
                Three practical ways to win more local jobs
              </h2>
            </div>
            <Link
              href="/services#choose-service"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Find the right service
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {orderedServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                ctaLabel={primaryCtaLabel}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Founders strip: Jaya & Christian */}
      {team.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  Who you work with
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
                  Built directly by Jaya and Christian
                </h2>
                <p className="text-sm text-[#4A5568] sm:text-base">
                  No account-manager handoffs—you work directly with the co-founder
                  leading your website, CRM workflow, or Meta Ads.
                </p>
              </div>
              <Link
                href="/about#team"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
              >
                Meet DC Growth
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="flex items-start gap-4 rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3] p-5"
                >
                  {member.photo_url && (
                    // eslint-disable-next-line @next/next/no-img-element -- CMS-hosted founder photos can use different image hosts.
                    <img src={member.photo_url} alt="" width={64} height={64} loading="lazy" className="size-16 shrink-0 rounded-lg object-cover" />
                  )}
                  <div>
                    <h3 className="text-base font-bold text-[#0D1728]">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#4A5568]">
                      {member.role}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
                      {member.biography}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6" aria-labelledby="how-we-work">
        <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-[#DDE1D5] pt-7">
          <h2 id="how-we-work" className="text-2xl font-bold tracking-tight text-[#0D1728]">How we work</h2>
          <Link href="/process" className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D1728] hover:underline">See the full process <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ol className="mt-5 grid gap-4 text-sm text-[#4A5568] sm:grid-cols-3">
          <li><strong className="block text-[#0D1728]">Find the gap</strong> Review where customers drop off or wait for a response.</li>
          <li><strong className="block text-[#0D1728]">Agree on scope</strong> Get a written plan with deliverables, milestones, and pricing.</li>
          <li><strong className="block text-[#0D1728]">Build and verify</strong> Test the customer journey from the first click to follow-up.</li>
        </ol>
      </section>

      {/* Concise Pricing Expectation Teaser */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
        <div className="rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                Pricing &amp; starter scope
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
                Written scope before you commit—Meta ad spend always separate
              </h2>
              <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                Start with a focused 4-page mobile website and CRM follow-up setup, or
                scope a single service. Meta ad spend is paid directly to your own Meta
                ad account, never marked up.
              </p>
            </div>
            <Button href="/pricing" variant="ink" size="md">
              See starter scope &amp; drivers
            </Button>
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
        <FinalCta title="Let’s find what’s costing you leads" description="Tell us where inquiries slow down. We’ll reply with call times and a practical first step." />
      </div>
    </div>
  );
}
