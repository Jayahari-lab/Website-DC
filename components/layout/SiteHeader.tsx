"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Suspense, useEffect, useRef, useState } from "react";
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
  hasLiveCalendar,
  pathname,
  mobileOpen,
  setMobileOpen,
}: {
  businessName: string;
  hasLiveCalendar: boolean;
  pathname: string;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const fullCtaLabel = hasLiveCalendar
    ? "Book a consultation"
    : "Request a consultation";
  const compactCtaLabel = hasLiveCalendar ? "Book call" : "Request call";

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen, setMobileOpen]);

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#DDE1D5] bg-[#F7F8F3]/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6 sm:py-3.5">
        <Link
          href="/"
          className="flex min-w-0 shrink-0 items-center gap-2 text-base font-bold tracking-tight text-[#0D1728] sm:gap-2.5 sm:text-lg"
        >
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0D1728] text-xs font-bold text-[#C7F36B] sm:h-8 sm:w-8"
            aria-hidden="true"
          >
            DC
          </span>
          <span className="whitespace-nowrap">{businessName}</span>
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

        <div className="flex shrink-0 items-center gap-2">
          <Button
            href="/book"
            size="sm"
            variant="primary"
            analyticsEvent={{ label: fullCtaLabel, section: "header" }}
            className="px-2.5 py-2 text-xs sm:px-3.5 sm:text-sm"
          >
            <span className="sm:hidden">{compactCtaLabel}</span>
            <span className="hidden sm:inline">{fullCtaLabel}</span>
          </Button>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DDE1D5] bg-white text-[#0D1728] hover:bg-[#ECEEE6] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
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
                {fullCtaLabel}
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

function SiteHeaderWithPathname({
  businessName,
  hasLiveCalendar,
}: {
  businessName: string;
  hasLiveCalendar: boolean;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <SiteHeaderShell
      businessName={businessName}
      hasLiveCalendar={hasLiveCalendar}
      pathname={pathname}
      mobileOpen={mobileOpen}
      setMobileOpen={setMobileOpen}
    />
  );
}

export function SiteHeader({
  businessName = "DC Growth",
  hasLiveCalendar = false,
}: {
  businessName?: string;
  hasLiveCalendar?: boolean;
}) {
  return (
    <Suspense
      fallback={
        <SiteHeaderShell
          businessName={businessName}
          hasLiveCalendar={hasLiveCalendar}
          pathname=""
          mobileOpen={false}
          setMobileOpen={() => {}}
        />
      }
    >
      <SiteHeaderWithPathname
        businessName={businessName}
        hasLiveCalendar={hasLiveCalendar}
      />
    </Suspense>
  );
}
