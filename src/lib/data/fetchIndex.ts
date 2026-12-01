import type {
  BlocksIndex,
  DistrictsIndex,
  FreshnessIndex,
  SearchIndexTuple,
  StatesIndex,
} from "@/types/index-types";
import { getCachedJson, setCachedJson } from "./cache";
import { dataUrl } from "./config";

async function fetchJson<T>(relPath: string): Promise<T> {
  try {
    const res = await fetch(dataUrl(relPath));
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${relPath}`);
    const json = (await res.json()) as T;
    setCachedJson(relPath, json, false);
    return json;
  } catch (err) {
    const cached = getCachedJson<T>(relPath);
    if (cached) return cached;
    throw err;
  }
}

export function fetchStatesIndex(): Promise<StatesIndex> {
  return fetchJson<StatesIndex>("index/states.json");
}

export function fetchDistrictsIndex(stateLgd: string): Promise<DistrictsIndex> {
  return fetchJson<DistrictsIndex>(`index/${stateLgd}/districts.json`);
}

export function fetchBlocksIndex(stateLgd: string): Promise<BlocksIndex> {
  return fetchJson<BlocksIndex>(`index/${stateLgd}/blocks.json`);
}

export function fetchSearchIndex(stateLgd: string): Promise<SearchIndexTuple[]> {
  return fetchJson<SearchIndexTuple[]>(`index/${stateLgd}/search.json`);
}

export function fetchFreshnessIndex(): Promise<FreshnessIndex> {
  return fetchJson<FreshnessIndex>("index/freshness.json");
}
