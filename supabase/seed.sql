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
  'DC Growth | Websites, AI Automation & Paid Advertising',
  'DC Growth helps service businesses attract more customers and remove operational bottlenecks through high-converting websites, practical AI automation, and performance-driven advertising.',
  'We review every new enquiry carefully and follow up with clear next steps.',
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
  'AI Automation',
  'ai-automation',
  'Remove manual handoffs, speed up lead follow-up, and connect your tools with reliable workflows.',
  'Practical AI and workflow automation designed around real business processes—with human review, clear data boundaries, and maintainable integrations.',
  'workflow',
  '["Repeated manual data entry across tools", "Slow lead follow-up and missed enquiries", "Disconnected CRM, inbox, and spreadsheet workflows", "Manual weekly reporting and status updates"]'::jsonb,
  '["Faster response times to new leads", "Fewer handoff errors and dropped tasks", "Cleaner CRM and operational records", "More team capacity without adding headcount"]'::jsonb,
  'Service businesses and operations teams losing hours each week to repetitive coordination and manual data movement.',
  1,
  true,
  'published',
  'AI Automation Services | DC Growth',
  'Practical AI automation for lead routing, CRM updates, document workflows, and reporting—built with human review and clear data boundaries.'
),
(
  '11111111-1111-4111-8111-111111111102',
  'Website Design & Development',
  'websites',
  'Conversion-focused websites engineered for clarity, speed, mobile usability, and easy updates.',
  'Strategic messaging, responsive UI design, and modern web development built as a measurable business asset rather than visual decoration.',
  'globe',
  '["Unclear positioning that confuses qualified visitors", "Slow pages and awkward mobile layouts", "Weak conversion paths to consultation or enquiry", "Hard-to-update pages requiring developer help"]'::jsonb,
  '["Clearer value proposition for ideal buyers", "Faster page loads and accessible mobile experience", "Higher-intent consultation and enquiry submissions", "Structured CMS editing for your team"]'::jsonb,
  'Growing businesses whose current website fails to explain what they do, build trust, or convert traffic into qualified calls.',
  2,
  true,
  'published',
  'Website Design & Development | DC Growth',
  'High-converting websites built with clear messaging, accessible responsive design, fast performance, and maintainable content.'
),
(
  '11111111-1111-4111-8111-111111111103',
  'Paid Advertising & Campaign Management',
  'paid-advertising',
  'Structured search and social campaigns with clean tracking, landing-page alignment, and transparent reporting.',
  'Performance-driven campaign management that separates ad spend from management fees and connects every campaign to measurable lead quality.',
  'megaphone',
  '["Ad spend wasted on broad or unqualified clicks", "Broken conversion tracking and unclear attribution", "Sending paid traffic to generic, low-converting pages", "Opaque agency reports focused on vanity metrics"]'::jsonb,
  '["Qualified leads tied to real business enquiries", "Clean attribution from ad click to consultation", "Aligned landing pages that improve conversion rate", "Clear reporting separating spend from fees"]'::jsonb,
  'Businesses with a validated offer and dedicated media budget ready to scale predictable customer acquisition.',
  3,
  true,
  'published',
  'Paid Advertising & Campaign Management | DC Growth',
  'Structured paid advertising with conversion tracking, landing-page alignment, and transparent reporting.'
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
