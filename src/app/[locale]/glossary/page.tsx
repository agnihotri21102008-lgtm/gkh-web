import { normalizeLocale } from "@/lib/i18n/config";
import { GlossaryIndex } from "@/components/glossary/GlossaryIndex";

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">
        {hi ? "सरल भाषा शब्दकोश" : "Plain-Language Glossary"}
      </h1>
      <p className="text-base text-ink-muted">
        {hi
          ? "रोज़गार योजना से जुड़े कठिन शब्दों का आसान मतलब और उदाहरण:"
          : "Simple explanations and examples for common programme terms:"}
      </p>
      <GlossaryIndex locale={locale} />
    </div>
  );
}
