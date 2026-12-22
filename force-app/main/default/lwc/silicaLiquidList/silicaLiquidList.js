import { LightningElement, api } from 'lwc';
import { clamp, trackPointer } from 'c/silicaMotion';
import { prefersReducedMotion, toList } from 'c/silicaUtils';

/**
 * Reorder by dragging. The held row stretches with speed and the others part around it.
 * Arrow keys on the handle do the same. Fires `reorder` { ids, id, from, to }.
 */
export default class SilicaLiquidList extends LightningElement {
    @api label = 'Reorderable list';
    /** Number the rows. */
    @api numbered = false;
    /** light | dark */
    @api tone = 'light';

    order = [];
    note = '';
    _drag;
    _focus;

    /** [{ id, label, sublabel, meta }] */
    @api
    get items() {
        return this.order;
    }
    set items(v) {
        this.order = toList(v).map((x, i) => ({ ...x, id: x.id === undefined ? i : x.id }));
    }
    get rows() {
        return this.order.map((x, i) => ({ ...x, i, n: i + 1, name: `Move ${x.label}, position ${i + 1} of ${this.order.length}` }));
    }
    get rootClass() {
        return `si ll${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    renderedCallback() {
        if (this._focus === undefined) return;
        const h = this.template.querySelector(`.ll-grip[data-i="${this._focus}"]`);
        this._focus = undefined;
        if (h) h.focus();
    }

    handleDown(event) {
        if (event.button) return;
        const grip = event.currentTarget;
        const from = Number(grip.dataset.i);
        const els = [...this.template.querySelectorAll('.ll-row')];
        const boxes = els.map((el) => ({ top: el.offsetTop, h: el.offsetHeight }));
        this._drag = { from, to: from, els, boxes, y0: event.clientY, y: event.clientY, still: prefersReducedMotion() };
        trackPointer(event, (e) => this.handleMove(e), (e) => (e.type === 'pointercancel' ? this.handleCancel() : this.handleUp()));
        els[from].classList.add('ll-row--held');
        event.preventDefault();
        grip.focus();
    }
    handleMove(event) {
        const d = this._drag;
        if (!d) return;
        const speed = event.clientY - d.y;
        d.y = event.clientY;
        const me = d.boxes[d.from];
        const last = d.boxes[d.boxes.length - 1];
        const shift = clamp(d.y - d.y0, -me.top - 10, last.top + last.h - me.top - me.h + 10);
        const mid = me.top + shift + me.h / 2;
        d.to = d.from;
        d.boxes.forEach((b, i) => {
            const c = b.top + b.h / 2;
            if (i < d.from && mid < c + b.h * 0.1) d.to = Math.min(d.to, i);
            if (i > d.from && mid > c - b.h * 0.1) d.to = Math.max(d.to, i);
        });
        const step = me.h + 8;
        const pull = d.still ? 0 : clamp(Math.abs(speed) / 40, 0, 0.22);
        d.els.forEach((el, i) => {
            if (i === d.from) {
                el.style.transform = `translateY(${shift.toFixed(1)}px) scale(${(1.02 - pull * 0.35).toFixed(3)}, ${(1 + pull).toFixed(3)})`;
                return;
            }
            const move = i > d.from && i <= d.to ? -step : i < d.from && i >= d.to ? step : 0;
            const gap = d.boxes[i].top + move + d.boxes[i].h / 2 - mid;
            // neighbours narrow a little where the held row passes
            const squeeze = d.still ? 0 : Math.exp(-Math.pow(gap / 46, 2)) * 0.05;
            el.style.transform = `translateY(${move}px) scaleX(${(1 - squeeze).toFixed(3)})`;
        });
    }
    handleUp() {
        const d = this._drag;
        if (!d) return;
        this._drag = undefined;
        d.els.forEach((el) => {
            el.style.transform = '';
            el.classList.remove('ll-row--held');
        });
        this._move(d.from, d.to, false);
    }
    handleCancel() {
        if (this._drag) this._drag.to = this._drag.from;
        this.handleUp();
    }
    handleKey(event) {
        if (event.key === 'Escape') {
            this.handleCancel();
            return;
        }
        const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
        if (!step || this._drag) return;
        event.preventDefault();
        const from = Number(event.currentTarget.dataset.i);
        this._move(from, from + step, true);
    }
    _move(from, to, refocus) {
        if (to === from || to < 0 || to >= this.order.length) return;
        const next = [...this.order];
        const [row] = next.splice(from, 1);
        next.splice(to, 0, row);
        this.order = next;
        this.note = `${row.label} moved to position ${to + 1}`;
        if (refocus) this._focus = to;
        this.dispatchEvent(new CustomEvent('reorder', { detail: { ids: next.map((x) => x.id), id: row.id, from, to } }));
    }
}
