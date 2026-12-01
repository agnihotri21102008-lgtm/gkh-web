"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { track } from "@/lib/analytics/track";
import type { ShareCardData } from "@/lib/share/drawCard";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { generateShareCardFile } from "./ShareCardCanvas";
import { ShareFallbackSheet } from "./ShareFallbackSheet";

interface ShareButtonProps {
  locale: Locale;
  cardData: ShareCardData;
  panchayatLgd: string;
}

export function ShareButton({ locale, cardData, panchayatLgd }: ShareButtonProps) {
  const t = useT(locale);
  const [busy, setBusy] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const filename = `gaon-ka-hisaab-${panchayatLgd}-${cardData.fy}.png`;

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  async function handleShare() {
    setBusy(true);
    track("share_click", { panchayatLgd, fy: cardData.fy });
    try {
      const { file, previewUrl: url } = await generateShareCardFile(cardData, filename);
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });

      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      if (typeof nav.share === "function" && nav.canShare?.({ files: [file] })) {
        await nav.share({
          files: [file],
          title: `${cardData.panchayatName} — ${t.siteName}`,
          text: `${cardData.panchayatName} (${cardData.fy})`,
          url: cardData.siteUrl,
        });
        track("share_complete", { method: "web-share" });
      } else {
        setSheetOpen(true);
        track("share_complete", { method: "fallback-sheet" });
      }
    } catch {
      setSheetOpen(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button type="button" fullWidth disabled={busy} onClick={handleShare}>
        <Icon name="share" className="h-5 w-5" />
        <span>{busy ? t.share.preparing : t.share.button}</span>
      </Button>
      <ShareFallbackSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        locale={locale}
        previewUrl={previewUrl}
        shareUrl={cardData.siteUrl}
        filename={filename}
      />
    </>
  );
}
