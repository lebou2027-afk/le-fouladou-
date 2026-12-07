self.addEventListener('install', e => {
  e.waitUntil(caches.open('fouladou-v1').then(c => c.addAll(['./', './index.html', './icon-192.png', './icon-512.png', './manifest.json'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
