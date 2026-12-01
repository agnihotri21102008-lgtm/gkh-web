import type { WorksShard } from "@/types/works";
import { getCachedJson, setCachedJson } from "./cache";
import { dataUrl } from "./config";

export async function fetchWorksShard(blockLgd: string): Promise<WorksShard | null> {
  const relPath = `works/${blockLgd}.json`;
  try {
    const res = await fetch(dataUrl(relPath));
    if (res.status === 404) return null;
    if (!res.ok) return null;
    const works = (await res.json()) as WorksShard;
    setCachedJson(relPath, works, false);
    return works;
  } catch {
    return getCachedJson<WorksShard>(relPath);
  }
}
