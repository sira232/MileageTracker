// Network-first so updates arrive immediately; falls back to cache offline.
const CACHE_NAME = 'mileage-tracker-v1';
const ASSETS = ['./Mileage-Tracker.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', function (event) {
    event.waitUntil(caches.open(CACHE_NAME).then(function (c) { return c.addAll(ASSETS); }));
    self.skipWaiting();
});

self.addEventListener('activate', function (event) {
    event.waitUntil(caches.keys().then(function (keys) {
        return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }));
    self.clients.claim();
});

self.addEventListener('fetch', function (event) {
    if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) { return; }
    event.respondWith(
        fetch(event.request, { cache: 'no-cache' }).then(function (res) {
            var copy = res.clone();
            if (res.ok) { caches.open(CACHE_NAME).then(function (c) { c.put(event.request, copy); }); }
            return res;
        }).catch(function () { return caches.match(event.request, { ignoreSearch: true }); })
    );
});
