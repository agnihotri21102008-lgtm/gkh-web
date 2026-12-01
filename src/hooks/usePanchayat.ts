"use client";

import { useEffect, useState } from "react";
import { fetchBlockShard } from "@/lib/data/fetchBlockShard";
import { fetchBlocksIndex, fetchSearchIndex, fetchStatesIndex } from "@/lib/data/fetchIndex";
import { fetchBlockStats } from "@/lib/data/fetchStats";
import { fetchWorksShard } from "@/lib/data/fetchWorks";
import { selectPanchayat } from "@/lib/data/selectors";
import type { BlockStats } from "@/types/index-types";
import type { BlockShard, PanchayatEntry } from "@/types/shard";
import type { WorkItemRecord } from "@/types/works";

export interface LoadedPanchayat {
  shard: BlockShard;
  panchayat: PanchayatEntry;
  stats: BlockStats | null;
  works: WorkItemRecord[];
}

export function usePanchayat(panchayatLgd: string | null) {
  const [data, setData] = useState<LoadedPanchayat | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(panchayatLgd));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!panchayatLgd) {
      setLoading(false);
      setData(null);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    async function load(targetLgd: string) {
      const statesIdx = await fetchStatesIndex();
      let matchStateLgd: string | null = null;
      let matchBlockLgd: string | null = null;

      for (const st of statesIdx.states) {
        const searchRows = await fetchSearchIndex(st.lgd);
        const found = searchRows.find(([lgd]) => lgd === targetLgd);
        if (found) {
          matchStateLgd = st.lgd;
          matchBlockLgd = found[3];
          break;
        }
      }

      if (!matchStateLgd || !matchBlockLgd) {
        throw new Error("Panchayat code not found in index");
      }

      const blocksIdx = await fetchBlocksIndex(matchStateLgd);
      const blk = blocksIdx.blocks.find((b) => b.lgd === matchBlockLgd);
      if (!blk) {
        throw new Error("Block code not found in index");
      }

      const [shard, stats, worksShard] = await Promise.all([
        fetchBlockShard(matchStateLgd, blk.districtLgd, blk.lgd),
        fetchBlockStats(blk.lgd),
        fetchWorksShard(blk.lgd),
      ]);

      const panchayat = selectPanchayat(shard, targetLgd);
      if (!panchayat) {
        throw new Error("Panchayat not present inside block shard");
      }

      const works = worksShard?.panchayats?.[targetLgd] ?? [];
      if (!cancelled) {
        setData({ shard, panchayat, stats, works });
        setLoading(false);
      }
    }

    load(panchayatLgd).catch((err: unknown) => {
      if (!cancelled) {
        setError(err instanceof Error ? err.message : "Failed to load panchayat");
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [panchayatLgd]);

  return { data, loading, error };
}
