import type {
  CaseStudy,
  FaqItem,
  ServicePackage,
  ServiceWithPackages,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "./types";

const NOW_ISO = "2026-01-15T00:00:00.000Z";

export const SEED_SITE_SETTINGS: SiteSettings = {
  id: "default",
  business_name: "DC Growth",
  contact_email: null,
  contact_phone: null,
  location_label: null,
  social_links: {},
  default_seo_title: "DC Growth | Websites, AI Automation & Paid Advertising",
  default_seo_description:
    "DC Growth helps service businesses attract more customers and remove operational bottlenecks through high-converting websites, practical AI automation, and performance-driven advertising.",
  booking_url: null,
  meeting_duration_mins: null,
  meeting_instructions: null,
  response_time_wording:
    "We review every new enquiry carefully and follow up with clear next steps.",
  analytics_enabled: false,
  privacy_policy_version: "2026-01-draft",
  terms_version: "2026-01-draft",
  cookie_policy_version: "2026-01-draft",
};

export const SEED_PACKAGES: ServicePackage[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    service_id: "11111111-1111-4111-8111-111111111101",
    name: "Workflow Audit & Automation Implementation",
    description:
      "Scoped automation engagement covering process mapping, build, human-in-the-loop safeguards, and documentation.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Process discovery and bottleneck mapping",
      "Integration build and error handling",
      "Human review checkpoints and logging",
      "Team walkthrough and documentation",
    ],
    excluded_items: [
      "Third-party software subscription fees",
      "Custom ERP core rewrites",
      "Unbounded ongoing feature requests",
    ],
    add_ons: [
      "Ongoing monitoring and maintenance retainer",
      "Additional workflow modules",
      "Staff training workshop",
    ],
    cost_drivers: [
      "Number of connected systems and APIs",
      "Data quality and edge-case complexity",
      "Security, approval, and compliance requirements",
    ],
    cta_label: "Get a tailored recommendation",
    display_order: 1,
    is_active: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    service_id: "11111111-1111-4111-8111-111111111102",
    name: "Conversion Website Build or Redesign",
    description:
      "End-to-end strategy, copy structure, UI design, responsive development, analytics readiness, and launch support.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Positioning and information architecture",
      "Custom responsive UI design",
      "Accessible Next.js development",
      "Technical SEO, forms, and launch QA",
    ],
    excluded_items: [
      "Paid stock photography licenses",
      "Ongoing ad spend",
      "Custom native mobile apps",
    ],
    add_ons: [
      "Full copywriting support",
      "Booking and CRM integration",
      "Post-launch optimization retainer",
    ],
    cost_drivers: [
      "Number of unique page templates",
      "Custom integrations or interactive tools",
      "Content migration and copy readiness",
    ],
    cta_label: "Get a tailored recommendation",
    display_order: 1,
    is_active: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222203",
    service_id: "11111111-1111-4111-8111-111111111103",
    name: "Campaign Setup & Ongoing Management",
    description:
      "Structured campaign launch, conversion tracking setup, and ongoing optimization—with ad spend billed directly by platforms.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Account audit and channel strategy",
      "Conversion and attribution tracking setup",
      "Campaign build and creative coordination",
      "Regular optimization and plain-language reporting",
    ],
    excluded_items: [
      "Direct media/ad spend paid to ad platforms",
      "Full website rebuilds (available separately)",
      "Guaranteed ROAS or lead volume promises",
    ],
    add_ons: [
      "Dedicated campaign landing pages",
      "Creative production support",
      "Multi-channel expansion",
    ],
    cost_drivers: [
      "Number of active ad channels",
      "Monthly media spend volume and testing velocity",
      "Landing page and tracking readiness",
    ],
    cta_label: "Get a tailored recommendation",
    display_order: 1,
    is_active: true,
  },
];

export const SEED_SERVICES: ServiceWithPackages[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    name: "AI Automation",
    slug: "ai-automation",
    short_summary:
      "Remove manual handoffs, speed up lead follow-up, and connect your tools with reliable workflows.",
    full_description:
      "Practical AI and workflow automation designed around real business processes—with human review, clear data boundaries, and maintainable integrations.",
    icon: "workflow",
    target_problems: [
      "Repeated manual data entry across tools",
      "Slow lead follow-up and missed enquiries",
      "Disconnected CRM, inbox, and spreadsheet workflows",
      "Manual weekly reporting and status updates",
    ],
    target_outcomes: [
      "Faster response times to new leads",
      "Fewer handoff errors and dropped tasks",
      "Cleaner CRM and operational records",
      "More team capacity without adding headcount",
    ],
    ideal_customer:
      "Service businesses and operations teams losing hours each week to repetitive coordination and manual data movement.",
    display_order: 1,
    featured: true,
    status: "published",
    seo_title: "AI Automation Services | DC Growth",
    seo_description:
      "Practical AI automation for lead routing, CRM updates, document workflows, and reporting—built with human review and clear data boundaries.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[0]],
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    name: "Website Design & Development",
    slug: "websites",
    short_summary:
      "Conversion-focused websites engineered for clarity, speed, mobile usability, and easy updates.",
    full_description:
      "Strategic messaging, responsive UI design, and modern web development built as a measurable business asset rather than visual decoration.",
    icon: "globe",
    target_problems: [
      "Unclear positioning that confuses qualified visitors",
      "Slow pages and awkward mobile layouts",
      "Weak conversion paths to consultation or enquiry",
      "Hard-to-update pages requiring developer help",
    ],
    target_outcomes: [
      "Clearer value proposition for ideal buyers",
      "Faster page loads and accessible mobile experience",
      "Higher-intent consultation and enquiry submissions",
      "Structured CMS editing for your team",
    ],
    ideal_customer:
      "Growing businesses whose current website fails to explain what they do, build trust, or convert traffic into qualified calls.",
    display_order: 2,
    featured: true,
    status: "published",
    seo_title: "Website Design & Development | DC Growth",
    seo_description:
      "High-converting websites built with clear messaging, accessible responsive design, fast performance, and maintainable content.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[1]],
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    name: "Paid Advertising & Campaign Management",
    slug: "paid-advertising",
    short_summary:
      "Structured search and social campaigns with clean tracking, landing-page alignment, and transparent reporting.",
    full_description:
      "Performance-driven campaign management that separates ad spend from management fees and connects every campaign to measurable lead quality.",
    icon: "megaphone",
    target_problems: [
      "Ad spend wasted on broad or unqualified clicks",
      "Broken conversion tracking and unclear attribution",
      "Sending paid traffic to generic, low-converting pages",
      "Opaque agency reports focused on vanity metrics",
    ],
    target_outcomes: [
      "Qualified leads tied to real business enquiries",
      "Clean attribution from ad click to consultation",
      "Aligned landing pages that improve conversion rate",
      "Clear reporting separating spend from fees",
    ],
    ideal_customer:
      "Businesses with a validated offer and dedicated media budget ready to scale predictable customer acquisition.",
    display_order: 3,
    featured: true,
    status: "published",
    seo_title: "Paid Advertising & Campaign Management | DC Growth",
    seo_description:
      "Structured paid advertising with conversion tracking, landing-page alignment, and transparent reporting.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[2]],
  },
];

// Section 3: Seed zero published case studies, testimonials, and team profiles.
export const SEED_CASE_STUDIES: CaseStudy[] = [];
export const SEED_TESTIMONIALS: Testimonial[] = [];
export const SEED_TEAM_MEMBERS: TeamMember[] = [];

export const SEED_FAQS: FaqItem[] = [
  {
    id: "33333333-3333-4333-8333-333333333301",
    question: "How do I know which DC Growth service to start with?",
    answer:
      "During our consultation, we look at where leads or team hours are currently being lost. If visitors do not understand your offer or your site fails to convert, start with your website. If your offer converts well but you need consistent demand, paid advertising fits best. If your team is slowed down by manual follow-ups and disconnected tools, AI automation delivers immediate relief.",
    category: "General fit",
    related_service_ids: [
      "11111111-1111-4111-8111-111111111101",
      "11111111-1111-4111-8111-111111111102",
      "11111111-1111-4111-8111-111111111103",
    ],
    display_order: 1,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333302",
    question: "Do we need to buy all three services together?",
    answer:
      "No. Each service can be engaged independently. However, they are designed to reinforce each other—for example, pairing a conversion-focused website with paid advertising and automated lead routing prevents wasted ad spend.",
    category: "General fit",
    related_service_ids: [
      "11111111-1111-4111-8111-111111111101",
      "11111111-1111-4111-8111-111111111102",
      "11111111-1111-4111-8111-111111111103",
    ],
    display_order: 2,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333303",
    question: "What should and should not be automated with AI?",
    answer:
      "Repetitive, rules-based work—such as lead routing, CRM updates, summarizing intake forms, and drafting internal briefs—is ideal for automation. High-stakes customer decisions, sensitive legal/financial approvals, and unreviewed outbound messaging should always include a human approval step.",
    category: "AI automation",
    related_service_ids: ["11111111-1111-4111-8111-111111111101"],
    display_order: 3,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333304",
    question: "How do you keep automated workflows reliable and safe?",
    answer:
      "Every workflow includes input validation, error alerts, idempotency checks to prevent duplicate actions, and clear data boundaries so sensitive information is never exposed unnecessarily.",
    category: "AI automation",
    related_service_ids: ["11111111-1111-4111-8111-111111111101"],
    display_order: 4,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333305",
    question: "Will we own our website, domain, and content after launch?",
    answer:
      "Yes. Upon project completion, your business retains full ownership of the codebase, domain, content, and accounts configured for your project.",
    category: "Ownership and support",
    related_service_ids: ["11111111-1111-4111-8111-111111111102"],
    display_order: 5,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333306",
    question: "How are website projects structured and reviewed?",
    answer:
      "We move through discovery, messaging and information architecture, UI design, development, and QA. You review and approve at each milestone before we move to the next stage.",
    category: "Websites",
    related_service_ids: ["11111111-1111-4111-8111-111111111102"],
    display_order: 6,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333307",
    question: "Is ad spend included in your paid advertising fee?",
    answer:
      "No. Ad spend is paid directly by your business to the advertising platforms. Our fee covers strategy, campaign setup, tracking, optimization, and reporting.",
    category: "Paid advertising",
    related_service_ids: ["11111111-1111-4111-8111-111111111103"],
    display_order: 7,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333308",
    question: "Do you guarantee specific ad results or ROAS?",
    answer:
      "No honest partner can guarantee ad platform performance. We focus on what we can control: offer readiness, clean conversion tracking, aligned landing pages, disciplined testing, and transparent reporting.",
    category: "Paid advertising",
    related_service_ids: ["11111111-1111-4111-8111-111111111103"],
    display_order: 8,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333309",
    question: "Why does pricing show Custom quote instead of fixed prices?",
    answer:
      "Scope varies significantly based on integrations, page count, and existing readiness. After a short consultation, we provide a clear written scope and investment breakdown before any work begins.",
    category: "Pricing and contracts",
    related_service_ids: [
      "11111111-1111-4111-8111-111111111101",
      "11111111-1111-4111-8111-111111111102",
      "11111111-1111-4111-8111-111111111103",
    ],
    display_order: 9,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333310",
    question: "How long does a typical engagement take?",
    answer:
      "Timelines depend on scope and feedback speed. After discovery, we provide a milestone schedule with clear review dates and launch targets before work begins.",
    category: "Timelines and communication",
    related_service_ids: [],
    display_order: 10,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333311",
    question: "How do you handle enquiry data and privacy?",
    answer:
      "We collect only the details needed to prepare for your consultation and respond to your enquiry. Optional analytics remain disabled unless explicitly configured and consented to.",
    category: "Privacy and data handling",
    related_service_ids: [],
    display_order: 11,
    status: "published",
  },
];
