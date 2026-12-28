"use client";

import { useState } from "react";
import { CalendarCheck, ClipboardCheck, Fan, House } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Demo = {
  id: string;
  icon: LucideIcon;
  title: string;
  source: string;
  summary: string;
  prompt: string;
  action: string;
  destination: string;
  followUp: Record<string, string>;
};

const demos: Demo[] = [
  {
    id: "hvac", icon: Fan, title: "HVAC quote and follow-up",
    source: "Spring tune-up campaign",
    summary: "Follow a local ad click from an offer page to a quote request and a dispatch task.",
    prompt: "What does the homeowner need?",
    action: "Simulate quote request", destination: "Dispatch queue",
    followUp: {
      "AC tune-up": "Draft reply: offer a seasonal maintenance window and confirm the system type.",
      "AC repair": "Dispatch task: call to confirm symptoms and offer a diagnostic visit.",
    },
  },
  {
    id: "dental", icon: CalendarCheck, title: "Dental appointment intake",
    source: "Clinic appointment page",
    summary: "See how a clinic could capture a visit preference and give its front desk a clear next step.",
    prompt: "Which appointment should the clinic follow up on?",
    action: "Simulate appointment request", destination: "Front desk queue",
    followUp: {
      "New patient exam": "Front desk task: confirm exam availability and prepare the new patient forms.",
      "Routine cleaning": "Front desk task: check the hygiene schedule and prepare a booking reminder.",
    },
  },
  {
    id: "roofing", icon: House, title: "Roofing inspection intake",
    source: "Roof inspection page",
    summary: "See how the reason for an inspection can help a team prioritize a callback.",
    prompt: "Why is the homeowner requesting an inspection?",
    action: "Simulate inspection request", destination: "Inspection queue",
    followUp: {
      "Active leak": "Priority callback: confirm the leak location and check the first available inspection window.",
      "Roof age or wear": "Standard inspection: offer the next available appointment and confirm property access.",
    },
  },
];

function IndustryDemo({ demo }: { demo: Demo }) {
  const [result, setResult] = useState<string | null>(null);
  const Icon = demo.icon;

  return (
    <article className="flex flex-col rounded-2xl border border-[#DDE1D5] bg-white p-5 sm:p-6">
      <Icon className="size-7 text-[#456319]" aria-hidden="true" />
      <h3 className="mt-3 text-xl font-bold text-[#0D1728]">{demo.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">{demo.summary}</p>
      <form
        className="mt-auto pt-5"
        onSubmit={(event) => {
          event.preventDefault();
          const selection = new FormData(event.currentTarget).get("request");
          if (typeof selection === "string" && Object.hasOwn(demo.followUp, selection)) {
            setResult(selection);
          }
        }}
      >
        <label htmlFor={`${demo.id}-request`} className="block text-sm font-semibold text-[#0D1728]">{demo.prompt}</label>
        <select id={`${demo.id}-request`} name="request" className="mt-2 min-h-11 w-full rounded-lg border border-[#9CA3AF] bg-white p-2 text-sm text-[#0D1728]" onChange={() => setResult(null)}>
          {Object.keys(demo.followUp).map((option) => <option key={option}>{option}</option>)}
        </select>
        <button type="submit" className="mt-3 min-h-11 rounded-lg bg-[#0D1728] px-3 py-2 text-sm font-semibold text-white hover:bg-[#23314A]">{demo.action}</button>
      </form>
      <div aria-live="polite" aria-atomic="true">
        {result && (
          <div className="mt-4 rounded-lg bg-[#EEF3E4] p-3 text-sm text-[#0D1728]">
            <p className="flex items-center gap-2 font-semibold"><ClipboardCheck className="size-4 shrink-0" aria-hidden="true" /> {demo.destination}</p>
            <p className="mt-2">{demo.source} → {result}</p>
            <p className="mt-1">{demo.followUp[result]}</p>
          </div>
        )}
      </div>
    </article>
  );
}

export function IndustryDemos() {
  return (
    <section id="industry-demos" aria-labelledby="industry-demos-heading" className="scroll-mt-24 space-y-5">
      <div className="max-w-2xl space-y-2">
        <h2 id="industry-demos-heading" className="text-3xl font-bold tracking-tight text-[#0D1728]">Try an industry demo</h2>
        <p className="text-sm leading-relaxed text-[#4A5568]">These browser simulations use fictional requests. Every action stays in the demo.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {demos.map((demo) => <IndustryDemo key={demo.id} demo={demo} />)}
      </div>
    </section>
  );
}
