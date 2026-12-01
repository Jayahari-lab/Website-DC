import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { getSiteSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How DC Growth separates strictly necessary storage from optional analytics cookies.",
  alternates: { canonical: "/cookies" },
};

export default async function CookiesPage() {
  const settings = await getSiteSettings();

  return (
    <article className="mx-auto max-w-3xl space-y-8 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-3">
        <Badge tone="warning">
          Draft policy · Version {settings.cookie_policy_version}
        </Badge>
        <h1 className="text-3xl font-bold tracking-tight text-[#0D1728] sm:text-4xl">
          Cookie Policy
        </h1>
        <p className="text-sm text-[#4A5568]">
          Information about essential browser storage and optional analytics on{" "}
          {settings.business_name}.
        </p>
      </header>

      <div className="space-y-6 rounded-2xl border border-[#DDE1D5] bg-white p-6 text-sm leading-relaxed text-[#4A5568] sm:p-8">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            1. Strictly necessary cookies &amp; storage
          </h2>
          <p>
            Essential cookies and local storage are used solely for security, form
            submission integrity, staff authentication (on admin routes), and
            remembering your cookie consent preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#0D1728]">
            2. Optional analytics
          </h2>
          <p>
            Optional analytics are disabled by default until configured by the site
            owner and explicitly accepted by you via the Cookie preferences control
            in the footer. When enabled, funnel events never include personal data
            such as names, emails, or free-text messages.
          </p>
        </section>
      </div>
    </article>
  );
}
