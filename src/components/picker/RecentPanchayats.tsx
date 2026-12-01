"use client";

import Link from "next/link";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { useRecentPanchayats } from "@/hooks/useRecentPanchayats";
import { Icon } from "@/components/ui/Icon";

export function RecentPanchayats({ locale }: { locale: Locale }) {
  const t = useT(locale);
  const { items } = useRecentPanchayats();

  if (items.length === 0) return null;

  return (
    <section aria-label={t.picker.recentTitle} className="space-y-2">
      <h2 className="text-base font-bold text-ink">{t.picker.recentTitle}</h2>
      <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {items.map((item) => (
          <Link
            key={item.lgd}
            href={`/${locale}/gram/?c=${encodeURIComponent(item.lgd)}`}
            className="flex min-h-[52px] items-center justify-between gap-3 px-4 py-3 hover:bg-surface-alt"
          >
            <div>
              <div className="font-semibold text-ink">
                {locale === "hi" ? item.nameHi : item.nameEn}
              </div>
              <div className="text-sm text-ink-muted">
                {locale === "hi"
                  ? `${item.blockNameHi} · ${item.districtNameHi}`
                  : `${item.blockNameEn} · ${item.districtNameEn}`}
              </div>
            </div>
            <Icon name="chevron-right" className="h-5 w-5 text-primary" />
          </Link>
        ))}
      </div>
    </section>
  );
}
