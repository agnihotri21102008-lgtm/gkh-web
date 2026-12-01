import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const webRoot = process.cwd();
const localSiblingData = path.resolve(webRoot, "../gkh-data/data");
const dataDest = path.join(webRoot, "data");
const publicDataDest = path.join(webRoot, "public", "data");
const tmpClone = path.join(webRoot, ".tmp-gkh-data");

let sourceDir = localSiblingData;
if (!fs.existsSync(sourceDir)) {
  const repoUrl =
    process.env.GKH_DATA_REPO || "https://github.com/agnihotri21102008-lgtm/gkh-data.git";
  fs.rmSync(tmpClone, { recursive: true, force: true });
  execFileSync("git", ["clone", "--depth", "1", repoUrl, tmpClone], { stdio: "inherit" });
  sourceDir = path.join(tmpClone, "data");
}

if (!fs.existsSync(sourceDir)) {
  throw new Error(`Could not locate gkh-data/data directory at ${sourceDir}`);
}

for (const dest of [dataDest, publicDataDest]) {
  fs.rmSync(dest, { recursive: true, force: true });
  fs.mkdirSync(dest, { recursive: true });
  fs.cpSync(sourceDir, dest, { recursive: true });
}

if (fs.existsSync(tmpClone)) {
  fs.rmSync(tmpClone, { recursive: true, force: true });
}

console.log(`[sync-data] Synced data shards from ${sourceDir} -> data/ and public/data/`);
