import { LightningElement, api } from 'lwc';
import { clamp, easeOut, inkOf, pointIn, runCanvas } from 'c/silicaMotion';
import { toNumber } from 'c/silicaUtils';

const EFFECTS = new Set(['vapor', 'mesh', 'ribbon', 'sand']);
const FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif';

/**
 * A headline drawn as a material. It always settles into readable text, and the real
 * text stays in the page for screen readers and search.
 */
export default class SilicaLettering extends LightningElement {
    @api text = 'Silica';
    /** vapor: lifts off where you point. mesh: cut-glass facets. ribbon: folded trail. sand: grains you can brush. */
    @api effect = 'vapor';
    /** Letter height in px; long text shrinks to fit. */
    @api size = 72;
    /** light | dark */
    @api tone = 'light';

    _run;
    _pointer = { x: -999, y: -999, on: false };
    _glow = 0;
    _mask;
    _key;
    _grains;
    _born;

    get rootClass() {
        return `si lt${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get canvasStyle() {
        return `height:${Math.round(clamp(toNumber(this.size, 72), 20, 240) * 1.7)}px`;
    }

    renderedCallback() {
        this._key = undefined;
        if (this._run) this._run.poke();
        else this._run = runCanvas(this.template.querySelector('canvas'), (...a) => this._draw(...a));
    }
    disconnectedCallback() {
        if (this._run) this._run.stop();
        this._run = undefined;
    }
    handleMove(event) {
        const p = pointIn(event.currentTarget, event);
        this._pointer = { x: p.x, y: p.y, on: true };
    }
    handleLeave() {
        this._pointer = { ...this._pointer, on: false };
    }

    // the text once in the text colour and once in the accent, reused every frame
    _masks(ctx, w, h) {
        const ink = inkOf(ctx.canvas);
        const effect = EFFECTS.has(this.effect) ? this.effect : 'vapor';
        const key = [w, h, this.text, effect, ink.text, ink.accent].join('|');
        if (key === this._key) return;
        this._key = key;
        const scale = Math.min(2, window.devicePixelRatio || 1);
        let px = clamp(toNumber(this.size, 72), 20, 240);
        const make = (color) => {
            const c = document.createElement('canvas');
            c.width = Math.round(w * scale);
            c.height = Math.round(h * scale);
            const g = c.getContext('2d');
            g.scale(scale, scale);
            g.font = `800 ${px}px ${FONT}`;
            const width = g.measureText(this.text || '').width;
            if (width > w * 0.92) {
                px *= (w * 0.92) / width;
                g.font = `800 ${px}px ${FONT}`;
            }
            g.textAlign = 'center';
            g.textBaseline = 'middle';
            g.fillStyle = color;
            g.fillText(this.text || '', w / 2, h / 2);
            return c;
        };
        this._mask = { text: make(ink.text), accent: make(ink.accent), scale, ink, effect };
        this._grains = effect === 'sand' ? this._sow(w, h) : undefined;
    }

    _draw(ctx, w, h, t, dt) {
        this._masks(ctx, w, h);
        if (this._born === undefined) this._born = t;
        this._glow += ((this._pointer.on ? 1 : 0) - this._glow) * Math.min(1, dt * 6);
        this[`_${this._mask.effect}`](ctx, w, h, t, dt, t - this._born);
    }

    _vapor(ctx, w, h, t, dt, age) {
        const { text, scale } = this._mask;
        const step = 3;
        for (let x = 0; x < w; x += step) {
            const arrive = 1 - easeOut((age - (x / w) * 0.7) / 1.4);
            const near = Math.exp(-Math.pow((x - this._pointer.x) / 46, 2)) * this._glow;
            const lift = clamp(Math.max(arrive, near * 0.85));
            const sway = Math.sin(x * 0.09 + t * 2.4) * lift;
            // three thinning copies rise from each sliver of the letter
            for (let k = lift > 0.02 ? 2 : 0; k >= 0; k--) {
                ctx.globalAlpha = (1 - lift * 0.75) * (k ? 0.35 * lift : 1);
                const grow = 1 + lift * k * 0.9;
                ctx.drawImage(
                    text,
                    x * scale, 0, step * scale, h * scale,
                    x + sway * (4 + k * 9), -lift * h * (0.1 + k * 0.16), step * grow, h
                );
            }
        }
        ctx.globalAlpha = 1;
    }

    _mesh(ctx, w, h, t) {
        const { text, ink } = this._mask;
        ctx.drawImage(text, 0, 0, w, h);
        ctx.globalCompositeOperation = 'source-atop';
        const cell = 17;
        const at = (i, j) => {
            const x = i * cell;
            const y = j * cell;
            const dx = x - this._pointer.x;
            const dy = y - this._pointer.y;
            const pull = (Math.exp(-(dx * dx + dy * dy) / 5200) * this._glow * 26) / (Math.hypot(dx, dy) + 14);
            return [x + Math.sin(j * 1.3 + t * 0.9 + i) * 5 + dx * pull, y + Math.cos(i * 1.1 + t * 0.7 + j) * 5 + dy * pull];
        };
        const shade = (i, j, k) => 0.5 + 0.5 * Math.sin(i * 0.55 + j * 0.8 + k * 1.7 + t * 1.1);
        ctx.fillStyle = ink.accent;
        for (let j = -1; j * cell < h + cell; j++) {
            for (let i = -1; i * cell < w + cell; i++) {
                const a = at(i, j);
                const b = at(i + 1, j);
                const c = at(i + 1, j + 1);
                const d = at(i, j + 1);
                [[a, b, c], [a, c, d]].forEach((tri, k) => {
                    ctx.globalAlpha = shade(i, j, k) * 0.9;
                    ctx.beginPath();
                    tri.forEach((p, n) => (n ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
                    ctx.fill();
                });
            }
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    }

    _ribbon(ctx, w, h, t) {
        const { text, accent } = this._mask;
        const folds = 30;
        const lean = this._pointer.on ? clamp((this._pointer.x - w / 2) / (w / 2), -1, 1) : 0;
        for (let i = folds; i > 0; i--) {
            const f = i / folds;
            const x = Math.sin(t * 0.9 - f * 4.2) * 16 * f + lean * 26 * f;
            const y = f * h * 0.2 + Math.cos(t * 0.7 - f * 3) * 5 * f;
            // light and shade alternate so the trail reads as folded, not smeared
            ctx.globalAlpha = (1 - f) * (0.2 + 0.32 * Math.pow(Math.sin(f * 9 - t * 1.3), 2));
            ctx.drawImage(accent, x, y, w, h);
        }
        ctx.globalAlpha = 1;
        ctx.drawImage(text, 0, 0, w, h);
    }

    _sow(w, h) {
        const { text, scale } = this._mask;
        const data = text.getContext('2d').getImageData(0, 0, text.width, text.height).data;
        const found = [];
        const gap = Math.max(1.6, Math.sqrt((w * h) / 26000));
        for (let y = 0; y < h; y += gap) {
            for (let x = 0; x < w; x += gap) {
                if (data[(Math.floor(y * scale) * text.width + Math.floor(x * scale)) * 4 + 3] > 120) found.push([x, y]);
            }
        }
        const r = gap * 1.05;
        return found.map(([x, y]) => {
            const s = Math.random();
            return { hx: x, hy: y, x: this._run && this._run.still ? x : x + (s - 0.5) * 60, y: this._run && this._run.still ? y : h - s * 5, vx: 0, vy: 0, r, d: s * 0.9 + (x / w) * 0.5, tint: s > 0.8 };
        });
    }
    _sand(ctx, w, h, t, dt, age) {
        const { ink } = this._mask;
        const p = this._pointer;
        [false, true].forEach((tint) => {
            ctx.fillStyle = tint ? ink.accent : ink.text;
            this._grains.forEach((g) => {
                if (g.tint !== tint) return;
                if (age > g.d || !dt) {
                    const dx = g.x - p.x;
                    const dy = g.y - p.y;
                    const dist = dx * dx + dy * dy;
                    if (p.on && dist < 1700) {
                        const push = ((1700 - dist) / 1700) * 900 * dt;
                        const len = Math.sqrt(dist) || 1;
                        g.vx += (dx / len) * push * 2;
                        g.vy += (dy / len) * push;
                    }
                    g.vx = (g.vx + (g.hx - g.x) * 38 * dt) * Math.pow(0.0025, dt);
                    g.vy = (g.vy + (g.hy - g.y) * 38 * dt) * Math.pow(0.0025, dt);
                    g.x += g.vx * dt * 4;
                    g.y += g.vy * dt * 4;
                }
                ctx.fillRect(g.x, g.y, g.r, g.r);
            });
        });
    }
}
