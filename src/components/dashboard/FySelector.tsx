"use client";

import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { formatFyDisplay } from "@/lib/domain/fiscalYear";
import { Select } from "@/components/ui/Select";

interface FySelectorProps {
  locale: Locale;
  years: string[];
  selectedFy: string;
  onChange: (fy: string) => void;
}

export function FySelector({ locale, years, selectedFy, onChange }: FySelectorProps) {
  const t = useT(locale);
  return (
    <Select
      id="fy-selector"
      label={t.dashboard.fyLabel}
      value={selectedFy}
      onChange={(e) => onChange(e.target.value)}
    >
      {years.map((fy) => (
        <option key={fy} value={fy}>
          {formatFyDisplay(fy, locale)}
        </option>
      ))}
    </Select>
  );
}
