import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const outDir = path.join(process.cwd(), "out");
const MAX_JS_GZ_KB = 150;
const MAX_FONTS_KB = 120;

function collectFiles(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, ext));
    else if (entry.name.endsWith(ext)) out.push(full);
  }
  return out;
}

function measureRouteJsGz(htmlPath) {
  const html = fs.readFileSync(htmlPath, "utf-8");
  const scripts = [...html.matchAll(/<script\b([^>]*)src="([^"]*\/_next\/static\/[^"]+\.js)"([^>]*)>/gi)]
    .filter((m) => !/nomodule/i.test(m[1] + m[3]))
    .map((m) => m[2]);
  const seen = new Set();
  let totalGz = 0;
  for (const src of scripts) {
    if (seen.has(src)) continue;
    seen.add(src);
    const file = path.join(outDir, src.replace(/^\//, ""));
    if (fs.existsSync(file)) {
      totalGz += zlib.gzipSync(fs.readFileSync(file)).byteLength;
    }
  }
  return totalGz;
}

const routes = ["hi/index.html", "hi/gram/index.html", "hi/glossary/index.html"];
let failed = false;
for (const rel of routes) {
  const full = path.join(outDir, rel);
  if (!fs.existsSync(full)) continue;
  const gzBytes = measureRouteJsGz(full);
  const gzKb = gzBytes / 1024;
  console.log(`[bundle-check] ${rel}: ${gzKb.toFixed(1)} KB gz JS (budget ${MAX_JS_GZ_KB} KB)`);
  if (gzKb > MAX_JS_GZ_KB) {
    console.error(`ERROR: ${rel} JS bundle ${gzKb.toFixed(1)} KB exceeds ${MAX_JS_GZ_KB} KB`);
    failed = true;
  }
}

const fontFiles = collectFiles(path.join(outDir, "fonts"), ".woff2");
const fontTotalBytes = fontFiles.reduce((acc, f) => acc + fs.statSync(f).size, 0);
const fontKb = fontTotalBytes / 1024;
console.log(`[bundle-check] fonts total: ${fontKb.toFixed(1)} KB (budget ${MAX_FONTS_KB} KB)`);
if (fontKb > MAX_FONTS_KB) {
  console.error(`ERROR: font assets ${fontKb.toFixed(1)} KB exceed ${MAX_FONTS_KB} KB`);
  failed = true;
}

if (failed) process.exit(1);
