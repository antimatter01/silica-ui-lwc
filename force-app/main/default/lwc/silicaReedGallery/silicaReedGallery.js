import { LightningElement, api } from 'lwc';
import { clamp, pointIn } from 'c/silicaMotion';
import { safeCssLength, toList, toNumber } from 'c/silicaUtils';

/**
 * Pictures change as reeds of fluted glass turn one after another, starting from the side
 * you came from. The reeds near the pointer bend the picture. Fires `imagechange` { id, index }.
 */
export default class SilicaReedGallery extends LightningElement {
    /** [{ id, imageUrl, alt, heading }] */
    @api items = [];
    @api label = 'Image gallery';
    /** Number of reeds, 4 to 24. */
    @api reeds = 12;
    /** One CSS length. */
    @api height = '320px';
    /** light | dark */
    @api tone = 'light';

    index = 0;
    _before = 0;
    _forward = true;
    _turn = 0;

    get list() {
        return toList(this.items);
    }
    get _count() {
        return Math.round(clamp(toNumber(this.reeds, 12), 4, 24));
    }
    get current() {
        return this.list[this.index] || {};
    }
    get strips() {
        const n = this._count;
        const from = this.list[this._before] || {};
        const to = this.current;
        return Array.from({ length: n }, (_, i) => ({
            // a new key per turn restarts the animation
            key: `${this._turn}-${i}`,
            style: `animation-delay:${(this._forward ? i : n - 1 - i) * 38}ms`,
            shift: `width:${n * 100}%;left:${-i * 100}%`,
            from: from.imageUrl,
            to: to.imageUrl
        }));
    }
    get position() {
        return `${this.index + 1} / ${this.list.length}`;
    }
    get spoken() {
        return `${this.current.heading || this.current.alt || 'Image'}, ${this.index + 1} of ${this.list.length}`;
    }
    get hasMany() {
        return this.list.length > 1;
    }
    get rootClass() {
        return `si rd${this._turn ? ' rd--turning' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get frameStyle() {
        return `height:${safeCssLength(this.height, '320px')}`;
    }
    _go(step) {
        const n = this.list.length;
        if (n < 2) return;
        this._before = this.index;
        this._forward = step > 0;
        this._turn += 1;
        this.index = (this.index + step + n) % n;
        this.dispatchEvent(new CustomEvent('imagechange', { detail: { id: this.current.id, index: this.index } }));
    }
    next() {
        this._go(1);
    }
    previous() {
        this._go(-1);
    }
    handleKey(event) {
        if (event.key === 'ArrowRight') this._go(1);
        if (event.key === 'ArrowLeft') this._go(-1);
    }
    handleMove(event) {
        const at = pointIn(event.currentTarget, event).fx * this._count - 0.5;
        this.template.querySelectorAll('.rd-reed').forEach((el, i) => {
            el.style.setProperty('--_rd-bend', Math.exp(-Math.pow((i - at) / 1.6, 2)).toFixed(3));
        });
    }
    handleLeave() {
        this.template.querySelectorAll('.rd-reed').forEach((el) => el.style.setProperty('--_rd-bend', '0'));
    }
}
