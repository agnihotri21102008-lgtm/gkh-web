import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://gaonkahisaab.in";
  const routes = ["", "/about/", "/methodology/", "/data-sources/", "/glossary/", "/privacy/", "/contact/"];
  const out: MetadataRoute.Sitemap = [];
  for (const locale of ["hi", "en"]) {
    for (const r of routes) {
      out.push({
        url: `${base}/${locale}${r || "/"}`,
        lastModified: new Date("2026-12-01"),
      });
    }
  }
  return out;
}
