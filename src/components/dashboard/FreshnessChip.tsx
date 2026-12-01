import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { formatShortDate } from "@/lib/format/date";
import { Chip } from "@/components/ui/Chip";

export function FreshnessChip({ asOf, locale }: { asOf: string | null; locale: Locale }) {
  const t = useT(locale);
  if (!asOf) return null;
  const formatted = formatShortDate(asOf, locale);
  const label = t.dashboard.dataChip.replace("{date}", formatted);
  return <Chip tone="info">{label}</Chip>;
}
