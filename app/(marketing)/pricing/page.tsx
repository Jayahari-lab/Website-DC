import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { buildBookingHref } from "@/lib/attribution";
import { getPublishedFaqs, getPublishedServices } from "@/lib/content";
import { formatPackagePrice } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "How DC Growth prices websites, AI automation, and paid advertising—plus cost drivers, inclusions, and milestone payment structure.",
  alternates: { canonical: "/pricing" },
};

export default async function PricingPage() {
  const [services, allFaqs] = await Promise.all([
    getPublishedServices(),
    getPublishedFaqs(),
  ]);

  const pricingFaqs = allFaqs.filter(
    (f) =>
      f.category === "Pricing and contracts" || f.category === "General fit"
  );

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-5">
        <Badge tone="lime">Pricing &amp; scope</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Honest pricing expectations without forced one-size-fits-all tiers.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          We scope engagements around actual complexity, readiness, and deliverables.
          Every proposal states exact inclusions, exclusions, and milestone schedules
          before any work begins.
        </p>
      </section>

      {/* Service Packages */}
      <section className="grid gap-6 lg:grid-cols-3">
        {services.map((service) => {
          const pkg = service.packages[0];
          const price = pkg ? formatPackagePrice(pkg) : null;

          return (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
            >
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  {service.name}
                </p>
                <h2 className="text-xl font-bold text-[#0D1728]">
                  {pkg?.name ?? service.name}
                </h2>
                <div className="rounded-xl bg-[#F7F8F3] p-4">
                  <p className="text-2xl font-bold text-[#0D1728]">
                    {price?.label ?? "Custom quote"}
                  </p>
                  <p className="mt-1 text-xs text-[#4A5568]">
                    {price?.sublabel ?? "Scoped after consultation"}
                  </p>
                </div>

                {pkg && (
                  <>
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                        What&apos;s included
                      </h3>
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
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                        Key cost drivers
                      </h3>
                      <ul className="mt-2 space-y-1.5 text-xs text-[#4A5568]">
                        {pkg.cost_drivers.map((driver) => (
                          <li key={driver}>• {driver}</li>
                        ))}
                      </ul>
                    </div>

                    {pkg.add_ons.length > 0 && (
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                          Optional add-ons
                        </h3>
                        <ul className="mt-2 space-y-1.5 text-xs text-[#4A5568]">
                          {pkg.add_ons.map((addon) => (
                            <li key={addon}>+ {addon}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="mt-6 border-t border-[#ECEEE6] pt-4">
                <Button
                  href={buildBookingHref({
                    service: service.slug,
                    sourceSection: "pricing_card",
                  })}
                  variant="primary"
                  className="w-full"
                  analyticsEvent={{
                    label: pkg?.cta_label ?? "Get a tailored recommendation",
                    service: service.slug,
                    section: "pricing",
                  }}
                >
                  {pkg?.cta_label ?? "Get a tailored recommendation"}
                </Button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Payment schedule explanation */}
      <section className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          How proposals and payment schedules work
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              1. Consultation &amp; audit
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              We clarify goals, technical dependencies, and timeline constraints
              before proposing a scope.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              2. Milestone-based billing
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              Project engagements are split into clear milestones tied to deliverables
              and review sign-offs—never collected via blind online checkout.
            </p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-[#0D1728]">
              3. Direct media spend
            </h3>
            <p className="mt-1.5 text-sm text-[#4A5568]">
              For paid advertising, ad spend is billed directly by Google or Meta to
              your account, completely separate from management fees.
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
        title="Not sure which scope fits your stage?"
        description="Book a consultation and we will walk through your priorities and give you a clear recommendation."
      />
    </div>
  );
}
