"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent, type SafeAnalyticsProps } from "@/lib/analytics";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "ink";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C7F36B] text-[#0D1728] hover:bg-[#B6E84F] font-semibold shadow-sm border border-[#B2DE57]",
  secondary:
    "bg-[#ECEEE6] text-[#0D1728] hover:bg-[#E0E3D8] font-medium border border-[#DDE1D5]",
  outline:
    "bg-transparent text-current hover:bg-black/5 font-medium border border-current/25",
  ghost:
    "bg-transparent text-current hover:bg-black/5 font-medium border border-transparent",
  ink: "bg-[#0D1728] text-[#F7F8F3] hover:bg-[#152238] font-semibold border border-[#0D1728]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-lg",
  lg: "px-6 py-3.5 text-base rounded-xl",
};

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  analyticsEvent?: SafeAnalyticsProps;
}

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: () => void;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    analyticsEvent,
  } = props;

  const hasExplicitDisplay = /\b(?:hidden|block|inline-block|inline|flex|inline-flex|grid|inline-grid)\b/.test(
    className
  );
  const displayClass = hasExplicitDisplay ? "" : "inline-flex";
  const classes = `${displayClass} items-center justify-center gap-2 transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (typeof props.href === "string") {
    const { href, onClick } = props;
    return (
      <Link
        href={href}
        className={classes}
        onClick={() => {
          if (analyticsEvent) {
            trackEvent("cta_clicked", analyticsEvent);
          }
          onClick?.();
        }}
      >
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    onClick,
    variant: _v,
    size: _s,
    className: _c,
    children: _ch,
    analyticsEvent: _a,
    ...rest
  } = props;
  void _v;
  void _s;
  void _c;
  void _ch;
  void _a;

  return (
    <button
      {...rest}
      type={type}
      className={classes}
      onClick={(e) => {
        if (analyticsEvent) {
          trackEvent("cta_clicked", analyticsEvent);
        }
        onClick?.(e);
      }}
    >
      {children}
    </button>
  );
}
