import { LightningElement, api } from 'lwc';
import { SilicaSurface } from 'c/silicaUtils';

/**
 * Range slider with a glass capsule thumb that turns into a clear lens while dragged.
 * A native <input type="range"> handles pointer and keyboard input underneath.
 * Fires `change` with detail { value } continuously while the value changes.
 */
export default class SilicaSlider extends SilicaSurface(LightningElement) {
    @api label;
    @api min = 0;
    @api max = 100;
    @api step = 1;
    @api disabled = false;
    /** Show the current value next to the label. */
    @api showValue = false;
    /** Text after the value, e.g. "%" or " km". */
    @api unit = '';
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _value;

    @api
    get value() {
        return this._value === undefined ? Number(this.min) : this._value;
    }
    set value(v) {
        const n = Number(v);
        this._value = Number.isFinite(n) ? n : undefined;
    }

    get fraction() {
        const min = Number(this.min);
        const max = Number(this.max);
        if (!(max > min)) return 0;
        return Math.min(1, Math.max(0, (this.value - min) / (max - min)));
    }

    get rootStyle() {
        return `--_p:${this.fraction}`;
    }

    get rootClass() {
        let cls = 'sl';
        if (this.tone === 'dark') cls += ' sl--dark';
        if (this.disabled) cls += ' sl--disabled';
        return cls;
    }

    get hasHeader() {
        return Boolean(this.label);
    }

    get displayValue() {
        return `${this.value}${this.unit || ''}`;
    }

    handleInput(event) {
        this._value = Number(event.target.value);
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._value } }));
    }
}
