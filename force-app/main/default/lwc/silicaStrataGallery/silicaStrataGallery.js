import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { safeCssLength, toList } from 'c/silicaUtils';

const EDGE = 13;

/**
 * Scroll inside it: each slide you pass presses down into a thin layer at the top, like
 * sediment. Press a layer to go back to it. Fires `layerchange` { id, index }.
 */
export default class SilicaStrataGallery extends LightningElement {
    /** [{ id, imageUrl, alt, heading, text }] */
    @api items = [];
    @api label = 'Layered gallery';
    /** One CSS length. */
    @api height = '360px';
    /** light | dark */
    @api tone = 'light';

    _index = 0;
    _frame;

    get slides() {
        return toList(this.items).map((x, i) => ({
            ...x,
            key: x.id || i,
            i,
            alt: x.alt || '',
            name: `Show ${x.heading || `layer ${i + 1}`}`,
            style: `z-index:${i + 1}`
        }));
    }
    get rootClass() {
        return `si st${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rootStyle() {
        return `height:${safeCssLength(this.height, '360px')}`;
    }
    get runwayStyle() {
        return `height:${Math.max(1, toList(this.items).length) * 100}%`;
    }
    renderedCallback() {
        this._place();
    }
    disconnectedCallback() {
        cancelAnimationFrame(this._frame);
        this._frame = undefined;
    }
    handleScroll() {
        if (this._frame) return;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._frame = requestAnimationFrame(() => {
            this._frame = undefined;
            this._place();
        });
    }
    _place() {
        const view = this.template.querySelector('.st-scroll');
        const h = view.clientHeight;
        if (!h) return;
        const s = view.scrollTop / h;
        this.template.querySelector('.st-pin').style.height = `${h}px`;
        this.template.querySelectorAll('.st-slide').forEach((el, i) => {
            const d = i - s;
            const depth = clamp(-d, 0, 6);
            el.style.height = `${h - i * EDGE}px`;
            // waiting slides sit below; passed ones stay put and get covered to a thin edge
            el.style.transform = `translateY(${(i * EDGE + Math.max(0, d) * h).toFixed(1)}px) scale(${(1 - depth * 0.012).toFixed(4)})`;
            el.style.setProperty('--_st-press', clamp(-d).toFixed(3));
        });
        const index = clamp(Math.round(s), 0, Math.max(0, toList(this.items).length - 1));
        if (index !== this._index) {
            this._index = index;
            this.dispatchEvent(new CustomEvent('layerchange', { detail: { id: toList(this.items)[index].id, index } }));
        }
    }
    handleJump(event) {
        const view = this.template.querySelector('.st-scroll');
        view.scrollTop = Number(event.currentTarget.dataset.i) * view.clientHeight;
    }
}
