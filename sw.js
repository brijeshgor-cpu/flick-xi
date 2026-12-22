// Flick XI service worker: cache-first so the game plays offline after the first load.
const C = 'flickxi-v10';
// Every BG Studios app shares the brijeshgor-cpu.github.io origin and so one Cache Storage. This worker deletes only
// its own older caches (names starting 'flickxi-v') and reads only from its own named cache, never the global
// caches.match(), so updating it never removes another app's offline copy.
const fromCache = (req, opts) => caches.open(C).then((c) => c.match(req, opts));
const FILES = ['./', 'index.html', 'styles.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'icon-maskable-512.png',
  'src/app.js', 'src/ai.js', 'src/audio.js', 'src/config.js', 'src/match.js', 'src/physics.js', 'src/render.js', 'src/storage.js',
  'src/penalty.js', 'src/career.js', 'src/daily.js', 'src/progress.js', 'src/ai-worker.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter((k) => k.startsWith('flickxi-v') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fromCache(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => fromCache('index.html'))));
});
