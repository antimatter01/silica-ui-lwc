import { LightningElement, api } from 'lwc';
import { SilicaSurface } from 'c/silicaUtils';

const TYPES = new Set(['text', 'email', 'password', 'number', 'search', 'tel', 'url', 'date', 'time', 'textarea']);

/**
 * Glass text field. type="textarea" renders a multi-line field.
 * Fires `change` with detail { value } on every keystroke.
 * Validation uses the browser's constraint API (required, type, pattern, min, max…);
 * errors show after the field loses focus, or when reportValidity() is called.
 */
export default class SilicaInput extends SilicaSurface(LightningElement) {
    @api label;
    @api name;
    @api placeholder;
    /** text | email | password | number | search | tel | url | date | time | textarea */
    @api type = 'text';
    @api required = false;
    @api disabled = false;
    @api readOnly = false;
    @api maxLength;
    @api min;
    @api max;
    @api step;
    @api pattern;
    @api autocomplete;
    /** Rows for type="textarea". */
    @api rows = 3;
    /** Shown under the field when there is no error. */
    @api fieldLevelHelp;
    /** Replaces the browser's validation text. */
    @api messageWhenInvalid;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _value = '';
    _error = '';
    _customError = '';

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v === undefined || v === null ? '' : String(v);
    }

    /** Force an error message (e.g. from server-side validation). Empty string clears it. */
    @api
    setCustomValidity(message) {
        this._customError = message || '';
        const control = this._control();
        if (control) control.setCustomValidity(this._customError);
        this._error = this._customError;
    }

    @api
    checkValidity() {
        const control = this._control();
        return control ? control.checkValidity() : true;
    }

    @api
    reportValidity() {
        const valid = this.checkValidity();
        this._error = valid ? '' : this._errorText();
        return valid;
    }

    @api
    focus() {
        const control = this._control();
        if (control) control.focus();
    }

    // the browser shows an empty box for Salesforce's own formats: '08:00:00.000Z' for a Time
    // field, and a date with a time after it
    get nativeValue() {
        if (this.type === 'time') return this._value.replace(/(\.\d+)?Z$/, '');
        if (this.type === 'date') return this._value.slice(0, 10);
        return this._value;
    }

    get inputType() {
        return TYPES.has(this.type) && this.type !== 'textarea' ? this.type : 'text';
    }

    get isTextarea() {
        return this.type === 'textarea';
    }

    get isSearch() {
        return this.type === 'search';
    }

    get rootClass() {
        let cls = 'in';
        if (this.tone === 'dark') cls += ' in--dark';
        if (this.disabled) cls += ' in--disabled';
        if (this._error) cls += ' in--invalid';
        return cls;
    }

    get fieldClass() {
        let cls = 'lg in-field';
        if (this.tone === 'dark') cls += ' lg--dark';
        if (this.isTextarea) cls += ' in-field--area';
        return cls;
    }

    get ariaInvalid() {
        return this._error ? 'true' : 'false';
    }

    get message() {
        return this._error || this.fieldLevelHelp || '';
    }

    get messageClass() {
        if (!this.message) return 'in-msg in-msg--empty';
        return this._error ? 'in-msg in-msg--error' : 'in-msg';
    }

    _control() {
        return this.template.querySelector('.in-control');
    }

    _errorText() {
        const control = this._control();
        if (this._customError) return this._customError;
        return this.messageWhenInvalid || (control && control.validationMessage) || 'Check this field.';
    }

    handleInput(event) {
        this._value = event.target.value;
        // once an error is showing, clear it as soon as the value becomes valid
        if (this._error && !this._customError && event.target.checkValidity()) this._error = '';
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._value } }));
    }

    handleBlur() {
        this.reportValidity();
    }
}
