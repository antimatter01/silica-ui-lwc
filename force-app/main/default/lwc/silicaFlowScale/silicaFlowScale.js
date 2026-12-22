import { LightningElement, api } from 'lwc';
import { FlowAttributeChangeEvent } from 'lightning/flowSupport';
import { clamp } from 'c/silicaMotion';
import { toNumber, uid } from 'c/silicaUtils';

/** Screen Flow input: columns of glass that fill up to the chosen score. */
export default class SilicaFlowScale extends LightningElement {
    @api label;
    @api min = 0;
    @api max = 10;
    @api lowLabel;
    @api highLabel;
    @api required = false;
    @api tone = 'light';

    _value;
    _name = uid('fs');

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = toNumber(v);
    }
    get points() {
        const lo = Math.round(toNumber(this.min, 0));
        const n = clamp(Math.round(toNumber(this.max, 10)) - lo + 1, 2, 11);
        return Array.from({ length: n }, (_, i) => {
            const v = lo + i;
            const on = this._value !== undefined && v <= this._value;
            return { v, checked: v === this._value, cls: `fs-col${on ? ' fs-col--on' : ''}`, style: `height:${Math.round(26 + (i / (n - 1)) * 46)}px;transition-delay:${i * 18}ms` };
        });
    }
    get name() {
        return this._name;
    }
    get rootClass() {
        return `si fs${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleChange(event) {
        this._value = Number(event.target.value);
        this.dispatchEvent(new FlowAttributeChangeEvent('value', this._value));
    }
    @api validate() {
        const ok = !this.required || this._value !== undefined;
        return ok ? { isValid: true } : { isValid: false, errorMessage: 'Choose a number to continue.' };
    }
}
