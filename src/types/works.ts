import type { SchemeId } from "./metrics";

export interface WorkItemRecord {
  workId: string;
  name: string;
  category: string;
  status: "ongoing" | "completed" | "approved";
  fy: string;
  scheme: SchemeId;
  sanctionedLakh: number | null;
  expenditureLakh: number | null;
}

export interface WorksShard {
  schemaVersion: 1;
  blockLgd: string;
  generatedAt: string;
  panchayats: Record<string, WorkItemRecord[]>;
}
