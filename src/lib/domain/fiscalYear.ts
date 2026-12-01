import type { YearEntry } from "@/types/shard";

export function compareFyDesc(a: string, b: string): number {
  return b.localeCompare(a);
}

export function pickDefaultFy(years: YearEntry[], requestedFy?: string | null): string {
  if (requestedFy && years.some((y) => y.fy === requestedFy)) {
    return requestedFy;
  }
  const sorted = [...years].sort((a, b) => compareFyDesc(a.fy, b.fy));
  for (const y of sorted) {
    const hasActivity = y.periods.some((p) =>
      Object.values(p.metrics).some((m) => m.state !== "missing" && m.v !== null),
    );
    if (hasActivity) return y.fy;
  }
  return sorted[0]?.fy ?? "2026-27";
}

export function formatFyDisplay(fy: string, locale: "hi" | "en"): string {
  return locale === "hi" ? `वित्त वर्ष ${fy}` : `FY ${fy}`;
}
