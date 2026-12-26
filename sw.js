const CACHE_NAME = "goodnews-v14";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./locales/index.json",
  "./locales/crf.json",
  "./locales/fr.json",
  "./locales/en.json",
  "./locales/es.json",
  "./locales/it.json",
  "./locales/de.json",
  "./locales/pt.json",
  "./locales/nl.json",
  "./locales/pl.json",
  "./locales/ro.json",
  "./locales/sq.json",
  "./locales/rom.json",
  "./locales/ru.json",
  "./locales/uk.json",
  "./locales/tr.json",
  "./locales/ar.json",
  "./locales/hi.json",
  "./locales/zh.json",
  "./locales/ja.json",
  "./locales/ko.json",
  "./locales/sw.json",
  "./locales/tl.json",
  "./locales/vi.json",
  "./locales/he.json",
    "./locales/el.json",
  "./locales/ee.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(e.request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          }
          return res;
        })
        .catch(() => cached || caches.match("./index.html"));

      return cached || networkFetch;
    })
  );
});
