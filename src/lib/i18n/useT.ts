"use client";

import type { Locale } from "./config";
import { getDictionary, type CopyDictionary } from "./getDictionary";

export function useT(locale: Locale): CopyDictionary {
  return getDictionary(locale);
}
