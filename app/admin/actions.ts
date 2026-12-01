"use server";

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type {
  AppointmentStatus,
  LeadStatus,
  PricingDisplayMode,
  PublicationStatus,
} from "@/lib/types";

export async function signOutAction() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function updateServiceAction(formData: FormData) {
  await requireStaff(["admin", "editor"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "");
  const name = String(formData.get("name") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const short_summary = String(formData.get("short_summary") || "").trim();
  const full_description = String(formData.get("full_description") || "").trim();
  const status = String(formData.get("status") || "draft") as PublicationStatus;

  await supabase
    .from("services")
    .update({ name, slug, short_summary, full_description, status })
    .eq("id", id);

  revalidateTag("services", "max");
  redirect("/admin/services");
}

export async function updatePackageAction(formData: FormData) {
  await requireStaff(["admin", "editor"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "");
  const serviceId = String(formData.get("service_id") || "");
  const name = String(formData.get("name") || "").trim();
  const pricing_display_mode = String(
    formData.get("pricing_display_mode") || "custom_quote"
  ) as PricingDisplayMode;
  const rawAmount = String(formData.get("price_amount") || "").trim();
  const rawMax = String(formData.get("price_max_amount") || "").trim();
  const currency = String(formData.get("currency") || "USD").trim() || "USD";

  await supabase
    .from("service_packages")
    .update({
      name,
      pricing_display_mode,
      price_amount: rawAmount ? Number(rawAmount) : null,
      price_max_amount: rawMax ? Number(rawMax) : null,
      currency,
    })
    .eq("id", id);

  revalidateTag("services", "max");
  redirect(`/admin/services/${serviceId}`);
}

export async function saveCaseStudyAction(formData: FormData) {
  await requireStaff(["admin", "editor"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "").trim();
  const title = String(formData.get("title") || "").trim();
  const slug = String(formData.get("slug") || "").trim();
  const client_display_name = String(
    formData.get("client_display_name") || ""
  ).trim();
  const industry = String(formData.get("industry") || "").trim();
  const summary = String(formData.get("summary") || "").trim();
  const challenge = String(formData.get("challenge") || "").trim();
  const solution = String(formData.get("solution") || "").trim();
  const status = String(formData.get("status") || "draft") as PublicationStatus;
  const is_sample_project = formData.get("is_sample_project") === "on";
  const is_anonymized = formData.get("is_anonymized") === "on";

  const payload = {
    title,
    slug,
    client_display_name,
    industry,
    summary,
    challenge,
    solution,
    status,
    is_sample_project,
    is_anonymized,
    published_at: status === "published" ? new Date().toISOString() : null,
  };

  if (id && id !== "new") {
    await supabase.from("case_studies").update(payload).eq("id", id);
  } else {
    await supabase.from("case_studies").insert(payload);
  }

  revalidateTag("case_studies", "max");
  redirect("/admin/work");
}

export async function createFaqAction(formData: FormData) {
  await requireStaff(["admin", "editor"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const question = String(formData.get("question") || "").trim();
  const answer = String(formData.get("answer") || "").trim();
  const category = String(formData.get("category") || "General fit").trim();
  const status = String(formData.get("status") || "published") as PublicationStatus;

  if (question && answer) {
    await supabase
      .from("faqs")
      .insert({ question, answer, category, status });
  }

  revalidateTag("faqs", "max");
  redirect("/admin/content");
}

export async function toggleFaqStatusAction(formData: FormData) {
  await requireStaff(["admin", "editor"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "");
  const nextStatus = String(
    formData.get("next_status") || "draft"
  ) as PublicationStatus;

  await supabase.from("faqs").update({ status: nextStatus }).eq("id", id);
  revalidateTag("faqs", "max");
  redirect("/admin/content");
}

export async function updateLeadStatusAction(formData: FormData) {
  const staff = await requireStaff(["admin", "sales_ops"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "");
  const status = String(formData.get("status") || "new") as LeadStatus;

  await supabase.from("leads").update({ status }).eq("id", id);
  await supabase.from("lead_activities").insert({
    lead_id: id,
    activity_type: "status_changed",
    summary: `Lead status updated to ${status.replaceAll("_", " ")}`,
    actor_id: staff.id,
  });

  redirect(`/admin/leads/${id}`);
}

export async function updateAppointmentStatusAction(formData: FormData) {
  const staff = await requireStaff(["admin", "sales_ops"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  const id = String(formData.get("id") || "");
  const leadId = String(formData.get("lead_id") || "");
  const status = String(formData.get("status") || "confirmed") as AppointmentStatus;

  await supabase.from("appointments").update({ status }).eq("id", id);
  if (leadId) {
    await supabase.from("lead_activities").insert({
      lead_id: leadId,
      appointment_id: id,
      activity_type: "appointment_status_changed",
      summary: `Appointment marked as ${status.replaceAll("_", " ")} by staff`,
      actor_id: staff.id,
    });
  }

  redirect("/admin/appointments");
}

export async function updateSiteSettingsAction(formData: FormData) {
  await requireStaff(["admin"]);
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  await supabase
    .from("site_settings")
    .update({
      business_name: String(formData.get("business_name") || "DC Growth").trim(),
      contact_email: String(formData.get("contact_email") || "").trim() || null,
      contact_phone: String(formData.get("contact_phone") || "").trim() || null,
      location_label: String(formData.get("location_label") || "").trim() || null,
      booking_url: String(formData.get("booking_url") || "").trim() || null,
      response_time_wording: String(
        formData.get("response_time_wording") || ""
      ).trim(),
      default_seo_title: String(formData.get("default_seo_title") || "").trim(),
      default_seo_description: String(
        formData.get("default_seo_description") || ""
      ).trim(),
      analytics_enabled: formData.get("analytics_enabled") === "on",
    })
    .eq("id", "default");

  revalidateTag("site_settings", "max");
  redirect("/admin/settings");
}
