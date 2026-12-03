/* Coach Book offline support.
   Online: always fetches the newest files (bypassing the browser cache), so updates arrive straight away.
   Offline or slow signal (>3s): uses the saved copy. Bump VERSION when you upload new files. */
const VERSION = 'coachbook-v1.7';
const FILES = ['./', 'index.html', 'client.html', 'consult.html', 'shared.js?v=1.7', 'library.js?v=1.7', 'styles.css?v=1.7', 'manifest.webmanifest', 'client.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res.ok) cache.put(req, res.clone()); return res; });
    const timeout = new Promise(r => setTimeout(r, 3000));
    try {
      const res = await Promise.race([net, timeout]);
      if (res) return res;
    } catch (err) { /* offline */ }
    const hit = await cache.match(req);
    return hit || net;
  })());
});
