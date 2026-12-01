"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { parseAttributionFromSearchParams } from "@/lib/attribution";

export function ContactForm({
  policyVersion,
  previewMode,
}: {
  policyVersion: string;
  previewMode: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [idempotencyKey] = useState<string>(() => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `contact_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [enquiryType, setEnquiryType] = useState("General question");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setFormError(null);
    setFieldErrors({});
    setSubmitting(true);

    const attribution = parseAttributionFromSearchParams(
      searchParams,
      typeof document !== "undefined" ? document.referrer || null : null,
      typeof window !== "undefined" ? window.location.pathname : "/contact"
    );

    try {
      const response = await fetch("/api/leads/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          enquiry_type: enquiryType,
          message,
          consent_accepted: consentAccepted,
          policy_version: policyVersion,
          idempotency_key: idempotencyKey,
          honeypot,
          attribution,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string[]>;
        bookingRef?: string;
      };

      if (!response.ok || !data.ok) {
        setFormError(data.error || "Please check your details and try again.");
        setFieldErrors(data.fieldErrors || {});
        trackEvent("form_error", {
          form: "contact",
          category: response.status === 400 ? "validation" : "server",
        });
        setSubmitting(false);
        return;
      }

      trackEvent("contact_submitted", {
        enquiry_type: enquiryType,
        source: attribution.source_channel,
      });

      router.push(
        `/thank-you?type=contact&ref=${encodeURIComponent(data.bookingRef || "")}`
      );
    } catch {
      setFormError(
        "Network error while sending your enquiry. Your message is preserved—please try again."
      );
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[#DDE1D5] bg-white p-6 sm:p-8"
    >
      {previewMode && (
        <div
          role="status"
          className="rounded-xl border border-[#FDE68A] bg-[#FEF3C7] p-4 text-xs text-[#92400E]"
        >
          <strong>Preview mode:</strong> Real submissions are disabled because
          database credentials are not configured.
        </div>
      )}

      {formError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEE2E2] p-4 text-sm text-[#991B1B]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{formError}</span>
        </div>
      )}

      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-confirm">Leave blank</label>
        <input
          id="contact-website-confirm"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#0D1728]"
          >
            Name <span className="text-[#991B1B]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          />
          {fieldErrors.name?.[0] && (
            <p className="mt-1 text-xs text-[#991B1B]">{fieldErrors.name[0]}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#0D1728]"
          >
            Email <span className="text-[#991B1B]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1 text-xs text-[#991B1B]">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-[#0D1728]"
          >
            Company <span className="text-xs text-[#4A5568]">(optional)</span>
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          />
        </div>

        <div>
          <label
            htmlFor="contact-type"
            className="block text-sm font-semibold text-[#0D1728]"
          >
            Enquiry type <span className="text-[#991B1B]">*</span>
          </label>
          <select
            id="contact-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
          >
            <option value="General question">General question</option>
            <option value="Partnership">Partnership</option>
            <option value="Existing client support">Existing client support</option>
            <option value="Privacy or data request">Privacy or data request</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#0D1728]"
        >
          Message <span className="text-[#991B1B]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          className="mt-1.5 w-full rounded-lg border border-[#C2C8B8] bg-white px-3.5 py-2.5 text-sm text-[#0D1728]"
        />
        {fieldErrors.message?.[0] && (
          <p className="mt-1 text-xs text-[#991B1B]">{fieldErrors.message[0]}</p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[#4A5568]">
          <input
            type="checkbox"
            required
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#0D1728]"
          />
          <span>
            I agree to DC Growth storing my enquiry to respond, in accordance with
            the{" "}
            <Link href="/privacy" className="underline text-[#0D1728]">
              Privacy Policy
            </Link>
            . <span className="text-[#991B1B]">*</span>
          </span>
        </label>
        {fieldErrors.consent_accepted?.[0] && (
          <p className="mt-1 text-xs text-[#991B1B]">
            {fieldErrors.consent_accepted[0]}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={submitting}
        className="w-full sm:w-auto"
      >
        {submitting ? "Sending enquiry…" : "Send enquiry"}
      </Button>
    </form>
  );
}
