self.addEventListener('install', (e) => {
  e.waitUntil(caches.open('mi-negocio-web').then((cache) => {
    return cache.addAll([
      '/',
      '/index.html',
      '/styles/main.css',
      '/js/app.js'
    ]);
  }));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((response) => response || fetch(e.request)));
});
