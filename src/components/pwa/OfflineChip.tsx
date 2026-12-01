"use client";

import { useOnlineStatus } from "@/hooks/useOnlineStatus";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { Chip } from "@/components/ui/Chip";
import { Icon } from "@/components/ui/Icon";

export function OfflineChip({ locale }: { locale: Locale }) {
  const online = useOnlineStatus();
  const t = useT(locale);

  if (online) return null;

  return (
    <div role="status" className="mb-3">
      <Chip tone="warn">
        <Icon name="wifi-off" className="h-4 w-4" />
        <span>{t.pwa.offlineChip}</span>
      </Chip>
    </div>
  );
}
