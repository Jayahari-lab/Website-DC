import { MarketingShell } from "@/components/layout/MarketingShell";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <MarketingShell>
      <div className="mx-auto flex max-w-2xl flex-col items-start space-y-6 px-4 py-20 sm:px-6 sm:py-28">
        <Badge tone="neutral">404 · Page not found</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568]">
          The link may have moved or the page is not currently published. Use one of
          the paths below to continue.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/services" variant="primary" size="md">
            Explore services
          </Button>
          <Button href="/work" variant="secondary" size="md">
            View work
          </Button>
          <Button href="/book" variant="ink" size="md">
            Request a consultation
          </Button>
        </div>
      </div>
    </MarketingShell>
  );
}
