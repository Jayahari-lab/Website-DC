import { ReactNode } from "react";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
import Link from "next/link";

// Admin layout that ensures a logged‑in staff member with appropriate role.
export default async function AdminLayout({ children }: { children: ReactNode }) {
  // Require any staff (admin/editor/sales_ops) to access admin area.
  // Adjust allowedRoles if you add more pages with stricter permissions.
  await requireStaff();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-md p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">DC Growth Admin</h1>
        <nav className="space-x-4">
          <Link href="/admin" className="text-blue-600 hover:underline">
            Dashboard
          </Link>
          <Link href="/admin/staff" className="text-blue-600 hover:underline">
            Staff
          </Link>
          {/* Add more admin links here */}
        </nav>
      </header>
      <main className="container mx-auto p-6">{children}</main>
    </div>
  );
}
