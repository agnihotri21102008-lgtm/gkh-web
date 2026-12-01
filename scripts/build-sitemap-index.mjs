import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const dataDir = path.join(process.cwd(), "data");
const siteUrl = process.env.SITE_URL || "https://gaonkahisaab.in";

if (!fs.existsSync(outDir)) {
  console.log("[build-sitemap-index] Skipping (out/ not present yet)");
  process.exit(0);
}

const urls = new Set([
  `${siteUrl}/hi/`,
  `${siteUrl}/en/`,
  `${siteUrl}/hi/about/`,
  `${siteUrl}/en/about/`,
  `${siteUrl}/hi/methodology/`,
  `${siteUrl}/en/methodology/`,
  `${siteUrl}/hi/data-sources/`,
  `${siteUrl}/en/data-sources/`,
  `${siteUrl}/hi/glossary/`,
  `${siteUrl}/en/glossary/`,
  `${siteUrl}/hi/privacy/`,
  `${siteUrl}/en/privacy/`,
  `${siteUrl}/hi/contact/`,
  `${siteUrl}/en/contact/`,
]);

const statesPath = path.join(dataDir, "index", "states.json");
if (fs.existsSync(statesPath)) {
  const { states } = JSON.parse(fs.readFileSync(statesPath, "utf-8"));
  for (const st of states) {
    for (const loc of ["hi", "en"]) urls.add(`${siteUrl}/${loc}/${st.lgd}/`);
    const distPath = path.join(dataDir, "index", st.lgd, "districts.json");
    if (fs.existsSync(distPath)) {
      const { districts } = JSON.parse(fs.readFileSync(distPath, "utf-8"));
      for (const dt of districts) {
        for (const loc of ["hi", "en"]) urls.add(`${siteUrl}/${loc}/${st.lgd}/${dt.lgd}/`);
      }
    }
    const blkPath = path.join(dataDir, "index", st.lgd, "blocks.json");
    if (fs.existsSync(blkPath)) {
      const { blocks } = JSON.parse(fs.readFileSync(blkPath, "utf-8"));
      for (const bk of blocks) {
        for (const loc of ["hi", "en"]) {
          urls.add(`${siteUrl}/${loc}/${st.lgd}/${bk.districtLgd}/${bk.lgd}/`);
        }
      }
    }
  }
}

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [...urls].map((u) => `  <url><loc>${u}</loc></url>`).join("\n") +
  `\n</urlset>\n`;

fs.writeFileSync(path.join(outDir, "sitemap.xml"), xml, "utf-8");
console.log(`[build-sitemap-index] Wrote ${urls.size} URLs to out/sitemap.xml`);
