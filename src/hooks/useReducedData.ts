"use client";

import { useEffect, useState } from "react";
import { safeGetItem, safeSetItem } from "@/lib/storage/safeLocalStorage";

const KEY = "gkh_data_saver_v1";

export function useReducedData(): [boolean, (next: boolean) => void] {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const saved = safeGetItem(KEY);
    if (saved !== null) {
      setReduced(saved === "1");
      return;
    }
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) {
      setReduced(true);
    }
  }, []);

  const update = (next: boolean) => {
    setReduced(next);
    safeSetItem(KEY, next ? "1" : "0");
  };

  return [reduced, update];
}
