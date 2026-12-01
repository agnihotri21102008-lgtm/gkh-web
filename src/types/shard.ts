import type { MetricsSet, SchemeId } from "./metrics";

export interface GeoUnit {
  lgd: string;
  nameHi: string;
  nameEn: string;
}

export interface PeriodEntry {
  scheme: SchemeId;
  from: string;
  to: string;
  guaranteedDays: 100 | 125;
  asOf: string;
  metrics: MetricsSet;
}

export interface YearEntry {
  fy: string;
  periods: PeriodEntry[];
}

export interface PanchayatEntry {
  lgd: string;
  nameHi: string;
  nameEn: string;
  sourceIds: {
    vbgramg: string | null;
    nrega: string | null;
  };
  years: YearEntry[];
}

export interface BlockShard {
  schemaVersion: 1;
  block: GeoUnit;
  district: GeoUnit;
  state: GeoUnit;
  generatedAt: string;
  panchayats: PanchayatEntry[];
}
