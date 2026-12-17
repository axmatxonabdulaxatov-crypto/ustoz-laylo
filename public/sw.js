// Service worker: avval tarmoqdan yangisini oladi, internet yo'q bo'lsa saqlangan nusxani ko'rsatadi.
// Shuning uchun darslar oflayn ham ochiladi; AI (chat, tekshiruv) faqat internet bilan ishlaydi.
const CACHE = 'ustoz-v1';

self.addEventListener('install', () => { self.skipWaiting(); });

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  e.respondWith((async () => {
    try {
      const r = await fetch(e.request);
      if (r.ok) { const c = await caches.open(CACHE); c.put(e.request, r.clone()); }
      return r;
    } catch (err) {
      const m = (await caches.match(e.request)) || (await caches.match('/index.html'));
      if (m) return m;
      throw err;
    }
  })());
});
