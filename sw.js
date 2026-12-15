const CACHE_NAME = "bd-bus-simulator-v1";

const FILES_TO_CACHE = [
  "/My-First-Game/",
  "/My-First-Game/index.html",
  "/My-First-Game/manifest.json",
  "/My-First-Game/launchericon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request);
    })
  );
});
