import { cacheLife, cacheTag } from "next/cache";
import { getMeetingConfig, isSupabaseConfigured } from "@/lib/env";
import {
  SEED_CASE_STUDIES,
  SEED_FAQS,
  SEED_SERVICES,
  SEED_SITE_SETTINGS,
  SEED_TEAM_MEMBERS,
  SEED_TESTIMONIALS,
} from "@/lib/seed-data";
import { createPublicSupabaseClient } from "@/lib/supabase/server";
import type {
  CaseStudy,
  FaqItem,
  ServicePackage,
  ServiceWithPackages,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "@/lib/types";

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site_settings");

  const meetingConfig = getMeetingConfig();

  if (!isSupabaseConfigured()) {
    return {
      ...SEED_SITE_SETTINGS,
      booking_url: meetingConfig.bookingUrl ?? SEED_SITE_SETTINGS.booking_url,
      meeting_duration_mins:
        meetingConfig.durationMins ?? SEED_SITE_SETTINGS.meeting_duration_mins,
      meeting_instructions:
        meetingConfig.instructions ?? SEED_SITE_SETTINGS.meeting_instructions,
    };
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) return SEED_SITE_SETTINGS;

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", "default")
    .maybeSingle();

  if (error || !data) {
    return {
      ...SEED_SITE_SETTINGS,
      booking_url: meetingConfig.bookingUrl ?? SEED_SITE_SETTINGS.booking_url,
      meeting_duration_mins:
        meetingConfig.durationMins ?? SEED_SITE_SETTINGS.meeting_duration_mins,
      meeting_instructions:
        meetingConfig.instructions ?? SEED_SITE_SETTINGS.meeting_instructions,
    };
  }

  return {
    ...(data as SiteSettings),
    booking_url:
      (data as SiteSettings).booking_url || meetingConfig.bookingUrl || null,
    meeting_duration_mins:
      (data as SiteSettings).meeting_duration_mins ?? meetingConfig.durationMins,
    meeting_instructions:
      (data as SiteSettings).meeting_instructions || meetingConfig.instructions,
  };
}

export async function getPublishedServices(): Promise<ServiceWithPackages[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  if (!isSupabaseConfigured()) {
    return SEED_SERVICES.filter((s) => s.status === "published").sort(
      (a, b) => a.display_order - b.display_order
    );
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) return SEED_SERVICES;

  const { data: services, error } = await supabase
    .from("services")
    .select("*")
    .eq("status", "published")
    .order("display_order", { ascending: true });

  if (error || !services) {
    return SEED_SERVICES;
  }

  const { data: packages } = await supabase
    .from("service_packages")
    .select("*")
    .eq("is_active", true)
    .order("display_order", { ascending: true });

  const pkgByService = new Map<string, ServicePackage[]>();
  for (const pkg of (packages ?? []) as ServicePackage[]) {
    const list = pkgByService.get(pkg.service_id) ?? [];
    list.push(pkg);
    pkgByService.set(pkg.service_id, list);
  }

  return (services as ServiceWithPackages[]).map((svc) => ({
    ...svc,
    packages: pkgByService.get(svc.id) ?? [],
  }));
}

export async function getPublishedServiceBySlug(
  slug: string
): Promise<ServiceWithPackages | null> {
  const all = await getPublishedServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedCaseStudies(): Promise<CaseStudy[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("case_studies");

  if (!isSupabaseConfigured()) {
    return SEED_CASE_STUDIES.filter((c) => c.status === "published");
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) return SEED_CASE_STUDIES;

  const { data, error } = await supabase
    .from("case_studies")
    .select("*, case_study_services(service_id)")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) {
    return SEED_CASE_STUDIES;
  }

  return data.map((row: Record<string, unknown>) => {
    const links = Array.isArray(row.case_study_services)
      ? (row.case_study_services as Array<{ service_id: string }>).map(
          (l) => l.service_id
        )
      : [];
    return {
      ...(row as unknown as CaseStudy),
      service_ids: links,
    };
  });
}

export async function getPublishedCaseStudyBySlug(
  slug: string
): Promise<CaseStudy | null> {
  const all = await getPublishedCaseStudies();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function getSlugRedirect(
  entityType: "service" | "case_study",
  oldSlug: string
): Promise<string | null> {
  if (!isSupabaseConfigured()) return null;
  const supabase = createPublicSupabaseClient();
  if (!supabase) return null;

  const { data } = await supabase
    .from("slug_redirects")
    .select("new_slug")
    .eq("entity_type", entityType)
    .eq("old_slug", oldSlug)
    .maybeSingle();

  return data?.new_slug ?? null;
}

export async function getPublishedFaqs(serviceId?: string): Promise<FaqItem[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("faqs");

  let items: FaqItem[] = SEED_FAQS;

  if (isSupabaseConfigured()) {
    const supabase = createPublicSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("faqs")
        .select("*")
        .eq("status", "published")
        .order("display_order", { ascending: true });
      if (!error && data) {
        items = data as FaqItem[];
      }
    }
  }

  const published = items
    .filter((f) => f.status === "published")
    .sort((a, b) => a.display_order - b.display_order);

  if (!serviceId) return published;

  return published.filter(
    (f) =>
      f.related_service_ids.length === 0 ||
      f.related_service_ids.includes(serviceId)
  );
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("testimonials");

  if (!isSupabaseConfigured()) {
    return SEED_TESTIMONIALS.filter((t) => t.status === "published");
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) return SEED_TESTIMONIALS;

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("status", "published")
    .order("created_at", { ascending: false });

  if (error || !data) return SEED_TESTIMONIALS;
  return data as Testimonial[];
}

export async function getPublishedTeamMembers(): Promise<TeamMember[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("team_members");

  if (!isSupabaseConfigured()) {
    return SEED_TEAM_MEMBERS.filter((m) => m.status === "published");
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) return SEED_TEAM_MEMBERS;

  const { data, error } = await supabase
    .from("team_members")
    .select("*")
    .eq("status", "published")
    .order("display_order", { ascending: true });

  if (error || !data || data.length === 0) return SEED_TEAM_MEMBERS;
  return data as TeamMember[];
}
