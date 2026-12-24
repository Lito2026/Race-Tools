'use strict';
const $ = id => document.getElementById(id);

// Traducciones de la interfaz
const words = {
    es: {
        triangleNote: 'Los ángulos de un triangulo deben sumar los exteriores 360º y los interiores 180°.',
        brand: 'Oficina de regatas',
        tag: 'Herramientas para la oficina de regatas',
        intro: 'Calcula los rumbos de las balizas de tu recorrido de forma rápida y sencilla.',
        angleNote: 'Los ángulos exterior e interior deben sumar 180°. Si no se cumple, los rumbos dependientes del ángulo aparecerán como “---------”.',
        guidelines: 'Directrices RFEV - El Angulo exterior desde el viento, para barcos sin spi y winsurfer 110º - Para barcos con spi 120º',
        choose: 'Selecciona el recorrido',
        trapezoidal: 'Trapezoidal',
        triangulo: 'Triángulo equilátero',
        select: 'Seleccionar Recorrido',
        back: '← Volver',
        wind: 'Viento (°)',
        outer: 'Ángulo exterior de 1 a 2 (°)',
        inner: 'Ángulo interior de 1 a 2 (°)',
        results: 'Rumbos',
        reset: 'Restablecer valores',
        invalid: 'Introduce valores válidos. Los ángulos deben sumar 180°.',
        install: 'Instalar aplicación',
        offline: 'Disponible sin conexión',
        offlinePending: 'Disponible sin conexión*',
        offlineHint: 'Requiere una primera carga mediante HTTPS o localhost.',
        finish: 'Llegada',
        portGate: 'Puerta Babor',
        starboardGate: 'Puerta Estribor',
        to: 'a'
    },
    en: {
        triangleNote: 'The exterior angles of a triangular course must total 360°, and the interior angles 180°.',
        brand: 'Race Office',
        tag: 'Race Office Tools',
        intro: 'Quickly and easily work out the compass bearings between your race marks.',
        angleNote: 'The exterior and interior angles must total 180°. Otherwise, the affected leg bearings will be displayed as “---------”.',
        guidelines: 'RFEV guidelines – Exterior angle from the wind direction: non-spinnaker boats and windsurfers 110°; spinnaker boats 120°.',
        choose: 'Choose your race course',
        trapezoidal: 'Trapezoid Course',
        triangulo: 'Equilateral Triangular Course',
        select: 'Select Race Course',
        back: '← Back',
        wind: 'Wind Direction (°)',
        outer: 'Exterior angle, Mark 1 to Mark 2 (°)',
        inner: 'Interior angle, Mark 1 to Mark 2 (°)',
        results: 'Compass Bearings',
        reset: 'Reset course settings',
        invalid: 'Enter a valid wind direction and angles totalling 180°.',
        install: 'Install app',
        offline: 'Available offline',
        offlinePending: 'Available offline*',
        offlineHint: 'Requires an initial load over HTTPS or localhost.',
        finish: 'Finish',
        portGate: 'Port Gate',
        starboardGate: 'Starboard Gate',
        to: 'to'
    }
};

Object.assign(words.es, {
    equipment: "Material necesario",
    equipmentReset: "Reiniciar",
    equipmentChecked: "comprobados",
    "toolsTitle": "Herramientas para la oficina de regatas",
    "whatDo": "¿Qué quieres hacer?",
    "lay": "Balizar",
    "signalTitle": "Indicar algo en el mástil de señales",
    "icsTitle": "Código Internacional de Señales - C.I.S. / INTERCO"
});
Object.assign(words.en, {
    equipment: "Required Equipment",
    equipmentReset: "Reset",
    equipmentChecked: "checked",
    "toolsTitle": "Race Office Tools",
    "whatDo": "What would you like to do?",
    "lay": "Lay Marks",
    "signalTitle": "Display a signal on the flagpole",
    "icsTitle": "International Code of Signals - I.C.S. / INTERCO"
});

Object.assign(words.es,{noticeTitle:'Crear un Aviso',noticePrint:'Imprimir',noticeSave:'Guardar en PDF',noticeShare:'Compartir PDF por WhatsApp'});
Object.assign(words.en,{noticeTitle:'Create a Notice',noticePrint:'Print',noticeSave:'Save as PDF',noticeShare:'Share PDF via WhatsApp'});
Object.assign(words.es,{protestTitle:'Publicar hora límite de protestas'});
Object.assign(words.en,{protestTitle:'Publish Protest Time Limit'});
Object.assign(words.es,{ocsTitle:'Publicar listado OCS - UFD - BFD',ocsDate:'Fecha / Date',ocsArea:'Área / Area',ocsRace:'Prueba nº / Race Nr.',ocsClass:'Clase / Class',ocsBFD:'Bandera Negra BFD / Black Flag BFD',ocsPosting:'Hora de publicación / Posting Time',ocsName:'Nombre / Name',ocsSignature:'Firma / Signature',ocsAdd:'Añadir fila',ocsReset:'Reiniciar',ocsScroll:'Desliza la tabla para ver todas las columnas.'});
Object.assign(words.en,{ocsTitle:'Publish OCS - UFD - BFD List',ocsDate:'Date',ocsArea:'Area',ocsRace:'Race Nr.',ocsClass:'Class',ocsBFD:'Black Flag BFD',ocsPosting:'Posting Time',ocsName:'Name',ocsSignature:'Signature',ocsAdd:'Add row',ocsReset:'Reset',ocsScroll:'Scroll the table to see all columns.'});
// Guía de señales de regata
const signals = [
  {
    "id": "code",
    "images": [
      "code"
    ],
    "diagrams": [
      "code-sound.webp",
      "numerals.webp"
    ],
    "bold": [
      1,
      3
    ],
    "es": {
      "label": "Indicar un Aplazamiento",
      "title": "Indicar un Aplazamiento",
      "flag": "INTELIGENCIA",
      "paragraphs": [
        "Izando el Gallardete de Inteligencia indicas que se aplazan las pruebas no comenzadas. La señal de atención se dará 1 minuto después de arriar esta señal, a menos que en ese momento la prueba se aplace nuevamente o se anule.",
        "Se iza acompañado de dos pitadas y se arria con una pitada.",
        "En las instrucciones de Regata se suele modificar el tiempo de 1 minuto cuando se iza en tierra por un tiempo superior para dar tiempo a llegar al campo de regatas.",
        "Se puede izar sobre uno de los numerales del CIS, y esto quiere decir:",
        "Aplazamiento de 1-9 horas desde la hora de salida programada. IMPORTANTE: una vez finalizado ese plazo habrá que dar otra señal, y si se arria el aplazamiento hay que respetar el tiempo que indique las Instrucciones de Regata para dar la señal de Atención."
      ]
    },
    "en": {
      "label": "Indicate a Postponement",
      "title": "Indicate a Postponement",
      "flag": "ANSWERING PENNANT",
      "paragraphs": [
        "By displaying the AP pennant, races not started are postponed. The warning signal will be made 1 minute after removal unless at that time the race is postponed again or abandoned.",
        "Display with two sounds and remove with one sound.",
        "The sailing instructions often replace the 1-minute period with a longer period when displayed ashore, to allow time to reach the racing area.",
        "It may be displayed over one of the ICS numeral pennants, meaning:",
        "Postponement of 1–9 hours from the scheduled starting time. IMPORTANT: once that period ends, another signal must be made. If the postponement signal is removed, observe the time specified in the sailing instructions before making the warning signal."
      ]
    }
  },
  {
    "id": "ap-a",
    "images": [
      "ap-a"
    ],
    "diagrams": [
      "ap-a-sound.webp"
    ],
    "bold": [
      1
    ],
    "es": {
      "label": "Indicar No más pruebas hoy",
      "title": "Indicar No más pruebas hoy",
      "flag": "INTELIGENCIA sobre A-ALPHA",
      "paragraphs": [
        "Izando el Gallardete de Inteligencia sobre la letra A del C.I.S., indicas que Se aplazan las pruebas no comenzadas. No hay más pruebas hoy.",
        "Se iza acompañado de dos pitadas."
      ]
    },
    "en": {
      "label": "Indicate No More Races Today",
      "title": "Indicate No More Races Today",
      "flag": "AP over A-ALPHA",
      "paragraphs": [
        "By displaying the AP pennant over flag A of the ICS, races not started are postponed. No more racing today.",
        "Display with two sounds."
      ]
    }
  },
  {
    "id": "y",
    "images": [
      "y"
    ],
    "diagrams": [
      "y-sound.webp"
    ],
    "bold": [
      1,
      2
    ],
    "es": {
      "label": "Indicar Obligación de usar dispositivos personales de flotación",
      "title": "Indicar Obligación de usar dispositivos personales de flotación",
      "flag": "Y-YANKEE",
      "paragraphs": [
        "Izando la bandera de la letra Y del C.I.S., indicas que es Obligatorio usar dispositivos personales de flotación.",
        "Esta señal se iza, cuando una clase en sus reglas de clase, no tiene el dispositivo de flotación como obligatorio.",
        "Se iza acompañado de una pitada."
      ]
    },
    "en": {
      "label": "Indicate Mandatory Use of Personal Flotation Devices",
      "title": "Indicate Mandatory Use of Personal Flotation Devices",
      "flag": "Y-YANKEE",
      "paragraphs": [
        "By displaying flag Y of the ICS, you indicate that personal flotation devices must be worn.",
        "This signal is displayed when a class does not make flotation devices mandatory in its class rules.",
        "Display with one sound."
      ]
    }
  },
  {
    "id": "d",
    "images": [
      "d"
    ],
    "diagrams": [
      "d-sound.webp"
    ],
    "bold": [
      1,
      3
    ],
    "es": {
      "label": "Indicar que se puede salir al agua",
      "title": "Indicar que se puede salir al agua",
      "flag": "D-DELTA",
      "paragraphs": [
        "Izando la bandera de la letra D del C.I.S., indicas que los regatistas pueden dirigirse al área de regatas.",
        "Para usar esta señal, ha de estar indicada en las instrucciones de regata.",
        "Si tienes varias clases o categorías, y la quieres indicar para una de ellas solamente, has de subirla encima de la bandera de la clase afectada.",
        "Se iza acompañado de una pitada."
      ]
    },
    "en": {
      "label": "Indicate Permission to Go Afloat",
      "title": "Indicate Permission to Go Afloat",
      "flag": "D-DELTA",
      "paragraphs": [
        "By displaying flag D of the ICS, you indicate that sailors may proceed to the racing area.",
        "To use this signal, it must be specified in the sailing instructions.",
        "If there are several classes or categories and you wish to signal only one of them, display it above the flag of the affected class.",
        "Display with one sound."
      ]
    }
  },
  {
    "id": "l",
    "images": [
      "l"
    ],
    "diagrams": [
      "l-sound.webp"
    ],
    "bold": [
      1,
      2
    ],
    "es": {
      "label": "Indicar que se ha publicado un aviso",
      "title": "Indicar que se ha publicado un aviso",
      "flag": "L-LIMA",
      "paragraphs": [
        "Izando la bandera de la letra L del C.I.S., indicas a los regatistas que se ha publicado un aviso en el tablón oficial de anuncios.",
        "Importante, en las instrucciones de regata indicarán la hora máxima a la que se puede publicar un aviso.",
        "Se iza acompañado de una pitada."
      ]
    },
    "en": {
      "label": "Indicate That a Notice Has Been Published",
      "title": "Indicate That a Notice Has Been Published",
      "flag": "L-LIMA",
      "paragraphs": [
        "By displaying flag L of the ICS, you inform sailors that a notice has been published on the official notice board.",
        "Important: the sailing instructions will specify the latest time at which a notice may be published.",
        "Display with one sound."
      ]
    }
  }
];
// Valores iniciales y recorridos
const defaults = {
    trapezoidal: [270, 110, 70],
    triangulo: [260, 120, 60]
};
const routes = {
    trapezoidal: ['4 1', '1 4', '1 2', '2 1', '2 3', '3 2', '3 4', '4 3', '3 finish', 'finish 3',
        'portGate starboardGate', 'starboardGate portGate', 'PIN RC', 'RC PIN'],
    triangulo: ['3 1', '1 3', '1 2', '2 1', '2 3', '3 2', 'PIN RC', 'RC PIN']
};

// Cálculo de rumbos
function bearings(mode, w, o, i) {
    const valid = Number.isFinite(w) && w >= 0 && w <= 360;
    const e = w < 180 ? w + 360 : w;
    const norm = x => x > 360 ? x - 360 : x;
    const rev = x => x > 180 ? x - 180 : x + 180;
    const a = valid ? norm(e) : null, b = a === null ? null : rev(a);
    const ok = valid && Number.isFinite(o) && Number.isFinite(i) && o >= 0 && i >= 0 && Math.abs(o + i - 180) < 1e-8;
    const c = ok ? norm(e - (o || Math.abs(i - 180))) : null, d = c === null ? null : rev(c), f = ok ? norm(e + (o || Math.abs(i - 180))) : null, g = f === null ? null : rev(f);
    // Rumbos de la puerta: independientes de los ángulos del recorrido.
    const compass = x => {
        const wrapped = ((x % 360) + 360) % 360;
        return wrapped === 0 ? 360 : wrapped;
    };
    const portToStarboard = valid ? compass(w + 90) : null;
    const starboardToPort = valid ? compass(w - 90) : null;

    return mode === 'trapezoidal'
        ? [a, b, c, d, b, a, d, c, f, g, portToStarboard, starboardToPort, portToStarboard, starboardToPort]
        : [a, b, c, d, f, g, portToStarboard, starboardToPort];

}
if (typeof module !== 'undefined')
    module.exports = { bearings };

// Interfaz y eventos del navegador
if (typeof document !== 'undefined') {
    let lang = 'es';
    try {
        lang = localStorage.getItem('oficina-regatas-language') === 'en' ? 'en' : 'es';
    }
    catch { }
    let mode = null;
    let selectedSignal = null;
    function showPage(id) {
        for (const page of ['landing', 'signals', 'signalDetail', 'ics', 'notice', 'protest', 'ocs']) {
            $(page).hidden = page !== id;
        }
        window.scrollTo(0, 0);
    }

    const flagFiles = {code:'code.webp', 'ap-a':'ap-a.webp', y:'y.webp', d:'d.webp', l:'l.webp'};
    function flagElement(name) {
        const wrap = document.createElement('span');
        wrap.className = 'flag-wrap';
        const img = new Image();
        img.src = 'images/' + flagFiles[name];
        img.alt = signals.find(s => s.id === name)?.[lang].flag || name.toUpperCase();
        const caption = document.createElement('span');
        caption.className = 'flag-letter';
        caption.textContent = '(' + img.alt + ')';
        wrap.append(img, caption);
        return wrap;
    }
    function orElement() {
        const el = document.createElement('span');
        el.className = 'flag-or';
        el.textContent = lang === 'es' ? 'Ó' : 'OR';
        return el;
    }
    function makeCard(label, image, action, flagNames = []) {
        const card = document.createElement('article');
        card.className = 'course signal-card';
        const img = new Image();
        if (!flagNames.length) img.src = 'images/' + image;
        img.alt = '';
        const button = document.createElement('button');
        button.textContent = label;
        button.onclick = action;
        if (flagNames.length) {
            const group = document.createElement('div');
            group.className = 'card-flags';
            for (const name of flagNames) group.append(name === 'or' ? orElement() : flagElement(name));
            card.append(group, button);
        } else card.append(img, button);
        return card;
    }

    function drawSignals() {
        $('toolCards').replaceChildren(
            makeCard(t('signalTitle'), 'mastil.webp', () => showPage('signals')),
            makeCard(t('noticeTitle'), 'l.webp', () => showPage('notice')),
            makeCard(t('ocsTitle'), 'U-Black.webp', () => showPage('ocs')),
            makeCard(t('protestTitle'), 'B-Reloj.webp', () => showPage('protest')),
            makeCard(t('icsTitle'), 'CIS.webp', () => showPage('ics'))
        );
        $('signalCards').replaceChildren();
        for (const signal of signals) {
            $('signalCards').append(makeCard(signal[lang].label, flagFiles[signal.images[0]], () => {
                selectedSignal = signal;
                drawDetail();
                showPage('signalDetail');
            }, [signal.images[0]]));
        }
        if (selectedSignal) drawDetail();
    }

    function drawDetail() {
        $('detailTitle').textContent = selectedSignal[lang].title;
        $('detailImages').replaceChildren();
        $('detailImages').hidden = true;
        $('detailSounds').hidden = true;
        const situations = $('detailSituations');
        situations.replaceChildren();
        situations.classList.add('single');
        selectedSignal.diagrams.forEach((file, index) => {
            const img = new Image();
            img.src = 'images/' + file;
            img.alt = selectedSignal[lang].flag + ' – ' + (index + 1);
            situations.append(img);
        });
        $('detailText').replaceChildren();
        selectedSignal[lang].paragraphs.forEach((text, index) => {
            const para = document.createElement('p');
            const span = document.createElement(selectedSignal.bold.includes(index) ? 'strong' : 'span');
            span.textContent = text;
            para.append(span);
            $('detailText').append(para);
        });
    }
    $('icsBack').onclick = () => showPage('landing');
    $('signalsBack').onclick = () => showPage('landing');
    $('detailBack').onclick = () => showPage('signals');
    const t = k => words[lang][k];
    // Actualización del idioma y portada
    function render() {
        document.documentElement.lang = lang;
        document.title = t('brand');
        updateOfflineStatus();
        document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
        for (const l of ['es', 'en'])
            $(l).setAttribute('aria-pressed', String(l === lang));
        drawSignals();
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
                localStorage.setItem('oficina-regatas-language', l);
            }
            catch { }
            render();
        };
    $('protestBack').onclick = () => showPage('landing');
    $('ocsBack').onclick = () => showPage('landing');
    $('noticeBack').onclick = () => showPage('landing');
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
    if ('serviceWorker' in navigator && location.protocol !== 'file:')
        navigator.serviceWorker.register('./sw.js')
            .then(() => navigator.serviceWorker.ready)
            .then(() => {
                $('offline').dataset.ready = 'true';
                updateOfflineStatus();
            })
            .catch(() => { });
}
