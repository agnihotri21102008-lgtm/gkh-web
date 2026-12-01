export function formatIndianNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatPercent(value: number): string {
  const clean = Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
  return `${clean}%`;
}

export function formatDays(value: number, locale: "hi" | "en"): string {
  const clean = Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
  return locale === "hi" ? `${clean} दिन` : `${clean} days`;
}
