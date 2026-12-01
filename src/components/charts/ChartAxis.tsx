interface ChartAxisProps {
  maxValue: number;
  unitLabel: string;
  width: number;
  height: number;
  paddingLeft: number;
  paddingBottom: number;
}

export function ChartAxis({
  maxValue,
  unitLabel,
  width,
  height,
  paddingLeft,
  paddingBottom,
}: ChartAxisProps) {
  const plotHeight = height - paddingBottom - 20;
  const ticks = [0, 0.5, 1];

  return (
    <g aria-hidden="true">
      {ticks.map((frac) => {
        const y = 20 + plotHeight * (1 - frac);
        const val = Math.round(maxValue * frac);
        return (
          <g key={frac}>
            <line
              x1={paddingLeft}
              x2={width - 12}
              y1={y}
              y2={y}
              stroke="var(--color-border)"
              strokeDasharray={frac === 0 ? undefined : "3 3"}
            />
            <text
              x={paddingLeft - 6}
              y={y + 4}
              textAnchor="end"
              fontSize="11"
              fill="var(--color-ink-muted)"
            >
              {val}
            </text>
          </g>
        );
      })}
      <text x={paddingLeft} y={12} fontSize="11" fill="var(--color-ink-muted)">
        {unitLabel}
      </text>
    </g>
  );
}
