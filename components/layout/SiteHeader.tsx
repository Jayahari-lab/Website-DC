"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Suspense, useState } from "react";
import { Button } from "@/components/ui/Button";

const PRIMARY_NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
];

function SiteHeaderShell({
  businessName,
  pathname,
  mobileOpen,
  setMobileOpen,
}: {
  businessName: string;
  pathname: string;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DDE1D5] bg-[#F7F8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0D1728]"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D1728] text-xs font-bold text-[#C7F36B]"
            aria-hidden="true"
          >
            DC
          </span>
          <span>{businessName}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {PRIMARY_NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-[#0D1728] underline decoration-[#C7F36B] decoration-2 underline-offset-8"
                    : "text-[#4A5568] hover:text-[#0D1728]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Button
            href="/book"
            size="sm"
            variant="primary"
            analyticsEvent={{ label: "Book a consultation", section: "header" }}
            className="hidden sm:inline-flex"
          >
            Book a consultation
          </Button>
          <Button
            href="/book"
            size="sm"
            variant="primary"
            analyticsEvent={{ label: "Book a consultation", section: "header_mobile" }}
            className="sm:hidden"
          >
            Book call
          </Button>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-[#DDE1D5] bg-white p-2 text-[#0D1728] hover:bg-[#ECEEE6] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#DDE1D5] bg-[#F7F8F3] px-4 py-4 md:hidden"
        >
          <ul className="space-y-1">
            {PRIMARY_NAV.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
                      active
                        ? "bg-[#ECEEE6] text-[#0D1728]"
                        : "text-[#4A5568] hover:bg-[#ECEEE6] hover:text-[#0D1728]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-medium text-[#4A5568] hover:bg-[#ECEEE6] hover:text-[#0D1728]"
              >
                Contact
              </Link>
            </li>
            <li className="pt-2">
              <Button
                href="/book"
                size="md"
                variant="primary"
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Book a consultation
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function SiteHeaderWithPathname({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <SiteHeaderShell
      businessName={businessName}
      pathname={pathname}
      mobileOpen={mobileOpen}
      setMobileOpen={setMobileOpen}
    />
  );
}

export function SiteHeader({ businessName = "DC Growth" }: { businessName?: string }) {
  return (
    <Suspense
      fallback={
        <SiteHeaderShell
          businessName={businessName}
          pathname=""
          mobileOpen={false}
          setMobileOpen={() => {}}
        />
      }
    >
      <SiteHeaderWithPathname businessName={businessName} />
    </Suspense>
  );
}
