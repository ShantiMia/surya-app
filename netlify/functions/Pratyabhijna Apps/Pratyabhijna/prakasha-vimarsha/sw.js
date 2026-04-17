// ═══════════════════════════════════════════════
//  PRAKASHA VIMARSHA · Service Worker
//  Caches everything for offline use
// ═══════════════════════════════════════════════

const CACHE = 'prakasha-v1';

const CORE_FILES = [
  '/',
  '/index.html',
  '/css/styles.css',
  '/js/app.js',
  '/data/planets.js',
  '/data/signs.js',
  '/data/houses.js',
  '/data/nakshatras.js'
];

// Install: cache core files immediately
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(CORE_FILES))
  );
  self.skipWaiting();
});

// Activate: clean up old caches
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for images, network-first for data
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Images: cache-first (load once, store forever)
  if (url.pathname.match(/\.(jpg|jpeg|png|webp|gif|svg)$/)) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(response => {
          const clone = response.clone();
          caches.open(CACHE).then(cache => cache.put(e.request, clone));
          return response;
        });
      })
    );
    return;
  }

  // Everything else: network-first, fall back to cache
  e.respondWith(
    fetch(e.request)
      .then(response => {
        const clone = response.clone();
        caches.open(CACHE).then(cache => cache.put(e.request, clone));
        return response;
      })
      .catch(() => caches.match(e.request))
  );
});
