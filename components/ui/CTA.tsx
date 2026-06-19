"use client";

import type { ReactNode } from "react";
import type { ConversionContext, ConversionEventName } from "@/config/tracking";
import { trackConversion } from "@/lib/tracking";

type CTAProps = {
  variant: "primary" | "secondary" | "text";
  href: string;
  label: string;
  ariaLabel?: string;
  external?: boolean;
  icon?: ReactNode;
  className?: string;
  trackingEvent?: ConversionEventName;
  trackingContext?: ConversionContext;
};

const variantClasses: Record<CTAProps["variant"], string> = {
  primary:
    "bg-[var(--color-primary)] text-[#fff] hover:bg-[#1b2e28] active:translate-y-px",
  secondary:
    "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-primary)] hover:border-[var(--color-primary)] active:translate-y-px",
  text: "text-[var(--color-primary)] hover:text-[var(--color-terracotta)]",
};

export function CTA({
  variant,
  href,
  label,
  ariaLabel,
  external,
  icon,
  className,
  trackingEvent,
  trackingContext,
}: CTAProps) {
  const handleClick = () => {
    if (trackingEvent && trackingContext) {
      trackConversion(trackingEvent, trackingContext);
    }
  };

  return (
    <a
      href={href}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      style={variant === "primary" ? { color: "#fff" } : undefined}
      className={[
        "inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-center text-[0.95rem] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[rgb(36_59_52_/_0.42)]",
        variantClasses[variant],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon ? <span className="shrink-0" aria-hidden="true">{icon}</span> : null}
      <span className="leading-tight">{label}</span>
    </a>
  );
}
