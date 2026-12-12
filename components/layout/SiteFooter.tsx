import { cacheLife } from "next/cache";
import Link from "next/link";
import { ConsentManager } from "@/components/consent/ConsentManager";
import { Button } from "@/components/ui/Button";
import type { SiteSettings } from "@/lib/types";

async function getCurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function SiteFooter({
  settings,
  analyticsEnabled,
}: {
  settings: SiteSettings;
  analyticsEnabled: boolean;
}) {
  const currentYear = await getCurrentYear();
  const hasLiveCalendar = Boolean(settings.booking_url);
  const consultationLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";
  const socialEntries = Object.entries(settings.social_links || {}).filter(
    ([, url]) => typeof url === "string" && url.trim().length > 0
  );

  return (
    <footer
      data-surface="ink"
      className="mt-auto border-t border-[#1E2E47] bg-[#0D1728] text-[#F7F8F3]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C7F36B] text-xs font-bold text-[#0D1728]"
                aria-hidden="true"
              >
                DC
              </span>
              <span>{settings.business_name}</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B8C2D1]">
              Websites, CRM automation, and Meta Ads for local service businesses—built
              to help customers find you, get in touch, and hear back faster.
            </p>
            <div className="pt-1">
              <Button
                href="/contact"
                variant="primary"
                size="sm"
                analyticsEvent={{ label: "Start a conversation", section: "footer" }}
              >
                Start a conversation
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B8C2D1]">
                Services
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link href="/services" className="hover:text-[#C7F36B]">
                    All services
                  </Link>
                </li>
                <li>
                  <Link href="/services/ai-automation" className="hover:text-[#C7F36B]">
                    CRM &amp; AI automation
                  </Link>
                </li>
                <li>
                  <Link href="/services/websites" className="hover:text-[#C7F36B]">
                    Websites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/paid-advertising"
                    className="hover:text-[#C7F36B]"
                  >
                    Meta Ads
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B8C2D1]">
                Company
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link href="/work" className="hover:text-[#C7F36B]">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-[#C7F36B]">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-[#C7F36B]">
                    Process
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#C7F36B]">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-[#C7F36B]">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-[#B8C2D1]">
                Connect &amp; Legal
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <Link href="/book" className="hover:text-[#C7F36B]">
                    {consultationLabel}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#C7F36B]">
                    Contact
                  </Link>
                </li>
                {settings.contact_email && (
                  <li>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="hover:text-[#C7F36B]"
                    >
                      {settings.contact_email}
                    </a>
                  </li>
                )}
                {settings.contact_phone && (
                  <li>
                    <a
                      href={`tel:${settings.contact_phone}`}
                      className="hover:text-[#C7F36B]"
                    >
                      {settings.contact_phone}
                    </a>
                  </li>
                )}
                {settings.location_label && (
                  <li className="text-[#B8C2D1]">{settings.location_label}</li>
                )}
                {socialEntries.map(([name, url]) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="capitalize hover:text-[#C7F36B]"
                    >
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#1E2E47] pt-6 text-xs text-[#B8C2D1] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {settings.business_name}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy" className="hover:text-[#F7F8F3]">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-[#F7F8F3]">
              Terms
            </Link>
            <Link href="/cookies" className="hover:text-[#F7F8F3]">
              Cookie policy
            </Link>
            <ConsentManager analyticsEnabled={analyticsEnabled} />
          </div>
        </div>
      </div>
    </footer>
  );
}
