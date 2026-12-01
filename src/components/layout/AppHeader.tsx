import Link from "next/link";
import { Suspense } from "react";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { LocaleToggle } from "./LocaleToggle";

export function AppHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 px-4 py-3">
        <Link
          href={`/${locale}/`}
          className="flex min-h-[48px] items-center gap-2.5 text-lg font-bold text-primary"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white"
          >
            ग
          </span>
          <span>{t.siteName}</span>
        </Link>
        <Suspense fallback={<span className="text-sm text-ink-muted">हि | EN</span>}>
          <LocaleToggle locale={locale} />
        </Suspense>
      </div>
    </header>
  );
}
