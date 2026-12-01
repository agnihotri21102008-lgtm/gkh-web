"use client";

import type { DistrictIndexEntry } from "@/types/index-types";
import type { Locale } from "@/lib/i18n/config";
import { Select } from "@/components/ui/Select";

interface DistrictSelectProps {
  locale: Locale;
  label: string;
  placeholder: string;
  districts: DistrictIndexEntry[];
  value: string;
  disabled?: boolean;
  onChange: (lgd: string) => void;
}

export function DistrictSelect({
  locale,
  label,
  placeholder,
  districts,
  value,
  disabled,
  onChange,
}: DistrictSelectProps) {
  return (
    <Select
      id="picker-district"
      label={label}
      value={value}
      disabled={disabled || districts.length === 0}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {districts.map((dt) => (
        <option key={dt.lgd} value={dt.lgd}>
          {locale === "hi" ? `${dt.nameHi} (${dt.nameEn})` : dt.nameEn}
        </option>
      ))}
    </Select>
  );
}
