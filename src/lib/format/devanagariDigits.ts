const DEVANAGARI_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDevanagariDigits(input: string): string {
  return input.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] ?? d);
}
