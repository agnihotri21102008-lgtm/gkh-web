"use client";

import { useMemo, useState } from "react";
import type { YearEntry } from "@/types/shard";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { splitPeriodsByEra } from "@/lib/domain/eras";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BarChartSvg } from "@/components/charts/BarChartSvg";
import { ChartDataTable, type TrendBarDatum } from "@/components/charts/ChartDataTable";

interface TrendChartProps {
  locale: Locale;
  years: YearEntry[];
  reducedData: boolean;
}

export function TrendChart({ locale, years, reducedData }: TrendChartProps) {
  const t = useT(locale);
  const [series, setSeries] = useState<"expenditureLakh" | "householdsWorked">("expenditureLakh");
  const [showTable, setShowTable] = useState(false);

  const ordered = useMemo(
    () => [...years].sort((a, b) => a.fy.localeCompare(b.fy)).slice(-6),
    [years],
  );

  const data: TrendBarDatum[] = useMemo(() => {
    return ordered.map((y) => {
      const { legacy, vbgramg } = splitPeriodsByEra(y);
      const mgVal =
        legacy && legacy.metrics[series].state !== "missing" ? legacy.metrics[series].v : null;
      const vbVal =
        vbgramg && vbgramg.metrics[series].state !== "missing" ? vbgramg.metrics[series].v : null;
      return {
        fy: y.fy,
        mgnregaValue: mgVal,
        vbgramgValue: vbVal,
      };
    });
  }, [ordered, series]);

  if (ordered.length === 0) return null;

  const unitLabel =
    series === "expenditureLakh"
      ? locale === "hi"
        ? "₹ लाख"
        : "₹ Lakh"
      : locale === "hi"
        ? "परिवार"
        : "Households";

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">{t.dashboard.trendTitle}</h2>
        <div className="flex gap-2">
          <Button
            type="button"
            variant={series === "expenditureLakh" ? "primary" : "secondary"}
            onClick={() => setSeries("expenditureLakh")}
            className="text-sm px-3"
          >
            {locale === "hi" ? "खर्च" : "Spend"}
          </Button>
          <Button
            type="button"
            variant={series === "householdsWorked" ? "primary" : "secondary"}
            onClick={() => setSeries("householdsWorked")}
            className="text-sm px-3"
          >
            {locale === "hi" ? "परिवार" : "Households"}
          </Button>
        </div>
      </div>

      {reducedData || showTable ? (
        <ChartDataTable
          locale={locale}
          seriesLabel={t.dashboard.trendTitle}
          unit={unitLabel}
          data={data}
        />
      ) : (
        <BarChartSvg
          locale={locale}
          title={t.dashboard.trendTitle}
          unitLabel={unitLabel}
          data={data}
        />
      )}

      {!reducedData && (
        <Button
          type="button"
          variant="ghost"
          onClick={() => setShowTable((prev) => !prev)}
          className="text-sm"
        >
          {showTable ? t.dashboard.showChart : t.dashboard.showTable}
        </Button>
      )}
    </Card>
  );
}
