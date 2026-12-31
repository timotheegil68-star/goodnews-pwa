const CACHE_NAME = "goodnews-v47";
const ASSETS = [
  "./",
  "./index.html",
  "./privacy.html",
  "./style.css",
  "./app.js",
  "./style.css?v=47",
  "./app.js?v=47",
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
  "./locales/ta.json",
  "./locales/si.json",
  "./locales/ms.json",
  "./locales/zh.json",
  "./locales/ja.json",
  "./locales/ko.json",
  "./locales/sw.json",
  "./locales/tl.json",
  "./locales/vi.json",
  "./locales/he.json",
  "./locales/el.json",
  "./locales/ee.json",
  "./locales/af.json",
  "./locales/km.json",
  "./locales/lo.json",
  "./locales/sr.json",
  "./locales/hr.json"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        ASSETS.map((url) => cache.add(new Request(url, { cache: "reload" })))
      )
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

  if (e.request.mode === "navigate" || url.pathname === "/" || url.pathname.endsWith(".html")) {
    e.respondWith(
      fetch(e.request, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            const cacheKey = url.pathname.endsWith("/privacy.html") ? "./privacy.html" : "./";
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy));
          }
          return res;
        })
        .catch(() => {
          if (url.pathname.endsWith("/privacy.html")) return caches.match("./privacy.html");
          return caches.match("./") || caches.match("./index.html");
        })
    );
    return;
  }

  e.respondWith(
    fetch(e.request, { cache: "no-cache" })
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
