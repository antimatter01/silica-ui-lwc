import { LightningElement, api } from 'lwc';
import { safeCssColor, toList, uid } from 'c/silicaUtils';

/**
 * Product variations. attributes: [{ name, label, options: [{ label, value, color, disabled }] }]
 * An option with a colour shows as a swatch. value: { color: 'navy', size: 'm' }.
 * Fires `change` with detail { name, value, selection, complete }.
 */
export default class SilicaVariantPicker extends LightningElement {
    @api attributes = [];
    /** light | dark */
    @api tone = 'light';

    _selection = {};
    _uid = uid('variant');

    @api
    get value() {
        return this._selection;
    }
    set value(v) {
        this._selection = { ...(v || {}) };
    }

    get rootClass() {
        return `si${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get groups() {
        return toList(this.attributes).map((a) => {
            const chosen = toList(a.options).find((o) => o.value === this._selection[a.name]);
            return {
                name: a.name,
                label: a.label,
                chosen: chosen ? chosen.label : 'Choose one',
                radioName: `${this._uid}-${a.name}`,
                options: toList(a.options).map((o) => {
                    const color = safeCssColor(o.color);
                    return {
                        value: o.value,
                        label: o.label,
                        disabled: Boolean(o.disabled),
                        checked: o === chosen,
                        isSwatch: Boolean(color),
                        style: color ? `background:${color}` : '',
                        cls: `opt${color ? ' opt--swatch' : ''}${o === chosen ? ' opt--on' : ''}${o.disabled ? ' opt--off' : ''}`,
                        name: o.disabled ? `${o.label}, unavailable` : o.label
                    };
                })
            };
        });
    }

    handleChange(event) {
        const name = event.target.dataset.group;
        const value = event.target.value;
        this._selection = { ...this._selection, [name]: value };
        const complete = toList(this.attributes).every((a) => this._selection[a.name] !== undefined);
        this.dispatchEvent(
            new CustomEvent('change', { detail: { name, value, selection: { ...this._selection }, complete } })
        );
    }
}
