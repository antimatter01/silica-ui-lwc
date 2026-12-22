import { LightningElement, api } from 'lwc';
import { clamp, easeOut } from 'c/silicaMotion';
import { prefersReducedMotion, toNumber } from 'c/silicaUtils';

const EFFECTS = new Set(['anneal', 'pour', 'facet', 'rise']);

/** Ties whatever is in the slot to the scroll position as it comes into view. */
export default class SilicaReveal extends LightningElement {
    /** anneal: frosted to clear. pour: fills like liquid. facet: opens along a cut. rise: lifts in. */
    @api effect = 'anneal';
    /** Share of the screen height the effect takes, 0.1 to 1. */
    @api distance = 0.35;
    /** Play backwards when scrolled out again. */
    @api replay = false;

    _best = 0;
    _frame;
    _still = prefersReducedMotion();
    _onScroll = () => {
        if (this._frame) return;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._frame = requestAnimationFrame(() => {
            this._frame = undefined;
            this._measure();
        });
    };

    get rootClass() {
        return `rv rv--${EFFECTS.has(this.effect) ? this.effect : 'anneal'}`;
    }
    connectedCallback() {
        if (this._still) return;
        // capture: scroll events from inner scroll areas don't bubble
        window.addEventListener('scroll', this._onScroll, { capture: true, passive: true });
        window.addEventListener('resize', this._onScroll);
    }
    disconnectedCallback() {
        window.removeEventListener('scroll', this._onScroll, { capture: true });
        window.removeEventListener('resize', this._onScroll);
        cancelAnimationFrame(this._frame);
        this._frame = undefined;
    }
    renderedCallback() {
        if (!this._still) this._onScroll();
    }
    /** Keyboard users can land on something not yet revealed, so show it at once. */
    handleFocus() {
        this._apply(1);
        this._best = 1;
    }
    /** Play from the start, over 0.9 seconds, without scrolling. */
    @api play() {
        if (this._still) return;
        let start;
        const tick = (now) => {
            if (start === undefined) start = now;
            const t = (now - start) / 900;
            this._apply(clamp(t));
            // eslint-disable-next-line @lwc/lwc/no-async-operation
            if (t < 1 && this.template.isConnected !== false) requestAnimationFrame(tick);
        };
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        requestAnimationFrame(tick);
    }
    _measure() {
        const el = this.template.querySelector('.rv');
        if (!el) return;
        const vh = window.innerHeight;
        const top = el.getBoundingClientRect().top;
        const p = clamp((vh * 0.96 - top) / (vh * clamp(toNumber(this.distance, 0.35), 0.1, 1)));
        this._best = this.replay ? p : Math.max(this._best, p);
        this._apply(this._best);
    }
    _apply(p) {
        const el = this.template.querySelector('.rv');
        if (!el) return;
        el.style.setProperty('--_rv', easeOut(p).toFixed(4));
        // a finished element carries no filter or clip: either would disable glass inside it
        el.classList.toggle('rv--on', p < 1);
    }
}
