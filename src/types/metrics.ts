export type MetricState = "ok" | "partial" | "missing" | "stale";

export type SchemeId = "MGNREGA" | "VBGRAMG";

export interface MetricValue<T extends number = number> {
  v: T | null;
  state: MetricState;
}

export interface MetricsSet {
  fundsAvailableLakh: MetricValue;
  expenditureLakh: MetricValue;
  wageExpLakh: MetricValue;
  materialExpLakh: MetricValue;
  jobCardHouseholds: MetricValue;
  activeWorkers: MetricValue;
  householdsWorked: MetricValue;
  persondays: MetricValue;
  avgDaysPerHousehold: MetricValue;
  householdsCompletedGuarantee: MetricValue;
  paymentsOnTimePct: MetricValue;
  pendingWagesLakh: MetricValue;
}

export type MetricKey = keyof MetricsSet;
