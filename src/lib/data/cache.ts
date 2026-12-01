import { safeGetItem, safeSetItem } from "@/lib/storage/safeLocalStorage";

const MAX_MEMORY_ENTRIES = 8;
const MAX_LOCAL_SHARDS = 5;
const SHARD_INDEX_KEY = "gkh_cached_shards_v1";

const memoryCache = new Map<string, unknown>();

export function getCachedJson<T>(key: string): T | null {
  if (memoryCache.has(key)) {
    const val = memoryCache.get(key) as T;
    memoryCache.delete(key);
    memoryCache.set(key, val);
    return val;
  }
  const raw = safeGetItem(`gkh_cache:${key}`);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as T;
    memoryCache.set(key, parsed);
    return parsed;
  } catch {
    return null;
  }
}

export function setCachedJson(key: string, value: unknown, persistShard = false): void {
  if (memoryCache.has(key)) memoryCache.delete(key);
  memoryCache.set(key, value);
  if (memoryCache.size > MAX_MEMORY_ENTRIES) {
    const first = memoryCache.keys().next().value;
    if (first !== undefined) memoryCache.delete(first);
  }

  if (persistShard && typeof window !== "undefined") {
    try {
      const listRaw = safeGetItem(SHARD_INDEX_KEY);
      const list: string[] = listRaw ? (JSON.parse(listRaw) as string[]) : [];
      const next = [key, ...list.filter((k) => k !== key)];
      while (next.length > MAX_LOCAL_SHARDS) {
        const evicted = next.pop();
        if (evicted) window.localStorage.removeItem(`gkh_cache:${evicted}`);
      }
      safeSetItem(SHARD_INDEX_KEY, JSON.stringify(next));
      safeSetItem(`gkh_cache:${key}`, JSON.stringify(value));
    } catch {
      // Ignore storage quota exceeded
    }
  }
}
