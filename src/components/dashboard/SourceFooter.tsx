import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Icon } from "@/components/ui/Icon";

export function SourceFooter({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-4">
      <Link
        href={`/${locale}/methodology/`}
        className="inline-flex min-h-[48px] items-center gap-1.5 text-base font-semibold text-primary hover:underline"
      >
        <span>{t.dashboard.sourceFooter}</span>
        <Icon name="chevron-right" className="h-5 w-5" />
      </Link>
      <Link
        href={`/${locale}/data-sources/`}
        className="inline-flex min-h-[48px] items-center text-sm font-medium text-ink-muted hover:text-primary"
      >
        {t.nav.sources}
      </Link>
    </div>
  );
}
