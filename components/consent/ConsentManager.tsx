"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, X } from "lucide-react";
import {
  getStoredConsent,
  saveStoredConsent,
  type ConsentPreferences,
} from "@/lib/analytics";

export function ConsentManager({
  analyticsEnabled,
}: {
  analyticsEnabled: boolean;
}) {
  const [consent, setConsent] = useState<ConsentPreferences | null>(() =>
    getStoredConsent()
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState<boolean>(
    () => getStoredConsent()?.analytics ?? false
  );

  // Only show banner automatically when optional analytics is configured and user hasn't chosen yet
  const showBanner = analyticsEnabled && consent === null && !modalOpen;

  const handleAcceptAll = () => {
    const saved = saveStoredConsent(true);
    setConsent(saved);
    setAnalyticsDraft(true);
    setModalOpen(false);
  };

  const handleEssentialOnly = () => {
    const saved = saveStoredConsent(false);
    setConsent(saved);
    setAnalyticsDraft(false);
    setModalOpen(false);
  };

  const handleSavePreferences = () => {
    const saved = saveStoredConsent(analyticsDraft);
    setConsent(saved);
    setModalOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setAnalyticsDraft(consent?.analytics ?? false);
          setModalOpen(true);
        }}
        className="text-sm text-[#B8C2D1] underline-offset-4 hover:text-[#F7F8F3] hover:underline cursor-pointer"
      >
        Cookie preferences
      </button>

      {showBanner && (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-2xl rounded-2xl border border-[#DDE1D5] bg-white p-4 shadow-xl sm:p-5"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#0D1728]">
                Privacy &amp; cookie preferences
              </p>
              <p className="text-xs leading-relaxed text-[#4A5568]">
                We use essential storage for site functionality and optional analytics
                only with your permission.{" "}
                <Link href="/cookies" className="underline hover:text-[#0D1728]">
                  Cookie policy
                </Link>
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="rounded-lg border border-[#DDE1D5] bg-[#ECEEE6] px-3.5 py-2 text-xs font-medium text-[#0D1728] hover:bg-[#E0E3D8] cursor-pointer"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="rounded-lg border border-[#DDE1D5] bg-white px-3.5 py-2 text-xs font-medium text-[#0D1728] hover:bg-[#F7F8F3] cursor-pointer"
              >
                Manage
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="rounded-lg bg-[#C7F36B] px-3.5 py-2 text-xs font-semibold text-[#0D1728] hover:bg-[#B6E84F] cursor-pointer"
              >
                Accept analytics
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1728]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="consent-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#DDE1D5] bg-white p-6 text-[#0D1728] shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[#0D1728]" aria-hidden="true" />
                <h2 id="consent-dialog-title" className="text-lg font-semibold">
                  Cookie &amp; Privacy Preferences
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close preferences"
                className="rounded-lg p-1 text-[#4A5568] hover:bg-[#ECEEE6] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-[#DDE1D5] bg-[#F7F8F3] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">Strictly necessary</span>
                  <span className="text-xs font-medium text-[#4A5568]">
                    Always active
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#4A5568]">
                  Required for form security, navigation, and remembering your privacy
                  choices.
                </p>
              </div>

              <div className="rounded-xl border border-[#DDE1D5] p-3.5">
                <label className="flex cursor-pointer items-start justify-between gap-3">
                  <div>
                    <span className="block text-sm font-semibold">
                      Optional analytics
                    </span>
                    <span className="mt-1 block text-xs text-[#4A5568]">
                      {analyticsEnabled
                        ? "Helps us measure page performance and conversion flows without personal data."
                        : "Analytics is currently disabled site-wide by the site owner."}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    disabled={!analyticsEnabled}
                    checked={analyticsEnabled ? analyticsDraft : false}
                    onChange={(e) => setAnalyticsDraft(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#0D1728]"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={handleEssentialOnly}
                className="rounded-lg border border-[#DDE1D5] px-4 py-2 text-sm font-medium hover:bg-[#ECEEE6] cursor-pointer"
              >
                Essential only
              </button>
              <button
                type="button"
                onClick={handleSavePreferences}
                className="rounded-lg bg-[#C7F36B] px-4 py-2 text-sm font-semibold text-[#0D1728] hover:bg-[#B6E84F] cursor-pointer"
              >
                Save preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
