import { LightningElement, api } from 'lwc';
import { pointIn } from 'c/silicaMotion';
import { prefersReducedMotion } from 'c/silicaUtils';

const EFFECTS = new Set(['ripple', 'shatter', 'pour', 'spark']);
const STATES = { __proto__: null, busy: 'Working', done: 'Done', error: 'Failed, try again' };

/**
 * A button that shows what happened to its action. Set state to busy, done or error and the
 * label changes with it. Listen for `press` (not fired while busy).
 */
export default class SilicaActionButton extends LightningElement {
    @api label = 'Save';
    /** ripple | shatter | pour | spark */
    @api effect = 'ripple';
    /** '' | busy | done | error */
    @api state = '';
    @api busyLabel;
    @api doneLabel;
    @api errorLabel;
    /** Solid accent instead of clear glass. */
    @api primary = false;
    @api disabled = false;
    /** light | dark */
    @api tone = 'light';

    bits = [];
    _burst = 0;
    _timer;

    get _state() {
        return STATES[this.state] ? this.state : '';
    }
    get rootClass() {
        return `si ab${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get buttonClass() {
        return `si-btn ab-btn${this.primary ? ' si-btn--primary' : ''}${this._state ? ` ab--${this._state}` : ''}`;
    }
    get text() {
        const s = this._state;
        return s ? this[`${s}Label`] || STATES[s] : this.label;
    }
    get icon() {
        return { done: '✓', error: '!' }[this._state];
    }
    get isBusy() {
        return this._state === 'busy';
    }
    get busyText() {
        return this.isBusy ? 'true' : 'false';
    }
    @api focus() {
        const b = this.template.querySelector('button');
        if (b) b.focus();
    }
    disconnectedCallback() {
        clearTimeout(this._timer);
    }

    handleClick(event) {
        event.stopPropagation();
        if (this.isBusy) return;
        const el = event.currentTarget;
        // a keyboard press has no position, so start from the middle
        const p = event.detail ? pointIn(el, event) : { x: el.offsetWidth / 2, y: el.offsetHeight / 2 };
        if (!prefersReducedMotion()) this._play(p, el);
        this.dispatchEvent(new CustomEvent('press'));
    }
    _play(p, el) {
        const kind = EFFECTS.has(this.effect) ? this.effect : 'ripple';
        const n = { ripple: 3, shatter: 12, pour: 1, spark: 18 }[kind];
        const reach = Math.max(p.x, el.offsetWidth - p.x) * 2.3;
        this._burst += 1;
        this.bits = Array.from({ length: n }, (_, i) => {
            const a = (i / n) * Math.PI * 2 + (i % 3) * 0.3;
            const far = kind === 'shatter' ? 34 + (i % 4) * 14 : 30 + (i % 5) * 11;
            const style = [
                `left:${p.x.toFixed(1)}px`,
                `top:${p.y.toFixed(1)}px`,
                `--_ab-x:${(Math.cos(a) * far).toFixed(1)}px`,
                `--_ab-y:${(Math.sin(a) * far).toFixed(1)}px`,
                `--_ab-r:${(i * 67) % 360}deg`,
                `--_ab-s:${reach.toFixed(0)}px`,
                `animation-delay:${kind === 'ripple' ? i * 90 : 0}ms`
            ].join(';');
            return { key: `${this._burst}-${i}`, style, cls: `ab-bit ab-bit--${kind}` };
        });
        clearTimeout(this._timer);
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timer = setTimeout(() => {
            this.bits = [];
        }, 950);
    }
}
