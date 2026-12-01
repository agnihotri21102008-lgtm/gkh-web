export const DATA_BASE_URL =
  process.env.NEXT_PUBLIC_DATA_BASE_URL?.replace(/\/$/, "") || "/data";

export function dataUrl(relPath: string): string {
  const clean = relPath.replace(/^\/+/, "");
  return `${DATA_BASE_URL}/${clean}`;
}
