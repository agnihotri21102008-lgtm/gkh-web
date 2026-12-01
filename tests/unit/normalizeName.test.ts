import { describe, expect, it } from "vitest";
import { normalizeName } from "@/lib/search/normalizeName";
import { buildFuse } from "@/lib/search/buildFuse";
import searchSample from "../fixtures/search-index.sample.json";
import type { SearchIndexTuple } from "@/types/index-types";

describe("search normalization and Fuse matching", () => {
  it("normalizes punctuation and whitespace", () => {
    expect(normalizeName("  Banseli - GP! ")).toBe("banseli gp");
  });

  it("matches Hindi and transliterated names via Fuse", () => {
    const fuse = buildFuse(searchSample as SearchIndexTuple[]);
    expect(fuse.search("Banseli")[0]?.item.lgd).toBe("293961");
    expect(fuse.search("अजयसर")[0]?.item.lgd).toBe("33826");
  });
});
