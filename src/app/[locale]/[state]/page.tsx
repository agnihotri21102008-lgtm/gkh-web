import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { DistrictsIndex, StatesIndex } from "@/types/index-types";
import { LOCALES, normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

function readStates(): StatesIndex["states"] {
  const p = path.join(process.cwd(), "data", "index", "states.json");
  if (!fs.existsSync(p)) return [];
  return (JSON.parse(fs.readFileSync(p, "utf-8")) as StatesIndex).states ?? [];
}

function readDistricts(stateLgd: string): DistrictsIndex["districts"] {
  const p = path.join(process.cwd(), "data", "index", stateLgd, "districts.json");
  if (!fs.existsSync(p)) return [];
  return (JSON.parse(fs.readFileSync(p, "utf-8")) as DistrictsIndex).districts ?? [];
}

export function generateStaticParams() {
  const states = readStates();
  const params: Array<{ locale: string; state: string }> = [];
  for (const locale of LOCALES) {
    for (const st of states) {
      params.push({ locale, state: st.lgd });
    }
  }
  return params;
}

export default async function StatePage({
  params,
}: {
  params: Promise<{ locale: string; state: string }>;
}) {
  const { locale: rawLoc, state: stateLgd } = await params;
  const locale = normalizeLocale(rawLoc);
  const stateObj = readStates().find((s) => s.lgd === stateLgd);
  if (!stateObj) notFound();

  const districts = readDistricts(stateLgd);

  return (
    <div className="space-y-4">
      <Link href={`/${locale}/`} className="inline-flex min-h-[48px] items-center text-sm font-semibold text-primary">
        ← {locale === "hi" ? "होम" : "Home"}
      </Link>
      <h1 className="text-2xl font-bold text-ink">
        {locale === "hi" ? stateObj.nameHi : stateObj.nameEn}
      </h1>
      <p className="text-sm text-ink-muted">
        {locale === "hi" ? "ज़िला चुनें:" : "Choose a district:"}
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {districts.map((dt) => (
          <Link key={dt.lgd} href={`/${locale}/${stateLgd}/${dt.lgd}/`}>
            <Card className="hover:bg-surface-alt min-h-[64px]">
              <div className="font-bold text-ink">{locale === "hi" ? dt.nameHi : dt.nameEn}</div>
              <div className="text-sm text-ink-muted">
                {dt.blockCount} {locale === "hi" ? "ब्लॉक" : "blocks"} · {dt.panchayatCount}{" "}
                {locale === "hi" ? "पंचायतें" : "panchayats"}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
