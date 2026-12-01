import { describe, expect, it } from "vitest";
import { computeShareCardLayout, wrapTextLines } from "@/lib/share/drawCard";

describe("share card layout maths", () => {
  it("keeps 1080x1080 dimensions and wraps long panchayat names without clipping", () => {
    const longName = "श्री सवाई माधोपुर कलां बड़ी ग्राम पंचायत उत्तर";
    const layout = computeShareCardLayout(longName);
    expect(layout.width).toBe(1080);
    expect(layout.height).toBe(1080);
    expect(layout.titleFontSize).toBeLessThanOrEqual(48);
    expect(layout.titleLines.length).toBeLessThanOrEqual(2);
    expect(wrapTextLines("Banseli", 18, 2)).toEqual(["Banseli"]);
  });
});
