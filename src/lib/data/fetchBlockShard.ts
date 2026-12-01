import type { BlockShard } from "@/types/shard";
import { getCachedJson, setCachedJson } from "./cache";
import { dataUrl } from "./config";

export async function fetchBlockShard(
  stateLgd: string,
  districtLgd: string,
  blockLgd: string,
): Promise<BlockShard> {
  const relPath = `${stateLgd}/${districtLgd}/${blockLgd}.json`;
  try {
    const res = await fetch(dataUrl(relPath));
    if (!res.ok) throw new Error(`Failed to fetch block shard (${res.status})`);
    const shard = (await res.json()) as BlockShard;
    setCachedJson(relPath, shard, true);
    return shard;
  } catch (err) {
    const cached = getCachedJson<BlockShard>(relPath);
    if (cached) return cached;
    throw err;
  }
}
