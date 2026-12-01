import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { Icon } from "@/components/ui/Icon";

interface EraBannerProps {
  locale: Locale;
  showTransitionNotice: boolean;
}

export function EraBanner({ locale, showTransitionNotice }: EraBannerProps) {
  const t = getDictionary(locale);
  return (
    <div className="space-y-2">
      <div
        role="note"
        className="flex items-start gap-2.5 rounded-xl border border-border bg-info-bg p-3.5 text-sm text-info"
      >
        <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0" />
        <p>{t.dashboard.eraBanner}</p>
      </div>
      {showTransitionNotice && (
        <div
          role="note"
          className="flex items-start gap-2.5 rounded-xl border border-border bg-warn-bg p-3.5 text-sm text-warn"
        >
          <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{t.dashboard.transitionNotice}</p>
        </div>
      )}
    </div>
  );
}
