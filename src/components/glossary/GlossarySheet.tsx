"use client";

import type { Locale } from "@/lib/i18n/config";
import { getGlossary } from "@/lib/i18n/getDictionary";
import { BottomSheet } from "@/components/ui/BottomSheet";

interface GlossarySheetProps {
  locale: Locale;
  termId: string | null;
  onClose: () => void;
}

export function GlossarySheet({ locale, termId, onClose }: GlossarySheetProps) {
  const glossary = getGlossary(locale);
  const entry = termId ? glossary[termId as keyof typeof glossary] : null;

  return (
    <BottomSheet
      open={Boolean(entry)}
      title={entry?.term ?? ""}
      onClose={onClose}
    >
      {entry && (
        <div className="space-y-3 text-base text-ink">
          <p className="font-semibold text-primary">{entry.short}</p>
          <p>{entry.detail}</p>
          <p className="rounded-xl border border-border bg-surface-alt p-3 text-sm text-ink-muted">
            {entry.example}
          </p>
        </div>
      )}
    </BottomSheet>
  );
}
