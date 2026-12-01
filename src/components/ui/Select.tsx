import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
}

export function Select({ label, id, className = "", children, ...props }: SelectProps) {
  return (
    <label htmlFor={id} className="block space-y-1.5">
      <span className="block text-sm font-semibold text-ink-muted">{label}</span>
      <select
        id={id}
        className={`min-h-[48px] w-full rounded-xl border border-border bg-surface px-3 py-2 text-base text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50 ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
