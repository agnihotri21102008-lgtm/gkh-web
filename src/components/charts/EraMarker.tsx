import type { Locale } from "@/lib/i18n/config";

interface EraMarkerProps {
  x: number;
  topY: number;
  bottomY: number;
  locale: Locale;
}

export function EraMarker({ x, topY, bottomY, locale }: EraMarkerProps) {
  const label =
    locale === "hi" ? "1 जुलाई 2026: योजना बदली" : "1 Jul 2026: Scheme changed";

  return (
    <g>
      <line
        x1={x}
        x2={x}
        y1={topY}
        y2={bottomY}
        stroke="var(--color-accent)"
        strokeWidth={2}
        strokeDasharray="4 3"
      />
      <text
        x={Math.min(x - 4, 290)}
        y={topY - 4}
        textAnchor="end"
        fontSize="10"
        fontWeight="700"
        fill="var(--color-accent)"
      >
        {label}
      </text>
    </g>
  );
}
