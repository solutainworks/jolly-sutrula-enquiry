const CACHE_NAME = "raildate-app-shell-v1";
const APP_ROOT = new URL("./", self.registration.scope).href;
const MANIFEST_URL = new URL("manifest.webmanifest", APP_ROOT).href;
const ICONS_PATH = new URL("icons/", APP_ROOT).pathname;
const APP_SHELL = [
  APP_ROOT,
  MANIFEST_URL,
  new URL("icons/raildate-192.png", APP_ROOT).href,
  new URL("icons/raildate-512.png", APP_ROOT).href,
  new URL("icons/raildate-maskable-512.png", APP_ROOT).href,
  new URL("icons/apple-touch-icon.png", APP_ROOT).href
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("raildate-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(APP_ROOT, copy));
          }
          return response;
        })
        .catch(async () => {
          return (await caches.match(request)) ||
            (await caches.match(APP_ROOT)) ||
            Response.error();
        })
    );
    return;
  }

  if (url.href === MANIFEST_URL || url.pathname.startsWith(ICONS_PATH)) {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response && response.ok) {
          caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
        }
        return response;
      }))
    );
  }
});
