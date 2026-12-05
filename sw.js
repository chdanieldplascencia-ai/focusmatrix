const CACHE_NAME = 'focusmatrix-v1';
const urlsToCache = [
  './index.html',
  './manifest.json'
];

// Instalar el Service Worker y almacenar en caché los recursos básicos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// Interceptar peticiones de red (habilita el funcionamiento offline real)
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Devuelve el recurso desde la caché si existe, si no, búscalo en la red
        return response || fetch(event.request);
      })
  );
});

// Limpiar cachés antiguas al actualizar
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
