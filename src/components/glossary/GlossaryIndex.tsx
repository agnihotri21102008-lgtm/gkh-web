import type { Locale } from "@/lib/i18n/config";
import { getGlossary } from "@/lib/i18n/getDictionary";
import { Card } from "@/components/ui/Card";

export function GlossaryIndex({ locale }: { locale: Locale }) {
  const glossary = getGlossary(locale);
  const entries = Object.entries(glossary);

  return (
    <div className="space-y-4">
      {entries.map(([key, item]) => (
        <Card key={key} id={key} className="space-y-2">
          <h2 className="text-lg font-bold text-primary">{item.term}</h2>
          <p className="font-semibold text-ink">{item.short}</p>
          <p className="text-base text-ink-muted">{item.detail}</p>
          <p className="rounded-xl border border-border bg-surface-alt px-3 py-2 text-sm text-ink">
            {item.example}
          </p>
        </Card>
      ))}
    </div>
  );
}
