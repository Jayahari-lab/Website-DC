import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { getSiteSettings } from "@/lib/content";
import { isPreviewMode } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a general enquiry, partnership message, or support request to DC Growth.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          Contact
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Start a conversation
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Have a question, partnership idea, or existing client request? Send us a
          note below. {settings.response_time_wording}
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 text-sm text-[#4A5568]">
            Loading contact form…
          </div>
        }
      >
        <ContactForm
          policyVersion={settings.privacy_policy_version}
          previewMode={isPreviewMode()}
        />
      </Suspense>
    </div>
  );
}
