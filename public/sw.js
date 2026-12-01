const SHELL_CACHE = "gkh-shell-v1";
const INDEX_CACHE = "gkh-index-v1";
const SHARD_CACHE = "gkh-shards-v1";
const MAX_SHARDS = 5;

const PRECACHE_URLS = [
  "/",
  "/hi/",
  "/en/",
  "/hi/gram/",
  "/en/gram/",
  "/hi/glossary/",
  "/en/glossary/",
  "/manifest.webmanifest",
  "/favicon.svg",
  "/fonts/noto-sans-devanagari-subset.woff2",
  "/fonts/inter-subset.woff2",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  const keep = new Set([SHELL_CACHE, INDEX_CACHE, SHARD_CACHE]);
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

async function putWithLimit(cacheName, request, response, maxEntries) {
  const cache = await caches.open(cacheName);
  // Delete existing entry first so re-insertion updates recency order
  await cache.delete(request);
  await cache.put(request, response);
  const keys = await cache.keys();
  while (keys.length > maxEntries) {
    const oldest = keys.shift();
    if (oldest) await cache.delete(oldest);
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Block shards: network-first, LRU cache max 5
  if (/^\/data\/\d+\/\d+\/\d+\.json$/.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            event.waitUntil(putWithLimit(SHARD_CACHE, request, clone, MAX_SHARDS));
          }
          return res;
        })
        .catch(() => caches.match(request)),
    );
    return;
  }

  // Indexes, stats, works: stale-while-revalidate
  if (url.pathname.startsWith("/data/")) {
    event.respondWith(
      caches.open(INDEX_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const net = fetch(request)
          .then((res) => {
            if (res.ok) cache.put(request, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || net;
      }),
    );
    return;
  }

  // App shell & navigation: network-first with ignoreSearch fallback
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            event.waitUntil(caches.open(SHELL_CACHE).then((c) => c.put(url.pathname, clone)));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(url.pathname, { ignoreSearch: true });
          return cached || caches.match("/hi/", { ignoreSearch: true });
        }),
    );
    return;
  }

  // Static assets (_next/static, fonts, icons)
  event.respondWith(
    caches.match(request).then(
      (cached) =>
        cached ||
        fetch(request).then((res) => {
          if (res.ok && (url.pathname.startsWith("/_next/") || url.pathname.startsWith("/fonts/") || url.pathname.startsWith("/icons/"))) {
            const clone = res.clone();
            event.waitUntil(caches.open(SHELL_CACHE).then((c) => c.put(request, clone)));
          }
          return res;
        }),
    ),
  );
});
