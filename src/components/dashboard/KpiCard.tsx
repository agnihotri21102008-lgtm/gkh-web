import type { MetricValue } from "@/types/metrics";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { formatLakhCurrency } from "@/lib/format/currency";
import { formatDays, formatIndianNumber, formatPercent } from "@/lib/format/number";
import { Card } from "@/components/ui/Card";
import { GlossaryTerm } from "@/components/glossary/GlossaryTerm";
import { DataStateBadge } from "./DataStateBadge";

interface KpiCardProps {
  locale: Locale;
  title: string;
  subLabel: string;
  explanation: string;
  metric: MetricValue;
  format: "lakh" | "int" | "days" | "percent";
  glossaryId?: string;
}

function formatMetricValue(
  metric: MetricValue,
  format: KpiCardProps["format"],
  locale: Locale,
  missingText: string,
): string {
  if (metric.state === "missing" || metric.v === null) {
    return missingText;
  }
  switch (format) {
    case "lakh":
      return formatLakhCurrency(metric.v, locale);
    case "int":
      return formatIndianNumber(metric.v, 0);
    case "days":
      return formatDays(metric.v, locale);
    case "percent":
      return formatPercent(metric.v);
  }
}

export function KpiCard({
  locale,
  title,
  subLabel,
  explanation,
  metric,
  format,
  glossaryId,
}: KpiCardProps) {
  const t = getDictionary(locale);
  const isMissing = metric.state === "missing" || metric.v === null;
  const display = formatMetricValue(metric, format, locale, t.dashboard.missingText);

  return (
    <Card className="flex flex-col justify-between gap-2">
      <div className="flex items-start justify-between gap-1">
        <div>
          <h3 className="text-base font-bold text-ink">{title}</h3>
          <p className="text-xs text-ink-muted">{subLabel}</p>
        </div>
        <GlossaryTerm
          locale={locale}
          termId={isMissing ? "dataMissing" : (glossaryId ?? "dataMissing")}
          label={title}
        />
      </div>

      <div
        className={`tabular-nums ${
          isMissing ? "text-lg font-semibold text-ink-muted" : "text-2xl font-bold text-primary"
        }`}
      >
        {display}
      </div>

      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-ink-muted">{explanation}</p>
        <DataStateBadge state={metric.state} locale={locale} />
      </div>
    </Card>
  );
}
