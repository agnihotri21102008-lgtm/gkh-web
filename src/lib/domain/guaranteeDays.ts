import type { SchemeId } from "@/types/metrics";

export function guaranteeDaysForScheme(scheme: SchemeId): 100 | 125 {
  return scheme === "VBGRAMG" ? 125 : 100;
}

export function guaranteeLabel(scheme: SchemeId, locale: "hi" | "en"): string {
  const days = guaranteeDaysForScheme(scheme);
  return locale === "hi" ? `${days} दिन पूरे करने वाले परिवार` : `HHs completing ${days} days`;
}
