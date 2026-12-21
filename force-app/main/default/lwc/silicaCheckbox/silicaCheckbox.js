import { LightningElement, api } from 'lwc';

/**
 * Glass-styled checkbox. It uses tint, rim and shadow but no backdrop-filter, so
 * it stays cheap when repeated (one per datatable row).
 * Fires `change` with detail { checked }.
 */
export default class SilicaCheckbox extends LightningElement {
    @api label;
    /** Keep the label for screen readers but don't show it. */
    @api hideLabel = false;
    @api name;
    @api disabled = false;
    /** light | dark */
    @api tone = 'light';

    _checked = false;
    _indeterminate = false;

    @api
    get checked() {
        return this._checked;
    }
    set checked(v) {
        this._checked = Boolean(v);
    }

    /** Shows a dash (e.g. "some rows selected"). Cleared when the user clicks. */
    @api
    get indeterminate() {
        return this._indeterminate;
    }
    set indeterminate(v) {
        this._indeterminate = Boolean(v);
    }

    @api
    focus() {
        const input = this.template.querySelector('input');
        if (input) input.focus();
    }

    get showLabel() {
        return this.label && !this.hideLabel;
    }

    get ariaLabelValue() {
        return this.hideLabel ? this.label : undefined;
    }

    get rootClass() {
        let cls = 'cb';
        if (this._checked) cls += ' cb--on';
        if (this._indeterminate && !this._checked) cls += ' cb--mixed';
        if (this.disabled) cls += ' cb--disabled';
        if (this.tone === 'dark') cls += ' cb--dark';
        return cls;
    }

    renderedCallback() {
        const input = this.template.querySelector('input');
        if (input) input.indeterminate = this._indeterminate && !this._checked;
    }

    handleChange(event) {
        this._checked = event.target.checked;
        this._indeterminate = false;
        this.dispatchEvent(new CustomEvent('change', { detail: { checked: this._checked } }));
    }
}
