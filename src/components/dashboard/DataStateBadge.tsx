import type { MetricState } from "@/types/metrics";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Chip } from "@/components/ui/Chip";

export function DataStateBadge({ state, locale }: { state: MetricState; locale: Locale }) {
  const t = getDictionary(locale);
  if (state === "ok") return null;
  const tone = state === "stale" || state === "partial" ? "warn" : "neutral";
  return <Chip tone={tone}>{t.dataStates[state]}</Chip>;
}
