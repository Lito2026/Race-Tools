'use strict';
const $ = id => document.getElementById(id);

// Traducciones de la interfaz
const words = {
    es: {
        triangleNote: 'Los ángulos de un triangulo deben sumar los exteriores 360º y los interiores 180°.',
        brand: 'Balizadores',
        tag: 'HERRAMIENTA PARA BALIZADORES',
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
        brand: 'Mark Layers',
        tag: 'TOOL FOR MARK LAYERS',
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
    "toolsTitle": "HERRAMIENTAS PARA BALIZADORES",
    "whatDo": "¿Qué quieres hacer?",
    "lay": "Balizar",
    "signalTitle": "Cómo indicar algo",
    "icsTitle": "Código Internacional de Señales - C.I.S. / INTERCO"
});
Object.assign(words.en, {
    equipment: "Required Equipment",
    equipmentReset: "Reset",
    equipmentChecked: "checked",
    "toolsTitle": "TOOLS FOR MARK LAYERS",
    "whatDo": "What would you like to do?",
    "lay": "Lay Marks",
    "signalTitle": "How to Signal",
    "icsTitle": "International Code of Signals - I.C.S. / INTERCO"
});

// Guía de señales de regata
const signals = [
    {
        "id": "recall",
        "es": {
            "label": "Indicar una Llamada General",
            "title": "Como indicar una llamada general en la salida",
            "text": "Izar en la lancha la bandera del 1er repetidor del CIS y cruzar la proa a todos los regatistas con la bandera izada.\nEn el barco del comité de regatas también se izará acompañada de 2 pitadas.\nSe recomienda salir del lado de babor hacia el de estribor de la línea de salida."
        },
        "en": {
            "label": "Signal a General Recall",
            "title": "How to signal a general recall at the start",
            "text": "Hoist the First Substitute on the mark-laying boat and pass ahead of all competitors with the flag displayed.\nThe race committee vessel will also display it with two sound signals.\nIt is recommended to proceed from the port end towards the starboard end of the starting line."
        },
        "images": [
            "first"
        ]
    },
    {
        "id": "change",
        "es": {
            "label": "Indicar un cambio de recorrido",
            "title": "Como indicar un cambio de recorrido para el siguiente tramo.",
            "text": "Se indica al inicio del tramo que se va a modificar.\nEn una baliza normal colócate en la zona exterior del recorrido creando una línea imaginaria entre el barco y la baliza, perpendicular al sentido del recorrido.\nEn una puerta te colocas en medio de la puerta.\n\nSi se va a cambiar la dirección del tramo, la señal consistirá en mostrar la bandera C con sonidos repetidos junto el nuevo rumbo de compás en una pizarra o un triángulo verde si el cambio es a estribor o un rectángulo rojo si el cambio es a babor.\n\nSi se va a cambiar la longitud del tramo, la señal consistirá en mostrar la bandera C con sonidos repetidos y un signo (–) si la longitud se va a reducir o un signo (+) si la longitud se va a aumentar.\nPueden usarse ambos a la vez, si se va a cambiar la dirección y la longitud del tramo en el mismo momento.\n\nSi solo afecta a una clase, acompañarla con la bandera de la clase a la que afecte, para que el resto de clases no lo tenga en cuenta"
        },
        "en": {
            "label": "Signal a Change of Course",
            "title": "How to signal a change of the next leg of the course",
            "text": "Signal at the beginning of the leg to be changed.\nAt a rounding mark, station the boat outside the course, forming an imaginary line between the boat and the mark perpendicular to the direction of the leg.\nAt a gate, station the boat between the gate marks.\n\nTo change the direction of the leg, display flag C with repetitive sounds and either the new compass bearing displayed on a board, a green triangle for a change to starboard, or a red rectangle for a change to port.\n\nTo change the length of the leg, display flag C with repetitive sounds and a minus sign (–) to shorten the leg or a plus sign (+) to lengthen it.\nBoth signals may be used together when changing direction and length at the same time.\n\nIf the change applies to one class only, display that class flag as well so other classes disregard the signal."
        },
        "images": [
            "c",
            "green",
            "red",
            "minus",
            "plus",
            "whistle",
            "whistle",
            "whistle",
            "whistle",
            "whistle"
        ]
    },
    {
        "id": "shorten",
        "es": {
            "label": "Indicar un acortamiento",
            "title": "Como indicar un acortamiento en una baliza.",
            "text": "Se indica en una baliza que hay que rodear, y ahí es donde termina la regata.\n\nEn una baliza normal colócate en la zona exterior del recorrido creando una línea imaginaria entre el barco y la baliza, perpendicular al sentido del recorrido.\n\nEn una puerta te colocas junto a una de las balizas de la puerta.\n\nIzas la bandera S con 2 sonidos antes de que el primer barco cruce la línea de llegada y apuntas el orden de llegada.\n\nSi solo afecta a una clase, acompañarla con la bandera de la clase a la que afecte, para que el resto de clases no lo tenga en cuenta."
        },
        "en": {
            "label": "Signal a Shortened Course",
            "title": "How to signal a shortened course at a mark",
            "text": "Signal at a rounding mark, where the race will finish.\n\nAt a rounding mark, station the boat outside the course, forming an imaginary line between the boat and the mark perpendicular to the direction of the leg.\n\nAt a gate, station the boat alongside one of the gate marks.\n\nDisplay flag S with two sounds before the first boat crosses the finishing line and record the finishing order.\n\nIf the signal applies to one class only, display that class flag as well so other classes disregard it."
        },
        "images": [
            "s",
            "whistle",
            "whistle"
        ]
    },
    {
        "id": "missing",
        "es": {
            "label": "Indicar una baliza perdida",
            "title": "Como indicar una baliza perdida.",
            "text": "Te colocas en la posición de la baliza perdida y muestras la bandera M y haces sonidos repetidos."
        },
        "en": {
            "label": "Signal a Missing Mark",
            "title": "How to signal a missing mark",
            "text": "Station the boat at the position of the missing mark, display flag M and make repetitive sounds."
        },
        "images": [
            "m",
            "whistle",
            "whistle",
            "whistle",
            "whistle",
            "whistle"
        ]
    },
    {
        "id": "abandon",
        "es": {
            "label": "Indicar la anulación de una prueba",
            "title": "Como indicar la anulación de una prueba",
            "text": "Izar en la lancha la bandera N del CIS y cruzar la proa a todos los regatistas con la bandera izada.\nEn el barco del comité de regatas también se izará acompañada de 3 pitadas.\n\nSi solo afecta a una clase, acompañarla con la bandera de la clase a la que afecte, para que el resto de clases no lo tenga en cuenta."
        },
        "en": {
            "label": "Signal Abandonment of a Race",
            "title": "How to signal abandonment of a race",
            "text": "Hoist flag N on the mark-laying boat and pass ahead of all competitors with the flag displayed.\nThe race committee vessel will also display it with three sound signals.\n\nIf the signal applies to one class only, display that class flag as well so other classes disregard it."
        },
        "images": [
            "n"
        ]
    },
    {
        "id": "propulsion",
        "es": {
            "label": "Indicar si se aplica la regla 42 (Propulsión)",
            "title": "Cómo indicar que se aplica o no la regla 42 (Propulsión).",
            "text": "Si el viento arrecia por encima del límite establecido, el comité de regatas puede izar la bandera O junto con señales fónicas repetidas en una baliza para señalar que el bombeo (“pumping”), el balanceo (“rocking”) y el envión (“ooching”) se permiten tal como prevén las reglas de clase una vez se haya pasado la baliza.\n\nSi el viento amaina por debajo del límite establecido, el comité de regatas puede izar la bandera R junto con señales fónicas repetidas en una baliza para señalar que la regla 42, tal como haya sido modificada por las reglas de clase, se aplica una vez se haya pasado la baliza.\n\nEn una baliza normal colócate en la zona exterior del recorrido creando una línea imaginaria entre el barco y la baliza, perpendicular al sentido del recorrido, iza la bandera correspondiente y realiza pitadas repetidas.\n\nEn una puerta te colocas en medio de la puerta, iza la bandera correspondiente y realiza pitadas repetidas.\n\nSi solo afecta a una clase, acompañarla con la bandera de la clase a la que afecte, para que el resto de clases no lo tenga en cuenta."
        },
        "en": {
            "label": "Signal whether rule 42 applies (Propulsion)",
            "title": "How to signal whether rule 42 applies (Propulsion).",
            "text": "If the wind increases above the specified limit, the race committee may display flag O with repetitive sounds at a mark to signal that pumping, rocking and ooching are permitted as specified in the class rules after passing the mark.\n\nIf the wind decreases below the specified limit, the race committee may display flag R with repetitive sounds at a mark to signal that rule 42, as modified by the class rules, applies after passing the mark.\n\nAt a rounding mark, station the boat outside the course, forming an imaginary line between the boat and the mark perpendicular to the direction of the leg. Display the appropriate flag and make repetitive sounds.\n\nAt a gate, station the boat between the gate marks, display the appropriate flag and make repetitive sounds.\n\nIf the signal applies to one class only, display that class flag as well so other classes disregard it."
        },
        "images": [
            "o",
            "or",
            "r",
            "whistle",
            "whistle",
            "whistle",
            "whistle",
            "whistle"
        ]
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
        lang = localStorage.getItem('rumbos-language') === 'en' ? 'en' : 'es';
    }
    catch { }
    let mode = null;
    let selectedSignal = null;
    function showPage(id) {
        for (const page of ['landing', 'home', 'calc', 'signals', 'signalDetail', 'ics', 'equipment']) {
            $(page).hidden = page !== id;
        }
        window.scrollTo(0, 0);
    }

    const flagFiles = {first:'first.png', c:'c.webp', s:'s.webp', m:'m.webp', n:'n.png', o:'o.png', r:'r.webp'};
    function flagElement(name) {
        const wrap = document.createElement('span');
        wrap.className = 'flag-wrap';
        const img = new Image();
        img.src = 'images/' + flagFiles[name];
        const flagLabels = {c:'C-CHARLIE', s:'S-SIERRA', m:'M-MIKE', n:'N-NOVEMBER', o:'O-OSCAR', r:'R-ROMEO'};
        img.alt = name === 'first' ? (lang === 'es' ? '1er REPETIDOR' : '1st SUBSTITUTE') : flagLabels[name];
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
            makeCard(t('lay'), 'trapezoidal.png', () => showPage('home')),
            makeCard(t('signalTitle'), 'Aviso.png', () => showPage('signals')),
            makeCard(t('equipment'), 'material.png', () => showPage('equipment')),
            makeCard(t('icsTitle'), 'CIS-INTERCO.webp', () => showPage('ics'))
        );
        $('signalCards').replaceChildren();
        for (const signal of signals) {
            $('signalCards').append(makeCard(signal[lang].label, flagFiles[signal.images[0]], () => {
                selectedSignal = signal;
                drawDetail();
                showPage('signalDetail');
            }, signal.id === 'propulsion' ? ['o','or','r'] : [signal.images[0]]));
        }
        if (selectedSignal) drawDetail();
    }

    const situationFiles = {
    "recall": [
        "Situacion-REP.webp"
    ],
    "change": [
        "Situacion-C-01.webp",
        "Situacion-C-02.webp"
    ],
    "shorten": [
        "Situacion-S-01.png",
        "Situacion-S-02.webp"
    ],
    "missing": [
        "Situacion-M.webp"
    ],
    "abandon": [
        "Situacion-N.webp"
    ],
    "propulsion": [
        "Situacion-O-01.webp",
        "Situacion-R-01.webp",
        "Situacion-O-02.webp",
        "Situacion-R-02.webp"
    ]
};

    function drawDetail() {
        $('detailTitle').textContent = selectedSignal[lang].title;
        $('detailImages').replaceChildren();
        $('detailSounds').replaceChildren();
        const labels = {
            es: {first:'Primer repetidor', c:'Bandera C', s:'Bandera S', m:'Bandera M', n:'Bandera N', green:'Triángulo verde', red:'Rectángulo rojo', minus:'Menos', plus:'Más', whistle:'Silbato'},
            en: {first:'First Substitute', c:'Flag C', s:'Flag S', m:'Flag M', n:'Flag N', green:'Green triangle', red:'Red rectangle', minus:'Minus', plus:'Plus', whistle:'Sound signal'}
        };
        for (const name of selectedSignal.images) {
            if (flagFiles[name] || name === 'or') {
                $('detailImages').append(name === 'or' ? orElement() : flagElement(name));
                continue;
            }
            const img = new Image();
            img.src = 'images/' + name + '.webp';
            img.alt = labels[lang][name];
            img.className = name === 'whistle' ? 'whistle' : 'signal-flag';
            $(name === 'whistle' ? 'detailSounds' : 'detailImages').append(img);
        }
        $('detailSounds').hidden = !selectedSignal.images.includes('whistle');
        const situations = $('detailSituations');
        situations.replaceChildren();
        const diagrams = situationFiles[selectedSignal.id] || [];
        situations.classList.toggle('single', diagrams.length === 1);
        diagrams.forEach((file, index) => {
            const img = new Image();
            img.src = 'images/' + file;
            img.alt = selectedSignal[lang].label + ' – ' + (lang === 'es' ? 'Situación ' : 'Diagram ') + (index + 1);
            situations.append(img);
        });
        $('detailText').textContent = selectedSignal[lang].text.replace(/\n+/g, '\n\n');
    }
    $('icsBack').onclick = () => showPage('landing');
    $('homeBack').onclick = () => showPage('landing');
    $('signalsBack').onclick = () => showPage('landing');
    $('detailBack').onclick = () => showPage('signals');
    const t = k => words[lang][k];
    const vals = {
        trapezoidal: [...defaults.trapezoidal],
        triangulo: [...defaults.triangulo]
    };

    // Lista de comprobación de material; conserva las marcas al cambiar de idioma.
    const equipmentItems = {
        es: [
            "GPS para calcular distancia y posición.",
            "Compás de marcación.",
            "Radio de banda marina.",
            "Anemómetro.",
            "Cataviento.",
            "Silbato o bocina.",
            "Papel y lápiz.",
            "Banderas M, N, S, 1er Repetidor y C.",
            "Pizarra, o triángulo verde, cuadrado rojo, signo + y signo -.",
            "Quitavueltas.",
            "Balizas.",
            "1 fondeo con su cabo y su peso por cada baliza, y uno de respeto."
],
        en: [
            "GPS for measuring distance and position.",
            "Hand-bearing compass.",
            "Marine VHF radio.",
            "Anemometer.",
            "Wind indicator.",
            "Whistle or horn.",
            "Paper and pencil.",
            "Flags M, N, S, First Substitute and C.",
            "Display board, or green triangle, red square, + and − signs.",
            "Swivels.",
            "Marks.",
            "One anchoring set with line and weight for each mark, plus one spare."
]
    };
    const equipmentChecked = Array(equipmentItems.es.length).fill(false);
    function updateEquipmentCount() {
        const count = equipmentChecked.filter(Boolean).length;
        $('equipmentCount').textContent = count + ' / ' + equipmentChecked.length + ' ' + t('equipmentChecked');
        $('equipmentProgress').value = count;
    }
    function drawEquipment() {
        $('equipmentList').replaceChildren();
        equipmentItems[lang].forEach((item, index) => {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = equipmentChecked[index];
            const text = document.createElement('span');
            text.textContent = item;
            checkbox.onchange = () => {
                equipmentChecked[index] = checkbox.checked;
                updateEquipmentCount();
            };
            label.append(checkbox, text);
            $('equipmentList').append(label);
        });
        updateEquipmentCount();
    }
    $('equipmentBack').onclick = () => showPage('landing');
    $('equipmentReset').onclick = () => {
        equipmentChecked.fill(false);
        drawEquipment();
    };

    // Actualización del idioma y portada
    function render() {
        document.documentElement.lang = lang;
        document.title = t('brand');
        updateOfflineStatus();
        document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
        for (const l of ['es', 'en'])
            $(l).setAttribute('aria-pressed', String(l === lang));
        drawSignals();
        drawEquipment();
        $('cards').replaceChildren();
        for (const m of Object.keys(defaults)) {
            const card = document.createElement('article');
            card.className = 'course';
            const h = document.createElement('h2');
            h.textContent = t(m);
            const img = new Image();
            img.src = 'images/' + m + '.png';
            img.alt = t(m);
            const btn = document.createElement('button');
            btn.textContent = t('select');
            btn.onclick = () => open(m);
            card.append(h, img, btn);
            $('cards').append(card);
        }
        if (mode)
            drawFields();
    }

    // Selección del recorrido
    function open(m) {
        mode = m;
        showPage('calc');
        drawFields();
        window.scrollTo(0, 0);
    }

    // Campos de entrada
    function drawFields() {
        $('angleNote').textContent = t(mode === 'triangulo' ? 'triangleNote' : 'angleNote');
        $('guidelines').hidden = mode === 'triangulo';
        $('guidelines').textContent = t('guidelines');
        $('courseTitle').textContent = t(mode);
        $('diagram').src = 'images/' + mode + '.png';
        $('diagram').alt = t(mode);
        $('fields').replaceChildren();
        ['wind', 'outer', 'inner'].forEach((k, j) => {
            const label = document.createElement('label');
            label.className = 'field';
            label.textContent = t(k);
            const input = document.createElement('input');
            input.type = 'number';
            input.inputMode = 'decimal';
            input.min = 0;
            input.max = j ? 180 : 360;
            input.step = 'any';
            input.value = vals[mode][j];
            input.oninput = () => {
                vals[mode][j] = input.value;
                calculate();
            };
            label.append(input);
            $('fields').append(label);
        });
        calculate();
    }

    // Estado de disponibilidad sin conexión
    function updateOfflineStatus() {
        const status = $('offline');
        const ready = status.dataset.ready === 'true';
        status.textContent = t(ready ? 'offline' : 'offlinePending');
        status.title = ready ? '' : t('offlineHint');
    }

    // Presentación de resultados
    function calculate() {
        const [w, o, i] = vals[mode].map(v => v === '' ? NaN : Number(v));
        const b = bearings(mode, w, o, i);
        $('warning').textContent = b.includes(null) ? t('invalid') : '';
        $('results').replaceChildren();
        for (let j = 0; j < b.length; j += 2) {
            const row = document.createElement('div');
            row.className = 'pair';
            for (let k = j; k < j + 2; k++) {
                const cell = document.createElement('div');
                cell.className = 'cell';
                const label = document.createElement('span');
                label.textContent = routes[mode][k]
                    .split(' ')
                    .map(mark => t(mark) || mark)
                    .join(' ' + t('to') + ' ');
                const value = document.createElement('strong');
                value.textContent = b[k] === null ? '---------' : Number(b[k].toFixed(8)) + '°';
                cell.append(label, value);
                row.append(cell);
            }
            $('results').append(row);
        }
    }
    for (const l of ['es', 'en'])
        $(l).onclick = () => {
            lang = l;
            try {
                localStorage.setItem('rumbos-language', l);
            }
            catch { }
            render();
        };
    $('back').onclick = () => {
        mode = null;
        showPage('home');
    };
    $('reset').onclick = () => {
        vals[mode] = [...defaults[mode]];
        drawFields();
    };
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
