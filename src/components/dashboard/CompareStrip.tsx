import type { BlockStats } from "@/types/index-types";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { formatIndianNumber } from "@/lib/format/number";
import { Card } from "@/components/ui/Card";

interface CompareStripProps {
  locale: Locale;
  panchayatLgd: string;
  stats: BlockStats | null;
}

export function CompareStrip({ locale, panchayatLgd, stats }: CompareStripProps) {
  const t = getDictionary(locale);
  if (!stats) return null;

  const pRanks = stats.panchayats[panchayatLgd];
  if (!pRanks) return null;

  const rows = [
    {
      label: locale === "hi" ? "प्रति परिवार खर्च" : "Spend per household",
      rank: pRanks.expPerHouseholdRs,
      blockAvg: stats.blockAverage.expPerHouseholdRs,
      distAvg: stats.districtAverage.expPerHouseholdRs,
      fmt: (v: number) => `₹${formatIndianNumber(v, 0)}`,
    },
    {
      label: locale === "hi" ? "औसत काम (दिन)" : "Avg days worked",
      rank: pRanks.avgDaysPerHousehold,
      blockAvg: stats.blockAverage.avgDaysPerHousehold,
      distAvg: stats.districtAverage.avgDaysPerHousehold,
      fmt: (v: number) => (locale === "hi" ? `${v.toFixed(1)} दिन` : `${v.toFixed(1)} d`),
    },
    {
      label: locale === "hi" ? "समय पर भुगतान" : "On-time payment",
      rank: pRanks.paymentsOnTimePct,
      blockAvg: stats.blockAverage.paymentsOnTimePct,
      distAvg: stats.districtAverage.paymentsOnTimePct,
      fmt: (v: number) => `${v.toFixed(1)}%`,
    },
  ].filter((r) => r.rank !== null);

  if (rows.length === 0) return null;

  return (
    <Card className="space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{t.dashboard.compareTitle}</h2>
        <span className="text-xs text-ink-muted">{stats.fy}</span>
      </div>
      <div className="divide-y divide-border">
        {rows.map((row) => (
          <div key={row.label} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-ink">{row.label}</div>
              <div className="text-xs text-ink-muted tabular-nums">
                {locale === "hi" ? "ब्लॉक औसत: " : "Block avg: "}
                {row.blockAvg !== null ? row.fmt(row.blockAvg) : "—"}
                {" · "}
                {locale === "hi" ? "ज़िला औसत: " : "District avg: "}
                {row.distAvg !== null ? row.fmt(row.distAvg) : "—"}
              </div>
            </div>
            {row.rank && (
              <span className="rounded-lg border border-border bg-surface-alt px-2.5 py-1 text-sm font-semibold text-ink tabular-nums">
                {locale === "hi"
                  ? `ब्लॉक के ${row.rank.total} में से ${row.rank.rank}वाँ`
                  : `#${row.rank.rank} of ${row.rank.total} in block`}
              </span>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
