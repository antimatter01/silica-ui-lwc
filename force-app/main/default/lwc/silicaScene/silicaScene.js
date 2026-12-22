import { LightningElement, api } from 'lwc';
import { inkOf, pointIn, runCanvas } from 'c/silicaMotion';
import { safeCssLength } from 'c/silicaUtils';

const PRESETS = new Set(['tunnel', 'lattice', 'dunes', 'caustics', 'dust']);
const PALETTES = new Set(['night', 'ember', 'ice']);
const TAU = Math.PI * 2;
const AMBIENT_SPEED = 0.33;

/** An animated background. Content in the slot sits on top of it. */
export default class SilicaScene extends LightningElement {
    /** tunnel | lattice | dunes | caustics | dust */
    @api preset = 'lattice';
    /** ice (default) suits tone="light"; night and ember are dark and need tone="dark" */
    @api palette = 'ice';
    /** One CSS length. */
    @api minHeight = '320px';
    /** Drop the soft shade behind the content, for content that has its own panels. */
    @api disableVeil = false;
    /** Quiet version for the background of a whole page: slow, faint, ignores the pointer
        and fills its container. silicaBackdrop uses this. */
    @api ambient = false;

    _run;
    _aim = { x: 0.5, y: 0.5 };
    _eye = { x: 0.5, y: 0.5 };
    _seed;
    _field;

    get name() {
        return PRESETS.has(this.preset) ? this.preset : 'lattice';
    }
    get rootClass() {
        const p = PALETTES.has(this.palette) ? this.palette : 'ice';
        return `sc sc--${p}${this.disableVeil ? ' sc--bare' : ''}${this.ambient ? ' sc--ambient' : ''}`;
    }
    get rootStyle() {
        if (this.ambient) return '';
        return `min-height:${safeCssLength(this.minHeight, '320px')}`;
    }
    renderedCallback() {
        this._seed = undefined;
        if (this._run) this._run.poke();
        else this._run = runCanvas(this.template.querySelector('canvas'), (...a) => this._draw(...a));
    }
    disconnectedCallback() {
        if (this._run) this._run.stop();
        this._run = undefined;
    }
    handleMove(event) {
        if (this.ambient) return;
        const p = pointIn(event.currentTarget, event);
        this._aim = { x: p.fx, y: p.fy };
    }
    handleLeave() {
        this._aim = { x: 0.5, y: 0.5 };
    }

    _draw(ctx, w, h, t, dt) {
        const k = Math.min(1, dt * 3);
        this._eye.x += (this._aim.x - this._eye.x) * k;
        this._eye.y += (this._aim.y - this._eye.y) * k;
        const ink = inkOf(ctx.canvas);
        ctx.lineCap = 'round';
        this[`_${this.name}`](ctx, w, h, this.ambient ? t * AMBIENT_SPEED : t, ink);
        ctx.globalAlpha = 1;
    }

    // rings of neurons rush past; signals hop along the links between them
    _tunnel(ctx, w, h, t, ink) {
        const rings = 13;
        const nodes = 11;
        const cx = w * (0.5 + (this._eye.x - 0.5) * 0.35);
        const cy = h * (0.5 + (this._eye.y - 0.5) * 0.35);
        const reach = Math.hypot(w, h) * 0.13;
        const travel = t * 0.9;
        const whole = Math.floor(travel);
        const ring = (i) => {
            const z = i + 1 - (travel - whole);
            const id = i + whole;
            const scale = reach / (z * 0.32);
            const bend = Math.min(1, z / rings);
            const x0 = cx + Math.sin(id * 0.5) * bend * w * 0.05 + (w / 2 - cx) * (1 - bend);
            const y0 = cy + Math.cos(id * 0.4) * bend * h * 0.06 + (h / 2 - cy) * (1 - bend);
            return {
                id,
                near: Math.max(0, 1 - z / rings),
                pts: Array.from({ length: nodes }, (_, n) => {
                    const a = (n / nodes) * TAU + id * 0.21 + Math.sin(id * 3.1 + n * 2.3) * 0.16;
                    const r = scale * (0.86 + 0.2 * Math.sin(id * 1.7 + n * 4.1));
                    return [x0 + Math.cos(a) * r, y0 + Math.sin(a) * r];
                })
            };
        };
        let prev;
        for (let i = rings - 1; i >= 0; i--) {
            const cur = ring(i);
            if (prev) {
                for (let n = 0; n < nodes; n++) {
                    const a = prev.pts[n];
                    const targets = [n, (n + 1 + (cur.id % 2)) % nodes];
                    for (let m = 0; m < 2; m++) {
                        const b = cur.pts[targets[m]];
                        ctx.strokeStyle = ink.text;
                        ctx.globalAlpha = cur.near * (m ? 0.14 : 0.3);
                        ctx.lineWidth = 0.5 + cur.near * 1.1;
                        ctx.beginPath();
                        ctx.moveTo(a[0], a[1]);
                        ctx.lineTo(b[0], b[1]);
                        ctx.stroke();
                        if ((cur.id * 7 + n * 5 + m * 3) % 9 === 0) {
                            const f = (t * 1.4 + n * 0.37) % 1;
                            ctx.strokeStyle = ink.accent;
                            ctx.globalAlpha = Math.sin(f * Math.PI) * (0.35 + cur.near * 0.65);
                            ctx.lineWidth = 1 + cur.near * 3;
                            ctx.beginPath();
                            ctx.moveTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
                            const f2 = Math.min(1, f + 0.16);
                            ctx.lineTo(a[0] + (b[0] - a[0]) * f2, a[1] + (b[1] - a[1]) * f2);
                            ctx.stroke();
                        }
                    }
                }
            }
            ctx.fillStyle = ink.text;
            ctx.globalAlpha = cur.near * 0.9;
            cur.pts.forEach((p) => {
                ctx.beginPath();
                ctx.arc(p[0], p[1], 0.6 + cur.near * 2.6, 0, TAU);
                ctx.fill();
            });
            prev = cur;
        }
    }

    // silicon dioxide seen flat: a hexagonal net that ripples out from the pointer
    _lattice(ctx, w, h, t, ink) {
        const s = 34;
        const dx = s * Math.sqrt(3);
        const px = this._eye.x * w;
        const py = this._eye.y * h;
        const move = (x, y) => {
            const d = Math.hypot(x - px, y - py);
            const wave = Math.sin(d * 0.03 - t * 2.2) * Math.exp(-d / 260);
            return [x, y - wave * 13, wave];
        };
        for (let row = -1; row * s * 1.5 < h + s * 2; row++) {
            for (let col = -1; col * dx < w + dx; col++) {
                const x = col * dx + (row % 2 ? dx / 2 : 0);
                const y = row * s * 1.5;
                const a = move(x, y);
                const links = [move(x, y + s), move(x + dx / 2, y - s / 2), move(x - dx / 2, y - s / 2)];
                links.forEach((b) => {
                    const lit = Math.abs(a[2] + b[2]) / 2;
                    ctx.strokeStyle = lit > 0.2 ? ink.accent : ink.text;
                    ctx.globalAlpha = 0.16 + lit * 0.8;
                    ctx.lineWidth = 1 + lit * 1.4;
                    ctx.beginPath();
                    ctx.moveTo(a[0], a[1]);
                    ctx.lineTo(b[0], b[1]);
                    ctx.stroke();
                });
                ctx.fillStyle = ink.text;
                ctx.globalAlpha = 0.4 + Math.abs(a[2]) * 0.6;
                ctx.beginPath();
                ctx.arc(a[0], a[1], 2 + Math.abs(a[2]) * 3, 0, TAU);
                ctx.fill();
            }
        }
    }

    _dunes(ctx, w, h, t, ink) {
        const layers = 6;
        const sway = (this._eye.x - 0.5) * 40;
        for (let i = 0; i < layers; i++) {
            const f = i / (layers - 1);
            const base = h * (0.38 + f * 0.5);
            const amp = h * (0.05 + f * 0.05);
            const ridge = (x) => {
                const u = (x + sway * f * 2) / w;
                return base + Math.sin(u * 5 + i * 2.1 + t * 0.05 * (i + 1)) * amp + Math.sin(u * 11 + i * 4 - t * 0.09) * amp * 0.32;
            };
            const path = new Path2D();
            path.moveTo(0, h);
            for (let x = 0; x <= w + 8; x += 8) path.lineTo(x, ridge(x));
            path.lineTo(w, h);
            // bands that fade downwards; Lightning Web Security ignores canvas gradients
            ctx.save();
            ctx.clip(path);
            ctx.fillStyle = i % 2 ? ink.accent : ink.text;
            const top = Math.floor(base - amp * 1.4);
            const band = Math.max(2, Math.ceil((h - top) / 40));
            for (let y = top; y < h; y += band) {
                ctx.globalAlpha = (0.1 + f * 0.16) * (1 - (y - top) / (h - top));
                ctx.fillRect(0, y, w, band);
            }
            ctx.restore();
            // grains blown along the crest
            ctx.fillStyle = ink.text;
            for (let g = 0; g < 16; g++) {
                const u = (g * 0.618 + i * 0.27 + t * (0.02 + f * 0.035)) % 1;
                const x = u * w;
                ctx.globalAlpha = Math.sin(u * Math.PI) * (0.25 + f * 0.5);
                ctx.fillRect(x, ridge(x) - 3 - 7 * Math.abs(Math.sin(g + t)), 1.6, 1.6);
            }
        }
    }

    // light through moving glass: worked out small, then stretched smooth
    _caustics(ctx, w, h, t, ink) {
        // worked out on a small grid, then enlarged; the grid grows with the scene but has a
        // fixed budget of points, so big or tall scenes stay smooth to animate
        const cw = Math.max(20, Math.round(Math.min(w / 3, Math.sqrt((22000 * w) / h))));
        const ch = Math.max(20, Math.round((cw * h) / w));
        const step = 10.2 / cw;
        if (!this._field || this._field.width !== cw || this._field.height !== ch) {
            this._field = document.createElement('canvas');
            this._field.width = cw;
            this._field.height = ch;
        }
        const g = this._field.getContext('2d');
        const img = g.createImageData(cw, ch);
        const ox = (this._eye.x - 0.5) * 2;
        const oy = (this._eye.y - 0.5) * 2;
        for (let y = 0; y < ch; y++) {
            for (let x = 0; x < cw; x++) {
                let u = x * step + ox;
                let v = y * step + oy;
                let sum = 0;
                for (let k = 1; k < 4; k++) {
                    const a = t * 0.45 * (1 - 0.22 * k);
                    const nu = u + Math.cos(a - v * 1.1) + Math.sin(a + u);
                    v = v + Math.sin(a - u * 1.1) + Math.cos(a + v);
                    u = nu;
                    sum += 1 / (0.35 + Math.abs(Math.sin(u) + Math.cos(v)) * 3);
                }
                const o = (y * cw + x) * 4;
                img.data[o + 3] = Math.min(255, Math.pow(sum / 4.2, 2.1) * 255);
            }
        }
        g.putImageData(img, 0, 0);
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = ink.text;
        g.fillRect(0, 0, cw, ch);
        g.globalCompositeOperation = 'source-over';
        ctx.imageSmoothingQuality = 'high';
        ctx.globalAlpha = 0.6;
        // a blur of about half a grid square hides the squares (ignored where unsupported)
        ctx.filter = `blur(${(w / cw / 2).toFixed(1)}px)`;
        ctx.drawImage(this._field, 0, 0, w, h);
        ctx.filter = 'none';
    }

    _dust(ctx, w, h, t, ink) {
        if (!this._seed) {
            this._seed = Array.from({ length: 90 }, (_, i) => {
                const r = (n) => Math.abs(Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1;
                return { x: r(1), y: r(2), z: 0.25 + r(3) * 0.75, spin: r(4) * TAU, sides: 3 + Math.floor(r(5) * 3) };
            });
        }
        const ex = (this._eye.x - 0.5) * 60;
        this._seed.forEach((s, i) => {
            const y = ((s.y + t * 0.018 * s.z) % 1.1) * h * 1.05 - 10;
            const x = (((s.x + Math.sin(t * 0.2 + i) * 0.02) * w - ex * s.z + w) % w);
            const r = 2 + s.z * 11;
            const turn = s.spin + t * 0.35 * s.z;
            // each splinter flashes when its face turns to the light
            const flash = Math.pow(Math.abs(Math.sin(turn * 1.3)), 10);
            ctx.fillStyle = i % 4 ? ink.text : ink.accent;
            ctx.globalAlpha = 0.07 + s.z * 0.12 + flash * 0.6;
            ctx.beginPath();
            for (let k = 0; k < s.sides; k++) {
                const a = turn + (k / s.sides) * TAU;
                const px = x + Math.cos(a) * r * Math.abs(Math.cos(turn * 0.6));
                const py = y + Math.sin(a) * r;
                if (k) ctx.lineTo(px, py);
                else ctx.moveTo(px, py);
            }
            ctx.fill();
        });
    }
}
