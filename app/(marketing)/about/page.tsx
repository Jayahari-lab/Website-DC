import type { Metadata } from "next";
import { Mail } from "lucide-react";
import Link from "next/link";
import { FinalCta } from "@/components/sections/FinalCta";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getPublishedTeamMembers, getSiteSettings } from "@/lib/content";

function getLinkedInProfile(value?: string) {
  try {
    const url = new URL(value ?? "");
    if (url.protocol === "https:" && ["linkedin.com", "www.linkedin.com"].includes(url.hostname) && url.pathname.startsWith("/in/")) {
      return url.href;
    }
  } catch {
    return null;
  }
  return null;
}

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Jaya and Christian, the co-founders of DC Growth—helping local service businesses with websites, CRM automation, and Meta Ads.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Built around local owners' time",
    body: "We recommend websites, CRM automation, or Meta Ads only when they solve a clear lead or follow-up bottleneck.",
  },
  {
    title: "Human-reviewed AI & CRM workflows",
    body: "Automation handles logging, routing, and draft replies—while your team stays in control of what gets sent to customers.",
  },
  {
    title: "Honest Meta Ads reporting",
    body: "We never promise guaranteed ROAS or hide behind vanity metrics. Ad spend goes directly to Meta, separate from our management fee.",
  },
  {
    title: "Full client ownership",
    body: "You keep ownership of your domain, website codebase, CRM records, and Meta ad account from day one.",
  },
];

function getFounderServiceTags(name: string, role: string): string[] {
  const combined = `${name} ${role}`.toLowerCase();
  if (combined.includes("jaya")) {
    return ["Websites", "CRM & AI Automation"];
  }
  if (combined.includes("christian")) {
    return ["Meta Ads", "Offer & Growth Strategy"];
  }
  return [];
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default async function AboutPage() {
  const [team, settings] = await Promise.all([
    getPublishedTeamMembers(),
    getSiteSettings(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-14 sm:px-6 sm:py-20">
      <section className="max-w-3xl space-y-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
          About DC Growth
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-[#0D1728] sm:text-5xl">
          Two co-founders building websites, CRM automation, and Meta Ads that work together.
        </h1>
        <p className="text-base leading-relaxed text-[#4A5568] sm:text-lg">
          DC Growth is run directly by Jaya and Christian. When you work with us, you
          work with the people designing your site, connecting your CRM follow-up, and
          managing your Meta Ads—not an account manager handing off tickets.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button href="#team" variant="primary" size="lg">
            Meet DC Growth
          </Button>
          <Button href="/work#demo" variant="secondary" size="lg">
            See a demo
          </Button>
        </div>
      </section>

      {/* Founders / Team Section */}
      <section id="team" className="scroll-mt-24 space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
            Who leads each service
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#0D1728] sm:text-3xl">
            Meet Jaya and Christian
          </h2>
          <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
            Clear ownership across every engagement so you always know who is building
            your website, automating your CRM, or running your Meta campaigns.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {team.map((member) => {
            const tags = getFounderServiceTags(member.name, member.role);
            const linkedIn = getLinkedInProfile(member.social_links?.linkedin);
            return (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {member.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photo_url}
                        alt={`${member.name}, ${member.role}`}
                        className="h-16 w-16 shrink-0 rounded-2xl border border-[#DDE1D5] object-cover"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#0D1728] text-xl font-bold tracking-tight text-[#C7F36B]"
                      >
                        {getInitials(member.name)}
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-[#0D1728]">
                        {member.name}
                      </h3>
                      <p className="text-sm font-medium text-[#4A5568]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <Badge key={tag} tone="neutral">
                          Leads {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                    {member.biography}
                  </p>
                  {linkedIn && (
                    <a href={linkedIn} className="inline-block text-sm font-semibold text-[#0D1728] underline underline-offset-4">
                      {member.name} on LinkedIn
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {settings.contact_email && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DDE1D5] bg-white p-5">
            <div className="flex items-center gap-3 text-sm text-[#0D1728]">
              <Mail className="h-4 w-4 shrink-0 text-[#4A5568]" aria-hidden="true" />
              <span>
                Direct email:{" "}
                <a
                  href={`mailto:${settings.contact_email}`}
                  className="font-semibold underline"
                >
                  {settings.contact_email}
                </a>
              </span>
            </div>
            <Link
              href="/book"
              className="text-sm font-semibold text-[#0D1728] underline"
            >
              Or request a consultation →
            </Link>
          </div>
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">Who we work with</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            Local service businesses—contractors, home services, clinics, and
            owner-operated teams—who want customers to find them easily on mobile,
            request a quote without friction, and hear back faster.
          </p>
        </div>
        <div className="rounded-2xl border border-[#DDE1D5] bg-white p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0D1728]">
            How we approach AI &amp; marketing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
            Plain business language, zero black boxes. Every CRM workflow keeps a human
            approval step where it matters, and every Meta Ads report separates ad spend
            from management fees.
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

      <FinalCta />
    </div>
  );
}
