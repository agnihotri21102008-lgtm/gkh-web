"use client";

import type { BlockIndexEntry } from "@/types/index-types";
import type { Locale } from "@/lib/i18n/config";
import { Select } from "@/components/ui/Select";

interface BlockSelectProps {
  locale: Locale;
  label: string;
  placeholder: string;
  blocks: BlockIndexEntry[];
  value: string;
  disabled?: boolean;
  onChange: (lgd: string) => void;
}

export function BlockSelect({
  locale,
  label,
  placeholder,
  blocks,
  value,
  disabled,
  onChange,
}: BlockSelectProps) {
  return (
    <Select
      id="picker-block"
      label={label}
      value={value}
      disabled={disabled || blocks.length === 0}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">{placeholder}</option>
      {blocks.map((bk) => (
        <option key={bk.lgd} value={bk.lgd}>
          {locale === "hi" ? `${bk.nameHi} (${bk.nameEn})` : bk.nameEn}
        </option>
      ))}
    </Select>
  );
}
