import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import type { StatesIndex } from "@/types/index-types";
import { normalizeLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { LocationPicker } from "@/components/picker/LocationPicker";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";

function readStatesIndex(): StatesIndex["states"] {
  const p = path.join(process.cwd(), "data", "index", "states.json");
  if (!fs.existsSync(p)) return [];
  const parsed = JSON.parse(fs.readFileSync(p, "utf-8")) as StatesIndex;
  return parsed.states ?? [];
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const t = getDictionary(locale);
  const states = readStatesIndex();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-base font-medium text-ink-muted">{t.tagline}</p>
        <InstallPrompt locale={locale} />
      </div>

      <LocationPicker locale={locale} initialStates={states} />

      {states.length > 0 && (
        <section aria-label={t.picker.state} className="space-y-2">
          <h2 className="text-base font-bold text-ink">
            {locale === "hi" ? "राज्यवार सूची" : "Browse by State"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {states.map((st) => (
              <Link
                key={st.lgd}
                href={`/${locale}/${st.lgd}/`}
                className="inline-flex min-h-[48px] items-center rounded-xl border border-border bg-surface px-4 py-2 text-base font-semibold text-primary hover:bg-surface-alt"
              >
                {locale === "hi" ? st.nameHi : st.nameEn}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
