import { describe, expect, it } from "vitest";
import { formatLakhCurrency } from "@/lib/format/currency";
import { toDevanagariDigits } from "@/lib/format/devanagariDigits";
import { formatIndianNumber } from "@/lib/format/number";

describe("currency and number formatting", () => {
  it("formats lakhs and crores cleanly", () => {
    expect(formatLakhCurrency(2.11, "hi")).toBe("₹2.11 लाख");
    expect(formatLakhCurrency(125.5, "en")).toBe("₹1.26 Cr");
    expect(formatIndianNumber(1469, 0)).toBe("1,469");
  });

  it("converts ASCII digits to Devanagari", () => {
    expect(toDevanagariDigits("2026-27")).toBe("२०२६-२७");
  });
});
