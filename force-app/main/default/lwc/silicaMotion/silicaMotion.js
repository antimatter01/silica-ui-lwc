import { prefersReducedMotion } from 'c/silicaUtils';

/** Shared motion helpers for the canvas and pointer effects. */
export const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);

/** Pointer position inside an element: px (x, y) and fractions (fx, fy). */
export function pointIn(el, event) {
    const r = el.getBoundingClientRect();
    const x = event.clientX - r.left;
    const y = event.clientY - r.top;
    return { x, y, fx: r.width ? x / r.width : 0.5, fy: r.height ? y / r.height : 0.5 };
}

/**
 * Follow a press until it ends, even outside the element: onMove(event), then onEnd(event).
 * Listens on the window because setPointerCapture throws under Lightning Web Security.
 */
export function trackPointer(event, onMove, onEnd) {
    const id = event.pointerId;
    const move = (e) => e.pointerId === id && onMove(e);
    const end = (e) => {
        if (e.pointerId !== id) return;
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', end);
        window.removeEventListener('pointercancel', end);
        onEnd(e);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
}

/** The canvas's text colour and accent (its CSS must set outline-color to the accent). */
export function inkOf(canvas) {
    const s = getComputedStyle(canvas);
    return { text: s.color, accent: s.outlineColor };
}

/**
 * Runs draw(ctx, width, height, seconds, delta) every frame, sized for the screen.
 * Skips frames while the canvas is scrolled out of view. With reduced motion it draws one
 * settled frame (seconds = 1000) and again only after a resize or poke().
 */
export function runCanvas(canvas, draw) {
    const ctx = canvas.getContext('2d');
    const still = prefersReducedMotion();
    let frame;
    let count = 0;
    let visible = true;
    let dirty = true;
    let last;
    let clock = 0;
    const tick = (now) => {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        frame = requestAnimationFrame(tick);
        if (count++ % 15 === 0) {
            const r = canvas.getBoundingClientRect();
            visible = r.bottom > -40 && r.top < window.innerHeight + 40 && r.width > 0;
        }
        const dt = last === undefined ? 0 : Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!visible) return;
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        if (!w || !h) return;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            dirty = true;
        }
        if (still && !dirty) return;
        dirty = false;
        clock += dt;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        draw(ctx, w, h, still ? 1000 : clock, still ? 0 : dt);
    };
    // eslint-disable-next-line @lwc/lwc/no-async-operation
    frame = requestAnimationFrame(tick);
    return {
        still,
        poke() {
            dirty = true;
        },
        stop() {
            cancelAnimationFrame(frame);
        }
    };
}
