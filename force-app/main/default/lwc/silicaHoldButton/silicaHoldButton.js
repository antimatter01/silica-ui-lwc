import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { toNumber } from 'c/silicaUtils';

/**
 * Fills like sand while held and fires `confirm` when full; letting go early pours it back.
 * Space or Enter can be held too. A click from assistive technology, which cannot hold,
 * asks for a second click instead.
 */
export default class SilicaHoldButton extends LightningElement {
    @api label = 'Hold to delete';
    @api doneLabel = 'Done';
    /** Seconds to hold, 0.4 to 5. */
    @api seconds = 1.2;
    /** danger | accent */
    @api variant = 'danger';
    @api disabled = false;
    /** light | dark */
    @api tone = 'light';

    done = false;
    armed = false;
    _level = 0;
    _held = false;
    _wasHeld = false;
    _frame;
    _last;

    get rootClass() {
        return `si hb hb--${this.variant === 'accent' ? 'accent' : 'danger'}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get text() {
        return this.done ? this.doneLabel : this.armed ? 'Press again to confirm' : this.label;
    }
    /** Make it usable again after a confirm. */
    @api reset() {
        this.done = false;
        this.armed = false;
        this._level = 0;
        this._paint();
    }
    disconnectedCallback() {
        cancelAnimationFrame(this._frame);
        this._frame = undefined;
    }
    handleDown(event) {
        if (event.button) return;
        this._press();
    }
    handleUp() {
        this._held = false;
    }
    handleKeyDown(event) {
        if (event.key !== ' ' && event.key !== 'Enter') return;
        event.preventDefault();
        if (!event.repeat) this._press();
    }
    handleKeyUp(event) {
        if (event.key === ' ' || event.key === 'Enter') this._held = false;
    }
    // a click with no press before it came from assistive technology
    handleClick(event) {
        event.stopPropagation();
        if (this._wasHeld) {
            this._wasHeld = false;
            return;
        }
        if (this.done) return;
        if (this.armed) this._finish();
        else this.armed = true;
    }
    handleMenu(event) {
        event.preventDefault();
    }
    _press() {
        if (this.done || this.disabled) return;
        this._held = true;
        this._wasHeld = true;
        this._last = undefined;
        if (!this._frame) this._tick();
    }
    _tick() {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._frame = requestAnimationFrame((now) => {
            const dt = this._last === undefined ? 0 : (now - this._last) / 1000;
            this._last = now;
            const rate = 1 / clamp(toNumber(this.seconds, 1.2), 0.4, 5);
            this._level = clamp(this._level + (this._held ? rate : -rate * 2.5) * dt);
            this._paint();
            this._frame = undefined;
            if (this._level >= 1) this._finish();
            else if (this._held || this._level > 0) this._tick();
        });
    }
    _paint() {
        const b = this.template.querySelector('.hb-fill');
        if (b) b.style.setProperty('--_hb', this._level.toFixed(3));
    }
    _finish() {
        this._held = false;
        this._level = 1;
        this._paint();
        this.done = true;
        this.armed = false;
        this.dispatchEvent(new CustomEvent('confirm'));
    }
}
