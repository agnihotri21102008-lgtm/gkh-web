# Gaon Ka Hisaab — Web Architecture

- **Framework:** Next.js 15 App Router with `output: 'export'` and `trailingSlash: true`
- **Hosting:** Cloudflare Pages (static `out/`), wrapped in Capacitor Android for offline/APK distribution
- **Rendering:**
  - Prerendered SEO routes: `/hi/`, `/en/`, `/hi/{state}/`, `/hi/{state}/{district}/`, `/hi/{state}/{district}/{block}/`, plus static info routes (`/about`, `/methodology`, `/data-sources`, `/glossary`, `/privacy`, `/contact`)
  - Client-hydrated dynamic dashboard: `/{locale}/gram/?c={panchayatLgd}&fy={year}` resolves the block shard via `index/{state}/search.json`, fetches `/data/{state}/{district}/{block}.json`, and caches up to 5 viewed shards in Cache Storage / Service Worker.
- **Scale-out:** `src/lib/data/config.ts` abstracts `DATA_BASE_URL`, allowing seamless switch from `/data` to Cloudflare R2 if file count grows nationally.
