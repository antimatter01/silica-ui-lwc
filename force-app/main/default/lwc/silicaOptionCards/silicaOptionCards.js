import { LightningElement, api } from 'lwc';
import { toList, uid } from 'c/silicaUtils';

/**
 * Radio buttons as cards: delivery methods, saved addresses, payment terms, plans.
 * options: [{ value, label, description, meta, badge, disabled }]
 * Fires `change` with detail { value }.
 */
export default class SilicaOptionCards extends LightningElement {
    @api options = [];
    @api label;
    /** light | dark */
    @api tone = 'light';

    _value;
    _group = uid('option');

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v;
    }

    get rootClass() {
        return `si group${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get cards() {
        return toList(this.options).map((o) => {
            const on = o.value === this._value;
            return {
                value: o.value,
                label: o.label,
                description: o.description,
                meta: o.meta,
                badge: o.badge,
                disabled: Boolean(o.disabled),
                checked: on,
                cls: `card${on ? ' card--on' : ''}${o.disabled ? ' card--off' : ''}`
            };
        });
    }

    handleChange(event) {
        this._value = event.target.value;
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._value } }));
    }
}
