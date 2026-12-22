import { LightningElement, api } from 'lwc';
import { SilicaSurface, toNumber } from 'c/silicaUtils';

const VARIANTS = { __proto__: null, success: '✓', error: '!', warning: '!', info: 'i', busy: '' };
const EFFECTS = new Set(['rise', 'condense', 'drop', 'unfold']);
const POSITIONS = new Set(['top-right', 'top-center', 'bottom-right', 'bottom-center']);
const MAX = 4;
let toastId = 0;

/**
 * Notifications, for Experience Cloud sites and anywhere the platform toast doesn't fit.
 * Put one near the root of the page and call show({ title, message, variant, duration,
 * actionLabel }). It returns an id for dismiss(id) and update(id, options), so a `busy`
 * toast can turn into the result. Fires `toastaction` { id }.
 */
export default class SilicaToast extends SilicaSurface(LightningElement) {
    /** top-right | top-center | bottom-right | bottom-center */
    @api position = 'bottom-right';
    /** How toasts arrive: rise | condense (fog clears) | drop | unfold */
    @api effect = 'rise';
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _toasts = [];
    _timers = new Map();

    /** duration is in milliseconds; 0 keeps the toast until it is closed. */
    @api show(options) {
        const o = options || {};
        const variant = VARIANTS[o.variant] === undefined ? 'info' : o.variant;
        const id = ++toastId;
        // errors and toasts with a button stay until closed: people need time to act
        const duration = this._duration(o, variant);
        const next = [...this._toasts, { id, variant, duration, title: o.title, message: o.message, actionLabel: o.actionLabel }];
        next.slice(0, -MAX).forEach((t) => this._stop(t.id));
        this._toasts = next.slice(-MAX);
        this._start(id, duration);
        return id;
    }
    /** Change a toast in place, e.g. update(id, { variant: 'success', title: 'Synced' }). */
    @api update(id, options) {
        const old = this._toasts.find((t) => t.id === id);
        if (!old) return;
        const o = { ...old, duration: undefined, ...options };
        const variant = VARIANTS[o.variant] === undefined ? 'info' : o.variant;
        const duration = this._duration(o, variant);
        this._toasts = this._toasts.map((t) => (t.id === id ? { ...o, id, variant, duration } : t));
        this._stop(id);
        this._start(id, duration);
    }
    _duration(o, variant) {
        return toNumber(o.duration, ['error', 'busy'].includes(variant) || o.actionLabel ? 0 : 5000);
    }
    @api dismiss(id) {
        this._stop(id);
        this._toasts = this._toasts.filter((t) => t.id !== id);
    }

    get regionClass() {
        const p = POSITIONS.has(this.position) ? this.position : 'bottom-right';
        return `si region region--${p}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get toasts() {
        return this._toasts.map((t) => ({
            ...t,
            icon: VARIANTS[t.variant],
            timed: t.duration > 0,
            life: `animation-duration:${t.duration}ms`,
            role: t.variant === 'error' ? 'alert' : 'status',
            cls: `lg toast toast--${t.variant} toast-in--${EFFECTS.has(this.effect) ? this.effect : 'rise'}${this.tone === 'dark' ? ' lg--dark' : ''}`
        }));
    }

    disconnectedCallback() {
        this._timers.forEach((t) => clearTimeout(t));
        this._timers.clear();
        super.disconnectedCallback();
    }

    _start(id, duration) {
        if (!(duration > 0)) return;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timers.set(id, setTimeout(() => this.dismiss(id), duration));
    }
    _stop(id) {
        clearTimeout(this._timers.get(id));
        this._timers.delete(id);
    }
    // the countdown stops while someone is reading or tabbing through
    hold() {
        this._toasts.forEach((t) => this._stop(t.id));
    }
    release() {
        this._toasts.forEach((t) => {
            this._stop(t.id);
            this._start(t.id, t.duration);
        });
    }
    handleClose(event) {
        this.dismiss(Number(event.currentTarget.dataset.id));
    }
    handleAction(event) {
        const id = Number(event.currentTarget.dataset.id);
        this.dispatchEvent(new CustomEvent('toastaction', { detail: { id } }));
        this.dismiss(id);
    }
}
