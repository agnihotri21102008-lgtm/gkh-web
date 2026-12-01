export const LOCALES = ["hi", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "hi";

export function isValidLocale(val: string): val is Locale {
  return val === "hi" || val === "en";
}

export function normalizeLocale(val: string | undefined | null): Locale {
  return val === "en" ? "en" : "hi";
}
