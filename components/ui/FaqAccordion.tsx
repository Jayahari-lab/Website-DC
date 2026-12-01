"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({
  items,
  allowCategoryFilter = false,
}: {
  items: FaqItem[];
  allowCategoryFilter?: boolean;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = Array.from(new Set(items.map((i) => i.category)));
  const visibleItems =
    allowCategoryFilter && selectedCategory !== "All"
      ? items.filter((i) => i.category === selectedCategory)
      : items;

  return (
    <div className="space-y-6">
      {allowCategoryFilter && categories.length > 1 && (
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter questions by category"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer border ${
              selectedCategory === "All"
                ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                : "bg-white text-[#0D1728] border-[#DDE1D5] hover:bg-[#ECEEE6]"
            }`}
          >
            All ({items.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer border ${
                selectedCategory === cat
                  ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                  : "bg-white text-[#0D1728] border-[#DDE1D5] hover:bg-[#ECEEE6]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-[#DDE1D5] rounded-2xl border border-[#DDE1D5] bg-white">
        {visibleItems.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `faq-panel-${item.id}`;
          const buttonId = `faq-button-${item.id}`;

          return (
            <div key={item.id} className="px-5 py-4 sm:px-6 sm:py-5">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-start justify-between gap-4 text-left font-semibold text-[#0D1728] hover:text-[#1E3354] cursor-pointer"
                >
                  <span className="text-base leading-snug">{item.question}</span>
                  <ChevronDown
                    className={`mt-0.5 h-5 w-5 shrink-0 text-[#4A5568] transition-transform duration-150 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                hidden={!isOpen}
                className="mt-3 text-sm leading-relaxed text-[#4A5568]"
              >
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
