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
  default_seo_title: "DC Growth | Websites, CRM Automation & Meta Ads",
  default_seo_description:
    "Websites, CRM automation, and Meta Ads for local service businesses. We help customers find you, get in touch, and hear back faster.",
  booking_url: null,
  meeting_duration_mins: null,
  meeting_instructions: null,
  response_time_wording:
    "We review every new request personally and reply within one business day with clear next steps.",
  analytics_enabled: false,
  privacy_policy_version: "2026-01-draft",
  terms_version: "2026-01-draft",
  cookie_policy_version: "2026-01-draft",
};

export const SEED_PACKAGES: ServicePackage[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    service_id: "11111111-1111-4111-8111-111111111101",
    name: "CRM & Lead Follow-Up Automation",
    description:
      "Connect your quote forms, inbox, and CRM so every new inquiry creates a follow-up task and human-reviewed draft reply.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Lead intake & bottleneck mapping",
      "CRM contact creation and follow-up task routing",
      "Human-approved reply drafts and error alerts",
      "Team walkthrough and handoff documentation",
    ],
    excluded_items: [
      "Third-party CRM or software subscription fees",
      "Custom ERP core rewrites",
      "Unreviewed automated cold outreach",
    ],
    add_ons: [
      "Ongoing monitoring and workflow updates",
      "Additional operational automations",
      "Team training workshop",
    ],
    cost_drivers: [
      "Number of connected tools (CRM, inbox, calendar, forms)",
      "Data cleanup and routing rules complexity",
      "Approval checkpoints and reporting needs",
    ],
    cta_label: "Request a consultation",
    display_order: 1,
    is_active: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    service_id: "11111111-1111-4111-8111-111111111102",
    name: "Local Service Website Build or Redesign",
    description:
      "Clear positioning, mobile-first design, fast quote forms, and clean technical setup built for local customers on phones.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Service positioning and page structure",
      "Mobile-first responsive design",
      "Fast quote or consultation request flow",
      "Local SEO fundamentals, tracking, and launch QA",
    ],
    excluded_items: [
      "Paid stock photography licenses",
      "Direct Meta Ads media spend",
      "Custom native mobile apps",
    ],
    add_ons: [
      "Full copywriting support",
      "CRM lead routing integration",
      "Post-launch optimization support",
    ],
    cost_drivers: [
      "Number of unique service or location pages",
      "CRM, calendar, or quote-form integrations",
      "Whether copy and photos are ready",
    ],
    cta_label: "Request a consultation",
    display_order: 1,
    is_active: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222203",
    service_id: "11111111-1111-4111-8111-111111111103",
    name: "Meta Ads Setup & Ongoing Management",
    description:
      "Offer-led local Meta Ads campaigns, conversion tracking, and landing-page alignment—with ad spend billed directly to your Meta account.",
    pricing_display_mode: "custom_quote",
    price_amount: null,
    price_max_amount: null,
    currency: "USD",
    billing_period: null,
    included_items: [
      "Offer framing and local audience setup on Meta",
      "Conversion tracking tied to real quote requests",
      "Campaign launch and creative coordination",
      "Ongoing optimization and plain-language lead reporting",
    ],
    excluded_items: [
      "Direct ad spend paid to Meta from your ad account",
      "Full website rebuilds (available separately)",
      "Guaranteed ROAS or lead volume promises",
    ],
    add_ons: [
      "Dedicated Meta Ads offer landing page",
      "Ad creative refresh support",
      "CRM lead-to-task routing for ad leads",
    ],
    cost_drivers: [
      "Number of local offers and ad variations tested",
      "Monthly media spend volume and testing pace",
      "Landing page and conversion-tracking readiness",
    ],
    cta_label: "Request a consultation",
    display_order: 1,
    is_active: true,
  },
];

export const SEED_SERVICES: ServiceWithPackages[] = [
  {
    id: "11111111-1111-4111-8111-111111111102",
    name: "Websites",
    slug: "websites",
    short_summary:
      "Mobile-first websites that make it obvious what you do and easy for local customers to request a quote.",
    full_description:
      "Clear messaging, fast mobile pages, and frictionless quote forms—so a customer on their phone can understand your service and get in touch in under 30 seconds.",
    icon: "globe",
    target_problems: [
      "Visitors on phones cannot tell what you offer or how to request a quote",
      "Slow pages and broken mobile menus push callers to competitors",
      "Long, clunky forms make ready buyers drop off",
      "Simple copy or service updates require chasing a developer",
    ],
    target_outcomes: [
      "A customer requests a quote on mobile in under 30 seconds",
      "Clear local positioning that builds trust on the first screen",
      "Fast page loads across phones and tablets",
      "Clean structure your team owns outright",
    ],
    ideal_customer:
      "Local service businesses whose current site looks outdated, breaks on phones, or fails to turn visits into quote requests.",
    display_order: 1,
    featured: true,
    status: "published",
    seo_title: "Websites for Local Service Businesses | DC Growth",
    seo_description:
      "Mobile-first websites with clear messaging and fast quote forms built for local service businesses.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[1]],
  },
  {
    id: "11111111-1111-4111-8111-111111111101",
    name: "CRM & AI Automation",
    slug: "ai-automation",
    short_summary:
      "Turn every new inquiry into a CRM record, a follow-up task, and a draft reply—so leads hear back faster.",
    full_description:
      "Practical CRM and AI workflow automation built around real local-business intake—with human review before outbound replies and zero manual copy-pasting.",
    icon: "workflow",
    target_problems: [
      "New quote requests sit unread in a shared inbox while you are on a job",
      "Staff manually copy names, numbers, and notes into a CRM or spreadsheet",
      "Follow-ups slip through the cracks during busy weeks",
      "No clear view of which inquiries got a reply and which went cold",
    ],
    target_outcomes: [
      "Every inquiry automatically creates a CRM record and follow-up task",
      "Faster replies to new prospects without hiring extra admin staff",
      "Human-approved draft replies that keep your voice and accuracy",
      "Clean visibility into open quotes and response times",
    ],
    ideal_customer:
      "Service teams losing leads to slow callbacks, manual inbox triage, and disconnected CRM spreadsheets.",
    display_order: 2,
    featured: true,
    status: "published",
    seo_title: "CRM & AI Automation Services | DC Growth",
    seo_description:
      "Practical CRM and AI automation that turns incoming inquiries into tracked follow-up tasks and faster replies.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[0]],
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    name: "Meta Ads",
    slug: "paid-advertising",
    short_summary:
      "Offer-driven Meta Ads campaigns with clean conversion tracking, matched quote pages, and transparent reporting.",
    full_description:
      "Local Meta Ads built around a measurable offer—separating your ad spend from our management fee and tying every campaign directly to real inquiries.",
    icon: "megaphone",
    target_problems: [
      "Boosted posts and broad Meta campaigns bring clicks but few real quotes",
      "Broken tracking makes it impossible to know which ad drove an inquiry",
      "Ad clicks land on a generic homepage instead of a matching offer page",
      "Agency reports highlight impressions while hiding real cost per lead",
    ],
    target_outcomes: [
      "Prospects see a Meta Ad tied to a specific, measurable local offer",
      "Clean conversion tracking from ad click to CRM inquiry",
      "Dedicated landing pages matched to each campaign offer",
      "Clear reporting that separates Meta ad spend from management fees",
    ],
    ideal_customer:
      "Local service businesses with a clear offer and dedicated Meta ad budget ready for steady, measurable inquiry flow.",
    display_order: 3,
    featured: true,
    status: "published",
    seo_title: "Meta Ads for Local Service Businesses | DC Growth",
    seo_description:
      "Offer-led Meta Ads management with conversion tracking, matched landing pages, and transparent reporting.",
    created_at: NOW_ISO,
    updated_at: NOW_ISO,
    packages: [SEED_PACKAGES[2]],
  },
];

export const SEED_CASE_STUDIES: CaseStudy[] = [];
export const SEED_TESTIMONIALS: Testimonial[] = [];
export const SEED_TEAM_MEMBERS: TeamMember[] = [
  {
    id: "44444444-4444-4444-8444-444444444401",
    name: "Jaya",
    role: "Co-Founder · Websites & CRM Automation",
    biography:
      "Leads website design, mobile conversion engineering, and CRM & AI workflow automation—making sure local customers can request a quote easily on their phones and every inquiry turns into a tracked follow-up task.",
    photo_url: null,
    social_links: {},
    display_order: 1,
    status: "published",
  },
  {
    id: "44444444-4444-4444-8444-444444444402",
    name: "Christian",
    role: "Co-Founder · Meta Ads & Growth Strategy",
    biography:
      "Leads Meta Ads campaign management, local offer positioning, conversion tracking, and transparent lead reporting—keeping ad spend billed directly to your Meta account and tied to measurable inquiries.",
    photo_url: null,
    social_links: {},
    display_order: 2,
    status: "published",
  },
];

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
    question: "Is ad spend included in your Meta Ads management fee?",
    answer:
      "No. Ad spend is paid directly from your own Meta ad account. Our management fee covers offer framing, campaign setup, conversion tracking, ongoing optimization, and plain-language lead reporting.",
    category: "Meta Ads",
    related_service_ids: ["11111111-1111-4111-8111-111111111103"],
    display_order: 7,
    status: "published",
  },
  {
    id: "33333333-3333-4333-8333-333333333308",
    question: "Do you guarantee specific ad results or ROAS?",
    answer:
      "No honest partner can guarantee ad platform performance. We focus on what we can control: a clear local offer, clean conversion tracking, matched quote pages, disciplined Meta Ads testing, and transparent reporting.",
    category: "Meta Ads",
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
