import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getAppEnvironment, getSiteUrl } from "@/lib/env";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = getSiteUrl();
const isProd = getAppEnvironment() === "production";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DC Growth | Websites, CRM Automation & Meta Ads",
    template: "%s | DC Growth",
  },
  description:
    "Websites, CRM automation, and Meta Ads for local service businesses. We help customers find you, get in touch, and hear back faster.",
  robots: isProd
    ? { index: true, follow: true }
    : { index: false, follow: false },
  openGraph: {
    type: "website",
    siteName: "DC Growth",
    title: "DC Growth | Websites, CRM Automation & Meta Ads",
    description:
      "Websites, CRM automation, and Meta Ads for local service businesses.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F8F3] text-[#0D1728]">
        {children}
      </body>
    </html>
  );
}
