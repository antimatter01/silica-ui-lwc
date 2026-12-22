import { LightningElement, api } from 'lwc';
import { clamp, lerp, pointIn, trackPointer } from 'c/silicaMotion';
import { safeCssLength, toNumber } from 'c/silicaUtils';

/**
 * Frost covers the slot until enough is scraped away, then the rest melts. Fires
 * `reveal`. The covered content is already in the page, so decide prizes on the server.
 */
export default class SilicaScratchCard extends LightningElement {
    /** Written in the frost. */
    @api prompt = 'Scratch to reveal';
    @api revealLabel = 'Reveal without scratching';
    /** Share to scrape before it clears itself, 0.1 to 0.9. */
    @api threshold = 0.45;
    /** One CSS length. */
    @api minHeight = '180px';
    /** light | dark */
    @api tone = 'light';

    revealed = false;
    _cells = new Set();
    _last;
    _size;

    get rootClass() {
        return `si sk${this.revealed ? ' sk--clear' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rootStyle() {
        return `min-height:${safeCssLength(this.minHeight, '180px')}`;
    }
    get hiddenText() {
        return this.revealed ? null : 'true';
    }
    renderedCallback() {
        const c = this.template.querySelector('canvas');
        if (c && !this.revealed && (!this._size || this._size.w !== c.clientWidth)) this._frost(c);
    }
    /** Cover it again. */
    @api reset() {
        this.revealed = false;
        this._size = undefined;
        this._cells.clear();
        const c = this.template.querySelector('canvas');
        if (c) this._frost(c);
    }
    @api reveal() {
        if (this.revealed) return;
        this.revealed = true;
        this.dispatchEvent(new CustomEvent('reveal'));
    }

    _frost(canvas) {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        this._size = { w, h };
        const g = canvas.getContext('2d');
        g.setTransform(dpr, 0, 0, dpr, 0, 0);
        // stripes, not a canvas gradient: Lightning Web Security ignores gradient fills
        for (let x = 0; x < w; x += 2) {
            const f = Math.abs((x / w) * 2 - 1);
            g.fillStyle = `rgb(${Math.round(lerp(207, 236, f))}, ${Math.round(lerp(223, 243, f))}, ${Math.round(lerp(238, 251, f))})`;
            g.fillRect(x, 0, 2, h);
        }
        // frost ferns: short branching strokes grown from the edges
        g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        const grow = (x, y, a, len, depth) => {
            const x2 = x + Math.cos(a) * len;
            const y2 = y + Math.sin(a) * len;
            g.lineWidth = depth * 0.5;
            g.beginPath();
            g.moveTo(x, y);
            g.lineTo(x2, y2);
            g.stroke();
            if (depth < 2) return;
            [-0.7, 0, 0.7].forEach((d) => grow(x2, y2, a + d + (Math.random() - 0.5) * 0.3, len * (d ? 0.55 : 0.82), depth - (d ? 2 : 1)));
        };
        for (let i = 0; i < 12; i++) {
            const top = i % 2;
            grow((i / 12) * w + 10, top ? 0 : h, (top ? 1 : -1) * (1.1 + Math.random() * 0.9), 15 + Math.random() * 9, 6);
        }
        g.fillStyle = '#234';
        g.font = '650 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, sans-serif';
        g.textAlign = 'center';
        g.fillText(this.prompt || '', w / 2, h / 2 + 5);
        g.globalCompositeOperation = 'destination-out';
        g.lineCap = 'round';
        g.lineJoin = 'round';
        g.lineWidth = 38;
        g.strokeStyle = '#000';
    }
    handleDown(event) {
        const canvas = event.currentTarget;
        this._last = pointIn(canvas, event);
        trackPointer(
            event,
            (e) => this._last && this._scrape(canvas, pointIn(canvas, e)),
            () => {
                this._last = undefined;
            }
        );
        this._scrape(canvas, this._last);
    }
    _scrape(canvas, p) {
        const g = canvas.getContext('2d');
        g.beginPath();
        g.moveTo(this._last.x, this._last.y);
        g.lineTo(p.x + 0.1, p.y);
        g.stroke();
        // coarse grid instead of reading pixels back, which is slow
        const { w, h } = this._size;
        const steps = Math.max(1, Math.ceil(Math.hypot(p.x - this._last.x, p.y - this._last.y) / 12));
        for (let i = 0; i <= steps; i++) {
            const x = this._last.x + ((p.x - this._last.x) * i) / steps;
            const y = this._last.y + ((p.y - this._last.y) * i) / steps;
            [-12, 0, 12].forEach((dx) => [-12, 0, 12].forEach((dy) => {
                const cx = Math.floor(((x + dx) / w) * 16);
                const cy = Math.floor(((y + dy) / h) * 8);
                if (cx >= 0 && cx < 16 && cy >= 0 && cy < 8) this._cells.add(cy * 16 + cx);
            }));
        }
        this._last = p;
        if (this._cells.size / 128 >= clamp(toNumber(this.threshold, 0.45), 0.1, 0.9)) {
            this._last = undefined;
            this.reveal();
        }
    }
}
