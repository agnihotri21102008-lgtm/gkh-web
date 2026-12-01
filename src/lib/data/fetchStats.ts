import type { BlockStats } from "@/types/index-types";
import { getCachedJson, setCachedJson } from "./cache";
import { dataUrl } from "./config";

export async function fetchBlockStats(blockLgd: string): Promise<BlockStats | null> {
  const relPath = `stats/${blockLgd}.json`;
  try {
    const res = await fetch(dataUrl(relPath));
    if (!res.ok) return null;
    const stats = (await res.json()) as BlockStats;
    setCachedJson(relPath, stats, false);
    return stats;
  } catch {
    return getCachedJson<BlockStats>(relPath);
  }
}
