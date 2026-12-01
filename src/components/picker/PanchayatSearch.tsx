"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SearchIndexTuple } from "@/types/index-types";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { buildFuse } from "@/lib/search/buildFuse";
import { track } from "@/lib/analytics/track";
import { Icon } from "@/components/ui/Icon";

interface PanchayatSearchProps {
  locale: Locale;
  rows: SearchIndexTuple[];
}

export function PanchayatSearch({ locale, rows }: PanchayatSearchProps) {
  const t = useT(locale);
  const [query, setQuery] = useState("");

  const fuse = useMemo(() => buildFuse(rows), [rows]);

  const results = useMemo(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];
    return fuse.search(trimmed, { limit: 8 }).map((r) => r.item);
  }, [fuse, query]);

  return (
    <div className="space-y-2">
      <label htmlFor="panchayat-search-input" className="block text-sm font-semibold text-ink-muted">
        {t.picker.searchLabel}
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted">
          <Icon name="search" className="h-5 w-5" />
        </span>
        <input
          id="panchayat-search-input"
          type="search"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            setQuery(val);
            if (val.trim().length === 2) {
              track("search_used", { qLen: val.trim().length });
            }
          }}
          placeholder={t.picker.searchPlaceholder}
          className="min-h-[48px] w-full rounded-xl border border-border bg-surface pl-11 pr-4 py-2 text-base text-ink placeholder:text-ink-muted/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        />
      </div>
      {query.trim().length >= 2 && (
        <div className="rounded-xl border border-border bg-surface divide-y divide-border" role="listbox">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-ink-muted">{t.picker.noResults}</p>
          ) : (
            results.map((item) => (
              <Link
                key={item.lgd}
                href={`/${locale}/gram/?c=${encodeURIComponent(item.lgd)}`}
                className="flex min-h-[48px] items-center justify-between gap-2 px-4 py-2.5 hover:bg-surface-alt"
              >
                <div>
                  <div className="font-semibold text-ink">
                    {locale === "hi" ? item.nameHi : item.nameEn}
                  </div>
                  <div className="text-sm text-ink-muted">
                    {locale === "hi" ? item.nameEn : item.nameHi}
                  </div>
                </div>
                <Icon name="chevron-right" className="h-5 w-5 text-ink-muted" />
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
