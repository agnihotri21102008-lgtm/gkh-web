import fs from "node:fs";
import path from "node:path";
import type { FreshnessIndex } from "@/types/index-types";
import { normalizeLocale } from "@/lib/i18n/config";
import { formatShortDate } from "@/lib/format/date";
import { Card } from "@/components/ui/Card";

function readFreshness(): FreshnessIndex | null {
  const p = path.join(process.cwd(), "data", "index", "freshness.json");
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf-8")) as FreshnessIndex;
}

export default async function DataSourcesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";
  const freshness = readFreshness();
  const lastUpdated = freshness?.generatedAt ? formatShortDate(freshness.generatedAt, locale) : "—";

  return (
    <Card className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">{hi ? "डेटा स्रोत" : "Data Sources"}</h1>
      <p className="text-sm font-semibold text-primary">
        {hi ? `अंतिम अपडेट: ${lastUpdated}` : `Last pipeline update: ${lastUpdated}`}
      </p>
      <ul className="list-disc pl-5 space-y-2.5 text-base text-ink">
        <li>
          <strong>VB-G RAM G Portal</strong> (<code>vbgramgrep.dord.gov.in</code>) —{" "}
          {hi ? "1 जुलाई 2026 से आगे के पंचायत आँकड़े व बकाया भुगतान रिपोर्ट।" : "Panchayat metrics and delayed payment reports from 1 July 2026 onward."}
        </li>
        <li>
          <strong>Legacy MGNREGA MIS</strong> (<code>mnregaweb2.dord.gov.in</code>) —{" "}
          {hi ? "जून 2026 तक व पिछले पाँच वित्त वर्षों के ऐतिहासिक आँकड़े।" : "Historical series up to June 2026 and prior 5 financial years."}
        </li>
        <li>
          <strong>Local Government Directory (LGD)</strong> (<code>lgdirectory.gov.in</code>) —{" "}
          {hi ? "राज्य, ज़िला, ब्लॉक और ग्राम पंचायत के मानक कोड और हिंदी/अंग्रेज़ी नाम।" : "Canonical state, district, block, and Gram Panchayat LGD codes and bilingual names."}
        </li>
      </ul>
    </Card>
  );
}
