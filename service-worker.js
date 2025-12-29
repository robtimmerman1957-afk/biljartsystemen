const CACHE_NAME = "biljartsystemen-v1";

const FILES_TO_CACHE = [
  "/",
  "/index.html",
  "/manifest.json",
  "/biljarter.png",

  "/diamond-systeem/diamond-systeem.html",
  "/sanchez-methode/sanchez-methode.html",
  "/tuzul-methode/tuzul-methode.html",
  "/plus-systeem/plus-systeem.html",
  "/effecten-op-de-bal/effecten-op-de-bal.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
