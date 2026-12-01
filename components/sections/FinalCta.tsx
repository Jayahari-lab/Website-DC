import { Button } from "@/components/ui/Button";

export function FinalCta({
  title = "Ready to remove bottlenecks and build predictable growth?",
  description = "Book a consultation to review your website, workflows, or acquisition channels and get a practical recommendation.",
  serviceSlug,
}: {
  title?: string;
  description?: string;
  serviceSlug?: string;
}) {
  const bookHref = serviceSlug ? `/book?service=${serviceSlug}` : "/book";

  return (
    <section
      data-surface="ink"
      className="rounded-3xl bg-[#0D1728] px-6 py-12 text-[#F7F8F3] sm:px-12 sm:py-16"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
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
              label: "Book a consultation",
              section: "final_cta",
              service: serviceSlug ?? null,
            }}
          >
            Book a consultation
          </Button>
          <Button
            href="/contact"
            variant="outline"
            size="lg"
            className="border-[#334155] text-[#F7F8F3] hover:bg-white/10"
            analyticsEvent={{
              label: "Send an enquiry",
              section: "final_cta",
            }}
          >
            Send an enquiry
          </Button>
        </div>
      </div>
    </section>
  );
}
