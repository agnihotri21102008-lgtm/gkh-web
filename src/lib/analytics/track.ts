export type AnalyticsEvent =
  | "panchayat_view"
  | "share_click"
  | "share_complete"
  | "glossary_open"
  | "search_used"
  | "fy_change";

export function track(event: AnalyticsEvent, props?: Record<string, string | number>): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { __gkhEvents?: Array<{ event: string; props?: unknown; ts: number }> };
  if (Array.isArray(w.__gkhEvents)) {
    w.__gkhEvents.push({ event, props, ts: Date.now() });
  }
  // No cookies or third-party trackers; compatible with Cloudflare Web Analytics pageviews.
}
