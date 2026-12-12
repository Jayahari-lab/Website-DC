"use client";

import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Database,
  Menu,
  MessageSquare,
  Smartphone,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const MOBILE_FLOW_STEPS = [
  {
    id: "header",
    step: "01",
    label: "Compact mobile header",
    annotationTitle: "Fits 320px–390px without overflow",
    annotationBody:
      "One wordmark, one compact consultation button, and a keyboard-accessible menu—so mobile visitors never have to pinch-zoom or hunt for navigation.",
  },
  {
    id: "prefill",
    step: "02",
    label: "Prefilled 3-field request",
    annotationTitle: "Name, email, and problem first",
    annotationBody:
      "Tapping a service card preselects that service automatically. Optional fields (website URL, company, budget, timeline) stay collapsed until needed.",
  },
  {
    id: "confirm",
    step: "03",
    label: "Reference & next step",
    annotationTitle: "Clear expectation, zero dead ends",
    annotationBody:
      "Every submission returns a reference ID, preserves entries if a network error occurs, and tells the owner exactly when Jaya or Christian will reply.",
  },
] as const;

interface DemoScenario {
  id: string;
  label: string;
  business: string;
  channel: string;
  customerName: string;
  customerEmail: string;
  problem: string;
  serviceTag: string;
  crmRef: string;
  assignedTo: string;
  dueLabel: string;
  draftReply: string;
}

const DEMO_SCENARIOS: DemoScenario[] = [
  {
    id: "hvac",
    label: "Meta Ad offer (HVAC)",
    business: "Harbor Air & Heating (fictional)",
    channel: "Meta Ads · Spring AC Tune-Up Offer",
    customerName: "Jordan Alvarez",
    customerEmail: "jordan.alvarez@example.com",
    problem:
      "Upstairs unit is blowing warm air. Looking for the spring tune-up & diagnostic quote this Thursday.",
    serviceTag: "AC Repair & Tune-Up",
    crmRef: "CRM-4082",
    assignedTo: "Dispatch Desk",
    dueLabel: "Follow up within 15 min",
    draftReply:
      "Hi Jordan — thanks for requesting the spring AC tune-up quote with Harbor Air. We have Thursday openings at 9:30 AM and 1:00 PM. Which works better?",
  },
  {
    id: "plumbing",
    label: "Mobile quote (Plumbing)",
    business: "Northside Plumbing Co. (fictional)",
    channel: "Mobile Website · Quote Form",
    customerName: "Samira Patel",
    customerEmail: "samira.patel@example.com",
    problem:
      "Water heater is leaking near the shutoff valve in our basement. Can someone give an estimate today?",
    serviceTag: "Water Heater Service",
    crmRef: "CRM-4083",
    assignedTo: "On-Call Estimator",
    dueLabel: "Priority · Call back in 10 min",
    draftReply:
      "Hi Samira — we received your note about the leaking water heater valve. An estimator can stop by between 2:00 and 4:00 PM today. Would you like us to hold that window?",
  },
  {
    id: "roofing",
    label: "Inspection lead (Roofing)",
    business: "Cedar Ridge Roofing (fictional)",
    channel: "Meta Ads · Free Storm Check",
    customerName: "Derek Hollis",
    customerEmail: "derek.hollis@example.com",
    problem:
      "Lost several shingles along the back ridge after Tuesday's windstorm. Need an inspection quote.",
    serviceTag: "Storm Inspection",
    crmRef: "CRM-4084",
    assignedTo: "Field Sales",
    dueLabel: "Follow up within 30 min",
    draftReply:
      "Hi Derek — thanks for reaching out to Cedar Ridge Roofing. We can inspect the ridge shingles tomorrow morning at 10:00 AM and share photos plus a written estimate.",
  },
];

export function HeroVisualAnchor() {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const sample = DEMO_SCENARIOS[0];

  return (
    <div className="rounded-2xl border border-[#243652] bg-[#152238] p-5 text-[#F7F8F3] shadow-lg sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243652] pb-3.5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B8C2D1]">
            Working example
          </p>
          <p className="text-sm font-semibold text-[#F7F8F3]">
            Mobile quote → CRM follow-up task
          </p>
        </div>
        <span className="rounded-full border border-[#334155] bg-[#0D1728] px-2.5 py-0.5 text-[11px] font-medium text-[#B8C2D1]">
          Demo · Fictional data
        </span>
      </div>

      {/* Stage selector */}
      <div
        role="tablist"
        aria-label="Workflow preview stages"
        className="mt-4 grid grid-cols-3 gap-1.5 rounded-xl bg-[#0D1728] p-1"
      >
        {[
          { idx: 0 as const, label: "1. Inquiry" },
          { idx: 1 as const, label: "2. CRM Task" },
          { idx: 2 as const, label: "3. Fast Reply" },
        ].map((tab) => (
          <button
            key={tab.idx}
            type="button"
            role="tab"
            aria-selected={stage === tab.idx}
            onClick={() => setStage(tab.idx)}
            className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
              stage === tab.idx
                ? "bg-[#F7F8F3] text-[#0D1728]"
                : "text-[#B8C2D1] hover:text-[#F7F8F3]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Stage content */}
      <div className="mt-4 min-h-[188px] rounded-xl border border-[#243652] bg-[#0D1728] p-4 text-sm">
        {stage === 0 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#B8C2D1]">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                {sample.channel}
              </span>
              <span>3 fields</span>
            </div>
            <p className="font-semibold text-[#F7F8F3]">{sample.customerName}</p>
            <p className="rounded-lg border border-[#1E2E47] bg-[#152238] p-3 text-xs leading-relaxed text-[#E2E8F0]">
              &ldquo;{sample.problem}&rdquo;
            </p>
            <p className="text-xs text-[#B8C2D1]">
              Submitted from a 390px mobile screen in under 30 seconds.
            </p>
          </div>
        )}

        {stage === 1 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#B8C2D1]">
              <span className="inline-flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                CRM record created automatically
              </span>
              <code className="font-mono text-[#C7F36B]">{sample.crmRef}</code>
            </div>
            <dl className="grid grid-cols-2 gap-2 rounded-lg border border-[#1E2E47] bg-[#152238] p-3 text-xs">
              <div>
                <dt className="text-[#B8C2D1]">Service</dt>
                <dd className="font-semibold text-[#F7F8F3]">{sample.serviceTag}</dd>
              </div>
              <div>
                <dt className="text-[#B8C2D1]">Source</dt>
                <dd className="font-semibold text-[#F7F8F3]">Meta Ads</dd>
              </div>
              <div>
                <dt className="text-[#B8C2D1]">Assigned</dt>
                <dd className="font-semibold text-[#F7F8F3]">{sample.assignedTo}</dd>
              </div>
              <div>
                <dt className="text-[#B8C2D1]">Task</dt>
                <dd className="font-semibold text-[#C7F36B]">{sample.dueLabel}</dd>
              </div>
            </dl>
            <p className="text-xs text-[#B8C2D1]">
              Zero manual copy-pasting from inbox to spreadsheet.
            </p>
          </div>
        )}

        {stage === 2 && (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#B8C2D1]">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Owner approval required
              </span>
              <span className="text-[#C7F36B]">Draft ready</span>
            </div>
            <p className="rounded-lg border border-[#1E2E47] bg-[#152238] p-3 text-xs leading-relaxed text-[#E2E8F0]">
              {sample.draftReply}
            </p>
            <p className="text-xs text-[#B8C2D1]">
              Your team reviews and sends in one click—fast response without unreviewed AI messages.
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-xs">
        <button
          type="button"
          onClick={() => setStage((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
          className="font-semibold text-[#F7F8F3] underline underline-offset-4 hover:text-[#C7F36B] cursor-pointer"
        >
          Next step →
        </button>
        <Link
          href="/work#demo"
          className="inline-flex items-center gap-1 font-semibold text-[#B8C2D1] hover:text-[#F7F8F3]"
        >
          Full interactive demo
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export function MobileFlowArtifact() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = MOBILE_FLOW_STEPS[activeIndex];

  return (
    <section
      id="own-project"
      className="rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="ink">Team&apos;s own project</Badge>
        <Badge tone="neutral">DC Growth website · Mobile contact flow</Badge>
      </div>

      <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="space-y-5 lg:col-span-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
              Annotated mobile quote &amp; consultation flow
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
              Built and maintained by Jaya &amp; Christian as DC Growth&apos;s own site.
              Click each step to see how we keep a 375px phone screen clear, fast, and
              ready to convert local visitors.
            </p>
          </div>

          <div className="space-y-2.5">
            {MOBILE_FLOW_STEPS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={selected}
                  className={`w-full rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    selected
                      ? "border-[#0D1728] bg-[#F7F8F3]"
                      : "border-[#DDE1D5] bg-white hover:bg-[#F7F8F3]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#4A5568]">
                      STEP {item.step} · {item.label}
                    </span>
                    {selected && (
                      <span className="text-xs font-semibold text-[#0D1728]">
                        Viewing
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-[#0D1728]">
                    {item.annotationTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">
                    {item.annotationBody}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button href="/book?service=websites" variant="primary" size="md">
              Try the live prefilled flow
            </Button>
            <Link
              href="/services/websites"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D1728] hover:underline"
            >
              Website service details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Annotated phone mockup showing the actual fixed 375px layout */}
        <div className="flex justify-center lg:col-span-6">
          <div className="w-full max-w-[340px] rounded-[2rem] border-4 border-[#0D1728] bg-[#F7F8F3] p-3 shadow-md">
            <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-mono text-[#4A5568]">
              <span>375 px mobile viewport</span>
              <span>Step {activeStep.step}/03</span>
            </div>

            {/* Actual compact header preview */}
            <div
              className={`flex items-center justify-between gap-2 rounded-xl border bg-[#F7F8F3] px-2.5 py-2 ${
                activeIndex === 0
                  ? "border-[#0D1728] ring-2 ring-[#C7F36B]"
                  : "border-[#DDE1D5]"
              }`}
            >
              <span className="flex items-center gap-1.5 text-xs font-bold text-[#0D1728]">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#0D1728] text-[9px] font-bold text-[#C7F36B]">
                  DC
                </span>
                DC Growth
              </span>
              <span className="flex items-center gap-1.5">
                <span className="rounded-md bg-[#C7F36B] px-2 py-1 text-[10px] font-semibold text-[#0D1728]">
                  Request call
                </span>
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#DDE1D5] bg-white text-[#0D1728]">
                  <Menu className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </div>

            {/* Body preview per step */}
            <div className="mt-3 rounded-2xl border border-[#DDE1D5] bg-white p-4 text-xs">
              {activeIndex === 0 && (
                <div className="space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#4A5568]">
                    Services
                  </p>
                  <p className="text-base font-bold leading-snug text-[#0D1728]">
                    Websites, automation, and ads for local service businesses.
                  </p>
                  <p className="leading-relaxed text-[#4A5568]">
                    We help customers find you, get in touch, and hear back faster.
                  </p>
                  <div className="flex items-center gap-2 pt-1">
                    <span className="rounded-lg bg-[#C7F36B] px-3 py-1.5 font-semibold text-[#0D1728]">
                      Request a consultation
                    </span>
                    <span className="font-semibold text-[#0D1728] underline">
                      See a demo
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#ECEEE6] p-2.5 text-[11px] text-[#0D1728]">
                    <strong>Checked:</strong> Single compact CTA + visible menu button;
                    page width equals viewport width at 320, 375, 390, and 430 px.
                  </div>
                </div>
              )}

              {activeIndex === 1 && (
                <div className="space-y-2.5">
                  <p className="text-sm font-bold text-[#0D1728]">
                    Request a consultation
                  </p>
                  <div className="space-y-2">
                    <div className="rounded-lg border border-[#C2C8B8] px-2.5 py-1.5 text-[#0D1728]">
                      <span className="block text-[10px] text-[#4A5568]">Your name *</span>
                      Alex Rivera
                    </div>
                    <div className="rounded-lg border border-[#C2C8B8] px-2.5 py-1.5 text-[#0D1728]">
                      <span className="block text-[10px] text-[#4A5568]">Email *</span>
                      alex@riveraservice.com
                    </div>
                    <div className="rounded-lg border border-[#C2C8B8] px-2.5 py-1.5 text-[#0D1728]">
                      <span className="block text-[10px] text-[#4A5568]">
                        What problem are you solving? *
                      </span>
                      Mobile quote form is hard to use on phones.
                    </div>
                    <div className="rounded-lg border border-[#0D1728] bg-[#F7F8F3] px-2.5 py-1.5 text-[#0D1728]">
                      <span className="block text-[10px] text-[#4A5568]">
                        Prefilled from Websites card
                      </span>
                      Website Design &amp; Development
                    </div>
                  </div>
                  <p className="text-[11px] text-[#4A5568]">
                    + Optional details (website, company, budget) stay collapsed
                  </p>
                </div>
              )}

              {activeIndex === 2 && (
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#166534]">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    Consultation request saved
                  </span>
                  <p className="text-sm font-bold text-[#0D1728]">
                    We have received your consultation details.
                  </p>
                  <p className="leading-relaxed text-[#4A5568]">
                    Jaya or Christian will review your note and reply by email within one
                    business day with open call times.
                  </p>
                  <div className="rounded-lg bg-[#F7F8F3] p-2.5 font-mono text-[11px] text-[#0D1728]">
                    Reference ID: DCG-2026-8419
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CrmWorkflowDemo() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const scenario = DEMO_SCENARIOS[scenarioIndex];

  return (
    <section
      id="demo"
      className="scroll-mt-24 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="warning">Interactive demo · Fictional data</Badge>
        <Badge tone="neutral">Inquiry → CRM follow-up task</Badge>
      </div>

      <div className="mt-4 max-w-3xl space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
          How a sample local inquiry becomes a tracked CRM task
        </h2>
        <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
          Pick a fictional local service scenario below and step through what happens
          between a customer hitting submit and your team sending a reply.
        </p>
      </div>

      {/* Scenario picker */}
      <div className="mt-6 flex flex-wrap gap-2">
        {DEMO_SCENARIOS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setScenarioIndex(idx);
              setStep(0);
            }}
            aria-pressed={idx === scenarioIndex}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
              idx === scenarioIndex
                ? "border-[#0D1728] bg-[#0D1728] text-[#F7F8F3]"
                : "border-[#DDE1D5] bg-[#F7F8F3] text-[#0D1728] hover:bg-[#ECEEE6]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* 3-column visual pipeline */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Step 1 */}
        <div
          className={`rounded-2xl border p-5 transition-colors ${
            step === 0
              ? "border-[#0D1728] bg-[#F7F8F3]"
              : "border-[#DDE1D5] bg-white"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              <MessageSquare className="h-4 w-4 text-[#0D1728]" aria-hidden="true" />
              1. Customer inquiry
            </span>
            <span className="text-xs font-semibold text-[#166534]">Captured</span>
          </div>
          <p className="mt-3 text-sm font-bold text-[#0D1728]">
            {scenario.customerName}
          </p>
          <p className="text-xs text-[#4A5568]">{scenario.customerEmail}</p>
          <p className="mt-2.5 rounded-xl border border-[#DDE1D5] bg-white p-3 text-xs leading-relaxed text-[#0D1728]">
            &ldquo;{scenario.problem}&rdquo;
          </p>
          <p className="mt-2.5 text-[11px] font-medium text-[#4A5568]">
            Source: {scenario.channel}
          </p>
        </div>

        {/* Step 2 */}
        <div
          className={`rounded-2xl border p-5 transition-colors ${
            step === 1
              ? "border-[#0D1728] bg-[#F7F8F3]"
              : step > 1
                ? "border-[#DDE1D5] bg-white"
                : "border-[#DDE1D5] bg-white/60 opacity-75"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              <Database className="h-4 w-4 text-[#0D1728]" aria-hidden="true" />
              2. CRM lead record
            </span>
            <code className="font-mono text-xs font-semibold text-[#0D1728]">
              {step >= 1 ? scenario.crmRef : "Pending"}
            </code>
          </div>
          <dl className="mt-3 space-y-2 text-xs">
            <div className="flex justify-between gap-2 border-b border-[#ECEEE6] pb-1.5">
              <dt className="text-[#4A5568]">Business</dt>
              <dd className="font-semibold text-[#0D1728] text-right">
                {scenario.business}
              </dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-[#ECEEE6] pb-1.5">
              <dt className="text-[#4A5568]">Service tag</dt>
              <dd className="font-semibold text-[#0D1728]">{scenario.serviceTag}</dd>
            </div>
            <div className="flex justify-between gap-2 border-b border-[#ECEEE6] pb-1.5">
              <dt className="text-[#4A5568]">Duplicate check</dt>
              <dd className="font-semibold text-[#166534]">
                {step >= 1 ? "New contact · Verified" : "Waiting…"}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[#4A5568]">Assigned owner</dt>
              <dd className="font-semibold text-[#0D1728]">{scenario.assignedTo}</dd>
            </div>
          </dl>
        </div>

        {/* Step 3 */}
        <div
          className={`rounded-2xl border p-5 transition-colors ${
            step === 2
              ? "border-[#0D1728] bg-[#F7F8F3]"
              : "border-[#DDE1D5] bg-white/60 opacity-75"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              <ClipboardCheck className="h-4 w-4 text-[#0D1728]" aria-hidden="true" />
              3. Follow-up task
            </span>
            <span className="text-xs font-semibold text-[#0D1728]">
              {step === 2 ? "Ready for review" : "Queued"}
            </span>
          </div>
          <p className="mt-3 text-xs font-semibold text-[#166534]">
            {scenario.dueLabel}
          </p>
          <div className="mt-2 rounded-xl border border-[#DDE1D5] bg-white p-3 text-xs leading-relaxed text-[#0D1728]">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#4A5568]">
              Draft reply (awaits human approval)
            </p>
            {scenario.draftReply}
          </div>
          <p className="mt-2.5 text-[11px] text-[#4A5568]">
            No outbound message sends automatically without a person clicking approve.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEEE6] pt-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="ink"
            size="sm"
            onClick={() => setStep((prev) => ((prev + 1) % 3) as 0 | 1 | 2)}
          >
            {step === 0
              ? "Run step 2: Create CRM record"
              : step === 1
                ? "Run step 3: Create follow-up task"
                : "Replay from step 1"}
          </Button>
          <span className="text-xs text-[#4A5568]">
            Step {step + 1} of 3 · Fictional sample data
          </span>
        </div>

        <Button href="/book?service=ai-automation" variant="primary" size="sm">
          Request a consultation
        </Button>
      </div>
    </section>
  );
}
