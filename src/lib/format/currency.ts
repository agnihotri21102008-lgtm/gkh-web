import { formatIndianNumber } from "./number";

export function formatLakhCurrency(lakhValue: number, locale: "hi" | "en"): string {
  if (lakhValue >= 100) {
    const crore = lakhValue / 100;
    const num = formatIndianNumber(crore, 2);
    return locale === "hi" ? `₹${num} करोड़` : `₹${num} Cr`;
  }
  const num = formatIndianNumber(lakhValue, 2);
  return locale === "hi" ? `₹${num} लाख` : `₹${num} Lakh`;
}
