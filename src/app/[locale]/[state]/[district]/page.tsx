import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BlocksIndex, DistrictsIndex, StatesIndex } from "@/types/index-types";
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

function readBlocks(stateLgd: string): BlocksIndex["blocks"] {
  const p = path.join(process.cwd(), "data", "index", stateLgd, "blocks.json");
  if (!fs.existsSync(p)) return [];
  return (JSON.parse(fs.readFileSync(p, "utf-8")) as BlocksIndex).blocks ?? [];
}

export function generateStaticParams() {
  const params: Array<{ locale: string; state: string; district: string }> = [];
  for (const st of readStates()) {
    for (const dt of readDistricts(st.lgd)) {
      for (const locale of LOCALES) {
        params.push({ locale, state: st.lgd, district: dt.lgd });
      }
    }
  }
  return params;
}

export default async function DistrictPage({
  params,
}: {
  params: Promise<{ locale: string; state: string; district: string }>;
}) {
  const { locale: rawLoc, state: stateLgd, district: districtLgd } = await params;
  const locale = normalizeLocale(rawLoc);
  const districtObj = readDistricts(stateLgd).find((d) => d.lgd === districtLgd);
  if (!districtObj) notFound();

  const blocks = readBlocks(stateLgd).filter((b) => b.districtLgd === districtLgd);

  return (
    <div className="space-y-4">
      <Link
        href={`/${locale}/${stateLgd}/`}
        className="inline-flex min-h-[48px] items-center text-sm font-semibold text-primary"
      >
        ← {locale === "hi" ? "राज्य पेज" : "Back to State"}
      </Link>
      <h1 className="text-2xl font-bold text-ink">
        {locale === "hi" ? districtObj.nameHi : districtObj.nameEn}
      </h1>
      <p className="text-sm text-ink-muted">
        {locale === "hi" ? "ब्लॉक चुनें:" : "Choose a block:"}
      </p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {blocks.map((bk) => (
          <Link key={bk.lgd} href={`/${locale}/${stateLgd}/${districtLgd}/${bk.lgd}/`}>
            <Card className="hover:bg-surface-alt min-h-[64px]">
              <div className="font-bold text-ink">{locale === "hi" ? bk.nameHi : bk.nameEn}</div>
              <div className="text-sm text-ink-muted">
                {bk.panchayatCount} {locale === "hi" ? "ग्राम पंचायतें" : "gram panchayats"}
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
