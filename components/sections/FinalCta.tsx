import { Button } from "@/components/ui/Button";
import { getSiteSettings } from "@/lib/content";

export async function FinalCta({
  title = "Want customers to find you and hear back faster?",
  description = "Tell us what is slowing leads down—we will reply within one business day with a practical recommendation and open call times.",
  serviceSlug,
}: {
  title?: string;
  description?: string;
  serviceSlug?: string;
}) {
  const settings = await getSiteSettings();
  const hasLiveCalendar = Boolean(settings.booking_url);
  const primaryLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";
  const bookHref = serviceSlug ? `/book?service=${serviceSlug}` : "/book";

  return (
    <section
      data-surface="ink"
      className="rounded-3xl bg-[#0D1728] px-6 py-12 text-[#F7F8F3] sm:px-12 sm:py-16"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-3">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
          <p className="text-sm leading-relaxed text-[#B8C2D1] sm:text-base">
            {description}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button
            href={bookHref}
            variant="primary"
            size="lg"
            analyticsEvent={{
              label: primaryLabel,
              section: "final_cta",
              service: serviceSlug ?? null,
            }}
          >
            {primaryLabel}
          </Button>
          <Button
            href="/work#demo"
            variant="outline"
            size="lg"
            className="border-[#334155] text-[#F7F8F3] hover:bg-white/10"
            analyticsEvent={{
              label: "See a demo",
              section: "final_cta",
            }}
          >
            See a demo
          </Button>
        </div>
      </div>
    </section>
  );
}
