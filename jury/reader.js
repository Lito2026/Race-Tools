'use strict';
// Each page is rendered at publication time, so it uses standard browser images.
// Dynamic classic scripts are supported even if index.html is opened locally.
window.JuryPages = (() => {
    const blocks = new Map(), pending = new Map();
    const id = (key, index) => key + ':' + index;
    return {
        register(key, index, pages) {
            const name = id(key,index);
            blocks.delete(name);
            blocks.set(name,pages);
            while (blocks.size > 3) blocks.delete(blocks.keys().next().value);
        },
        load(key,index) {
            const name = id(key,index);
            if (blocks.has(name)) return Promise.resolve(blocks.get(name));
            if (pending.has(name)) return pending.get(name);
            const promise = new Promise((resolve,reject) => {
                const script = document.createElement('script');
                script.src = 'pages/' + key + '-' + String(index).padStart(2,'0') + '.js';
                script.async = true;
                const finish = (error) => {
                    script.remove();
                    error ? reject(error) : resolve(blocks.get(name));
                };
                script.onload = () => blocks.has(name) ? finish() : finish(new Error('Invalid page block'));
                script.onerror = () => finish(new Error('Page block unavailable'));
                document.head.appendChild(script);
            });
            pending.set(name,promise);
            promise.then(() => pending.delete(name), () => pending.delete(name));
            return promise;
        }
    };
})();
class JuryPDFReader {
    constructor(language) {
        this.language = language;
        this.generation = 0;
        this.page = 1;
        this.zoom = 1;
        this.el = id => document.getElementById(id);
        const el = this.el;
        el('pagePrev').onclick = () => this.go(this.page - 1);
        el('pageNext').onclick = () => this.go(this.page + 1);
        el('pageNumber').onchange = () => this.go(Number(el('pageNumber').value));
        el('pageNumber').onkeydown = event => {
            if (event.key === 'Enter') { event.preventDefault(); this.go(Number(el('pageNumber').value)); }
        };
        el('zoomOut').onclick = () => this.setZoom(this.zoom - .25);
        el('zoomIn').onclick = () => this.setZoom(this.zoom + .25);
        el('zoomFit').onclick = () => this.setZoom(1);
        el('pdfViewport').addEventListener('keydown', event => {
            if (event.key === 'PageDown') { event.preventDefault(); this.go(this.page + 1); }
            if (event.key === 'PageUp') { event.preventDefault(); this.go(this.page - 1); }
        });
    }
    msg(es,en) { return this.language() === 'en' ? en : es; }
    controls() {
        const el = this.el;
        const max = this.doc ? this.doc.pages : 1;
        el('pageNumber').value = this.page;
        el('pageNumber').max = max;
        el('pageNumber').disabled = !this.doc;
        el('pageTotal').textContent = this.doc ? '/ ' + max : '';
        el('pagePrev').disabled = !this.doc || this.page <= 1;
        el('pageNext').disabled = !this.doc || this.page >= max;
        el('zoomOut').disabled = !this.doc || this.zoom <= 1;
        el('zoomIn').disabled = !this.doc || this.zoom >= 3;
        el('zoomFit').disabled = !this.doc;
        el('zoomValue').textContent = Math.round(this.zoom * 100) + '%';
    }
    close() {
        ++this.generation;
        this.doc = null;
        this.item = null;
        this.el('pdfViewport').replaceChildren();
    }
    open(item, keepPage = false) {
        const el = this.el;
        el('readerTitle').textContent = item.title;
        if (keepPage && this.item && this.item.pdf === item.pdf) {
            if (this.doc) this.render();
            return;
        }
        this.close();
        this.item = item;
        this.page = 1;
        this.zoom = 1;
        const key = Object.keys(window.JURY_PAGE_CATALOG).find(k => window.JURY_PAGE_CATALOG[k].pdf === item.pdf);
        this.key = key;
        this.doc = key ? window.JURY_PAGE_CATALOG[key] : null;
        const original = 'documents/' + item.pdf;
        el('pdfDownload').href = original;
        el('pdfDownload').download = item.pdf;
        this.controls();
        if (this.doc) return this.render();
        el('readerStatus').textContent = this.msg('No se encuentra el documento.', 'Document not found.');
    }
    go(n) {
        if (!this.doc) return;
        this.page = Number.isFinite(n) ? Math.min(this.doc.pages,Math.max(1,Math.round(n))) : this.page;
        return this.render();
    }
    setZoom(value) {
        if (!this.doc) return;
        this.zoom = Math.max(1,Math.min(3,value));
        this.controls();
        const img = this.el('pdfViewport').querySelector('img');
        if (img) img.style.width = (this.zoom * 100) + '%';
    }
    async render() {
        if (!this.doc) return;
        const generation = ++this.generation;
        const el = this.el;
        const page = this.page;
        const index = Math.floor((page - 1)/20);
        const box = el('pdfViewport');
        this.controls();
        el('readerStatus').textContent = this.msg('Cargando página…','Loading page…');
        try {
            const pages = await window.JuryPages.load(this.key,index);
            if (generation !== this.generation) return;
            const source = pages[(page - 1)%20];
            if (!source) throw new Error('Page unavailable');
            const img = new Image();
            img.alt = this.msg('Página ','Page ') + page;
            img.style.width = (this.zoom * 100) + '%';
            await new Promise((resolve,reject) => {
                img.onload = resolve;
                img.onerror = reject;
                img.src = source;
            });
            if (generation !== this.generation) return;
            // Keep the zoom selected while this page was loading.
            img.style.width = (this.zoom * 100) + '%';
            box.replaceChildren(img);
            box.scrollTop = 0;
            box.scrollLeft = 0;
            el('readerStatus').textContent = '';
        } catch (error) {
            if (generation !== this.generation) return;
            box.replaceChildren();
            const retry = document.createElement('button');
            retry.className = 'secondary';
            retry.textContent = this.msg('Reintentar','Retry');
            retry.onclick = () => this.render();
            el('readerStatus').replaceChildren(document.createTextNode(this.msg('No se ha podido cargar esta página. ','This page could not be loaded. ')), retry);
        }
    }
}
