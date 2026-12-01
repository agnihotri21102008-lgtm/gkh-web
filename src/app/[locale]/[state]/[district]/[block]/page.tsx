import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { BlocksIndex, StatesIndex } from "@/types/index-types";
import type { BlockShard } from "@/types/shard";
import { LOCALES, normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

function readStates(): StatesIndex["states"] {
  const p = path.join(process.cwd(), "data", "index", "states.json");
  if (!fs.existsSync(p)) return [];
  return (JSON.parse(fs.readFileSync(p, "utf-8")) as StatesIndex).states ?? [];
}

function readBlocks(stateLgd: string): BlocksIndex["blocks"] {
  const p = path.join(process.cwd(), "data", "index", stateLgd, "blocks.json");
  if (!fs.existsSync(p)) return [];
  return (JSON.parse(fs.readFileSync(p, "utf-8")) as BlocksIndex).blocks ?? [];
}

function readShard(stateLgd: string, districtLgd: string, blockLgd: string): BlockShard | null {
  const p = path.join(process.cwd(), "data", stateLgd, districtLgd, `${blockLgd}.json`);
  if (!fs.existsSync(p)) return null;
  return JSON.parse(fs.readFileSync(p, "utf-8")) as BlockShard;
}

export function generateStaticParams() {
  const params: Array<{ locale: string; state: string; district: string; block: string }> = [];
  for (const st of readStates()) {
    for (const bk of readBlocks(st.lgd)) {
      for (const locale of LOCALES) {
        params.push({
          locale,
          state: st.lgd,
          district: bk.districtLgd,
          block: bk.lgd,
        });
      }
    }
  }
  return params;
}

export default async function BlockPage({
  params,
}: {
  params: Promise<{ locale: string; state: string; district: string; block: string }>;
}) {
  const { locale: rawLoc, state: stateLgd, district: districtLgd, block: blockLgd } = await params;
  const locale = normalizeLocale(rawLoc);
  const shard = readShard(stateLgd, districtLgd, blockLgd);
  if (!shard) notFound();

  return (
    <div className="space-y-4">
      <Link
        href={`/${locale}/${stateLgd}/${districtLgd}/`}
        className="inline-flex min-h-[48px] items-center text-sm font-semibold text-primary"
      >
        ← {locale === "hi" ? shard.district.nameHi : shard.district.nameEn}
      </Link>
      <h1 className="text-2xl font-bold text-ink">
        {locale === "hi" ? shard.block.nameHi : shard.block.nameEn}
      </h1>
      <p className="text-sm text-ink-muted">
        {shard.panchayats.length}{" "}
        {locale === "hi" ? "ग्राम पंचायतें — हिसाब देखने के लिए चुनें:" : "Gram Panchayats:"}
      </p>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {shard.panchayats.map((p) => (
          <Link key={p.lgd} href={`/${locale}/gram/?c=${encodeURIComponent(p.lgd)}`}>
            <Card className="hover:bg-surface-alt min-h-[56px]">
              <div className="font-bold text-ink">{locale === "hi" ? p.nameHi : p.nameEn}</div>
              <div className="text-xs text-ink-muted">{locale === "hi" ? p.nameEn : p.nameHi}</div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
