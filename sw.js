const CACHE_NAME = 'srilakshmiengineering-v1';
const ASSETS = [
    '/',
    '/index.html',
    '/styles.css',
    '/script.js',
    '/images/photo-1.jpeg',
    '/images/photo-2.jpeg',
    '/images/photo-3.jpeg',
    '/images/photo-4.jpeg',
    '/images/photo-6.jpeg',
     '/images/photo-7.jpeg',
    '/images/photo-8.jpeg',
    '/images/photo-9.jpeg',
    '/images/photo-10.jpeg',
    '/images/photo-11.jpeg',
    '/images/photo-12.jpeg',
    '/images/photo-13.jpeg',
    '/images/photo-14.jpeg',
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(ASSETS))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then(cached => cached || fetch(event.request)
                .then(response => {
                    if (response.status === 200) {
                        const clone = response.clone();
                        caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                    }
                    return response;
                })
                .catch(() => {
                    if (event.request.destination === 'document') {
                        return caches.match('/index.html');
                    }
                })
            )
    );
});
