import type { MetricState, MetricValue } from "@/types/metrics";
import type { PeriodEntry } from "@/types/shard";

export function isMetricAvailable(m: MetricValue | undefined | null): boolean {
  return Boolean(m && m.state !== "missing" && m.v !== null && Number.isFinite(m.v));
}

export function aggregatePeriodState(periods: PeriodEntry[]): MetricState {
  if (periods.length === 0) return "missing";
  const states = periods.flatMap((p) => Object.values(p.metrics).map((m) => m.state));
  if (states.every((s) => s === "missing")) return "missing";
  if (states.includes("stale")) return "stale";
  if (states.includes("partial")) return "partial";
  return "ok";
}

export function isNearZeroTransition(period: PeriodEntry | null): boolean {
  if (!period || period.scheme !== "VBGRAMG") return false;
  const exp = period.metrics.expenditureLakh.v ?? 0;
  const days = period.metrics.persondays.v ?? 0;
  return exp < 0.05 && days === 0;
}
