import fs from "node:fs";
import path from "node:path";

const webRoot = process.cwd();
const dataDir = path.join(webRoot, "data");
const publicDataDir = path.join(webRoot, "public", "data");

function walkShards(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "index" || entry.name === "works" || entry.name === "stats") continue;
      walkShards(full, acc);
    } else if (entry.name.endsWith(".json") && /^\d+\.json$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

function getLatestPeriodForFy(panchayat, fy) {
  const year = panchayat.years.find((y) => y.fy === fy);
  if (!year || !year.periods.length) return null;
  // Prefer VBGRAMG when present, else combine or take latest period
  const vb = year.periods.find((p) => p.scheme === "VBGRAMG");
  const mg = year.periods.find((p) => p.scheme === "MGNREGA");
  if (vb && mg) {
    const sumMetric = (k) => {
      const a = mg.metrics[k];
      const b = vb.metrics[k];
      if ((!a || a.v === null) && (!b || b.v === null)) return null;
      return (a?.v ?? 0) + (b?.v ?? 0);
    };
    const exp = sumMetric("expenditureLakh");
    const hh = sumMetric("householdsWorked");
    return {
      expPerHousehold: exp !== null && hh && hh > 0 ? Number(((exp * 100000) / hh).toFixed(0)) : null,
      avgDays: vb.metrics.avgDaysPerHousehold?.v ?? mg.metrics.avgDaysPerHousehold?.v ?? null,
      onTimePct: vb.metrics.paymentsOnTimePct?.v ?? mg.metrics.paymentsOnTimePct?.v ?? null,
    };
  }
  const p = vb || mg;
  const exp = p.metrics.expenditureLakh?.state !== "missing" ? p.metrics.expenditureLakh?.v : null;
  const hh = p.metrics.householdsWorked?.state !== "missing" ? p.metrics.householdsWorked?.v : null;
  return {
    expPerHousehold: exp !== null && hh && hh > 0 ? Number(((exp * 100000) / hh).toFixed(0)) : null,
    avgDays: p.metrics.avgDaysPerHousehold?.state !== "missing" ? p.metrics.avgDaysPerHousehold?.v : null,
    onTimePct: p.metrics.paymentsOnTimePct?.state !== "missing" ? p.metrics.paymentsOnTimePct?.v : null,
  };
}

function mean(vals) {
  if (!vals.length) return null;
  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
}

function computeRanks(rows, key) {
  const valid = rows.filter((r) => typeof r[key] === "number" && Number.isFinite(r[key]));
  if (rows.length === 0 || valid.length / rows.length < 0.7) {
    return { eligible: false, coverage: rows.length ? valid.length / rows.length : 0, average: null, ranks: {} };
  }
  const sorted = [...valid].sort((a, b) => b[key] - a[key]);
  const ranks = {};
  sorted.forEach((item, idx) => {
    ranks[item.lgd] = { rank: idx + 1, total: sorted.length, value: item[key] };
  });
  return {
    eligible: true,
    coverage: Number((valid.length / rows.length).toFixed(2)),
    average: mean(valid.map((v) => v[key])),
    ranks,
  };
}

const shardFiles = walkShards(dataDir);
const shards = shardFiles.map((f) => JSON.parse(fs.readFileSync(f, "utf-8")));

// Determine latest FY across shards
const fySet = new Set();
for (const s of shards) {
  for (const p of s.panchayats) {
    for (const y of p.years) fySet.add(y.fy);
  }
}
const targetFy = [...fySet].sort().reverse()[0] || "2026-27";

// Aggregate district averages across blocks in same district
const distBuckets = new Map();
for (const shard of shards) {
  const key = shard.district.lgd;
  if (!distBuckets.has(key)) distBuckets.set(key, []);
  for (const p of shard.panchayats) {
    const m = getLatestPeriodForFy(p, targetFy);
    if (m) distBuckets.get(key).push({ lgd: p.lgd, ...m });
  }
}

for (const outBase of [path.join(dataDir, "stats"), path.join(publicDataDir, "stats")]) {
  fs.rmSync(outBase, { recursive: true, force: true });
  fs.mkdirSync(outBase, { recursive: true });
}

for (const shard of shards) {
  const rows = shard.panchayats.map((p) => ({
    lgd: p.lgd,
    ...(getLatestPeriodForFy(p, targetFy) || { expPerHousehold: null, avgDays: null, onTimePct: null }),
  }));
  const distRows = distBuckets.get(shard.district.lgd) || [];

  const expBlock = computeRanks(rows, "expPerHousehold");
  const daysBlock = computeRanks(rows, "avgDays");
  const payBlock = computeRanks(rows, "onTimePct");

  const distExp = computeRanks(distRows, "expPerHousehold");
  const distDays = computeRanks(distRows, "avgDays");
  const distPay = computeRanks(distRows, "onTimePct");

  const statsPayload = {
    schemaVersion: 1,
    blockLgd: shard.block.lgd,
    districtLgd: shard.district.lgd,
    fy: targetFy,
    panchayatCount: rows.length,
    blockAverage: {
      expPerHouseholdRs: expBlock.average,
      avgDaysPerHousehold: daysBlock.average,
      paymentsOnTimePct: payBlock.average,
    },
    districtAverage: {
      expPerHouseholdRs: distExp.average,
      avgDaysPerHousehold: distDays.average,
      paymentsOnTimePct: distPay.average,
    },
    panchayats: Object.fromEntries(
      rows.map((r) => [
        r.lgd,
        {
          expPerHouseholdRs: expBlock.eligible ? expBlock.ranks[r.lgd] || null : null,
          avgDaysPerHousehold: daysBlock.eligible ? daysBlock.ranks[r.lgd] || null : null,
          paymentsOnTimePct: payBlock.eligible ? payBlock.ranks[r.lgd] || null : null,
        },
      ]),
    ),
  };

  for (const outBase of [path.join(dataDir, "stats"), path.join(publicDataDir, "stats")]) {
    fs.writeFileSync(
      path.join(outBase, `${shard.block.lgd}.json`),
      JSON.stringify(statsPayload, null, 2) + "\n",
      "utf-8",
    );
  }
}

console.log(`[build-stats] Generated stats for ${shards.length} blocks (FY ${targetFy})`);
