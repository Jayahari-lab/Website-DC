export type PublicationStatus = "draft" | "published" | "archived";

export type PricingDisplayMode =
  | "fixed"
  | "starting_at"
  | "monthly_retainer"
  | "price_range"
  | "custom_quote";

export type StaffRole = "admin" | "editor" | "sales_ops" | "viewer";

export type LeadStatus =
  | "new"
  | "reviewing"
  | "qualified"
  | "consultation_booked"
  | "proposal_sent"
  | "won"
  | "lost"
  | "disqualified"
  | "spam";

export type AppointmentStatus =
  | "pending_confirmation"
  | "confirmed"
  | "rescheduled"
  | "cancelled_by_prospect"
  | "cancelled_by_dc_growth"
  | "completed"
  | "no_show";

export interface Service {
  id: string;
  name: string;
  slug: string;
  short_summary: string;
  full_description: string;
  icon: string;
  target_problems: string[];
  target_outcomes: string[];
  ideal_customer: string;
  display_order: number;
  featured: boolean;
  status: PublicationStatus;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface ServicePackage {
  id: string;
  service_id: string;
  name: string;
  description: string;
  pricing_display_mode: PricingDisplayMode;
  price_amount: number | null;
  price_max_amount: number | null;
  currency: string;
  billing_period: string | null;
  included_items: string[];
  excluded_items: string[];
  add_ons: string[];
  cost_drivers: string[];
  cta_label: string;
  display_order: number;
  is_active: boolean;
}

export interface ServiceWithPackages extends Service {
  packages: ServicePackage[];
}

export interface CaseStudyResultItem {
  label: string;
  value: string;
  context?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  slug: string;
  client_display_name: string;
  is_anonymized: boolean;
  is_sample_project: boolean;
  industry: string;
  summary: string;
  challenge: string;
  constraints: string;
  strategy: string;
  solution: string;
  results: CaseStudyResultItem[];
  results_context: string;
  testimonial_id: string | null;
  hero_image_url: string | null;
  gallery_urls: string[];
  status: PublicationStatus;
  published_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  service_ids: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  person_display_name: string;
  role_company: string;
  photo_url: string | null;
  approval_notes: string | null;
  featured: boolean;
  status: PublicationStatus;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  related_service_ids: string[];
  display_order: number;
  status: PublicationStatus;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  biography: string;
  photo_url: string | null;
  social_links: Record<string, string>;
  display_order: number;
  status: PublicationStatus;
}

export interface SiteSettings {
  id: string;
  business_name: string;
  contact_email: string | null;
  contact_phone: string | null;
  location_label: string | null;
  social_links: Record<string, string>;
  default_seo_title: string;
  default_seo_description: string;
  booking_url: string | null;
  meeting_duration_mins: number | null;
  meeting_instructions: string | null;
  response_time_wording: string;
  analytics_enabled: boolean;
  privacy_policy_version: string;
  terms_version: string;
  cookie_policy_version: string;
}

export interface Lead {
  id: string;
  booking_ref: string;
  idempotency_key: string | null;
  name: string;
  email: string;
  company: string | null;
  website_url: string | null;
  role: string | null;
  service_interest: string;
  business_goal: string;
  budget_range: string | null;
  start_timeline: string | null;
  message: string | null;
  enquiry_type: string;
  source_channel: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  referrer: string | null;
  landing_path: string | null;
  consent_accepted: boolean;
  consent_timestamp: string | null;
  policy_version: string | null;
  status: LeadStatus;
  owner_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface Appointment {
  id: string;
  lead_id: string;
  booking_ref: string;
  provider: string;
  provider_event_id: string | null;
  appointment_type: string;
  start_time: string;
  end_time: string;
  display_timezone: string;
  status: AppointmentStatus;
  cancellation_reason: string | null;
  cancelled_at: string | null;
  rescheduled_at: string | null;
  meeting_link: string | null;
  last_provider_event_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface LeadActivity {
  id: string;
  lead_id: string;
  appointment_id: string | null;
  activity_type: string;
  summary: string;
  metadata: Record<string, unknown>;
  actor_id: string | null;
  created_at: string;
}

export interface StaffProfile {
  id: string;
  email: string;
  display_name: string;
  role: StaffRole;
  is_active: boolean;
}
