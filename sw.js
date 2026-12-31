const C = "p365-v25";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-512.png", "./fonts/baloo-2-latin-800-normal.woff2", "./fonts/dm-sans-latin-400-normal.woff2", "./fonts/dm-sans-latin-500-normal.woff2", "./fonts/dm-sans-latin-700-normal.woff2"])).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, new URL(e.request.url).origin === location.origin ? { cache: "no-cache" } : {}).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
});
