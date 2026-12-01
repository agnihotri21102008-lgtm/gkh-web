import { describe, expect, it } from "vitest";
import { aggregatePeriodState, isMetricAvailable } from "@/lib/domain/metricState";
import sampleShard from "../fixtures/block-shard.sample.json";
import type { BlockShard } from "@/types/shard";

describe("metricState domain", () => {
  it("treats missing null metrics as unavailable", () => {
    expect(isMetricAvailable({ v: null, state: "missing" })).toBe(false);
    expect(isMetricAvailable({ v: 0, state: "ok" })).toBe(true);
  });

  it("aggregates period state as ok when non-missing periods are fresh", () => {
    const shard = sampleShard as unknown as BlockShard;
    expect(aggregatePeriodState(shard.panchayats[0].years[0].periods)).toBe("ok");
  });
});
