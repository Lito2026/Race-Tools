// Caché y funcionamiento sin conexión
const CACHE_PREFIX = 'race-tools:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + 'balizadores-v17-1-portal1';
const FILES = [
    './',
    './index.html',
    './styles.css',
    './app.js',
    './manifest.json',
    './images/Aviso.png',
    './images/material.png',
    './images/c.webp',
    './images/compass.svg',
    './images/first.png',
    './images/flag-en.svg',
    './images/flag-es.svg',
    './images/green.webp',
    './images/icon-192.png',
    './images/icon-512.png',
    './images/CIS-INTERCO.webp',
    './images/m.webp',
    './images/minus.webp',
    './images/n.png',
    './images/o.png',
    './images/plus.webp',
    './images/r.webp',
    './images/red.webp',
    './images/s.webp',
    './images/trapezoidal.png',
    './images/triangulo.png',
    './images/whistle.webp',
    './images/Situacion-REP.webp',
    './images/Situacion-C-01.webp',
    './images/Situacion-C-02.webp',
    './images/Situacion-S-01.png',
    './images/Situacion-S-02.webp',
    './images/Situacion-M.webp',
    './images/Situacion-N.webp',
    './images/Situacion-O-01.webp',
    './images/Situacion-R-01.webp',
    './images/Situacion-O-02.webp',
    './images/Situacion-R-02.webp'
];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope))
        return;
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? c.match('./index.html') : Response.error()))));
});
