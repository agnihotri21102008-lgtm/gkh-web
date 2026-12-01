import type { WorkItemRecord } from "@/types/works";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Card } from "@/components/ui/Card";
import { WorksList } from "@/components/works/WorksList";

export function WorksTeaser({ locale, works }: { locale: Locale; works: WorkItemRecord[] }) {
  const t = getDictionary(locale);
  if (works.length === 0) {
    return null;
  }

  return (
    <Card className="space-y-3">
      <h2 className="text-lg font-bold text-ink">{t.dashboard.worksTeaserTitle}</h2>
      <WorksList locale={locale} works={works} />
    </Card>
  );
}
