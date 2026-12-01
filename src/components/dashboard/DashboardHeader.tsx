import Link from "next/link";
import type { GeoUnit } from "@/types/shard";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Icon } from "@/components/ui/Icon";
import { FreshnessChip } from "./FreshnessChip";

interface DashboardHeaderProps {
  locale: Locale;
  panchayatNameHi: string;
  panchayatNameEn: string;
  block: GeoUnit;
  district: GeoUnit;
  state: GeoUnit;
  asOf: string | null;
}

export function DashboardHeader({
  locale,
  panchayatNameHi,
  panchayatNameEn,
  block,
  district,
  state,
  asOf,
}: DashboardHeaderProps) {
  const t = getDictionary(locale);
  const primaryName = locale === "hi" ? panchayatNameHi : panchayatNameEn;
  const secondaryName = locale === "hi" ? panchayatNameEn : panchayatNameHi;
  const locLine =
    locale === "hi"
      ? `${block.nameHi} · ${district.nameHi} · ${state.nameHi}`
      : `${block.nameEn} · ${district.nameEn} · ${state.nameEn}`;

  return (
    <section className="space-y-2.5 border-b border-border pb-4">
      <Link
        href={`/${locale}/`}
        className="inline-flex min-h-[48px] items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
      >
        <Icon name="arrow-left" className="h-4 w-4" />
        <span>{t.dashboard.backToPicker}</span>
      </Link>
      <div>
        <h1 className="text-2xl font-bold text-ink">{primaryName}</h1>
        {secondaryName !== primaryName && (
          <p className="text-sm font-medium text-ink-muted">{secondaryName}</p>
        )}
        <p className="mt-0.5 text-sm text-ink-muted">{locLine}</p>
      </div>
      <FreshnessChip asOf={asOf} locale={locale} />
    </section>
  );
}
