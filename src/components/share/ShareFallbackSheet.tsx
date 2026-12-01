"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface ShareFallbackSheetProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  previewUrl: string | null;
  shareUrl: string;
  filename: string;
}

export function ShareFallbackSheet({
  open,
  onClose,
  locale,
  previewUrl,
  shareUrl,
  filename,
}: ShareFallbackSheetProps) {
  const t = useT(locale);
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored when clipboard unavailable
    }
  }

  return (
    <BottomSheet open={open} title={t.share.title} onClose={onClose}>
      <div className="space-y-4">
        {previewUrl && (
          <img
            src={previewUrl}
            alt={t.share.title}
            className="w-full rounded-xl border border-border"
          />
        )}
        <div className="flex flex-col gap-2.5 sm:flex-row">
          {previewUrl && (
            <a
              href={previewUrl}
              download={filename}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-base font-semibold text-white hover:bg-primary-dark"
            >
              <Icon name="download" className="h-5 w-5" />
              <span>{t.share.download}</span>
            </a>
          )}
          <Button type="button" variant="secondary" onClick={handleCopy} className="flex-1">
            <Icon name={copied ? "check" : "copy"} className="h-5 w-5" />
            <span>{copied ? t.share.copied : t.share.copyLink}</span>
          </Button>
        </div>
      </div>
    </BottomSheet>
  );
}
