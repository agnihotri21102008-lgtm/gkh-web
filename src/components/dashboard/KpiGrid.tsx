import type { YearEntry, PeriodEntry } from "@/types/shard";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { combineMetricAcrossPeriods } from "@/lib/data/selectors";
import { splitPeriodsByEra } from "@/lib/domain/eras";
import { guaranteeLabel } from "@/lib/domain/guaranteeDays";
import { KPI_DEFINITIONS } from "@/lib/domain/kpiDefinitions";
import { KpiCard } from "./KpiCard";

function PeriodKpiSection({
  locale,
  heading,
  period,
}: {
  locale: Locale;
  heading: string;
  period: PeriodEntry;
}) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-ink">{heading}</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {KPI_DEFINITIONS.map((def) => {
          const title =
            def.key === "householdsCompletedGuarantee"
              ? guaranteeLabel(period.scheme, locale)
              : locale === "hi"
                ? def.titleHi
                : def.titleEn;
          const subLabel = locale === "hi" ? def.titleEn : def.titleHi;
          const explanation = locale === "hi" ? def.subHi : def.subEn;

          return (
            <KpiCard
              key={`${period.scheme}-${def.key}`}
              locale={locale}
              title={title}
              subLabel={subLabel}
              explanation={explanation}
              metric={period.metrics[def.key]}
              format={def.format}
              glossaryId={def.glossaryId}
            />
          );
        })}
      </div>
    </div>
  );
}

export function KpiGrid({ locale, year }: { locale: Locale; year: YearEntry | null }) {
  const t = getDictionary(locale);

  if (!year || year.periods.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface p-6 text-center text-base text-ink-muted">
        {t.dashboard.emptyState}
      </div>
    );
  }

  const { legacy, vbgramg } = splitPeriodsByEra(year);

  if (legacy && vbgramg) {
    const combinedCards = [
      {
        key: "expenditureLakh" as const,
        metric: combineMetricAcrossPeriods(year.periods, "expenditureLakh", "sum"),
        format: "lakh" as const,
        title: locale === "hi" ? "कुल खर्च (दोनों योजनाएँ)" : "Combined expenditure",
        sub: locale === "hi" ? "Combined expenditure" : "कुल खर्च",
        exp: locale === "hi" ? "अप्रैल 2026 से अब तक कुल खर्च" : "Total since April 2026",
        glossaryId: "wageVsMaterial",
      },
      {
        key: "persondays" as const,
        metric: combineMetricAcrossPeriods(year.periods, "persondays", "sum"),
        format: "int" as const,
        title: locale === "hi" ? "कुल मानव दिवस (दोनों)" : "Combined persondays",
        sub: locale === "hi" ? "Combined persondays" : "कुल मानव दिवस",
        exp: locale === "hi" ? "अप्रैल 2026 से अब तक कुल दिन" : "Total persondays since April 2026",
        glossaryId: "persondays",
      },
    ];

    return (
      <div className="space-y-6">
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-primary">{t.dashboard.combinedSummary}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {combinedCards.map((c) => (
              <KpiCard
                key={c.key}
                locale={locale}
                title={c.title}
                subLabel={c.sub}
                explanation={c.exp}
                metric={c.metric}
                format={c.format}
                glossaryId={c.glossaryId}
              />
            ))}
          </div>
        </div>
        <PeriodKpiSection locale={locale} heading={t.dashboard.vbgramgLabel} period={vbgramg} />
        <PeriodKpiSection locale={locale} heading={t.dashboard.legacyLabel} period={legacy} />
      </div>
    );
  }

  const single = vbgramg ?? legacy!;
  const heading =
    single.scheme === "VBGRAMG"
      ? t.dashboard.vbgramgLabel
      : locale === "hi"
        ? `मनरेगा (${year.fy})`
        : `MGNREGA (${year.fy})`;

  return <PeriodKpiSection locale={locale} heading={heading} period={single} />;
}
