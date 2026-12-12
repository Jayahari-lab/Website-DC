import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { getPublishedFaqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about DC Growth services, pricing, timelines, ownership, and data handling.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await getPublishedFaqs();

  return (
    <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          FAQ
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Answers to common questions
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Filter by topic to learn how we scope projects, keep CRM automation
          human-reviewed, separate Meta ad spend from fees, and protect your data.
        </p>
      </header>

      <FaqAccordion items={faqs} allowCategoryFilter />

      <FinalCta />
    </div>
  );
}
