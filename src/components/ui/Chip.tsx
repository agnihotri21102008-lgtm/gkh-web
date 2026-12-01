import type { HTMLAttributes } from "react";

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "ok" | "warn" | "info";
}

export function Chip({ tone = "neutral", className = "", children, ...props }: ChipProps) {
  const tones = {
    neutral: "bg-surface-alt text-ink-muted border-border",
    ok: "bg-[var(--color-ok-bg)] text-[var(--color-ok)] border-border",
    warn: "bg-warn-bg text-warn border-border",
    info: "bg-info-bg text-info border-border",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-medium ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
