"use client";

import { Calendar, CheckCircle2, Clock, RefreshCw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

interface BookingStatusResponse {
  bookingRef: string;
  status: string;
  startTime?: string;
  endTime?: string;
  displayTimezone?: string;
  meetingLink?: string | null;
  durationMins?: number | null;
  meetingInstructions?: string | null;
  bookingUrl?: string | null;
  error?: string;
}

function BookingConfirmedInner() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref") || "";
  const token = searchParams.get("token") || "";
  const hasParams = Boolean(ref && token);

  const [data, setData] = useState<BookingStatusResponse | null>(null);
  const [loading, setLoading] = useState(hasParams);
  const [error, setError] = useState<string | null>(
    hasParams ? null : "Missing or invalid confirmation reference."
  );
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    if (!ref || !token) return;
    let cancelled = false;

    async function fetchStatus() {
      try {
        const res = await fetch(
          `/api/booking-status?ref=${encodeURIComponent(ref)}&token=${encodeURIComponent(token)}`
        );
        const json = (await res.json()) as BookingStatusResponse;
        if (cancelled) return;
        if (!res.ok) {
          setError(json.error || "Unable to verify booking status.");
        } else {
          setError(null);
          setData(json);
          if (json.status === "confirmed") {
            trackEvent("booking_confirmed", { status: json.status });
          }
        }
      } catch {
        if (!cancelled) {
          setError("Network error while checking confirmation status.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void fetchStatus();
    return () => {
      cancelled = true;
    };
  }, [ref, token, refreshTick]);

  const handleRefresh = () => {
    if (!ref || !token) {
      setError("Missing or invalid confirmation reference.");
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    setRefreshTick((t) => t + 1);
  };

  if (loading) {
    return (
      <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 text-sm text-[#4A5568]">
        Verifying your booking confirmation…
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 space-y-4">
        <Badge tone="error">Verification unavailable</Badge>
        <h1 className="text-2xl font-bold text-[#0D1728]">
          We couldn&apos;t verify that booking link
        </h1>
        <p className="text-sm text-[#4A5568]">
          {error || "Please check your confirmation email or contact our team."}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/book" variant="primary">
            Request a consultation
          </Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    );
  }

  const isConfirmed =
    data.status === "confirmed" || data.status === "rescheduled";

  return (
    <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 sm:p-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge tone={isConfirmed ? "success" : "warning"}>
          {isConfirmed ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              {data.status === "rescheduled"
                ? "Consultation rescheduled"
                : "Consultation confirmed"}
            </>
          ) : (
            <>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Awaiting calendar confirmation
            </>
          )}
        </Badge>

        <button
          type="button"
          onClick={handleRefresh}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5568] hover:text-[#0D1728] cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Refresh status
        </button>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-[#0D1728]">
        {isConfirmed
          ? "Your consultation is scheduled"
          : "Your qualification is saved—waiting on calendar confirmation"}
      </h1>

      <div className="space-y-3 rounded-2xl bg-[#F7F8F3] p-5 text-sm">
        <p>
          <span className="text-[#4A5568]">Reference: </span>
          <code className="font-mono font-semibold text-[#0D1728]">
            {data.bookingRef}
          </code>
        </p>
        {data.startTime && (
          <p className="flex items-center gap-2 text-[#0D1728]">
            <Calendar className="h-4 w-4 text-[#4A5568]" aria-hidden="true" />
            <span>
              {new Date(data.startTime).toLocaleString("en-US", {
                dateStyle: "full",
                timeStyle: "short",
                timeZone: data.displayTimezone || "UTC",
              })}{" "}
              ({data.displayTimezone || "UTC"})
            </span>
          </p>
        )}
        {data.durationMins && (
          <p className="text-[#4A5568]">Duration: {data.durationMins} minutes</p>
        )}
        {data.meetingLink && (
          <p>
            <a
              href={data.meetingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0D1728] underline"
            >
              Join meeting link →
            </a>
          </p>
        )}
      </div>

      {data.meetingInstructions && (
        <div className="rounded-2xl border border-[#DDE1D5] p-5 text-sm">
          <h2 className="font-semibold text-[#0D1728]">Preparation checklist</h2>
          <p className="mt-1.5 text-[#4A5568]">{data.meetingInstructions}</p>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        <Button href="/" variant="primary">
          Return home
        </Button>
        <Button href="/contact" variant="secondary">
          Need to reschedule or cancel? Contact us
        </Button>
      </div>
    </div>
  );
}

export default function BookingConfirmedPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24">
      <Suspense
        fallback={
          <div className="rounded-3xl border border-[#DDE1D5] bg-white p-8 text-sm text-[#4A5568]">
            Loading booking confirmation…
          </div>
        }
      >
        <BookingConfirmedInner />
      </Suspense>
    </div>
  );
}
