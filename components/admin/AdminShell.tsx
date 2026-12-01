import Link from "next/link";
import type { ReactNode } from "react";
import { signOutAction } from "@/app/admin/actions";
import { Badge } from "@/components/ui/Badge";
import { canManageContent, canManageSettings, canViewLeads } from "@/lib/auth";
import type { StaffProfile } from "@/lib/types";

export function AdminShell({
  staff,
  children,
}: {
  staff: StaffProfile;
  children: ReactNode;
}) {
  const navItems = [
    { href: "/admin", label: "Overview", show: true },
    {
      href: "/admin/services",
      label: "Services",
      show: canManageContent(staff.role),
    },
    { href: "/admin/work", label: "Work", show: canManageContent(staff.role) },
    {
      href: "/admin/content",
      label: "FAQs & Content",
      show: canManageContent(staff.role),
    },
    { href: "/admin/leads", label: "Leads", show: canViewLeads(staff.role) },
    {
      href: "/admin/appointments",
      label: "Appointments",
      show: canViewLeads(staff.role),
    },
    {
      href: "/admin/settings",
      label: "Settings",
      show: canManageSettings(staff.role),
    },
  ].filter((item) => item.show);

  return (
    <div className="min-h-screen bg-[#F7F8F3] text-[#0D1728]">
      <header className="border-b border-[#DDE1D5] bg-[#0D1728] text-[#F7F8F3]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="font-bold tracking-tight">
              DC Growth Admin
            </Link>
            <Badge tone="lime">{staff.role}</Badge>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-wrap items-center gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-[#B8C2D1] hover:text-[#C7F36B]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 text-xs">
            <Link href="/" className="text-[#B8C2D1] hover:text-white">
              View site
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-lg border border-[#334155] px-3 py-1.5 text-xs font-medium text-[#F7F8F3] hover:bg-white/10 cursor-pointer"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
