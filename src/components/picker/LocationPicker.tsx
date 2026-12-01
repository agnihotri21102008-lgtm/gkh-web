"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type {
  BlockIndexEntry,
  DistrictIndexEntry,
  SearchIndexTuple,
  StateIndexEntry,
} from "@/types/index-types";
import type { PanchayatEntry } from "@/types/shard";
import type { Locale } from "@/lib/i18n/config";
import { useT } from "@/lib/i18n/useT";
import { fetchBlockShard } from "@/lib/data/fetchBlockShard";
import {
  fetchBlocksIndex,
  fetchDistrictsIndex,
  fetchSearchIndex,
  fetchStatesIndex,
} from "@/lib/data/fetchIndex";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BlockSelect } from "./BlockSelect";
import { DistrictSelect } from "./DistrictSelect";
import { PanchayatSearch } from "./PanchayatSearch";
import { PanchayatSelect } from "./PanchayatSelect";
import { RecentPanchayats } from "./RecentPanchayats";
import { StateSelect } from "./StateSelect";

interface LocationPickerProps {
  locale: Locale;
  initialStates?: StateIndexEntry[];
}

export function LocationPicker({ locale, initialStates = [] }: LocationPickerProps) {
  const t = useT(locale);
  const router = useRouter();

  const [states, setStates] = useState<StateIndexEntry[]>(initialStates);
  const [stateLgd, setStateLgd] = useState<string>(initialStates[0]?.lgd ?? "");
  const [districts, setDistricts] = useState<DistrictIndexEntry[]>([]);
  const [districtLgd, setDistrictLgd] = useState<string>("");
  const [blocks, setBlocks] = useState<BlockIndexEntry[]>([]);
  const [blockLgd, setBlockLgd] = useState<string>("");
  const [panchayats, setPanchayats] = useState<PanchayatEntry[]>([]);
  const [panchayatLgd, setPanchayatLgd] = useState<string>("");
  const [searchRows, setSearchRows] = useState<SearchIndexTuple[]>([]);

  useEffect(() => {
    if (states.length > 0) return;
    fetchStatesIndex()
      .then((res) => {
        setStates(res.states);
        if (res.states.length === 1) {
          setStateLgd(res.states[0].lgd);
        }
      })
      .catch(() => {});
  }, [states.length]);

  useEffect(() => {
    if (!stateLgd) {
      setDistricts([]);
      setBlocks([]);
      setSearchRows([]);
      return;
    }
    let cancelled = false;
    Promise.all([
      fetchDistrictsIndex(stateLgd),
      fetchBlocksIndex(stateLgd),
      fetchSearchIndex(stateLgd),
    ])
      .then(([dIdx, bIdx, sIdx]) => {
        if (cancelled) return;
        setDistricts(dIdx.districts);
        setBlocks(bIdx.blocks);
        setSearchRows(sIdx);
        if (dIdx.districts.length === 1) {
          setDistrictLgd(dIdx.districts[0].lgd);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [stateLgd]);

  const filteredBlocks = blocks.filter((b) => !districtLgd || b.districtLgd === districtLgd);

  useEffect(() => {
    if (!stateLgd || !districtLgd || !blockLgd) {
      setPanchayats([]);
      setPanchayatLgd("");
      return;
    }
    let cancelled = false;
    fetchBlockShard(stateLgd, districtLgd, blockLgd)
      .then((shard) => {
        if (!cancelled) {
          setPanchayats(shard.panchayats);
        }
      })
      .catch(() => {
        if (!cancelled) setPanchayats([]);
      });
    return () => {
      cancelled = true;
    };
  }, [stateLgd, districtLgd, blockLgd]);

  function handleOpen() {
    if (!panchayatLgd) return;
    router.push(`/${locale}/gram/?c=${encodeURIComponent(panchayatLgd)}`);
  }

  return (
    <div className="space-y-6">
      <Card className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-ink">{t.picker.title}</h1>
          <p className="text-base text-ink-muted">{t.picker.subtitle}</p>
        </div>

        <PanchayatSearch locale={locale} rows={searchRows} />

        <div className="border-t border-border pt-4 space-y-3">
          <StateSelect
            locale={locale}
            label={t.picker.state}
            placeholder={t.picker.selectOption}
            states={states}
            value={stateLgd}
            onChange={(val) => {
              setStateLgd(val);
              setDistrictLgd("");
              setBlockLgd("");
              setPanchayatLgd("");
            }}
          />
          <DistrictSelect
            locale={locale}
            label={t.picker.district}
            placeholder={t.picker.selectOption}
            districts={districts}
            value={districtLgd}
            disabled={!stateLgd}
            onChange={(val) => {
              setDistrictLgd(val);
              setBlockLgd("");
              setPanchayatLgd("");
            }}
          />
          <BlockSelect
            locale={locale}
            label={t.picker.block}
            placeholder={t.picker.selectOption}
            blocks={filteredBlocks}
            value={blockLgd}
            disabled={!districtLgd}
            onChange={(val) => {
              setBlockLgd(val);
              setPanchayatLgd("");
            }}
          />
          <PanchayatSelect
            locale={locale}
            label={t.picker.panchayat}
            placeholder={t.picker.selectOption}
            panchayats={panchayats}
            value={panchayatLgd}
            disabled={!blockLgd}
            onChange={setPanchayatLgd}
          />
          <Button
            type="button"
            fullWidth
            disabled={!panchayatLgd}
            onClick={handleOpen}
          >
            {t.picker.openDashboard}
          </Button>
        </div>
      </Card>

      <RecentPanchayats locale={locale} />
    </div>
  );
}
