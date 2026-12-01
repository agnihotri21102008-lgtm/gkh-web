import { describe, expect, it } from "vitest";
import { isTransitionFy, schemeLabel, splitPeriodsByEra } from "@/lib/domain/eras";
import sampleShard from "../fixtures/block-shard.sample.json";
import type { BlockShard } from "@/types/shard";

describe("eras domain", () => {
  it("identifies FY 2026-27 as transition year", () => {
    expect(isTransitionFy("2026-27")).toBe(true);
    expect(isTransitionFy("2025-26")).toBe(false);
  });

  it("splits MGNREGA and VBGRAMG periods cleanly", () => {
    const shard = sampleShard as unknown as BlockShard;
    const { legacy, vbgramg } = splitPeriodsByEra(shard.panchayats[0].years[0]);
    expect(legacy?.scheme).toBe("MGNREGA");
    expect(legacy?.guaranteedDays).toBe(100);
    expect(vbgramg?.scheme).toBe("VBGRAMG");
    expect(vbgramg?.guaranteedDays).toBe(125);
    expect(schemeLabel("VBGRAMG", "hi")).toContain("125");
  });
});
