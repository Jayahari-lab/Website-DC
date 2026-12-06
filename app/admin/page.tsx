import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { Badge } from "@/components/ui/Badge";
import { requireStaff } from "@/lib/auth";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const instant = false;

export default async function AdminOverviewPage() {
  const staff = await requireStaff();
  const supabase = await createServerSupabaseClient();

  const [leadsRes, apptsRes, servicesRes, activitiesRes] = supabase
    ? await Promise.all([
        supabase.from("leads").select("id", { count: "exact", head: true }),
        supabase
          .from("appointments")
          .select("id", { count: "exact", head: true }),
        supabase.from("services").select("id", { count: "exact", head: true }),
        supabase
          .from("lead_activities")
          .select("id, activity_type, summary, created_at")
          .order("created_at", { ascending: false })
          .limit(8),
      ])
    : [null, null, null, null];

  return (
    <AdminShell staff={staff}>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, {staff.display_name}
          </h1>
          <p className="mt-1 text-sm text-[#4A5568]">
            Manage DC Growth services, case studies, FAQs, leads, and appointments.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/admin/leads"
            className="rounded-2xl border border-[#DDE1D5] bg-white p-6 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              Total leads
            </p>
            <p className="mt-2 text-3xl font-bold">{leadsRes?.count ?? 0}</p>
          </Link>
          <Link
            href="/admin/appointments"
            className="rounded-2xl border border-[#DDE1D5] bg-white p-6 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              Appointments
            </p>
            <p className="mt-2 text-3xl font-bold">{apptsRes?.count ?? 0}</p>
          </Link>
          <Link
            href="/admin/services"
            className="rounded-2xl border border-[#DDE1D5] bg-white p-6 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5568]">
              Services
            </p>
            <p className="mt-2 text-3xl font-bold">{servicesRes?.count ?? 0}</p>
          </Link>
        </div>

        <section className="rounded-2xl border border-[#DDE1D5] bg-white p-6">
          <h2 className="text-lg font-bold">Recent lead activity</h2>
          {activitiesRes?.data && activitiesRes.data.length > 0 ? (
            <ul className="mt-4 divide-y divide-[#ECEEE6] text-sm">
              {activitiesRes.data.map((act) => (
                <li
                  key={act.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div className="flex items-center gap-2.5">
                    <Badge tone="neutral">{act.activity_type}</Badge>
                    <span>{act.summary}</span>
                  </div>
                  <span className="text-xs text-[#4A5568]">
                    {new Date(act.created_at).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-[#4A5568]">No recent activity yet.</p>
          )}
        </section>
      </div>
    </AdminShell>
  );
}
