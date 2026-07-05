const cacheName = 'leitner-v1';
const staticAssets = [
  './leitner.html',
  './manifest.json',
  './icon.png'
];

// Install the Service Worker and save files to cache
self.addEventListener('install', async e => {
  const cache = await caches.open(cacheName);
  await cache.addAll(staticAssets);
  return self.skipWaiting();
});

// Fetch files from cache when offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cachedResponse => {
      return cachedResponse || fetch(e.request);
    })
  );
});