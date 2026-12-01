import { ArrowRight, Globe, Megaphone, Sparkles, Workflow } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { buildBookingHref } from "@/lib/attribution";
import { formatPackagePrice } from "@/lib/pricing";
import type { ServiceWithPackages } from "@/lib/types";

function ServiceIcon({ icon }: { icon: string }) {
  const props = { className: "h-5 w-5 text-[#0D1728]", "aria-hidden": true as const };
  switch (icon) {
    case "workflow":
      return <Workflow {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "megaphone":
      return <Megaphone {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

export function ServiceCard({
  service,
  ctaLabel = "Discuss this service",
  showIdealCustomer = false,
}: {
  service: ServiceWithPackages;
  ctaLabel?: string;
  showIdealCustomer?: boolean;
}) {
  const primaryPackage = service.packages[0];
  const priceDisplay = primaryPackage ? formatPackagePrice(primaryPackage) : null;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C7F36B]">
            <ServiceIcon icon={service.icon} />
          </span>
          {priceDisplay && <Badge tone="neutral">{priceDisplay.label}</Badge>}
        </div>

        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#0D1728]">
            <Link href={`/services/${service.slug}`} className="hover:underline">
              {service.name}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
            {service.short_summary}
          </p>
        </div>

        {showIdealCustomer && service.ideal_customer && (
          <div className="rounded-xl bg-[#F7F8F3] p-3.5 text-xs leading-relaxed text-[#4A5568]">
            <strong className="font-semibold text-[#0D1728]">Best for: </strong>
            {service.ideal_customer}
          </div>
        )}

        {service.target_outcomes.length > 0 && (
          <ul className="space-y-1.5 border-t border-[#ECEEE6] pt-4 text-sm text-[#0D1728]">
            {service.target_outcomes.slice(0, 3).map((outcome) => (
              <li key={outcome} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D1728]"
                  aria-hidden="true"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEE6] pt-4">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D1728] hover:underline"
        >
          Learn more
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Button
          href={buildBookingHref({ service: service.slug, sourceSection: "service_card" })}
          size="sm"
          variant="secondary"
          analyticsEvent={{
            label: ctaLabel,
            service: service.slug,
            section: "service_card",
          }}
        >
          {ctaLabel}
        </Button>
      </div>
    </article>
  );
}
