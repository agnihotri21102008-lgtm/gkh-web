"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function ReadAloudButton({ locale, text }: { locale: Locale; text: string }) {
  const t = useT(locale);
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    setSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!supported || !text.trim()) return null;

  function toggle() {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = locale === "hi" ? "hi-IN" : "en-IN";
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  return (
    <Button type="button" variant="secondary" onClick={toggle}>
      <Icon name="volume" className="h-5 w-5" />
      <span>{speaking ? t.dashboard.stopReading : t.dashboard.readAloud}</span>
    </Button>
  );
}
