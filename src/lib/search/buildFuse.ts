import Fuse from "fuse.js";
import type { SearchIndexTuple } from "@/types/index-types";
import { normalizeName } from "./normalizeName";

export interface SearchablePanchayat {
  lgd: string;
  nameHi: string;
  nameEn: string;
  blockLgd: string;
  normHi: string;
  normEn: string;
}

export function buildFuse(rows: SearchIndexTuple[]): Fuse<SearchablePanchayat> {
  const items: SearchablePanchayat[] = rows.map(([lgd, nameHi, nameEn, blockLgd]) => ({
    lgd,
    nameHi,
    nameEn,
    blockLgd,
    normHi: normalizeName(nameHi),
    normEn: normalizeName(nameEn),
  }));

  return new Fuse(items, {
    keys: [
      { name: "nameHi", weight: 2 },
      { name: "nameEn", weight: 2 },
      { name: "normHi", weight: 1.5 },
      { name: "normEn", weight: 1.5 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}
