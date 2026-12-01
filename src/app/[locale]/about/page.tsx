import { normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";

  return (
    <Card className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">{hi ? "गाँव का हिसाब क्या है?" : "About Gaon Ka Hisaab"}</h1>
      <p>
        {hi
          ? "गाँव का हिसाब एक स्वतंत्र, निःशुल्क और विज्ञापन-रहित नागरिक वेबसाइट है। इसका उद्देश्य हर ग्राम पंचायत के ग्रामीण रोज़गार गारंटी (मनरेगा व VB-G RAM G) के सार्वजनिक आँकड़ों को सरल हिंदी में एक पेज पर दिखाना है।"
          : "Gaon Ka Hisaab is an independent, zero-cost civic website that turns public rural employment guarantee data (legacy MGNREGA and VB-G RAM G) into one clear page per Gram Panchayat."}
      </p>
      <p>
        {hi
          ? "इस प्रोजेक्ट का लक्ष्य किसी भी राजनीतिक टिप्पणी के बिना, केवल सरकारी पोर्टल पर उपलब्ध ताज़ा आँकड़ों को आम ग्रामीण नागरिक, वार्ड सदस्य और ग्राम सभा के लिए आसानी से समझने योग्य बनाना है।"
          : "It presents official numbers neutrally with clear update dates and gaps, without political commentary or personal worker data."}
      </p>
    </Card>
  );
}
