export interface ShareCardData {
  panchayatName: string;
  locationLine: string;
  fy: string;
  asOfDate: string;
  expenditureText: string;
  householdsText: string;
  avgDaysText: string;
  onTimeText: string;
  locale: "hi" | "en";
  siteUrl: string;
}

export interface ShareCardLayout {
  width: 1080;
  height: 1080;
  padding: number;
  titleFontSize: number;
  titleLines: string[];
}

export function wrapTextLines(
  text: string,
  maxCharsPerLine: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [""];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxCharsPerLine) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word.length > maxCharsPerLine ? `${word.slice(0, maxCharsPerLine - 1)}…` : word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines.slice(0, maxLines);
}

export function computeShareCardLayout(panchayatName: string): ShareCardLayout {
  const len = panchayatName.trim().length;
  const titleFontSize = len > 28 ? 44 : len > 18 ? 52 : 60;
  const maxChars = len > 28 ? 24 : 18;
  return {
    width: 1080,
    height: 1080,
    padding: 64,
    titleFontSize,
    titleLines: wrapTextLines(panchayatName, maxChars, 2),
  };
}

export async function preloadShareFont(): Promise<void> {
  if (typeof document === "undefined" || !("fonts" in document)) return;
  try {
    await Promise.all([
      document.fonts.load('700 56px "Noto Sans Devanagari"'),
      document.fonts.load('400 32px "Noto Sans Devanagari"'),
    ]);
  } catch {
    // Proceed with fallback font if offline/unsupported
  }
}

export async function renderShareCardBlob(data: ShareCardData): Promise<Blob> {
  await preloadShareFont();
  const layout = computeShareCardLayout(data.panchayatName);
  const canvas = document.createElement("canvas");
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const pad = layout.padding;
  const fontStack = '"Noto Sans Devanagari", "Inter", sans-serif';

  // Background
  ctx.fillStyle = "#FAF8F4";
  ctx.fillRect(0, 0, layout.width, layout.height);

  // Top green header strip
  ctx.fillStyle = "#1B5E3A";
  ctx.fillRect(0, 0, layout.width, 320);

  // Saffron accent rule
  ctx.fillStyle = "#D96B1B";
  ctx.fillRect(0, 320, layout.width, 14);

  // Brand tag
  ctx.fillStyle = "#D7EFE1";
  ctx.font = `600 28px ${fontStack}`;
  ctx.fillText(
    data.locale === "hi" ? "गाँव का हिसाब · ग्राम पंचायत रिपोर्ट" : "Gaon Ka Hisaab · Panchayat Summary",
    pad,
    78,
  );

  // Panchayat title (auto-sized & wrapped so it never clips)
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `700 ${layout.titleFontSize}px ${fontStack}`;
  let titleY = 158;
  for (const line of layout.titleLines) {
    ctx.fillText(line, pad, titleY, layout.width - pad * 2);
    titleY += layout.titleFontSize + 14;
  }

  // Location & FY line
  ctx.fillStyle = "#E6F4EC";
  ctx.font = `500 28px ${fontStack}`;
  ctx.fillText(`${data.locationLine} · ${data.fy}`, pad, 282, layout.width - pad * 2);

  // 2x2 KPI tiles
  const tiles = [
    {
      label: data.locale === "hi" ? "कुल खर्च" : "Total spent",
      value: data.expenditureText,
    },
    {
      label: data.locale === "hi" ? "काम पाने वाले परिवार" : "Households worked",
      value: data.householdsText,
    },
    {
      label: data.locale === "hi" ? "औसत काम (प्रति परिवार)" : "Avg days / household",
      value: data.avgDaysText,
    },
    {
      label: data.locale === "hi" ? "15 दिन में भुगतान" : "On-time payments",
      value: data.onTimeText,
    },
  ];

  const cardW = (layout.width - pad * 2 - 28) / 2;
  const cardH = 220;
  tiles.forEach((tile, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = pad + col * (cardW + 28);
    const y = 380 + row * (cardH + 28);

    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = "#DDD7CB";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#4B5B52";
    ctx.font = `500 28px ${fontStack}`;
    ctx.fillText(tile.label, x + 28, y + 62, cardW - 56);

    ctx.fillStyle = "#17231C";
    ctx.font = `700 50px ${fontStack}`;
    ctx.fillText(tile.value, x + 28, y + 148, cardW - 56);
  });

  // Footer meta
  ctx.fillStyle = "#4B5B52";
  ctx.font = `500 26px ${fontStack}`;
  ctx.fillText(
    data.locale === "hi"
      ? `डेटा दिनांक: ${data.asOfDate} · सरकारी पोर्टल से प्राप्त`
      : `Data as of: ${data.asOfDate} · Official portal source`,
    pad,
    930,
    layout.width - pad * 2,
  );

  ctx.fillStyle = "#1B5E3A";
  ctx.font = `700 28px ${fontStack}`;
  ctx.fillText(data.siteUrl, pad, 985, layout.width - pad * 2);

  ctx.fillStyle = "#6B7280";
  ctx.font = `400 22px ${fontStack}`;
  ctx.fillText(
    data.locale === "hi"
      ? "स्वतंत्र नागरिक वेबसाइट (सरकारी नहीं)"
      : "Independent civic website (not official government portal)",
    pad,
    1028,
    layout.width - pad * 2,
  );

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas toBlob returned null"));
    }, "image/png");
  });
}
