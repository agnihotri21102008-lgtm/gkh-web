import type { Locale } from "@/lib/i18n/config";

export function buildShareUrl(
  locale: Locale,
  panchayatLgd: string,
  fy: string,
  origin = typeof window !== "undefined" ? window.location.origin : "https://gaonkahisaab.in",
): string {
  const base = origin.startsWith("http") ? origin : "https://gaonkahisaab.in";
  const url = new URL(`/${locale}/gram/`, base);
  url.searchParams.set("c", panchayatLgd);
  url.searchParams.set("fy", fy);
  return url.toString();
}
