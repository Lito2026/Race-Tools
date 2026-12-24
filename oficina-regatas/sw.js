// Caché y funcionamiento sin conexión
const CACHE_PREFIX = 'race-tools:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + 'oficina-regatas-v15-1-portal1';
const FILES = [
    "./",
    "./index.html",
    "./styles.css",
    "./app.js",
    "./notice.js?v=15",
    "./images/B-Reloj.webp",
    "./images/U-Black.webp",
    "./templates/ocs-es.png",
    "./templates/ocs-en.png",
    "./templates/notice-en.png",
    "./templates/protest-es.png",
    "./templates/protest-en.png",
    "./manifest.json",
    "./images/ap-a-sound.webp",
    "./images/ap-a.webp",
    "./images/code-sound.webp",
    "./images/code.webp",
    "./images/compass.svg",
    "./images/d-sound.webp",
    "./images/d.webp",
    "./images/flag-en.svg",
    "./images/flag-es.svg",
    "./images/icon-192.png",
    "./images/icon-512.png",
    "./images/CIS.webp",
    "./images/l-sound.webp",
    "./images/l.webp",
    "./images/mastil.webp",
    "./images/numerals.webp",
    "./images/s.webp",
    "./images/y-sound.webp",
    "./images/y.webp"
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope))
        return;
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : Response.error())));
});
