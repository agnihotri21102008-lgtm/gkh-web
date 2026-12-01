import { normalizeLocale } from "@/lib/i18n/config";
import { Card } from "@/components/ui/Card";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const hi = locale === "hi";

  return (
    <Card className="space-y-4">
      <h1 className="text-2xl font-bold text-ink">{hi ? "संपर्क और सुधार" : "Contact & Corrections"}</h1>
      <p>
        {hi
          ? "अगर आपको किसी पंचायत के आँकड़े में गड़बड़ी या हिंदी अनुवाद में सुधार दिखे, तो कृपया हमें बताएँ:"
          : "If you spot a data discrepancy or translation issue, please reach out:"}
      </p>
      <ul className="list-disc pl-5 space-y-2 text-base">
        <li>
          Email: <a className="text-primary underline" href="mailto:contact@gaonkahisaab.in">contact@gaonkahisaab.in</a>
        </li>
        <li>
          GitHub:{" "}
          <a
            className="text-primary underline"
            href="https://github.com/agnihotri21102008-lgtm/gkh-web/issues"
            target="_blank"
            rel="noreferrer"
          >
            agnihotri21102008-lgtm/gkh-web/issues
          </a>
        </li>
      </ul>
      <div className="rounded-xl border border-border bg-surface-alt p-3.5 text-sm space-y-1.5">
        <p className="font-semibold text-ink">
          {hi ? "सरकारी शिकायत के लिए आधिकारिक पोर्टल:" : "Official Government Grievance Portals:"}
        </p>
        <p>
          VB-G RAM G:{" "}
          <a
            className="text-primary underline"
            href="https://vbgramg.dord.gov.in/vbgramg/statepage1.aspx?Level=red&check=r"
            target="_blank"
            rel="noreferrer"
          >
            vbgramg.dord.gov.in (Public Grievance Redressal)
          </a>
        </p>
        <p>
          Legacy MGNREGA:{" "}
          <a
            className="text-primary underline"
            href="https://nrega.dord.gov.in/Nregahome/statepage.aspx?check=pgr&lvl=citizen"
            target="_blank"
            rel="noreferrer"
          >
            nrega.dord.gov.in (Public Grievances)
          </a>
        </p>
      </div>
    </Card>
  );
}
