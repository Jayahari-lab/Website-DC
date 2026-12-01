import type { Metadata } from "next";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getPublishedTeamMembers } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why DC Growth exists, who we serve, and our operating principles around responsible AI and honest marketing.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Outcomes over tool hype",
    body: "We recommend websites, automation, or paid ads only when they solve a measurable business bottleneck.",
  },
  {
    title: "Responsible AI with human review",
    body: "Automation should remove repetitive work while keeping people in control of customer commitments and sensitive data.",
  },
  {
    title: "Honest marketing & attribution",
    body: "We never promise guaranteed ROAS or invent metrics. Every report separates ad spend from fees and ties work to real enquiries.",
  },
  {
    title: "Maintainable ownership",
    body: "You retain full ownership of your domain, codebase, ad accounts, and content—built so your team can update it safely.",
  },
];

export default async function AboutPage() {
  const team = await getPublishedTeamMembers();

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-5">
        <Badge tone="lime">About DC Growth</Badge>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          An execution partner connecting websites, automation, and acquisition.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          DC Growth was built for business owners and marketing or operations teams
          who are tired of coordinating disconnected vendors. We combine conversion
          web engineering, practical AI workflows, and disciplined paid advertising
          under one roof.
        </p>
        <div className="pt-1">
          <Button href="/book" variant="primary" size="lg">
            Meet DC Growth
          </Button>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">Who we serve</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            We partner with remote-friendly service businesses, B2B teams, and
            growing operators who need more qualified consultations and less manual
            operational drag.
          </p>
        </div>
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">
            How we approach AI &amp; marketing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            We explain technical decisions in plain business language, validate every
            integration with clear boundaries, and treat trust as a prerequisite for
            long-term growth.
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">
          Operating principles
        </h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-[#DDE1D5] bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-[#0D1728]">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {team.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728]">Team</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-[#DDE1D5] bg-white p-6"
              >
                <h3 className="text-lg font-bold text-[#0D1728]">{member.name}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                  {member.biography}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <FinalCta />
    </div>
  );
}
