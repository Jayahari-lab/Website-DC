-- =============================================================================
-- DC Growth Marketing Website — Initial Schema & Row-Level Security
-- =============================================================================
-- Run via Supabase CLI (`supabase db reset` / `supabase migration up`)
-- or execute in Supabase SQL Editor.

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- Helper: updated_at trigger
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- Staff Profiles & Roles (Least-Privilege RBAC)
-- -----------------------------------------------------------------------------
create table if not exists public.staff_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null,
  role text not null check (role in ('admin', 'editor', 'sales_ops', 'viewer')),
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger staff_profiles_updated_at
  before update on public.staff_profiles
  for each row execute function public.set_updated_at();

create or replace function public.current_staff_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select role
  from public.staff_profiles
  where id = auth.uid() and is_active = true
  limit 1;
$$;

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.staff_profiles
    where id = auth.uid() and is_active = true
  );
$$;

-- -----------------------------------------------------------------------------
-- Core Content Entities
-- -----------------------------------------------------------------------------
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  short_summary text not null,
  full_description text not null,
  icon text not null default 'sparkles',
  target_problems jsonb not null default '[]'::jsonb,
  target_outcomes jsonb not null default '[]'::jsonb,
  ideal_customer text not null default '',
  display_order integer not null default 0,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  seo_title text,
  seo_description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger services_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

create table if not exists public.service_packages (
  id uuid primary key default gen_random_uuid(),
  service_id uuid not null references public.services(id) on delete cascade,
  name text not null,
  description text not null default '',
  pricing_display_mode text not null default 'custom_quote'
    check (pricing_display_mode in ('fixed', 'starting_at', 'monthly_retainer', 'price_range', 'custom_quote')),
  price_amount numeric(12, 2),
  price_max_amount numeric(12, 2),
  currency text not null default 'USD',
  billing_period text,
  included_items jsonb not null default '[]'::jsonb,
  excluded_items jsonb not null default '[]'::jsonb,
  add_ons jsonb not null default '[]'::jsonb,
  cost_drivers jsonb not null default '[]'::jsonb,
  cta_label text not null default 'Get a tailored recommendation',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger service_packages_updated_at
  before update on public.service_packages
  for each row execute function public.set_updated_at();

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  person_display_name text not null,
  role_company text not null default '',
  photo_url text,
  approval_notes text,
  featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger testimonials_updated_at
  before update on public.testimonials
  for each row execute function public.set_updated_at();

create table if not exists public.case_studies (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  client_display_name text not null,
  is_anonymized boolean not null default false,
  is_sample_project boolean not null default false,
  industry text not null default '',
  summary text not null,
  challenge text not null default '',
  constraints text not null default '',
  strategy text not null default '',
  solution text not null default '',
  results jsonb not null default '[]'::jsonb,
  results_context text not null default '',
  testimonial_id uuid references public.testimonials(id) on delete set null,
  hero_image_url text,
  gallery_urls jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger case_studies_updated_at
  before update on public.case_studies
  for each row execute function public.set_updated_at();

create table if not exists public.case_study_services (
  case_study_id uuid not null references public.case_studies(id) on delete cascade,
  service_id uuid not null references public.services(id) on delete cascade,
  primary key (case_study_id, service_id)
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text not null default 'General fit',
  related_service_ids jsonb not null default '[]'::jsonb,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger faqs_updated_at
  before update on public.faqs
  for each row execute function public.set_updated_at();

create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  biography text not null default '',
  photo_url text,
  social_links jsonb not null default '{}'::jsonb,
  display_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger team_members_updated_at
  before update on public.team_members
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Lead & Booking Entities
-- -----------------------------------------------------------------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  booking_ref text not null unique,
  idempotency_key text unique,
  name text not null,
  email text not null,
  company text,
  website_url text,
  role text,
  service_interest text not null,
  business_goal text not null default '',
  budget_range text,
  start_timeline text,
  message text,
  enquiry_type text not null default 'consultation',
  source_channel text not null default 'direct',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  referrer text,
  landing_path text,
  consent_accepted boolean not null default false,
  consent_timestamp timestamptz,
  policy_version text,
  status text not null default 'new'
    check (status in ('new', 'reviewing', 'qualified', 'consultation_booked', 'proposal_sent', 'won', 'lost', 'disqualified', 'spam')),
  owner_id uuid references public.staff_profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_leads_email on public.leads(email);
create index if not exists idx_leads_status on public.leads(status);
create index if not exists idx_leads_created_at on public.leads(created_at desc);

create trigger leads_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  booking_ref text not null,
  provider text not null default 'calcom',
  provider_event_id text unique,
  appointment_type text not null default 'consultation',
  start_time timestamptz not null,
  end_time timestamptz not null,
  display_timezone text not null default 'UTC',
  status text not null default 'pending_confirmation'
    check (status in (
      'pending_confirmation',
      'confirmed',
      'rescheduled',
      'cancelled_by_prospect',
      'cancelled_by_dc_growth',
      'completed',
      'no_show'
    )),
  cancellation_reason text,
  cancelled_at timestamptz,
  rescheduled_at timestamptz,
  meeting_link text,
  last_provider_event_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_appointments_lead_id on public.appointments(lead_id);
create index if not exists idx_appointments_booking_ref on public.appointments(booking_ref);

create trigger appointments_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- Prevent older or cancelled appointments from being reopened by stale events
create or replace function public.enforce_appointment_transition()
returns trigger
language plpgsql
as $$
begin
  if old.status in ('cancelled_by_prospect', 'cancelled_by_dc_growth', 'completed')
     and new.status in ('pending_confirmation', 'confirmed') then
    raise exception 'Cannot transition appointment from % back to %', old.status, new.status;
  end if;
  return new;
end;
$$;

create trigger appointments_transition_guard
  before update on public.appointments
  for each row execute function public.enforce_appointment_transition();

create table if not exists public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  appointment_id uuid references public.appointments(id) on delete set null,
  activity_type text not null,
  summary text not null,
  metadata jsonb not null default '{}'::jsonb,
  actor_id uuid references public.staff_profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists idx_lead_activities_lead_id on public.lead_activities(lead_id, created_at desc);

create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  event_id text not null,
  event_type text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'processed' check (status in ('processed', 'ignored', 'failed', 'unlinked')),
  processed_at timestamptz not null default timezone('utc', now()),
  unique (provider, event_id)
);

-- -----------------------------------------------------------------------------
-- Site Operations Entities
-- -----------------------------------------------------------------------------
create table if not exists public.site_settings (
  id text primary key default 'default',
  business_name text not null default 'DC Growth',
  contact_email text,
  contact_phone text,
  location_label text,
  social_links jsonb not null default '{}'::jsonb,
  default_seo_title text not null default 'DC Growth | Websites, AI Automation & Paid Advertising',
  default_seo_description text not null default 'DC Growth helps service businesses attract more customers and remove operational bottlenecks through high-converting websites, practical AI automation, and performance-driven advertising.',
  booking_url text,
  meeting_duration_mins integer,
  meeting_instructions text,
  response_time_wording text not null default 'We review new enquiries during business hours and respond as soon as possible.',
  analytics_enabled boolean not null default false,
  privacy_policy_version text not null default '2026-01-draft',
  terms_version text not null default '2026-01-draft',
  cookie_policy_version text not null default '2026-01-draft',
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

create table if not exists public.slug_redirects (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in ('service', 'case_study')),
  old_slug text not null,
  new_slug text not null,
  created_at timestamptz not null default timezone('utc', now()),
  unique (entity_type, old_slug)
);

create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  public_url text not null,
  alt_text text not null default '',
  caption text,
  width integer,
  height integer,
  format text,
  usage_notes text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger media_assets_updated_at
  before update on public.media_assets
  for each row execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- Enable Row-Level Security (RLS) on All Tables
-- -----------------------------------------------------------------------------
alter table public.staff_profiles enable row level security;
alter table public.services enable row level security;
alter table public.service_packages enable row level security;
alter table public.testimonials enable row level security;
alter table public.case_studies enable row level security;
alter table public.case_study_services enable row level security;
alter table public.faqs enable row level security;
alter table public.team_members enable row level security;
alter table public.leads enable row level security;
alter table public.appointments enable row level security;
alter table public.lead_activities enable row level security;
alter table public.webhook_events enable row level security;
alter table public.site_settings enable row level security;
alter table public.slug_redirects enable row level security;
alter table public.media_assets enable row level security;

-- Public read policies (published content only)
create policy "Public read published services"
  on public.services for select
  using (status = 'published' or public.is_staff());

create policy "Public read active service packages"
  on public.service_packages for select
  using (
    (is_active = true and exists (
      select 1 from public.services s where s.id = service_id and s.status = 'published'
    ))
    or public.is_staff()
  );

create policy "Public read published testimonials"
  on public.testimonials for select
  using (status = 'published' or public.is_staff());

create policy "Public read published case studies"
  on public.case_studies for select
  using (status = 'published' or public.is_staff());

create policy "Public read case study services"
  on public.case_study_services for select
  using (
    exists (
      select 1 from public.case_studies cs where cs.id = case_study_id and cs.status = 'published'
    )
    or public.is_staff()
  );

create policy "Public read published faqs"
  on public.faqs for select
  using (status = 'published' or public.is_staff());

create policy "Public read published team members"
  on public.team_members for select
  using (status = 'published' or public.is_staff());

create policy "Public read site settings"
  on public.site_settings for select
  using (true);

create policy "Public read slug redirects"
  on public.slug_redirects for select
  using (true);

create policy "Public read media assets"
  on public.media_assets for select
  using (true);

-- Staff write policies: Content (admin & editor)
create policy "Content staff manage services"
  on public.services for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage service packages"
  on public.service_packages for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage testimonials"
  on public.testimonials for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage case studies"
  on public.case_studies for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage case study services"
  on public.case_study_services for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage faqs"
  on public.faqs for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage team members"
  on public.team_members for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

create policy "Content staff manage media assets"
  on public.media_assets for all
  using (public.current_staff_role() in ('admin', 'editor'))
  with check (public.current_staff_role() in ('admin', 'editor'));

-- Admin-only settings & staff management
create policy "Admin manage site settings"
  on public.site_settings for all
  using (public.current_staff_role() = 'admin')
  with check (public.current_staff_role() = 'admin');

create policy "Admin manage staff profiles"
  on public.staff_profiles for all
  using (public.current_staff_role() = 'admin')
  with check (public.current_staff_role() = 'admin');

create policy "Staff read own profile"
  on public.staff_profiles for select
  using (id = auth.uid());

-- Leads & appointments: NO public read/write (server handler uses service role)
create policy "Sales and admin read leads"
  on public.leads for select
  using (public.current_staff_role() in ('admin', 'sales_ops', 'viewer'));

create policy "Sales and admin update leads"
  on public.leads for update
  using (public.current_staff_role() in ('admin', 'sales_ops'))
  with check (public.current_staff_role() in ('admin', 'sales_ops'));

create policy "Sales and admin read appointments"
  on public.appointments for select
  using (public.current_staff_role() in ('admin', 'sales_ops', 'viewer'));

create policy "Sales and admin update appointments"
  on public.appointments for update
  using (public.current_staff_role() in ('admin', 'sales_ops'))
  with check (public.current_staff_role() in ('admin', 'sales_ops'));

create policy "Sales and admin read lead activities"
  on public.lead_activities for select
  using (public.current_staff_role() in ('admin', 'sales_ops', 'viewer'));

create policy "Sales and admin insert lead activities"
  on public.lead_activities for insert
  with check (public.current_staff_role() in ('admin', 'sales_ops'));

create policy "Admin read webhook events"
  on public.webhook_events for select
  using (public.current_staff_role() = 'admin');
