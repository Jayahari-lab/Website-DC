import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "How We Work",
  description:
    "Explore DC Growth's 7-stage delivery process: client inputs, deliverables, decision points, and communication cadence.",
  alternates: { canonical: "/process" },
};

const STAGES = [
  {
    number: "01",
    title: "Fit & discovery",
    clientInput: "Business goals, current website/tools, and primary bottleneck",
    dcOutput: "Initial fit assessment and recommended starting priority",
    decisionPoint: "Confirm mutual fit and whether to proceed to audit/scoping",
    communication: "Live consultation call plus written summary",
  },
  {
    number: "02",
    title: "Audit & research",
    clientInput: "Read-only access to analytics, ad accounts, or workflow docs",
    dcOutput: "Findings brief covering quick wins, dependencies, and risks",
    decisionPoint: "Align on the problems worth solving first",
    communication: "Async Loom/written walkthrough",
  },
  {
    number: "03",
    title: "Scope & proposal",
    clientInput: "Budget/timeline preferences and stakeholder sign-off",
    dcOutput: "Clear scope, inclusions/exclusions, milestones, and pricing",
    decisionPoint: "Approve scope and kickoff schedule",
    communication: "Written proposal and milestone plan",
  },
  {
    number: "04",
    title: "Strategy & production",
    clientInput: "Brand assets, subject-matter input, and timely feedback",
    dcOutput: "Copy architecture, UI design, workflows, or campaign setup",
    decisionPoint: "Milestone sign-offs before build/launch transitions",
    communication: "Structured weekly updates and preview links",
  },
  {
    number: "05",
    title: "Review & quality assurance",
    clientInput: "Final content review and edge-case testing",
    dcOutput: "Accessibility, mobile, tracking, and error-handling verification",
    decisionPoint: "Go-live readiness approval",
    communication: "Pre-launch QA checklist review",
  },
  {
    number: "06",
    title: "Launch or activation",
    clientInput: "DNS/account confirmations when needed",
    dcOutput: "Controlled production release, monitoring, and team handoff",
    decisionPoint: "Confirm live forms, bookings, and tracking events",
    communication: "Launch confirmation & documentation",
  },
  {
    number: "07",
    title: "Measurement & iteration",
    clientInput: "Lead quality feedback from your sales/ops team",
    dcOutput: "Plain-language performance review and prioritized next steps",
    decisionPoint: "Continue optimization, expand scope, or close cleanly",
    communication: "Scheduled review cadence",
  },
];

export default function ProcessPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          How we work
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          A clear, milestone-driven process with zero guesswork.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          Every stage defines what we need from you, what DC Growth delivers, and
          when you review and approve before moving forward.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button href="/book" variant="primary" size="lg">
            Request a consultation
          </Button>
          <Button href="/work#demo" variant="secondary" size="lg">
            See a demo
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        {STAGES.map((stage) => (
          <article
            key={stage.number}
            className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-1 lg:w-64 lg:shrink-0">
                <span className="font-mono text-xs font-semibold text-[#4A5568]">
                  STAGE {stage.number}
                </span>
                <h2 className="text-xl font-bold text-[#0D1728]">{stage.title}</h2>
              </div>

              <div className="grid flex-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-[#F7F8F3] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    Your input
                  </p>
                  <p className="mt-1.5 text-sm text-[#0D1728]">{stage.clientInput}</p>
                </div>
                <div className="rounded-xl bg-[#F7F8F3] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    DC Growth output
                  </p>
                  <p className="mt-1.5 text-sm text-[#0D1728]">{stage.dcOutput}</p>
                </div>
                <div className="rounded-xl bg-[#F7F8F3] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    Decision point
                  </p>
                  <p className="mt-1.5 text-sm text-[#0D1728]">
                    {stage.decisionPoint}
                  </p>
                </div>
                <div className="rounded-xl bg-[#F7F8F3] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                    Communication
                  </p>
                  <p className="mt-1.5 text-sm text-[#0D1728]">
                    {stage.communication}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <FinalCta />
    </div>
  );
}
