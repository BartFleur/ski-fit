// Zorgt dat de app ook zonder internet opent. Met internet krijg je altijd de nieuwste versie.
const CACHE = 'ski-fit';
const BESTANDEN = ['./', 'index.html', 'style.css', 'app.js', 'data.js', 'figuur.js', 'timer.js', 'sync.js', 'firebase.js', 'manifest.webmanifest',
  'icons/icoon-180.png', 'icons/icoon-192.png', 'icons/icoon-512.png',
  ...[400, 500, 600, 700].map((w) => `fonts/barlow-latin-${w}-normal.woff2`), 'fonts/barlow-condensed-latin-700-normal.woff2'];

self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok) { const kopie = r.clone(); e.waitUntil(caches.open(CACHE).then((c) => c.put(e.request, kopie))); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || Response.error()))
  );
});
