import type { MetricKey, MetricValue } from "@/types/metrics";
import type { BlockShard, PanchayatEntry, PeriodEntry, YearEntry } from "@/types/shard";

export function selectPanchayat(shard: BlockShard, lgdCode: string): PanchayatEntry | null {
  return shard.panchayats.find((p) => p.lgd === lgdCode) ?? null;
}

export function selectYear(panchayat: PanchayatEntry, fy: string): YearEntry | null {
  return panchayat.years.find((y) => y.fy === fy) ?? null;
}

export function combineMetricAcrossPeriods(
  periods: PeriodEntry[],
  key: MetricKey,
  mode: "sum" | "latest" | "weightedAvg" = "sum",
): MetricValue {
  if (periods.length === 0) return { v: null, state: "missing" };
  if (periods.length === 1) return periods[0].metrics[key];

  const valid = periods.filter((p) => p.metrics[key].state !== "missing" && p.metrics[key].v !== null);
  if (valid.length === 0) return { v: null, state: "missing" };

  const worstState = valid.some((p) => p.metrics[key].state === "stale")
    ? "stale"
    : valid.some((p) => p.metrics[key].state === "partial") || valid.length < periods.length
      ? "partial"
      : "ok";

  if (mode === "latest") {
    const last = valid[valid.length - 1].metrics[key];
    return { v: last.v, state: worstState };
  }

  if (mode === "weightedAvg") {
    const avg = valid.reduce((acc, p) => acc + (p.metrics[key].v ?? 0), 0) / valid.length;
    return { v: Number(avg.toFixed(1)), state: worstState };
  }

  const total = valid.reduce((acc, p) => acc + (p.metrics[key].v ?? 0), 0);
  return { v: Number(total.toFixed(2)), state: worstState };
}

export function latestAsOfDate(year: YearEntry | null): string | null {
  if (!year || year.periods.length === 0) return null;
  return [...year.periods].map((p) => p.asOf).sort().reverse()[0] ?? null;
}
