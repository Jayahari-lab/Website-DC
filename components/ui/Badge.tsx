import type { ReactNode } from "react";

type BadgeTone = "neutral" | "lime" | "ink" | "success" | "warning" | "error";

const TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-[#ECEEE6] text-[#0D1728] border-[#DDE1D5]",
  lime: "bg-[#C7F36B] text-[#0D1728] border-[#B2DE57]",
  ink: "bg-[#0D1728] text-[#F7F8F3] border-[#0D1728]",
  success: "bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]",
  warning: "bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]",
  error: "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]",
};

export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
