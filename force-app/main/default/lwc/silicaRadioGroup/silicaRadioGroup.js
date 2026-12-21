import { LightningElement, api } from 'lwc';
import { uid } from 'c/silicaUtils';

/**
 * Glass-styled radio buttons built on native radios (arrow keys work as normal).
 * options: [{ label, value, disabled }]. Fires `change` with detail { value }.
 */
export default class SilicaRadioGroup extends LightningElement {
    @api label;
    /** vertical | horizontal */
    @api orientation = 'vertical';
    @api disabled = false;
    /** light | dark */
    @api tone = 'light';

    _options = [];
    _value;
    // synthetic shadow groups radios by name across the whole page, so each instance needs its own
    groupName = uid('silica-radio');

    @api
    get options() {
        return this._options;
    }
    set options(v) {
        this._options = Array.isArray(v) ? v : [];
    }

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v;
    }

    @api
    focus() {
        const target =
            this.template.querySelector('.rg-native:checked') || this.template.querySelector('.rg-native');
        if (target) target.focus();
    }

    get rootClass() {
        let cls = `rg rg--${this.orientation === 'horizontal' ? 'horizontal' : 'vertical'}`;
        if (this.tone === 'dark') cls += ' rg--dark';
        return cls;
    }

    get items() {
        const current = this._value === undefined ? undefined : String(this._value);
        return this._options.map((o) => {
            const checked = String(o.value) === current;
            const disabled = this.disabled || Boolean(o.disabled);
            let className = 'rg-option';
            if (checked) className += ' rg-option--on';
            if (disabled) className += ' rg-option--disabled';
            return { label: o.label, value: String(o.value), checked, disabled, className };
        });
    }

    handleChange(event) {
        const str = event.target.value;
        const match = this._options.find((o) => String(o.value) === str);
        this._value = match ? match.value : str;
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._value } }));
    }
}
