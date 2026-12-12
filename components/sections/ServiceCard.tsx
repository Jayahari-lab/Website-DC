import { ArrowRight, Globe, Megaphone, Sparkles, Workflow } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { buildBookingHref } from "@/lib/attribution";
import type { ServiceWithPackages } from "@/lib/types";

const CONCRETE_EXAMPLES: Record<
  string,
  { displayName: string; example: string; leadOwner: string }
> = {
  websites: {
    displayName: "Websites",
    example:
      "A customer opens your site on their phone, sees your service area clearly, and requests a quote in under 30 seconds.",
    leadOwner: "Led by Jaya",
  },
  "ai-automation": {
    displayName: "CRM & AI Automation",
    example:
      "A new web inquiry automatically logs in your CRM, creates a follow-up task, and drafts a reply for your team to approve.",
    leadOwner: "Led by Jaya",
  },
  "paid-advertising": {
    displayName: "Meta Ads",
    example:
      "A local prospect sees a Meta Ad tied to one measurable offer and lands on a matching quote page with tracked leads.",
    leadOwner: "Led by Christian",
  },
};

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
  ctaLabel = "Request a consultation",
  showIdealCustomer = false,
}: {
  service: ServiceWithPackages;
  ctaLabel?: string;
  showIdealCustomer?: boolean;
}) {
  const meta = CONCRETE_EXAMPLES[service.slug];
  const displayTitle = meta?.displayName ?? service.name;

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6 shadow-xs transition-shadow hover:shadow-md">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE1D5] bg-[#F7F8F3]">
            <ServiceIcon icon={service.icon} />
          </span>
          {meta?.leadOwner && (
            <span className="text-xs font-medium text-[#4A5568]">
              {meta.leadOwner}
            </span>
          )}
        </div>

        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#0D1728]">
            <Link href={`/services/${service.slug}`} className="hover:underline">
              {displayTitle}
            </Link>
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
            {service.short_summary}
          </p>
        </div>

        {meta?.example && (
          <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-3.5 text-xs leading-relaxed text-[#0D1728]">
            <strong className="font-semibold">In practice: </strong>
            {meta.example}
          </div>
        )}

        {showIdealCustomer && service.ideal_customer && (
          <p className="text-xs leading-relaxed text-[#4A5568]">
            <strong className="font-semibold text-[#0D1728]">Best fit: </strong>
            {service.ideal_customer}
          </p>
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
          Service details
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
