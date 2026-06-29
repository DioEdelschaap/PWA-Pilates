const CACHE_NAME = "pilates-thuis-v2";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/icon-512.png",
  "./assets/exercises/hundred.png",
  "./assets/exercises/roll-up.png",
  "./assets/exercises/single-leg-stretch.png",
  "./assets/exercises/bird-dog.png",
  "./assets/exercises/glute-bridge.png",
  "./assets/exercises/side-leg-raises.png",
  "./assets/exercises/hundred-variation.png",
  "./assets/exercises/spine-twist.png",
  "./assets/exercises/boat-pose.png",
  "./assets/exercises/childs-pose.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
    )
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        return response;
      })
    )
  );
});
