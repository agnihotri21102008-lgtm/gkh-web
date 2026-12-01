import type { Locale } from "@/lib/i18n/config";
import { formatIndianNumber } from "@/lib/format/number";

export interface TrendBarDatum {
  fy: string;
  mgnregaValue: number | null;
  vbgramgValue: number | null;
}

interface ChartDataTableProps {
  locale: Locale;
  seriesLabel: string;
  unit: string;
  data: TrendBarDatum[];
}

export function ChartDataTable({ locale, seriesLabel, unit, data }: ChartDataTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-left text-sm">
        <thead className="bg-surface-alt text-ink-muted">
          <tr>
            <th className="px-3 py-2 font-semibold">{locale === "hi" ? "वित्त वर्ष" : "FY"}</th>
            <th className="px-3 py-2 font-semibold">
              {locale === "hi" ? `मनरेगा (${unit})` : `MGNREGA (${unit})`}
            </th>
            <th className="px-3 py-2 font-semibold">
              {locale === "hi" ? `VB-G RAM G (${unit})` : `VB-G RAM G (${unit})`}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border tabular-nums">
          {data.map((row) => (
            <tr key={row.fy}>
              <td className="px-3 py-2 font-medium text-ink">{row.fy}</td>
              <td className="px-3 py-2 text-ink">
                {row.mgnregaValue !== null ? formatIndianNumber(row.mgnregaValue, unit === "₹ लाख" || unit === "₹ Lakh" ? 2 : 0) : "—"}
              </td>
              <td className="px-3 py-2 text-ink">
                {row.vbgramgValue !== null ? formatIndianNumber(row.vbgramgValue, unit === "₹ लाख" || unit === "₹ Lakh" ? 2 : 0) : "—"}
              </td>
            </tr>
          ))}
        </tbody>
        <caption className="sr-only">{seriesLabel}</caption>
      </table>
    </div>
  );
}
