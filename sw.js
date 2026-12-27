// GemY Lab minimal Service Worker (network-first so updates always load immediately)
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Always let the browser fetch fresh network responses
  event.respondWith(fetch(event.request));
});