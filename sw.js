const CACHE_NAME = 'gold-silver-v1';
const ASSETS = [
  '/gold-silver-calculator/',
  '/gold-silver-calculator/index.html',
  '/gold-silver-calculator/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
