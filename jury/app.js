'use strict';
const $ = id => document.getElementById(id);

// Traducciones de la interfaz
const words = {
    es: {
        brand: 'Jury',
        tag: 'Herramientas para el juez de regatas',
        back: '← Volver',
        install: 'Instalar aplicación',
        offline: 'Disponible sin conexión',
        offlinePending: 'Disponible sin conexión*',
        offlineHint: 'Requiere una primera carga mediante HTTPS o localhost.',
    },
    en: {
        brand: 'Jury',
        tag: 'Tools for racing judges',
        back: '← Back',
        install: 'Install app',
        offline: 'Available offline',
        offlinePending: 'Available offline*',
        offlineHint: 'Requires an initial load over HTTPS or localhost.',
    }
};

Object.assign(words.es, {
    "toolsTitle": "Herramientas para el juez de regatas",
    "whatDo": "¿Qué quieres hacer?",
    "icsTitle": "Código Internacional de Señales - C.I.S. / INTERCO"
});
Object.assign(words.en, {
    "toolsTitle": "Tools for racing judges",
    "whatDo": "What would you like to do?",
    "icsTitle": "International Code of Signals - I.C.S. / INTERCO"
});

Object.assign(words.es,{noticeTitle:'Crear un anuncio',noticePrint:'Imprimir',noticeSave:'Guardar en PDF',noticeShare:'Compartir PDF por WhatsApp'});
Object.assign(words.en,{noticeTitle:'Create a Notice',noticePrint:'Print',noticeSave:'Save as PDF',noticeShare:'Share PDF via WhatsApp'});
Object.assign(words.es,{protestTitle:'Publicar Hora límite de protestas'});
Object.assign(words.en,{protestTitle:'Publish Protest Time Limit'});
Object.assign(words.es, {documentsTitle:'Documentos', pagePrev:'← Anterior', pageNext:'Siguiente →', pageLabel:'Página', zoomFit:'Ajustar', downloadPdf:'Guardar PDF original'});
Object.assign(words.en, {documentsTitle:'Documents', pagePrev:'← Previous', pageNext:'Next →', pageLabel:'Page', zoomFit:'Fit', downloadPdf:'Save original PDF'});
Object.assign(words.es,{rule42Report:'Anotaciones y publicar informe RRV 42'});
Object.assign(words.en,{rule42Report:'Annotations and publication of RRS 42 report'});
Object.assign(words.es,{protestsTitle:'Protestas',hearingsTitle:'Programa de Audiencias',decisionsTitle:'Resoluciones'});
Object.assign(words.en,{protestsTitle:'Protests',hearingsTitle:'Hearing Schedule',decisionsTitle:'Decisions'});
const documentsList = [
    {id:'rules', es:{title:'Reglamento de Regatas a Vela 2025-2028',image:'rrv-es.webp',pdf:'WS-RRS-2025-2028-ESP-Web-WS-Jun-2025.pdf'}, en:{title:'Racing Rules of Sailing 2025-2028',image:'rrv-en.webp',pdf:'2025-2028-RRS-with-Changes-and-Corrections.pdf'}},
    {id:'cases', es:{title:'Libro de Casos 2025-2028',image:'cases-es.webp',pdf:'Casos-ESP-2025.pdf'}, en:{title:'The Case Book 2025-2028',image:'cases-en.webp',pdf:'WS-Case-Book-2025-2028-v2026-11-1.pdf'}},
    {id:'prescriptions', es:{title:'Prescripciones de la RFEV',image:'rfev.webp',pdf:'PRESCRIPCIONES-AL-RRV-2025-28-WS-final.pdf'}, en:{title:'RFEV Prescriptions',image:'rfev.webp',pdf:'PRESCRIPCIONES-AL-RRV-2025-28-WS-final.pdf'}},
    {id:'integrated', es:{title:'El RRV integrado con los casos World Sailing y las Prescripciones de la RFEV',image:'rfev.webp'}, en:{title:'The RRS (Racing Rules of Sailing) integrated with World Sailing cases and RFEV (Royal Spanish Sailing Federation) Prescriptions',image:'rfev.webp'}, url:'https://rfev.es/reglas_y_casos/'}
];
// Interfaz y eventos del navegador
if (typeof document !== 'undefined') {
    let lang = 'es';
    try {
        lang = localStorage.getItem('jury-language') === 'en' ? 'en' : 'es';
    }
    catch { }
    let selectedDocument = null;
    const reader = new JuryPDFReader(() => lang);
    function showPage(id) {
        for (const page of ['landing', 'ics', 'notice', 'protest', 'documentsPage', 'documentReader', 'rule42Form', 'protestsPage', 'hearingForm', 'decisionForm']) {
            $(page).hidden = page !== id;
        }
        window.scrollTo(0, 0);
    }

    function makeCard(label, image, action) {
        const card = document.createElement('article');
        card.className = 'course signal-card';
        const img = new Image();
        img.src = 'images/' + image;
        img.alt = '';
        const button = document.createElement('button');
        button.textContent = label;
        button.onclick = action;
        card.append(img, button);
        return card;
    }

    function drawHome() {
        $('toolCards').replaceChildren(
            makeCard(t('noticeTitle'), 'l.webp', () => showPage('notice')),
            makeCard(t('rule42Report'), 'RRS-42.webp', () => showPage('rule42Form')),
            makeCard(t('protestTitle'), 'B-Reloj.webp', () => showPage('protest')),
            makeCard(t('protestsTitle'), 'B-protests.webp', () => showPage('protestsPage')),
            makeCard(t('documentsTitle'), 'documents.webp', () => { $('connectionMessage').hidden = true; showPage('documentsPage'); }),
            makeCard(t('icsTitle'), 'CIS.webp', () => showPage('ics'))
        );
        $('protestsCards').replaceChildren(
            makeCard(t('hearingsTitle'), 'Logo_Audiencias-2.webp', () => showPage('hearingForm')),
            makeCard(t('decisionsTitle'), 'Logo_Resoluciones-2.webp', () => showPage('decisionForm'))
        );
    }

    function drawDocuments() {
        $('documentCards').replaceChildren();
        for (const doc of documentsList) {
            const item = doc[lang];
            const card = makeCard(item.title, item.image, () => {
                if (doc.url) openIntegrated(doc.url);
                else {
                    selectedDocument = doc;
                    showPage('documentReader');
                    reader.open(item);
                }
            });
            if (doc.url) {
                const note = document.createElement('span');
                note.className = 'document-language';
                note.textContent = lang === 'en' ? 'IN SPANISH ONLY' : 'SOLO EN ESPAÑOL';
                card.querySelector('button').append(note);
            }
            $('documentCards').append(card);
        }
    }

    async function openIntegrated(url) {
        const message = $('connectionMessage');
        const notifyOffline = () => {
            message.textContent = 'Es necesario tener conexión a internet';
            message.hidden = false;
            alert(message.textContent);
        };
        message.hidden = true;
        if (!navigator.onLine) { notifyOffline(); return; }
        // Confirmar acceso a la red, no solo la conexión Wi-Fi.
        if (location.protocol !== 'file:') {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 7000);
            try {
                const response = await fetch('./index.html?connection-check=' + Date.now(), {cache:'no-store', signal:controller.signal});
                if (!response.ok) throw new Error('Offline');
            } catch { notifyOffline(); return; }
            finally { clearTimeout(timer); }
        }
        location.assign(url);
    }
    $('documentsBack').onclick = () => showPage('landing');
    $('readerBack').onclick = () => { reader.close(); selectedDocument = null; showPage('documentsPage'); };

    $('icsBack').onclick = () => showPage('landing');
    const t = k => words[lang][k];
    // Actualización del idioma y portada
    function render() {
        document.documentElement.lang = lang;
        document.title = t('brand');
        updateOfflineStatus();
        document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
        for (const l of ['es', 'en'])
            $(l).setAttribute('aria-pressed', String(l === lang));
        drawHome();
        drawDocuments();
        if (window.Rule42) window.Rule42.render();
        if (window.JuryProtests) window.JuryProtests.render();
        if (selectedDocument && !$('documentReader').hidden) reader.open(selectedDocument[lang], true);
    }

    // Estado de disponibilidad sin conexión
    function updateOfflineStatus() {
        const status = $('offline');
        const ready = status.dataset.ready === 'true';
        status.textContent = t(ready ? 'offline' : 'offlinePending');
        status.title = ready ? '' : t('offlineHint');
    }

    for (const l of ['es', 'en'])
        $(l).onclick = () => {
            lang = l;
            try {
                localStorage.setItem('jury-language', l);
            }
            catch { }
            render();
        };
    $('protestBack').onclick = () => showPage('landing');
    $('noticeBack').onclick = () => showPage('landing');
    $('rule42FormBack').onclick = () => showPage('landing');
    $('protestsPageBack').onclick = () => showPage('landing');
    $('hearingFormBack').onclick = () => showPage('protestsPage');
    $('decisionFormBack').onclick = () => showPage('protestsPage');
    let prompt;
    if (navigator.standalone) document.getElementById('race-tools-install').hidden = true;
    window.addEventListener('appinstalled', () => {
        prompt = null;
        $('install').hidden = true;
    });
    render();
    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        prompt = e;
        $('install').hidden = false;
    });
    $('install').onclick = async () => {
        if (prompt) {
            await prompt.prompt();
            prompt = null;
            $('install').hidden = true;
        }
    };
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
        // En una actualización desde V1 no anunciar disponibilidad hasta que
        // el nuevo trabajador haya instalado los PDF y el visor.
        const confirmOffline = async () => {
            const integratedCache = 'race-tools:' + new URL('./', location.href).href + ':jury-v7-1-portal1';
            if (!(await caches.has(integratedCache))) return;
            const cache = await caches.open(integratedCache);
            const required = ['./reader.js?v=3','./pages/catalog.js','./offline-ready-v7','./rule42.js?v=5','./rule42-data.js','./jury-protests.js?v=7','./jury-protests-data.js',
                ...new Set(documentsList.flatMap(d => [d.es.pdf,d.en.pdf].filter(Boolean).map(f => './documents/' + f)))];
            if ((await Promise.all(required.map(f => cache.match(f)))).every(Boolean)) {
                $('offline').dataset.ready = 'true';
                updateOfflineStatus();
            }
        };
        navigator.serviceWorker.addEventListener('controllerchange', () => confirmOffline().catch(() => {}));
        navigator.serviceWorker.register('./sw.js')
            .then(() => navigator.serviceWorker.ready)
            .then(confirmOffline)
            .catch(() => { });
    }
}
