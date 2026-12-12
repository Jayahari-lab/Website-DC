import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  getPublishedCaseStudyBySlug,
  getPublishedServices,
  getPublishedTestimonials,
  getSlugRedirect,
} from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case study not found" };
  }
  return {
    title: study.seo_title || study.title,
    description: study.seo_description || study.summary,
    alternates: { canonical: `/work/${study.slug}` },
  };
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);

  if (!study) {
    const redirected = await getSlugRedirect("case_study", slug);
    if (redirected) {
      permanentRedirect(`/work/${redirected}`);
    }
    notFound();
  }

  const [services, testimonials] = await Promise.all([
    getPublishedServices(),
    getPublishedTestimonials(),
  ]);

  const usedServices = services.filter((s) => study.service_ids.includes(s.id));
  const linkedTestimonial = study.testimonial_id
    ? testimonials.find((t) => t.id === study.testimonial_id) ?? null
    : null;

  return (
    <article className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-20">
      <header className="space-y-4">
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A5568] hover:text-[#0D1728]"
        >
          ← Back to work
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          {study.is_sample_project && <Badge tone="warning">Sample project</Badge>}
          {study.industry && <Badge tone="neutral">{study.industry}</Badge>}
          {usedServices.map((s) => (
            <Badge key={s.id} tone="neutral">
              {s.name}
            </Badge>
          ))}
        </div>

        <p className="text-sm font-medium text-[#4A5568]">
          {study.is_anonymized ? "Confidential client" : study.client_display_name}
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          {study.title}
        </h1>
        <p className="text-lg leading-relaxed text-[#4A5568]">{study.summary}</p>
      </header>

      {study.results.length > 0 && (
        <section className="rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-lg font-bold text-[#0D1728]">Verified outcomes</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {study.results.map((r) => (
              <div key={r.label} className="rounded-xl bg-[#F7F8F3] p-4">
                <p className="text-xs text-[#4A5568]">{r.label}</p>
                <p className="mt-1 text-2xl font-bold text-[#0D1728]">{r.value}</p>
                {r.context && (
                  <p className="mt-1 text-xs text-[#4A5568]">{r.context}</p>
                )}
              </div>
            ))}
          </div>
          {study.results_context && (
            <p className="mt-4 text-xs text-[#4A5568]">
              Measurement context: {study.results_context}
            </p>
          )}
        </section>
      )}

      <div className="space-y-8 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10">
        {study.challenge && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0D1728]">
              Challenge &amp; starting conditions
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {study.challenge}
            </p>
          </section>
        )}

        {study.constraints && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0D1728]">Constraints</h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {study.constraints}
            </p>
          </section>
        )}

        {study.strategy && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0D1728]">
              Strategy &amp; rationale
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {study.strategy}
            </p>
          </section>
        )}

        {study.solution && (
          <section className="space-y-2">
            <h2 className="text-xl font-bold text-[#0D1728]">Solution delivered</h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              {study.solution}
            </p>
          </section>
        )}
      </div>

      {linkedTestimonial && (
        <blockquote className="rounded-3xl border border-[#DDE1D5] bg-[#ECEEE6] p-8">
          <p className="text-lg leading-relaxed text-[#0D1728]">
            &ldquo;{linkedTestimonial.quote}&rdquo;
          </p>
          <footer className="mt-4 text-sm font-semibold text-[#4A5568]">
            {linkedTestimonial.person_display_name}
            {linkedTestimonial.role_company
              ? ` · ${linkedTestimonial.role_company}`
              : ""}
          </footer>
        </blockquote>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DDE1D5] bg-white p-6">
        <div>
          <p className="font-semibold text-[#0D1728]">
            Want to build a similar solution?
          </p>
          <p className="text-sm text-[#4A5568]">
            Request a consultation to discuss your goals and constraints.
          </p>
        </div>
        <Button
          href={`/book${usedServices[0] ? `?service=${usedServices[0].slug}` : ""}`}
          variant="primary"
        >
          Build a similar solution
        </Button>
      </div>

      <FinalCta serviceSlug={usedServices[0]?.slug} />
    </article>
  );
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-14 text-sm text-[#4A5568] sm:px-6 sm:py-20">
          Loading case study…
        </div>
      }
    >
      <CaseStudyDetailContent params={params} />
    </Suspense>
  );
}
