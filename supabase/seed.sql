-- =============================================================================
-- DC Growth Marketing Website — Deterministic Seed Data
-- =============================================================================
-- Follows Section 3 defaults:
-- - 3 published core services (AI Automation, Websites, Paid Advertising)
-- - Custom quote pricing defaults with clear cost drivers
-- - 0 published case studies, 0 testimonials, 0 team profiles

insert into public.site_settings (
  id,
  business_name,
  contact_email,
  contact_phone,
  location_label,
  social_links,
  default_seo_title,
  default_seo_description,
  response_time_wording,
  analytics_enabled,
  privacy_policy_version,
  terms_version,
  cookie_policy_version
) values (
  'default',
  'DC Growth',
  null,
  null,
  null,
  '{}'::jsonb,
  'DC Growth | Websites, CRM Automation & Meta Ads',
  'Websites, CRM automation, and Meta Ads for local service businesses. We help customers find you, get in touch, and hear back faster.',
  'We review every new request personally and reply within one business day with clear next steps.',
  false,
  '2026-01-draft',
  '2026-01-draft',
  '2026-01-draft'
) on conflict (id) do nothing;

-- Services
insert into public.services (
  id, name, slug, short_summary, full_description, icon,
  target_problems, target_outcomes, ideal_customer, display_order, featured, status,
  seo_title, seo_description
) values
(
  '11111111-1111-4111-8111-111111111101',
  'CRM & AI Automation',
  'ai-automation',
  'Turn every new inquiry into a CRM record, a follow-up task, and a draft reply—so leads hear back faster.',
  'Practical CRM and AI workflow automation built around real local-business intake—with human review before outbound replies and zero manual copy-pasting.',
  'workflow',
  '["New quote requests sit unread in a shared inbox while you are on a job", "Staff manually copy names, numbers, and notes into a CRM or spreadsheet", "Follow-ups slip through the cracks during busy weeks", "No clear view of which inquiries got a reply and which went cold"]'::jsonb,
  '["Every inquiry automatically creates a CRM record and follow-up task", "Faster replies to new prospects without hiring extra admin staff", "Human-approved draft replies that keep your voice and accuracy", "Clean visibility into open quotes and response times"]'::jsonb,
  'Service teams losing leads to slow callbacks, manual inbox triage, and disconnected CRM spreadsheets.',
  2,
  true,
  'published',
  'CRM & AI Automation Services | DC Growth',
  'Practical CRM and AI automation that turns incoming inquiries into tracked follow-up tasks and faster replies.'
),
(
  '11111111-1111-4111-8111-111111111102',
  'Websites',
  'websites',
  'Mobile-first websites that make it obvious what you do and easy for local customers to request a quote.',
  'Clear messaging, fast mobile pages, and frictionless quote forms—so a customer on their phone can understand your service and get in touch in under 30 seconds.',
  'globe',
  '["Visitors on phones cannot tell what you offer or how to request a quote", "Slow pages and broken mobile menus push callers to competitors", "Long, clunky forms make ready buyers drop off", "Simple copy or service updates require chasing a developer"]'::jsonb,
  '["A customer requests a quote on mobile in under 30 seconds", "Clear local positioning that builds trust on the first screen", "Fast page loads across phones and tablets", "Clean structure your team owns outright"]'::jsonb,
  'Local service businesses whose current site looks outdated, breaks on phones, or fails to turn visits into quote requests.',
  1,
  true,
  'published',
  'Websites for Local Service Businesses | DC Growth',
  'Mobile-first websites with clear messaging and fast quote forms built for local service businesses.'
),
(
  '11111111-1111-4111-8111-111111111103',
  'Meta Ads',
  'paid-advertising',
  'Offer-driven Meta Ads campaigns with clean conversion tracking, matched quote pages, and transparent reporting.',
  'Local Meta Ads built around a measurable offer—separating your ad spend from our management fee and tying every campaign directly to real inquiries.',
  'megaphone',
  '["Boosted posts and broad Meta campaigns bring clicks but few real quotes", "Broken tracking makes it impossible to know which ad drove an inquiry", "Ad clicks land on a generic homepage instead of a matching offer page", "Agency reports highlight impressions while hiding real cost per lead"]'::jsonb,
  '["Prospects see a Meta Ad tied to a specific, measurable local offer", "Clean conversion tracking from ad click to CRM inquiry", "Dedicated landing pages matched to each campaign offer", "Clear reporting that separates Meta ad spend from management fees"]'::jsonb,
  'Local service businesses with a clear offer and dedicated Meta ad budget ready for steady, measurable inquiry flow.',
  3,
  true,
  'published',
  'Meta Ads for Local Service Businesses | DC Growth',
  'Offer-led Meta Ads management with conversion tracking, matched landing pages, and transparent reporting.'
)
on conflict (slug) do nothing;

-- Service Packages (Custom Quote defaults)
insert into public.service_packages (
  id, service_id, name, description, pricing_display_mode,
  included_items, excluded_items, add_ons, cost_drivers, cta_label, display_order, is_active
) values
(
  '22222222-2222-4222-8222-222222222201',
  '11111111-1111-4111-8111-111111111101',
  'Workflow Audit & Automation Implementation',
  'Scoped automation engagement covering process mapping, build, human-in-the-loop safeguards, and documentation.',
  'custom_quote',
  '["Process discovery and bottleneck mapping", "Integration build and error handling", "Human review checkpoints and logging", "Team walkthrough and documentation"]'::jsonb,
  '["Third-party software subscription fees", "Custom ERP core rewrites", "Unbounded ongoing feature requests"]'::jsonb,
  '["Ongoing monitoring and maintenance retainer", "Additional workflow modules", "Staff training workshop"]'::jsonb,
  '["Number of connected systems and APIs", "Data quality and edge-case complexity", "Security, approval, and compliance requirements"]'::jsonb,
  'Get a tailored recommendation',
  1,
  true
),
(
  '22222222-2222-4222-8222-222222222202',
  '11111111-1111-4111-8111-111111111102',
  'Conversion Website Build or Redesign',
  'End-to-end strategy, copy structure, UI design, responsive development, analytics readiness, and launch support.',
  'custom_quote',
  '["Positioning and information architecture", "Custom responsive UI design", "Accessible Next.js development", "Technical SEO, forms, and launch QA"]'::jsonb,
  '["Paid stock photography licenses", "Ongoing ad spend", "Custom native mobile apps"]'::jsonb,
  '["Full copywriting support", "Booking and CRM integration", "Post-launch optimization retainer"]'::jsonb,
  '["Number of unique page templates", "Custom integrations or interactive tools", "Content migration and copy readiness"]'::jsonb,
  'Get a tailored recommendation',
  1,
  true
),
(
  '22222222-2222-4222-8222-222222222203',
  '11111111-1111-4111-8111-111111111103',
  'Campaign Setup & Ongoing Management',
  'Structured campaign launch, conversion tracking setup, and ongoing optimization—with ad spend billed directly by platforms.',
  'custom_quote',
  '["Account audit and channel strategy", "Conversion and attribution tracking setup", "Campaign build and creative coordination", "Regular optimization and plain-language reporting"]'::jsonb,
  '["Direct media/ad spend paid to ad platforms", "Full website rebuilds (available separately)", "Guaranteed ROAS or lead volume promises"]'::jsonb,
  '["Dedicated campaign landing pages", "Creative production support", "Multi-channel expansion"]'::jsonb,
  '["Number of active ad channels", "Monthly media spend volume and testing velocity", "Landing page and tracking readiness"]'::jsonb,
  'Get a tailored recommendation',
  1,
  true
)
on conflict (id) do nothing;

-- FAQs
insert into public.faqs (id, question, answer, category, related_service_ids, display_order, status) values
(
  '33333333-3333-4333-8333-333333333301',
  'How do I know which DC Growth service to start with?',
  'During our consultation, we look at where leads or team hours are currently being lost. If visitors do not understand your offer or your site fails to convert, start with your website. If your offer converts well but you need consistent demand, paid advertising fits best. If your team is slowed down by manual follow-ups and disconnected tools, AI automation delivers immediate relief.',
  'General fit',
  '["11111111-1111-4111-8111-111111111101", "11111111-1111-4111-8111-111111111102", "11111111-1111-4111-8111-111111111103"]'::jsonb,
  1,
  'published'
),
(
  '33333333-3333-4333-8333-333333333302',
  'Do we need to buy all three services together?',
  'No. Each service can be engaged independently. However, they are designed to reinforce each other—for example, pairing a conversion-focused website with paid advertising and automated lead routing prevents wasted ad spend.',
  'General fit',
  '["11111111-1111-4111-8111-111111111101", "11111111-1111-4111-8111-111111111102", "11111111-1111-4111-8111-111111111103"]'::jsonb,
  2,
  'published'
),
(
  '33333333-3333-4333-8333-333333333303',
  'What should and should not be automated with AI?',
  'Repetitive, rules-based work—such as lead routing, CRM updates, summarizing intake forms, and drafting internal briefs—is ideal for automation. High-stakes customer decisions, sensitive legal/financial approvals, and unreviewed outbound messaging should always include a human approval step.',
  'AI automation',
  '["11111111-1111-4111-8111-111111111101"]'::jsonb,
  3,
  'published'
),
(
  '33333333-3333-4333-8333-333333333304',
  'How do you keep automated workflows reliable and safe?',
  'Every workflow includes input validation, error alerts, idempotency checks to prevent duplicate actions, and clear data boundaries so sensitive information is never exposed unnecessarily.',
  'AI automation',
  '["11111111-1111-4111-8111-111111111101"]'::jsonb,
  4,
  'published'
),
(
  '33333333-3333-4333-8333-333333333305',
  'Will we own our website, domain, and content after launch?',
  'Yes. Upon project completion, your business retains full ownership of the codebase, domain, content, and accounts configured for your project.',
  'Ownership and support',
  '["11111111-1111-4111-8111-111111111102"]'::jsonb,
  5,
  'published'
),
(
  '33333333-3333-4333-8333-333333333306',
  'How are website projects structured and reviewed?',
  'We move through discovery, messaging and information architecture, UI design, development, and QA. You review and approve at each milestone before we move to the next stage.',
  'Websites',
  '["11111111-1111-4111-8111-111111111102"]'::jsonb,
  6,
  'published'
),
(
  '33333333-3333-4333-8333-333333333307',
  'Is ad spend included in your paid advertising fee?',
  'No. Ad spend is paid directly by your business to the advertising platforms. Our fee covers strategy, campaign setup, tracking, optimization, and reporting.',
  'Paid advertising',
  '["11111111-1111-4111-8111-111111111103"]'::jsonb,
  7,
  'published'
),
(
  '33333333-3333-4333-8333-333333333308',
  'Do you guarantee specific ad results or ROAS?',
  'No honest partner can guarantee ad platform performance. We focus on what we can control: offer readiness, clean conversion tracking, aligned landing pages, disciplined testing, and transparent reporting.',
  'Paid advertising',
  '["11111111-1111-4111-8111-111111111103"]'::jsonb,
  8,
  'published'
),
(
  '33333333-3333-4333-8333-333333333309',
  'Why does pricing show Custom quote instead of fixed prices?',
  'Scope varies significantly based on integrations, page count, and existing readiness. After a short consultation, we provide a clear written scope and investment breakdown before any work begins.',
  'Pricing and contracts',
  '["11111111-1111-4111-8111-111111111101", "11111111-1111-4111-8111-111111111102", "11111111-1111-4333-8333-333333333303"]'::jsonb,
  9,
  'published'
),
(
  '33333333-3333-4333-8333-333333333310',
  'How do you handle enquiry data and privacy?',
  'We collect only the details needed to prepare for your consultation and respond to your enquiry. Optional analytics remain disabled unless explicitly configured and consented to.',
  'Privacy and data handling',
  '[]'::jsonb,
  10,
  'published'
)
on conflict (id) do nothing;

-- Founders
insert into public.team_members (id, name, role, biography, photo_url, social_links, display_order, status) values
(
  '44444444-4444-4444-8444-444444444401',
  'Jaya',
  'Co-Founder · Websites & CRM Automation',
  'Leads website design, mobile conversion engineering, and CRM & AI workflow automation—making sure local customers can request a quote easily on their phones and every inquiry turns into a tracked follow-up task.',
  null,
  '{}'::jsonb,
  1,
  'published'
),
(
  '44444444-4444-4444-8444-444444444402',
  'Christian',
  'Co-Founder · Meta Ads & Growth Strategy',
  'Leads Meta Ads campaign management, local offer positioning, conversion tracking, and transparent lead reporting—keeping ad spend billed directly to your Meta account and tied to measurable inquiries.',
  null,
  '{}'::jsonb,
  2,
  'published'
)
on conflict (id) do nothing;
