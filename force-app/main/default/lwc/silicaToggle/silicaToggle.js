import { LightningElement, api } from 'lwc';
import { SilicaSurface } from 'c/silicaUtils';

/** Glass switch. Fires `change` with detail { checked }. */
export default class SilicaToggle extends SilicaSurface(LightningElement) {
    @api label;
    @api disabled = false;
    /** light | dark: colour of the label text and the off track */
    @api tone = 'light';
    @api disableLiquid = false;

    _checked = false;
    @api
    get checked() {
        return this._checked;
    }
    set checked(value) {
        this._checked = Boolean(value);
    }

    get ariaChecked() {
        return this._checked ? 'true' : 'false';
    }

    get rootClass() {
        let cls = 'toggle';
        if (this._checked) cls += ' toggle--on';
        if (this.disabled) cls += ' toggle--disabled';
        if (this.tone === 'dark') cls += ' toggle--dark';
        return cls;
    }

    handleClick(event) {
        // the click would otherwise also reach the wrapping <label>
        event.preventDefault();
        if (this.disabled) return;
        this._checked = !this._checked;
        this.dispatchEvent(new CustomEvent('change', { detail: { checked: this._checked } }));
    }
}
