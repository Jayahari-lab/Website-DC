import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { StaffProfile, StaffRole } from "@/lib/types";

export function canManageContent(role: StaffRole): boolean {
  return role === "admin" || role === "editor";
}

export function canManageLeads(role: StaffRole): boolean {
  return role === "admin" || role === "sales_ops";
}

export function canViewLeads(role: StaffRole): boolean {
  return role === "admin" || role === "sales_ops" || role === "viewer";
}

export function canManageSettings(role: StaffRole): boolean {
  return role === "admin";
}

export async function getCurrentStaff(): Promise<StaffProfile | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from("staff_profiles")
    .select("id, email, display_name, role, is_active")
    .eq("id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (profileError || !profile) {
    return null;
  }

  return profile as StaffProfile;
}

export async function requireStaff(
  allowedRoles?: StaffRole[]
): Promise<StaffProfile> {
  const staff = await getCurrentStaff();
  if (!staff) {
    redirect("/admin/login");
  }

  if (allowedRoles && !allowedRoles.includes(staff.role)) {
    redirect("/admin?error=forbidden");
  }

  return staff;
}
