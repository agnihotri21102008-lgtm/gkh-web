import type { SchemeId } from "@/types/metrics";
import type { PeriodEntry, YearEntry } from "@/types/shard";

export const ERA_BREAK_DATE = "2026-07-01";
export const TRANSITION_FY = "2026-27";

export function isTransitionFy(fy: string): boolean {
  return fy === TRANSITION_FY;
}

export function splitPeriodsByEra(year: YearEntry | undefined): {
  legacy: PeriodEntry | null;
  vbgramg: PeriodEntry | null;
} {
  if (!year) return { legacy: null, vbgramg: null };
  const legacy = year.periods.find((p) => p.scheme === "MGNREGA") ?? null;
  const vbgramg = year.periods.find((p) => p.scheme === "VBGRAMG") ?? null;
  return { legacy, vbgramg };
}

export function schemeLabel(scheme: SchemeId, locale: "hi" | "en"): string {
  if (scheme === "VBGRAMG") {
    return locale === "hi" ? "VB-G RAM G (125 दिन)" : "VB-G RAM G (125 days)";
  }
  return locale === "hi" ? "मनरेगा (100 दिन)" : "MGNREGA (100 days)";
}
