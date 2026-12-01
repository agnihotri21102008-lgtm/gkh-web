import { normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";

  return (
    <Card className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">{hi ? "निजता नीति" : "Privacy Policy"}</h1>
      <ul className="list-disc pl-5 space-y-2.5 text-base text-ink">
        <li>
          {hi
            ? "यह वेबसाइट कोई कुकीज़ (cookies), लॉगिन या व्यक्तिगत ट्रैकिंग का उपयोग नहीं करती।"
            : "This site uses no cookies, no user accounts, and no personal trackers."}
        </li>
        <li>
          {hi
            ? "हाल में देखी गई 3 पंचायतें केवल आपके अपने फ़ोन के ब्राउज़र (localStorage) में सेव होती हैं।"
            : "Your last 3 viewed panchayats are stored only locally inside your own browser."}
        </li>
        <li>
          {hi
            ? "डेटा में किसी भी व्यक्ति का नाम, जॉब कार्ड नंबर या बैंक विवरण शामिल नहीं है।"
            : "Published datasets contain strictly aggregate panchayat totals and zero personal information."}
        </li>
      </ul>
    </Card>
  );
}
