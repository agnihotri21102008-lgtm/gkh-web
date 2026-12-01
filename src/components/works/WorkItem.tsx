import type { WorkItemRecord } from "@/types/works";
import type { Locale } from "@/lib/i18n/config";
import { formatLakhCurrency } from "@/lib/format/currency";
import { Chip } from "@/components/ui/Chip";

export function WorkItem({ work, locale }: { work: WorkItemRecord; locale: Locale }) {
  const statusLabel =
    work.status === "completed"
      ? locale === "hi"
        ? "पूरा"
        : "Completed"
      : work.status === "ongoing"
        ? locale === "hi"
          ? "जारी"
          : "Ongoing"
        : locale === "hi"
          ? "स्वीकृत"
          : "Approved";

  return (
    <li className="rounded-xl border border-border bg-surface p-3.5 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold text-ink">{work.name}</h3>
        <Chip tone={work.status === "completed" ? "ok" : "info"}>{statusLabel}</Chip>
      </div>
      <div className="text-sm text-ink-muted">{work.category}</div>
      <div className="flex flex-wrap gap-4 text-sm tabular-nums text-ink">
        <span>
          {locale === "hi" ? "स्वीकृत: " : "Sanctioned: "}
          {work.sanctionedLakh !== null ? formatLakhCurrency(work.sanctionedLakh, locale) : "—"}
        </span>
        <span>
          {locale === "hi" ? "खर्च: " : "Spent: "}
          {work.expenditureLakh !== null ? formatLakhCurrency(work.expenditureLakh, locale) : "—"}
        </span>
      </div>
    </li>
  );
}
