import { normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

export default async function MethodologyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";

  return (
    <Card className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">{hi ? "डेटा का तरीका" : "Methodology"}</h1>
      <ul className="list-disc pl-5 space-y-2.5 text-base text-ink">
        <li>
          {hi
            ? "1 जुलाई 2026 को मनरेगा (100 दिन गारंटी) की जगह VB-G RAM G (125 दिन गारंटी) लागू हुआ। वित्त वर्ष 2026-27 के लिए दोनों अवधियों का डेटा अलग-अलग दिखाया जाता है।"
            : "On 1 July 2026, MGNREGA (100-day guarantee) transitioned to VB-G RAM G (125-day guarantee). FY 2026-27 separates both periods explicitly."}
        </li>
        <li>
          {hi
            ? "जो जानकारी सरकारी पोर्टल पर पंचायत स्तर पर उपलब्ध नहीं है, वहाँ 'डेटा नहीं मिला' लिखा जाता है — कभी शून्य (0) नहीं।"
            : "Unavailable fields at Gram Panchayat level display 'Data not available', never 0."}
        </li>
        <li>
          {hi
            ? "ब्लॉक और ज़िले की तुलना तभी दिखाई जाती है जब उस ब्लॉक की कम से कम 70% पंचायतों का डेटा उपलब्ध हो।"
            : "Block and district comparisons are computed only when at least 70% of panchayats in the block have valid data."}
        </li>
        <li>
          {hi
            ? "कोई भी व्यक्तिगत डेटा (नाम, जॉब कार्ड नंबर, आधार या बैंक खाता) कभी भी इकट्ठा या दिखाया नहीं जाता।"
            : "Zero personal worker identifiers (names, job card numbers, Aadhaar, or bank details) are ever collected or published."}
        </li>
      </ul>
    </Card>
  );
}
