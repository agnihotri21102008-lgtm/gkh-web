import copyEn from "@/content/copy.en.json";
import copyHi from "@/content/copy.hi.json";
import glossaryEn from "@/content/glossary.en.json";
import glossaryHi from "@/content/glossary.hi.json";
import type { Locale } from "./config";

export type CopyDictionary = typeof copyHi;
export type GlossaryDictionary = typeof glossaryHi;

export function getDictionary(locale: Locale): CopyDictionary {
  return locale === "en" ? copyEn : copyHi;
}

export function getGlossary(locale: Locale): GlossaryDictionary {
  return locale === "en" ? glossaryEn : glossaryHi;
}
