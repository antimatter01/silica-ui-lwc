/*
 * silicaUtils: feature detection, the lens displacement map, and the SilicaSurface
 * mixin that wires liquid refraction into any component using the .lg layer stack.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
let uidCounter = 0;

/** A document-unique id. The mixin creates the filter DOM itself, so LWC id-mangling never applies. */
export function uid(prefix = 'lg') {
    uidCounter += 1;
    return `${prefix}-${Date.now().toString(36)}-${uidCounter}`;
}

let liquidSupport;
/**
 * True on Chromium (Chrome, Edge, Brave, Arc, Opera), the only engines that render
 * SVG filters in backdrop-filter. Safari and Firefox parse url() there but draw nothing.
 */
export function isLiquidSupported() {
    if (liquidSupport !== undefined) return liquidSupport;
    liquidSupport = false;
    try {
        const nav = window.navigator;
        const brands = nav.userAgentData && nav.userAgentData.brands;
        // Lightning Web Security can hide userAgentData, so fall back to the UA string.
        // iOS browsers (CriOS, EdgiOS) are WebKit and never match "Chrome/".
        const isChromium =
            (Array.isArray(brands) && brands.some((b) => /Chromium/i.test(b.brand))) ||
            /\bChrome\/\d+/.test(nav.userAgent || '');
        const hasBackdrop =
            window.CSS && window.CSS.supports && window.CSS.supports('backdrop-filter', 'blur(1px)');
        liquidSupport = Boolean(isChromium && hasBackdrop);
    } catch (e) {
        liquidSupport = false;
    }
    return liquidSupport;
}

/** The real focused element: document.activeElement stops at the outermost shadow host. */
export function deepActiveElement() {
    let el = document.activeElement;
    while (el && el.shadowRoot && el.shadowRoot.activeElement) {
        el = el.shadowRoot.activeElement;
    }
    return el;
}

export function prefersReducedTransparency() {
    try {
        return window.matchMedia('(prefers-reduced-transparency: reduce)').matches;
    } catch (e) {
        return false;
    }
}

/* ------------------------------------------------------------------ */
/* Lens displacement map                                               */
/* ------------------------------------------------------------------ */

const mapCache = new Map();
const MAX_MAP_DIM = 384; // generated at reduced resolution, scaled up by feImage

/**
 * Builds a displacement map (data URL) for a rounded rect of w×h with corner
 * radius r. Inside a band `bezel` px wide at the edge, each pixel is pushed
 * inward along the edge normal, stronger near the rim (a convex-lens falloff).
 * R encodes x displacement and G encodes y; 128 means no displacement.
 */
export function lensMap(w, h, r, bezel) {
    w = Math.max(1, Math.round(w));
    h = Math.max(1, Math.round(h));
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    bezel = Math.max(1, Math.min(bezel, w / 2, h / 2));
    const key = `${w}x${h}r${Math.round(r)}b${Math.round(bezel)}`;
    const hit = mapCache.get(key);
    if (hit) return hit;

    const scale = Math.min(1, MAX_MAP_DIM / Math.max(w, h));
    const cw = Math.max(1, Math.round(w * scale));
    const ch = Math.max(1, Math.round(h * scale));
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const img = ctx.createImageData(cw, ch);
    const data = img.data;

    const hw = w / 2;
    const hh = h / 2;
    const innerW = hw - r;
    const innerH = hh - r;

    for (let j = 0; j < ch; j++) {
        const py = (j + 0.5) / scale - hh;
        const ay = Math.abs(py);
        const sy = py < 0 ? -1 : 1;
        for (let i = 0; i < cw; i++) {
            const px = (i + 0.5) / scale - hw;
            const ax = Math.abs(px);
            const sx = px < 0 ? -1 : 1;

            // signed distance to the rounded rect (negative inside)
            const qx = ax - innerW;
            const qy = ay - innerH;
            const ox = Math.max(qx, 0);
            const oy = Math.max(qy, 0);
            const outside = Math.sqrt(ox * ox + oy * oy);
            const sd = outside + Math.min(Math.max(qx, qy), 0) - r;
            const depth = -sd; // distance from the edge, inward

            let dx = 0;
            let dy = 0;
            if (depth > 0 && depth < bezel) {
                // outward normal of the SDF
                let nx;
                let ny;
                if (qx > 0 && qy > 0) {
                    nx = ox / (outside || 1);
                    ny = oy / (outside || 1);
                } else if (qx > qy) {
                    nx = 1;
                    ny = 0;
                } else {
                    nx = 0;
                    ny = 1;
                }
                nx *= sx;
                ny *= sy;
                const t = 1 - depth / bezel; // 1 at the rim, 0 at the inner edge of the band
                const mag = t * t * (3 - 2 * t); // smoothstep, soft lens shoulder
                dx = -nx * mag; // push inward
                dy = -ny * mag;
            }

            const o = (j * cw + i) * 4;
            data[o] = Math.round(128 + dx * 127);
            data[o + 1] = Math.round(128 + dy * 127);
            data[o + 2] = 128;
            data[o + 3] = 255;
        }
    }
    ctx.putImageData(img, 0, 0);
    const url = canvas.toDataURL('image/png');
    if (mapCache.size > 64) mapCache.clear();
    mapCache.set(key, url);
    return url;
}

/* ------------------------------------------------------------------ */
/* SVG filter construction                                             */
/* ------------------------------------------------------------------ */

function el(name, attrs) {
    const node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach((k) => node.setAttribute(k, String(attrs[k])));
    return node;
}

function buildFilter(id) {
    const filter = el('filter', {
        id,
        x: 0,
        y: 0,
        width: '100%',
        height: '100%',
        'color-interpolation-filters': 'sRGB'
    });
    const image = el('feImage', {
        x: 0,
        y: 0,
        width: 1,
        height: 1,
        preserveAspectRatio: 'none',
        result: 'lens'
    });
    const displace = el('feDisplacementMap', {
        in: 'SourceGraphic',
        in2: 'lens',
        scale: 0,
        xChannelSelector: 'R',
        yChannelSelector: 'G'
    });
    filter.appendChild(image);
    filter.appendChild(displace);
    return { filter, image, displace };
}

function readPx(style, prop, fallback) {
    const v = parseFloat(style.getPropertyValue(prop));
    return Number.isFinite(v) ? v : fallback;
}

/* ------------------------------------------------------------------ */
/* SilicaSurface mixin                                                  */
/* ------------------------------------------------------------------ */

/**
 * class MyThing extends SilicaSurface(LightningElement) { ... }
 *
 * Template contract:
 *  - one <div class="lg-defs" lwc:dom="manual"></div> somewhere in the template
 *  - each glass surface contains <span class="lg-refract"></span>
 *    (its parent element is the measured surface)
 *  - define `@api disableLiquid = false` in the subclass so consumers can opt out
 *
 * If the subclass defines renderedCallback / disconnectedCallback, it must call super.
 * Optional hook: onSilicaResize() runs when any observed surface changes size.
 */
export const SilicaSurface = (Base) =>
    class extends Base {
        _lgStates = new Map(); // refract element -> state
        _lgObserver;
        _lgSvg;

        get liquidEnabled() {
            return !this.disableLiquid && isLiquidSupported() && !prefersReducedTransparency();
        }

        renderedCallback() {
            if (super.renderedCallback) super.renderedCallback();
            this._lgSync();
        }

        disconnectedCallback() {
            if (super.disconnectedCallback) super.disconnectedCallback();
            if (this._lgObserver) this._lgObserver.disconnect();
            this._lgObserver = undefined;
            this._lgStates.forEach((s) => {
                clearTimeout(s.timer);
                s.filter.remove();
            });
            this._lgStates.clear();
        }

        /** Call after a surface's size changes in a way ResizeObserver can't see. */
        refreshGlass() {
            this._lgStates.forEach((s) => this._lgUpdate(s, true));
        }

        _lgSync() {
            const refracts = Array.from(this.template.querySelectorAll('.lg-refract'));

            // drop state for refract layers that are no longer rendered
            this._lgStates.forEach((state, node) => {
                if (!refracts.includes(node)) {
                    if (this._lgObserver) this._lgObserver.unobserve(state.surface);
                    clearTimeout(state.timer);
                    state.filter.remove();
                    this._lgStates.delete(node);
                }
            });

            if (!this.liquidEnabled) {
                refracts.forEach((n) => {
                    n.classList.remove('lg-refract--on');
                    n.style.backdropFilter = '';
                });
                return;
            }

            const defs = this.template.querySelector('.lg-defs');
            if (!defs) return;
            if (!this._lgSvg || !defs.contains(this._lgSvg)) {
                this._lgSvg = el('svg', { width: 0, height: 0, 'aria-hidden': 'true', focusable: 'false' });
                this._lgSvg.style.position = 'absolute';
                defs.appendChild(this._lgSvg);
            }
            if (!this._lgObserver && typeof ResizeObserver !== 'undefined') {
                this._lgObserver = new ResizeObserver(() => {
                    // subclasses can re-measure (e.g. move a sliding thumb) first
                    if (typeof this.onSilicaResize === 'function') this.onSilicaResize();
                    // Don't match entry.target against our nodes: Lightning Web Security
                    // can hand back wrapped nodes, so identity checks fail. Updating every
                    // surface is cheap because _lgUpdate skips unchanged sizes.
                    this._lgStates.forEach((s) => this._lgUpdate(s, false));
                });
            }

            refracts.forEach((node) => {
                if (this._lgStates.has(node)) return;
                const surface = node.parentElement;
                const id = uid('lg-lens');
                const parts = buildFilter(id);
                this._lgSvg.appendChild(parts.filter);
                const state = { node, surface, id, ...parts, key: '' };
                this._lgStates.set(node, state);
                if (this._lgObserver) this._lgObserver.observe(surface);
                state.fresh = true;
            });

            // Re-check every surface on each render (sliding thumbs change size when the
            // selection changes). Unchanged sizes return early, so this is cheap.
            this._lgStates.forEach((state) => {
                const force = state.fresh;
                state.fresh = false;
                this._lgUpdate(state, force);
            });
        }

        _lgUpdate(state, force) {
            try {
                this._lgApply(state, force);
            } catch (e) {
                // never let one surface break the others; blur still shows
                // eslint-disable-next-line no-console
                console.warn('[silica] refraction update failed', e);
            }
        }

        _lgApply(state, force) {
            const { surface, node, image, displace, id } = state;
            const w = surface.offsetWidth;
            const h = surface.offsetHeight;
            if (!w || !h) {
                // Not laid out yet (a hidden Lightning tab, a closed modal's slot).
                // Retry quickly for a few frames, then once a second while connected.
                // ResizeObserver alone isn't enough: under Lightning Web Security it
                // doesn't reliably reach us.
                state.retries = (state.retries || 0) + 1;
                if (!this._lgStates.has(node)) return;
                if (state.retries <= 30 && typeof requestAnimationFrame === 'function') {
                    requestAnimationFrame(() => this._lgUpdate(state, true));
                } else {
                    clearTimeout(state.timer);
                    state.timer = setTimeout(() => this._lgUpdate(state, true), 1000);
                }
                return;
            }
            state.retries = 0;
            const cs = window.getComputedStyle(surface);
            const radius = readPx(cs, 'border-top-left-radius', 0);
            const bezel = readPx(cs, '--silica-bezel', 22);
            // Themes turn refraction off with --silica-liquid: 0, handled purely in CSS
            // (opacity on the layer), so switching back on needs no re-render.
            const strength = readPx(cs, '--silica-refraction', 48);
            const key = `${w}|${h}|${radius}|${bezel}|${strength}`;
            if (!force && key === state.key) return;
            state.key = key;

            if (strength <= 0) {
                node.classList.remove('lg-refract--on');
                return;
            }
            const url = lensMap(w, h, radius, Math.min(bezel, Math.min(w, h) / 2));
            if (!url) return;
            image.setAttribute('href', url);
            image.setAttribute('width', w);
            image.setAttribute('height', h);
            // keep displacement proportional on small controls
            const scale = Math.min(strength, Math.min(w, h) * 0.9);
            displace.setAttribute('scale', scale);
            node.style.backdropFilter = `url(#${id})`;
            node.classList.add('lg-refract--on');
        }
    };

/**
 * Moves a sliding indicator (thumb, lens) over the target button. The first
 * placement jumps straight there instead of animating in from the left edge.
 */
export function placeIndicator(indicator, target) {
    if (!indicator) return;
    if (!target || !target.offsetWidth) {
        indicator.style.opacity = target ? '' : '0';
        return;
    }
    const first = !indicator.style.width;
    if (first) indicator.style.transition = 'none';
    indicator.style.opacity = '';
    indicator.style.width = `${target.offsetWidth}px`;
    indicator.style.transform = `translateX(${target.offsetLeft}px)`;
    if (first) {
        // flush styles, then restore the CSS transition for later moves
        // eslint-disable-next-line no-unused-expressions
        indicator.offsetWidth;
        requestAnimationFrame(() => {
            indicator.style.transition = '';
        });
    }
}

/**
 * Calls onWidth(width) whenever el's width changes (and once at the start).
 * Reads el.clientWidth instead of the ResizeObserver entry, because Lightning Web
 * Security wraps entry targets. Returns a function that stops observing.
 */
export function observeWidth(el, onWidth) {
    if (!el) return () => {};
    let last = -1;
    const check = () => {
        const w = el.clientWidth;
        if (w !== last) {
            last = w;
            onWidth(w);
        }
    };
    check();
    // Lightning Web Security can swallow ResizeObserver callbacks, so window resizes
    // (rotation, browser resize) are watched as well; both just call check().
    window.addEventListener('resize', check);
    let ro;
    if (typeof ResizeObserver !== 'undefined') {
        ro = new ResizeObserver(check);
        ro.observe(el);
    }
    return () => {
        window.removeEventListener('resize', check);
        if (ro) ro.disconnect();
    };
}

/* ------------------------------------------------------------------ */
/* Style-attribute sanitizers                                          */
/* ------------------------------------------------------------------ */

const CSS_LENGTH = /^(0|\d*\.?\d+(px|rem|em|vh|vw|dvh|svh|lvh|%)|auto|none)$/;

/**
 * A single CSS length (480px, 60vh, 100%, auto) or the fallback. Public @api values
 * go into style attributes, so anything else (e.g. "1px;background:url(...)") is
 * refused rather than escaped.
 */
export function safeCssLength(value, fallback) {
    const v = String(value === undefined || value === null ? '' : value).trim();
    return CSS_LENGTH.test(v) ? v : fallback;
}

/**
 * A url("...") for a background image, or '' when the URL isn't allowed.
 * Allowed: https:, http:, same-origin paths (/resource/..., ./x) and data:image/...
 * Other schemes (javascript:, file:, ...) return ''.
 */
export function safeCssUrl(value) {
    // Inside url("..."), only a quote, a backslash or a line break can end the
    // string; refuse those (and other control characters) instead of escaping them.
    const v = String(value === undefined || value === null ? '' : value)
        .trim()
        .replace(/ /g, '%20');
    // eslint-disable-next-line no-control-regex
    if (!v || /["\\\u0000-\u001f\u007f]/.test(v)) {
        return '';
    }
    const ok =
        /^https?:\/\//i.test(v) ||
        /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/i.test(v) ||
        /^(\/|\.\/|\.\.\/)/.test(v) ||
        /^[a-z0-9_\-./]+$/i.test(v);
    return ok ? `url("${v}")` : '';
}

/** Tracks the pointer over a surface and sets --_lg-x / --_lg-y for the specular glow. */
export function trackGlow(event) {
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--_lg-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    target.style.setProperty('--_lg-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
}

export function resetGlow(event) {
    const target = event.currentTarget;
    target.style.removeProperty('--_lg-x');
    target.style.removeProperty('--_lg-y');
}
