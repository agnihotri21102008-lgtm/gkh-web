import { describe, expect, it } from "vitest";
import { compareFyDesc, formatFyDisplay, pickDefaultFy } from "@/lib/domain/fiscalYear";
import sampleShard from "../fixtures/block-shard.sample.json";
import type { BlockShard } from "@/types/shard";

describe("fiscalYear domain", () => {
  it("sorts FY descending and picks default", () => {
    expect(compareFyDesc("2025-26", "2026-27")).toBeGreaterThan(0);
    const shard = sampleShard as unknown as BlockShard;
    expect(pickDefaultFy(shard.panchayats[0].years, null)).toBe("2026-27");
    expect(formatFyDisplay("2026-27", "hi")).toBe("वित्त वर्ष 2026-27");
  });
});
