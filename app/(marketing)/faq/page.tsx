import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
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
      <header className="space-y-4">
        <Badge tone="lime">FAQ</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Answers to common questions
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Filter by topic to learn how we scope projects, handle AI safety, manage
          ad spend, and protect your data.
        </p>
      </header>

      <FaqAccordion items={faqs} allowCategoryFilter />

      <FinalCta />
    </div>
  );
}
