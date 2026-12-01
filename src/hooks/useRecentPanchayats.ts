"use client";

import { useCallback, useEffect, useState } from "react";
import { safeReadJson, safeWriteJson } from "@/lib/storage/safeLocalStorage";

export interface RecentPanchayat {
  lgd: string;
  nameHi: string;
  nameEn: string;
  blockNameHi: string;
  blockNameEn: string;
  districtNameHi: string;
  districtNameEn: string;
  stateLgd: string;
}

const KEY = "gkh_recent_panchayats_v1";
const MAX_RECENT = 3;

export function useRecentPanchayats() {
  const [items, setItems] = useState<RecentPanchayat[]>([]);

  useEffect(() => {
    setItems(safeReadJson<RecentPanchayat[]>(KEY, []));
  }, []);

  const record = useCallback((entry: RecentPanchayat) => {
    setItems((prev) => {
      const next = [entry, ...prev.filter((item) => item.lgd !== entry.lgd)].slice(0, MAX_RECENT);
      safeWriteJson(KEY, next);
      return next;
    });
  }, []);

  return { items, record };
}
