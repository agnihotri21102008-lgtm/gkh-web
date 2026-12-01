# Operations Runbook (`gkh-web`)

## Local / Codespace Build
```bash
npm run sync-data
npm run build-stats
npm run build
npm run check-bundle
```

## Bundle Budget Gate
`scripts/check-bundle-size.mjs` inspects gzipped client JS chunks emitted in `out/_next/static/chunks/` and fails the build if initial route JS exceeds 150 KB gzipped or fonts exceed 120 KB total.

## Offline & PWA
`public/sw.js` precaches the app shell and applies network-first / stale-while-revalidate for `/data/index/*` plus LRU caching (max 5 block shards) for `/data/{state}/{district}/{block}.json`.
