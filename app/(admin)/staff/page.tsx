import { redirect } from "next/navigation";
import { requireStaff, canManageContent } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import Link from "next/link";

export const instant = false;

export const metadata = {
  title: "Staff Management",
  description: "Admin portal for managing DC Growth staff members",
};

export default async function StaffPage() {
  const staff = await requireStaff(["admin"]);

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/admin?error=supabase_unconfigured");
  }
  const { data: staffList, error } = await supabase
    .from("staff_profiles")
    .select("id, email, display_name, role, is_active")
    .order("display_name");

  if (error) {
    // In a real app you might log this.
    redirect("/admin?error=staff_fetch_failed");
  }

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Staff Members</h2>
      <table className="min-w-full bg-white border">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Email</th>
            <th className="px-4 py-2 text-left">Role</th>
            <th className="px-4 py-2 text-left">Active</th>
            {canManageContent(staff.role) && <th className="px-4 py-2">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {staffList?.map((s) => (
            <tr key={s.id} className="border-t">
              <td className="px-4 py-2">{s.display_name}</td>
              <td className="px-4 py-2">{s.email}</td>
              <td className="px-4 py-2 capitalize">{s.role}</td>
              <td className="px-4 py-2">{s.is_active ? "Yes" : "No"}</td>
              {canManageContent(staff.role) && (
                <td className="px-4 py-2 space-x-2">
                  <Link href={`/admin/staff/${s.id}`} className="text-blue-600 hover:underline">
                    Edit
                  </Link>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
