import { renderShareCardBlob, type ShareCardData } from "@/lib/share/drawCard";

export async function generateShareCardFile(
  data: ShareCardData,
  filename: string,
): Promise<{ blob: Blob; file: File; previewUrl: string }> {
  const blob = await renderShareCardBlob(data);
  const file = new File([blob], filename, { type: "image/png" });
  const previewUrl = URL.createObjectURL(blob);
  return { blob, file, previewUrl };
}
