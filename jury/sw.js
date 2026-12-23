// Cache de la versión V7. Los bloques de páginas se descargan en grupos pequeños.
const CACHE_PREFIX = 'race-tools:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + 'jury-v7-1-portal1';
const FILES = [
  "./",
  "./index.html",
  "./styles.css?v=7",
  "./app.js?v=7",
  "./jury-protests.js?v=7",
  "./jury-protests-data.js",
  "./images/B-protests.webp",
  "./images/Logo_Audiencias-2.webp",
  "./images/Logo_Resoluciones-2.webp",
  "./rule42.js?v=5",
  "./rule42-data.js",
  "./images/RRS-42.webp",
  "./notice.js?v=13",
  "./images/B-Reloj.webp",
  "./templates/notice-en.png",
  "./templates/protest-es.png",
  "./templates/protest-en.png",
  "./manifest.json",
  "./images/compass.svg",
  "./images/flag-en.svg",
  "./images/flag-es.svg",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./images/CIS.webp",
  "./images/l.webp",
  "./reader.js?v=3",
  "./images/documents.webp",
  "./images/rrv-es.webp",
  "./images/rrv-en.webp",
  "./images/cases-es.webp",
  "./images/cases-en.webp",
  "./images/rfev.webp",
  "./documents/2025-2028-RRS-with-Changes-and-Corrections.pdf",
  "./documents/Casos-ESP-2025.pdf",
  "./documents/PRESCRIPCIONES-AL-RRV-2025-28-WS-final.pdf",
  "./documents/WS-Case-Book-2025-2028-v2026-11-1.pdf",
  "./documents/WS-RRS-2025-2028-ESP-Web-WS-Jun-2025.pdf",
  "./pages/catalog.js",
  "./pages/rules-es-00.js",
  "./pages/rules-es-01.js",
  "./pages/rules-es-02.js",
  "./pages/rules-es-03.js",
  "./pages/rules-es-04.js",
  "./pages/rules-es-05.js",
  "./pages/rules-en-00.js",
  "./pages/rules-en-01.js",
  "./pages/rules-en-02.js",
  "./pages/rules-en-03.js",
  "./pages/rules-en-04.js",
  "./pages/rules-en-05.js",
  "./pages/rules-en-06.js",
  "./pages/rules-en-07.js",
  "./pages/cases-es-00.js",
  "./pages/cases-es-01.js",
  "./pages/cases-es-02.js",
  "./pages/cases-es-03.js",
  "./pages/cases-es-04.js",
  "./pages/cases-es-05.js",
  "./pages/cases-es-06.js",
  "./pages/cases-es-07.js",
  "./pages/cases-es-08.js",
  "./pages/cases-es-09.js",
  "./pages/cases-es-10.js",
  "./pages/cases-es-11.js",
  "./pages/cases-es-12.js",
  "./pages/cases-es-13.js",
  "./pages/cases-es-14.js",
  "./pages/cases-es-15.js",
  "./pages/cases-en-00.js",
  "./pages/cases-en-01.js",
  "./pages/cases-en-02.js",
  "./pages/cases-en-03.js",
  "./pages/cases-en-04.js",
  "./pages/cases-en-05.js",
  "./pages/cases-en-06.js",
  "./pages/cases-en-07.js",
  "./pages/cases-en-08.js",
  "./pages/cases-en-09.js",
  "./pages/cases-en-10.js",
  "./pages/cases-en-11.js",
  "./pages/cases-en-12.js",
  "./pages/cases-en-13.js",
  "./pages/cases-en-14.js",
  "./pages/cases-en-15.js",
  "./pages/cases-en-16.js",
  "./pages/prescriptions-00.js"
];
self.addEventListener('install', e => e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.delete('./offline-ready-v7');
    for (let i=0; i<FILES.length; i+=5) await cache.addAll(FILES.slice(i,i+5));
    await cache.put('./offline-ready-v7', new Response('ready'));
    await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(CACHE_PREFIX) && k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
    e.respondWith((async () => {
        const cache = await caches.open(CACHE);
        const saved = await cache.match(e.request);
        if (saved) return saved;
        try { return await fetch(e.request); }
        catch { return e.request.mode === 'navigate' ? (await cache.match('./index.html') || Response.error()) : Response.error(); }
    })());
});
