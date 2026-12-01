"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import type { CaseStudy, ServiceWithPackages } from "@/lib/types";

export function WorkFilterGrid({
  studies,
  services,
}: {
  studies: CaseStudy[];
  services: ServiceWithPackages[];
}) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("all");
  const [selectedIndustry, setSelectedIndustry] = useState<string>("all");

  // Only show filters that actually have matching studies (no dead filter combinations)
  const availableServices = services.filter((svc) =>
    studies.some((st) => st.service_ids.includes(svc.id))
  );

  const studiesAfterService =
    selectedServiceId === "all"
      ? studies
      : studies.filter((st) => st.service_ids.includes(selectedServiceId));

  const availableIndustries = Array.from(
    new Set(
      studiesAfterService
        .map((st) => st.industry.trim())
        .filter((ind) => ind.length > 0)
    )
  );

  const filteredStudies =
    selectedIndustry === "all"
      ? studiesAfterService
      : studiesAfterService.filter((st) => st.industry === selectedIndustry);

  return (
    <div className="space-y-8">
      {(availableServices.length > 1 || availableIndustries.length > 1) && (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#DDE1D5] bg-white p-4">
          {availableServices.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                Service:
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedServiceId("all");
                  setSelectedIndustry("all");
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer border ${
                  selectedServiceId === "all"
                    ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                    : "bg-[#F7F8F3] text-[#0D1728] border-[#DDE1D5]"
                }`}
              >
                All
              </button>
              {availableServices.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setSelectedServiceId(svc.id);
                    setSelectedIndustry("all");
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer border ${
                    selectedServiceId === svc.id
                      ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                      : "bg-[#F7F8F3] text-[#0D1728] border-[#DDE1D5]"
                  }`}
                >
                  {svc.name}
                </button>
              ))}
            </div>
          )}

          {availableIndustries.length > 1 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                Industry:
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndustry("all")}
                className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer border ${
                  selectedIndustry === "all"
                    ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                    : "bg-[#F7F8F3] text-[#0D1728] border-[#DDE1D5]"
                }`}
              >
                All
              </button>
              {availableIndustries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setSelectedIndustry(ind)}
                  className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer border ${
                    selectedIndustry === ind
                      ? "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]"
                      : "bg-[#F7F8F3] text-[#0D1728] border-[#DDE1D5]"
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        {filteredStudies.map((study) => {
          const headlineResult = study.results[0];
          return (
            <article
              key={study.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DDE1D5] bg-white p-6"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {study.is_sample_project && (
                    <Badge tone="warning">Sample project</Badge>
                  )}
                  {study.industry && <Badge tone="neutral">{study.industry}</Badge>}
                </div>
                <p className="text-xs font-medium text-[#4A5568]">
                  {study.is_anonymized
                    ? "Confidential client"
                    : study.client_display_name}
                </p>
                <h2 className="text-xl font-bold text-[#0D1728]">
                  <Link href={`/work/${study.slug}`} className="hover:underline">
                    {study.title}
                  </Link>
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  {study.summary}
                </p>
                {headlineResult && (
                  <div className="rounded-xl bg-[#F7F8F3] p-3.5">
                    <p className="text-xs text-[#4A5568]">{headlineResult.label}</p>
                    <p className="text-lg font-bold text-[#0D1728]">
                      {headlineResult.value}
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-[#ECEEE6] pt-4">
                <Link
                  href={`/work/${study.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D1728] hover:underline"
                >
                  View case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
