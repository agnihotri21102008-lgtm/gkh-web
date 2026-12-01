import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

export function Disclaimer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <p className="rounded-xl border border-border bg-surface-alt px-3.5 py-2.5 text-sm text-ink-muted">
      {t.disclaimer}
    </p>
  );
}
