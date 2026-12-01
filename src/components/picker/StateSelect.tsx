"use client";

import type { StateIndexEntry } from "@/types/index-types";
import type { Locale } from "@/lib/i18n/config";
import { Select } from "@/components/ui/Select";

interface StateSelectProps {
  locale: Locale;
  label: string;
  placeholder: string;
  states: StateIndexEntry[];
  value: string;
  onChange: (lgd: string) => void;
}

export function StateSelect({
  locale,
  label,
  placeholder,
  states,
  value,
  onChange,
}: StateSelectProps) {
  return (
    <Select
      id="picker-state"
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {states.map((st) => (
        <option key={st.lgd} value={st.lgd}>
          {locale === "hi" ? `${st.nameHi} (${st.nameEn})` : `${st.nameEn} (${st.nameHi})`}
        </option>
      ))}
    </Select>
  );
}
