"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";

export function LocaleToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}/`;
  const searchParams = useSearchParams();
  const targetLocale: Locale = locale === "hi" ? "en" : "hi";

  const swappedPath = pathname.replace(/^\/(hi|en)(?=\/|$)/, `/${targetLocale}`);
  const qs = searchParams.toString();
  const href = qs ? `${swappedPath}?${qs}` : swappedPath;

  return (
    <Link
      href={href}
      hrefLang={targetLocale}
      aria-label={locale === "hi" ? "Switch to English" : "हिंदी में देखें"}
      className="inline-flex min-h-[48px] min-w-[68px] items-center justify-center rounded-xl border border-border bg-surface px-3 text-sm font-bold text-primary hover:bg-surface-alt"
    >
      {locale === "hi" ? "हि | EN" : "EN | हि"}
    </Link>
  );
}
