import { LightningElement, api } from 'lwc';
import { fitQuantity, toNumber } from 'c/silicaUtils';

/**
 * Quantity with minus and plus buttons. Typed values are fitted to the purchase rules
 * (min, max, and multiples of step). Fires `change` with detail { value }.
 */
export default class SilicaQuantityStepper extends LightningElement {
    @api min = 1;
    @api max;
    /** Increment, e.g. 6 for items sold in sixes. */
    @api step = 1;
    @api label = 'Quantity';
    @api showLabel = false;
    @api disabled = false;
    /** light | dark */
    @api tone = 'light';

    _value;
    _note = '';

    @api
    get value() {
        return this._value === undefined ? this._fit(0) : this._value;
    }
    set value(v) {
        this._value = toNumber(v);
    }

    get inc() {
        const s = toNumber(this.step, 1);
        return s > 0 ? s : 1;
    }
    _fit(n) {
        return fitQuantity(n, toNumber(this.min, 1), toNumber(this.max), this.inc);
    }

    get rootClass() {
        return `si qty${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get atMin() {
        return this.disabled || this.value <= this._fit(-Infinity);
    }
    get atMax() {
        return this.disabled || (toNumber(this.max) !== undefined && this.value >= this._fit(Infinity));
    }
    get minusLabel() {
        return `Decrease ${this.label}`;
    }
    get plusLabel() {
        return `Increase ${this.label}`;
    }
    get rules() {
        if (this._note) return this._note;
        return this.inc !== 1 ? `Sold in multiples of ${this.inc}` : '';
    }

    minus() {
        this._commit(this.value - this.inc);
    }
    plus() {
        this._commit(this.value + this.inc);
    }
    handleChange(event) {
        const typed = toNumber(event.target.value.trim());
        const next = this._commit(typed === undefined ? this.value : typed);
        // the field keeps the typed text when the fitted value equals the old one
        event.target.value = String(next);
        this._note = typed !== undefined && typed !== next ? `Adjusted to ${next}` : '';
    }
    handleKey(event) {
        if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
        event.preventDefault();
        this._commit(this.value + (event.key === 'ArrowUp' ? this.inc : -this.inc));
    }
    _commit(n) {
        const next = this._fit(n);
        this._note = '';
        if (next !== this.value) {
            this._value = next;
            this.dispatchEvent(new CustomEvent('change', { detail: { value: next } }));
        }
        return next;
    }
}
