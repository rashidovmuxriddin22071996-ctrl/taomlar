// Internet bo'lsa yangisini oladi, bo'lmasa saqlangan nusxadan ochadi.
const KESH = 'taomlar-v1';
const FAYLLAR = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(KESH).then(c => c.addAll(FAYLLAR)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok || r.type === 'opaque') { const n = r.clone(); caches.open(KESH).then(c => c.put(e.request, n)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
