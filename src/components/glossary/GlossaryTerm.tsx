"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { track } from "@/lib/analytics/track";
import { Icon } from "@/components/ui/Icon";
import { GlossarySheet } from "./GlossarySheet";

interface GlossaryTermProps {
  locale: Locale;
  termId: string;
  label?: string;
}

export function GlossaryTerm({ locale, termId, label }: GlossaryTermProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          track("glossary_open", { termId });
        }}
        aria-label={label ? `${label} — explain` : `Explain ${termId}`}
        className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full text-ink-muted hover:bg-surface-alt hover:text-primary"
      >
        <Icon name="info" className="h-5 w-5" />
      </button>
      <GlossarySheet locale={locale} termId={open ? termId : null} onClose={() => setOpen(false)} />
    </>
  );
}
