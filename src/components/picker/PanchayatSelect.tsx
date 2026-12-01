"use client";

import type { PanchayatEntry } from "@/types/shard";
import type { Locale } from "@/lib/i18n/config";
import { Select } from "@/components/ui/Select";

interface PanchayatSelectProps {
  locale: Locale;
  label: string;
  placeholder: string;
  panchayats: PanchayatEntry[];
  value: string;
  disabled?: boolean;
  onChange: (lgd: string) => void;
}

export function PanchayatSelect({
  locale,
  label,
  placeholder,
  panchayats,
  value,
  disabled,
  onChange,
}: PanchayatSelectProps) {
  return (
    <Select
      id="picker-panchayat"
      label={label}
      value={value}
      disabled={disabled || panchayats.length === 0}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {panchayats.map((p) => (
        <option key={p.lgd} value={p.lgd}>
          {locale === "hi" ? `${p.nameHi} (${p.nameEn})` : `${p.nameEn} (${p.nameHi})`}
        </option>
      ))}
    </Select>
  );
}
