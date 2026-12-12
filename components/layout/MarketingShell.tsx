import type { ReactNode } from "react";
import { PreviewBanner } from "@/components/layout/PreviewBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteSettings } from "@/lib/content";
import { isAnalyticsEnabled, isPreviewMode } from "@/lib/env";

export async function MarketingShell({ children }: { children: ReactNode }) {
  const settings = await getSiteSettings();
  const preview = isPreviewMode();
  const analyticsEnabled = isAnalyticsEnabled() && settings.analytics_enabled;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F8F3] text-[#0D1728]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#C7F36B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0D1728]"
      >
        Skip to main content
      </a>
      <PreviewBanner visible={preview} />
      <SiteHeader
        businessName={settings.business_name}
        hasLiveCalendar={Boolean(settings.booking_url)}
      />
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} analyticsEnabled={analyticsEnabled} />
    </div>
  );
}
