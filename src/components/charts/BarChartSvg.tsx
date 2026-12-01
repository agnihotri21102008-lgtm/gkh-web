import type { Locale } from "@/lib/i18n/config";
import { ChartAxis } from "./ChartAxis";
import type { TrendBarDatum } from "./ChartDataTable";
import { EraMarker } from "./EraMarker";

interface BarChartSvgProps {
  locale: Locale;
  title: string;
  unitLabel: string;
  data: TrendBarDatum[];
}

export function BarChartSvg({ locale, title, unitLabel, data }: BarChartSvgProps) {
  const width = 360;
  const height = 200;
  const paddingLeft = 42;
  const paddingBottom = 28;
  const plotWidth = width - paddingLeft - 14;
  const plotHeight = height - paddingBottom - 20;

  const totals = data.map((d) => (d.mgnregaValue ?? 0) + (d.vbgramgValue ?? 0));
  const rawMax = Math.max(1, ...totals);
  const maxVal = Math.ceil(rawMax * 1.15);

  const slotWidth = data.length > 0 ? plotWidth / data.length : plotWidth;
  const barWidth = Math.min(28, Math.max(12, slotWidth * 0.55));
  const transitionIdx = data.findIndex((d) => d.fy === "2026-27");

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={title}
      >
        <ChartAxis
          maxValue={maxVal}
          unitLabel={unitLabel}
          width={width}
          height={height}
          paddingLeft={paddingLeft}
          paddingBottom={paddingBottom}
        />
        {data.map((d, idx) => {
          const cx = paddingLeft + slotWidth * idx + slotWidth / 2;
          const x = cx - barWidth / 2;
          const mg = d.mgnregaValue ?? 0;
          const vb = d.vbgramgValue ?? 0;
          const mgH = (mg / maxVal) * plotHeight;
          const vbH = (vb / maxVal) * plotHeight;
          const baseY = 20 + plotHeight;

          return (
            <g key={d.fy}>
              {mg > 0 && (
                <rect
                  x={x}
                  y={baseY - mgH}
                  width={barWidth}
                  height={Math.max(2, mgH)}
                  rx={3}
                  fill="var(--color-primary)"
                />
              )}
              {vb > 0 && (
                <rect
                  x={x}
                  y={baseY - mgH - vbH}
                  width={barWidth}
                  height={Math.max(2, vbH)}
                  rx={3}
                  fill="var(--color-accent)"
                />
              )}
              <text
                x={cx}
                y={height - 8}
                textAnchor="middle"
                fontSize="10"
                fill="var(--color-ink-muted)"
              >
                {d.fy.slice(2)}
              </text>
            </g>
          );
        })}
        {transitionIdx >= 0 && (
          <EraMarker
            x={paddingLeft + slotWidth * transitionIdx}
            topY={20}
            bottomY={20 + plotHeight}
            locale={locale}
          />
        )}
      </svg>
      <div className="flex flex-wrap gap-4 text-xs text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-primary" aria-hidden="true" />
          {locale === "hi" ? "मनरेगा (30 जून 2026 तक)" : "MGNREGA (up to 30 Jun 2026)"}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded-sm bg-accent" aria-hidden="true" />
          {locale === "hi" ? "VB-G RAM G (1 जुलाई 2026 से)" : "VB-G RAM G (from 1 Jul 2026)"}
        </span>
      </div>
    </div>
  );
}
