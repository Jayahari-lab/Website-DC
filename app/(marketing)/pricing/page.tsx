import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { buildBookingHref } from "@/lib/attribution";
import {
  getPublishedFaqs,
  getPublishedServices,
  getSiteSettings,
} from "@/lib/content";
import { formatPackagePrice } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "How DC Growth scopes and prices websites, CRM automation, and Meta Ads—including a realistic starter scope, price drivers, and separate Meta ad spend.",
  alternates: { canonical: "/pricing" },
};

const PRICING_MODELS: Record<string, { label: string; model: string }> = {
  websites: {
    label: "Websites",
    model: "Fixed-scope project billed by milestone",
  },
  "ai-automation": {
    label: "CRM & AI Automation",
    model: "Audit + scoped workflow build (optional upkeep)",
  },
  "paid-advertising": {
    label: "Meta Ads",
    model: "Setup + monthly management · Meta ad spend paid directly to Meta",
  },
};

export default async function PricingPage() {
  const [services, allFaqs, settings] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqs(),
    getSiteSettings(),
  ]);

  const hasLiveCalendar = Boolean(settings.booking_url);
  const primaryCtaLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";

  const pricingFaqs = allFaqs.filter(
    (f) =>
      f.category === "Pricing and contracts" ||
      f.category === "Meta Ads" ||
      f.category === "Paid advertising"
  );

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
      <section className="max-w-3xl space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          Pricing &amp; scope
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Custom-scoped proposals with clear price drivers—never surprise fees.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Every engagement is scoped after a short consultation because page count,
          existing copy, CRM tools, and Meta Ads readiness vary widely. Before any work
          starts, you get a written scope with exact inclusions, exclusions, and
          milestone payments.
        </p>
      </section>

      {/* Realistic Starter Scope (Concrete without inventing fake dollar numbers) */}
      <section className="rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              Example starter scope · Custom quote
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
              What a typical first engagement includes
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              Most local service owners start by fixing how mobile visitors request a
              quote and how quickly their team follows up—before scaling ad spend.
            </p>
            <ul className="space-y-2.5 pt-1 text-sm text-[#0D1728]">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                <span>
                  <strong>4-page mobile-first site</strong> (Home, Services, About,
                  Quote/Contact) built for fast phone loading
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                <span>
                  <strong>Short 3-field mobile quote form</strong> that routes straight
                  into your CRM
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                <span>
                  <strong>Automated CRM task &amp; draft reply</strong> so new inquiries
                  get a fast, human-reviewed callback
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#166534]" aria-hidden="true" />
                <span>
                  <strong>Optional Meta Ads add-on</strong> with one measurable local
                  offer and tracked landing page
                </span>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-[#F7F8F3] p-6 lg:col-span-5">
            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#0D1728]">
                What moves the price up or down
              </h3>
              <ul className="space-y-2 text-sm text-[#4A5568]">
                <li>
                  • <strong className="text-[#0D1728]">Page count &amp; copy:</strong>{" "}
                  whether you need 4 focused pages or multi-location service pages +
                  full copywriting.
                </li>
                <li>
                  • <strong className="text-[#0D1728]">CRM &amp; tool count:</strong>{" "}
                  connecting one form to a clean CRM vs. migrating spreadsheets and
                  multiple booking tools.
                </li>
                <li>
                  • <strong className="text-[#0D1728]">Meta Ads velocity:</strong>{" "}
                  number of local offers, ad creative variations, and landing pages
                  being tested.
                </li>
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#DDE1D5] pt-4">
              <Button href="/book" variant="primary" size="md">
                {primaryCtaLabel}
              </Button>
              <Button href="/work#demo" variant="secondary" size="md">
                See a demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Scope Breakdowns (without repeating identical "Custom quote" boxes) */}
      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            Scope &amp; cost drivers by service
          </h2>
          <p className="text-sm text-[#4A5568]">
            Engage one service on its own or combine them under a single milestone plan.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {orderedServices.map((service) => {
            const pkg = service.packages[0];
            const modelInfo = PRICING_MODELS[service.slug];
            const hasExplicitNumericPrice =
              pkg && pkg.pricing_display_mode !== "custom_quote" && pkg.price_amount !== null;
            const formattedPrice = hasExplicitNumericPrice ? formatPackagePrice(pkg) : null;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    {modelInfo?.label ?? service.name}
                  </p>
                  <h3 className="text-xl font-bold text-[#0D1728]">
                    {pkg?.name ?? service.name}
                  </h3>
                  <div className="rounded-xl bg-[#F7F8F3] px-4 py-3">
                    {formattedPrice ? (
                      <>
                        <p className="text-xl font-bold text-[#0D1728]">
                          {formattedPrice.label}
                        </p>
                        {formattedPrice.sublabel && (
                          <p className="mt-0.5 text-xs text-[#4A5568]">
                            {formattedPrice.sublabel}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="text-sm font-semibold text-[#0D1728]">
                        {modelInfo?.model ?? "Scoped after consultation"}
                      </p>
                    )}
                  </div>

                  {pkg && (
                    <>
                      <div>
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                          Included
                        </h4>
                        <ul className="mt-2.5 space-y-2 text-sm text-[#0D1728]">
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
                          What affects price
                        </h4>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#4A5568]">
                          {pkg.cost_drivers.map((driver) => (
                            <li key={driver}>• {driver}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 border-t border-[#ECEEE6] pt-4">
                  <Button
                    href={buildBookingHref({
                      service: service.slug,
                      sourceSection: "pricing_card",
                    })}
                    variant="secondary"
                    className="w-full"
                    analyticsEvent={{
                      label: primaryCtaLabel,
                      service: service.slug,
                      section: "pricing",
                    }}
                  >
                    {primaryCtaLabel}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ad spend separation & billing clarity */}
      <section className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          How billing and Meta ad spend work
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              1. Consultation &amp; written scope
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              We review your current site, CRM intake, or Meta account first and send a
              plain-language proposal with exact deliverables before you commit.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              2. Milestone-based billing
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              Website and automation builds are split into clear review milestones—no
              blind online checkout or long lock-in contracts.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              3. Meta ad spend stays separate
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              For Meta Ads, your media budget is billed directly by Meta to your own ad
              account. Our management fee is completely separate and never marks up spend.
            </p>
          </div>
        </div>
      </section>

      {pricingFaqs.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
            Pricing questions
          </h2>
          <FaqAccordion items={pricingFaqs} />
        </section>
      )}

      <FinalCta
        title="Want a written scope for your business?"
        description="Tell us what you are trying to improve and we will follow up within one business day with a clear recommendation."
      />
    </div>
  );
}
