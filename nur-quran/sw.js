// Nur Quran service worker: kerangka app disimpan semasa pasang; ayat dan fon disimpan bila dibuka (boleh baca tanpa internet).
const VERSION = "nq-v1";
const SHELL = ["./", "index.html", "app.css", "app.js", "harian.js", "manifest.webmanifest", "fonts/amiri-quran.woff2", "data/index.json", "data/s/001.json", "data/s/112.json", "icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  const isData = url.pathname.includes("/data/") || url.pathname.includes("/fonts/");
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (isData) return hit || net;                              // ayat tidak berubah: cache dahulu
    return net.catch(() => hit || c.match("index.html"));       // kod app: rangkaian dahulu, cache bila offline
  }));
});
