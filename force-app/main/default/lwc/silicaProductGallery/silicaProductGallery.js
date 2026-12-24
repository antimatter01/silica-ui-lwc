import { LightningElement, api } from 'lwc';
import { SilicaSurface, toList } from 'c/silicaUtils';

const SWIPE = 40;

/**
 * Product images. images: [{ url, alt }]. Thumbnails, swipe on touch, zoom on hover.
 * Fires `imagechange` with detail { index }.
 */
export default class SilicaProductGallery extends SilicaSurface(LightningElement) {
    @api images = [];
    @api label = 'Product images';
    @api disableZoom = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _index = 0;
    _startX;
    _bad = [];

    // images with no address, or that fail to load, are left out
    get list() {
        return toList(this.images).filter((i) => i && i.url && !this._bad.includes(i.url));
    }
    handleNoImage(event) {
        const { url } = event.currentTarget.dataset;
        if (!this._bad.includes(url)) this._bad = [...this._bad, url];
    }
    get index() {
        return Math.min(this._index, Math.max(0, this.list.length - 1));
    }
    get current() {
        return this.list[this.index];
    }
    get hasMany() {
        return this.list.length > 1;
    }
    get position() {
        return `${this.index + 1} / ${this.list.length}`;
    }
    get rootClass() {
        return `si${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get stageClass() {
        // never name a class "stage": Lightning's own .stage rule would take it out of the layout
        return `lg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get thumbs() {
        return this.list.map((img, i) => ({
            key: `${i}-${img.url}`,
            i,
            url: img.url,
            cls: `thumb${i === this.index ? ' thumb--on' : ''}`,
            current: i === this.index ? 'true' : undefined,
            name: `Show image ${i + 1}${img.alt ? `: ${img.alt}` : ''}`
        }));
    }

    previous() {
        this._go(this.index - 1);
    }
    next() {
        this._go(this.index + 1);
    }
    handleThumb(event) {
        this._go(Number(event.currentTarget.dataset.i));
    }
    _go(i) {
        const n = this.list.length;
        const next = (i + n) % n;
        if (next === this.index) return;
        this._index = next;
        this.dispatchEvent(new CustomEvent('imagechange', { detail: { index: next } }));
    }

    handleDown(event) {
        if (event.pointerType !== 'mouse') this._startX = event.clientX;
    }
    handleUp(event) {
        if (this._startX === undefined) return;
        const dx = event.clientX - this._startX;
        this._startX = undefined;
        if (this.hasMany && Math.abs(dx) > SWIPE) this._go(this.index + (dx < 0 ? 1 : -1));
    }
    handleMove(event) {
        if (this.disableZoom || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - box.left) / box.width) * 100;
        const y = ((event.clientY - box.top) / box.height) * 100;
        const img = this.template.querySelector('.main');
        if (img) {
            img.style.transformOrigin = `${x}% ${y}%`;
            img.style.transform = 'scale(1.8)';
        }
    }
    handleLeave() {
        this._startX = undefined;
        const img = this.template.querySelector('.main');
        if (img) img.style.transform = '';
    }
}
