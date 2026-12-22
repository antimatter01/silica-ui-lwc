import { LightningElement, api } from 'lwc';
import { FlowAttributeChangeEvent } from 'lightning/flowSupport';
import { toList, uid } from 'c/silicaUtils';

/** Screen Flow input: large choice cards. Each option is "Label | description | value". */
export default class SilicaFlowChoice extends LightningElement {
    @api label;
    @api options = [];
    @api multiple = false;
    @api required = false;
    @api tone = 'light';

    _name = uid('fc');
    _value = '';

    /** The chosen value; several are joined with ";" like a multi-select picklist. */
    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v === undefined || v === null ? '' : String(v);
    }
    get _picked() {
        return this._value ? this._value.split(';') : [];
    }
    get cards() {
        const picked = this._picked;
        return toList(this.options).map((o, i) => {
            const [label, description, value] = String(o).split('|').map((x) => x.trim());
            const v = value || label;
            const on = picked.includes(v);
            return { key: i, label, description, value: v, on, cls: `fc-card${on ? ' fc-card--on' : ''}` };
        });
    }
    get type() {
        return this.multiple ? 'checkbox' : 'radio';
    }
    get rootClass() {
        return `si fc${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get name() {
        return this._name;
    }
    handleChange(event) {
        const v = event.target.value;
        if (this.multiple) {
            const picked = this._picked;
            // keep the order of the options, whatever order they were ticked in
            this._value = this.cards.map((c) => c.value).filter((c) => (c === v ? event.target.checked : picked.includes(c))).join(';');
        } else {
            this._value = v;
        }
        this.dispatchEvent(new FlowAttributeChangeEvent('value', this._value));
    }
    /** Called by Flow when the user presses Next. */
    @api validate() {
        const ok = !this.required || Boolean(this._value);
        return ok ? { isValid: true } : { isValid: false, errorMessage: 'Choose an option to continue.' };
    }
}
