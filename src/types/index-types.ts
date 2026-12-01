export interface StateIndexEntry {
  lgd: string;
  nameHi: string;
  nameEn: string;
  districtCount: number;
  blockCount: number;
  panchayatCount: number;
}

export interface StatesIndex {
  schemaVersion: 1;
  generatedAt: string;
  states: StateIndexEntry[];
}

export interface DistrictIndexEntry {
  lgd: string;
  nameHi: string;
  nameEn: string;
  blockCount: number;
  panchayatCount: number;
}

export interface DistrictsIndex {
  schemaVersion: 1;
  stateLgd: string;
  generatedAt: string;
  districts: DistrictIndexEntry[];
}

export interface BlockIndexEntry {
  lgd: string;
  districtLgd: string;
  nameHi: string;
  nameEn: string;
  panchayatCount: number;
}

export interface BlocksIndex {
  schemaVersion: 1;
  stateLgd: string;
  generatedAt: string;
  blocks: BlockIndexEntry[];
}

/** Tuple: [panchayatLgd, nameHi, nameEn, blockLgd] */
export type SearchIndexTuple = [string, string, string, string];

export interface BlockFreshness {
  stateLgd: string;
  districtLgd: string;
  updatedAt: string;
  asOf: string;
  panchayatCount: number;
}

export interface FreshnessIndex {
  schemaVersion: 1;
  generatedAt: string;
  blocks: Record<string, BlockFreshness>;
}

export interface RankMetric {
  rank: number;
  total: number;
  value: number;
}

export interface BlockStats {
  schemaVersion: 1;
  blockLgd: string;
  districtLgd: string;
  fy: string;
  panchayatCount: number;
  blockAverage: {
    expPerHouseholdRs: number | null;
    avgDaysPerHousehold: number | null;
    paymentsOnTimePct: number | null;
  };
  districtAverage: {
    expPerHouseholdRs: number | null;
    avgDaysPerHousehold: number | null;
    paymentsOnTimePct: number | null;
  };
  panchayats: Record<
    string,
    {
      expPerHouseholdRs: RankMetric | null;
      avgDaysPerHousehold: RankMetric | null;
      paymentsOnTimePct: RankMetric | null;
    }
  >;
}
