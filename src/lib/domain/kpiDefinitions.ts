import type { MetricKey } from "@/types/metrics";

export interface KpiDefinition {
  key: MetricKey;
  titleHi: string;
  titleEn: string;
  subHi: string;
  subEn: string;
  format: "lakh" | "int" | "days" | "percent";
  glossaryId?: string;
}

export const KPI_DEFINITIONS: KpiDefinition[] = [
  {
    key: "fundsAvailableLakh",
    titleHi: "उपलब्ध राशि",
    titleEn: "Funds available",
    subHi: "पंचायत के लिए कुल उपलब्ध धन",
    subEn: "Opening + releases available",
    format: "lakh",
    glossaryId: "dataMissing",
  },
  {
    key: "expenditureLakh",
    titleHi: "कुल खर्च",
    titleEn: "Total expenditure",
    subHi: "मज़दूरी और सामग्री पर कुल व्यय",
    subEn: "Wages + material spent",
    format: "lakh",
    glossaryId: "wageVsMaterial",
  },
  {
    key: "wageExpLakh",
    titleHi: "मज़दूरी खर्च",
    titleEn: "Wage expenditure",
    subHi: "काम करने वालों को मिली दिहाड़ी",
    subEn: "Paid directly for labour",
    format: "lakh",
    glossaryId: "wageVsMaterial",
  },
  {
    key: "materialExpLakh",
    titleHi: "सामग्री खर्च",
    titleEn: "Material expenditure",
    subHi: "सीमेंट, ईंट, गिट्टी आदि पर खर्च",
    subEn: "Materials & skilled share",
    format: "lakh",
    glossaryId: "wageVsMaterial",
  },
  {
    key: "jobCardHouseholds",
    titleHi: "कुल जॉब कार्ड परिवार",
    titleEn: "Households with Job Cards",
    subHi: "गाँव में पंजीकृत कुल परिवार",
    subEn: "Registered rural households",
    format: "int",
    glossaryId: "jobCard",
  },
  {
    key: "activeWorkers",
    titleHi: "सक्रिय मज़दूर",
    titleEn: "Active workers",
    subHi: "वर्तमान में सक्रिय पंजीकृत कामगार",
    subEn: "Currently active registered workers",
    format: "int",
    glossaryId: "jobCard",
  },
  {
    key: "householdsWorked",
    titleHi: "काम पाने वाले परिवार",
    titleEn: "Households worked",
    subHi: "इस अवधि में काम पाने वाले परिवार",
    subEn: "Households that got wage work",
    format: "int",
  },
  {
    key: "persondays",
    titleHi: "कुल मानव दिवस",
    titleEn: "Persondays generated",
    subHi: "सब कामगारों के कुल कार्य-दिवस",
    subEn: "Combined days of work",
    format: "int",
    glossaryId: "persondays",
  },
  {
    key: "avgDaysPerHousehold",
    titleHi: "औसत काम (प्रति परिवार)",
    titleEn: "Average days per household",
    subHi: "एक परिवार को औसतन मिले दिन",
    subEn: "Mean days worked per family",
    format: "days",
  },
  {
    key: "householdsCompletedGuarantee",
    titleHi: "पूरे गारंटी दिन पाने वाले परिवार",
    titleEn: "Full guarantee completed",
    subHi: "100 / 125 दिन पूरा करने वाले परिवार",
    subEn: "Completed 100 / 125 day cap",
    format: "int",
    glossaryId: "guaranteedDays",
  },
  {
    key: "paymentsOnTimePct",
    titleHi: "समय पर भुगतान",
    titleEn: "Payments on time",
    subHi: "15 दिन के भीतर बने मज़दूरी भुगतान",
    subEn: "Generated within 15 days",
    format: "percent",
    glossaryId: "paymentsOnTime",
  },
  {
    key: "pendingWagesLakh",
    titleHi: "बकाया / देरी से मज़दूरी",
    titleEn: "Delayed / pending wages",
    subHi: "समय से देरी वाली बकाया राशि",
    subEn: "Delayed wage transactions",
    format: "lakh",
    glossaryId: "pendingWages",
  },
];
