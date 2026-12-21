import { LightningElement, api } from 'lwc';
import { SilicaSurface, deepActiveElement } from 'c/silicaUtils';

/**
 * Glass dialog. Controlled: the parent sets `open` and listens for `close`
 * (fired on Esc, the close button, or a click on the scrim).
 * The default slot is the body; slot="footer" holds the actions.
 */
export default class SilicaModal extends SilicaSurface(LightningElement) {
    @api heading;
    /** light | dark */
    @api tone = 'light';
    /** Keep the modal open when the scrim is clicked. */
    @api disableScrimClose = false;
    @api disableLiquid = false;

    _open = false;
    _returnFocus;
    _needsFocus = false;

    @api
    get open() {
        return this._open;
    }
    set open(value) {
        const next = Boolean(value);
        if (next && !this._open) {
            this._returnFocus = deepActiveElement();
            this._needsFocus = true;
        }
        if (!next && this._open) {
            this._restoreFocus();
        }
        this._open = next;
    }

    get surfaceClass() {
        return `lg sheet${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }

    renderedCallback() {
        if (this._open && this._needsFocus) {
            this._needsFocus = false;
            const close = this.template.querySelector('.close');
            if (close) close.focus();
        }
        super.renderedCallback();
    }

    _restoreFocus() {
        const target = this._returnFocus;
        this._returnFocus = undefined;
        if (target && typeof target.focus === 'function') {
            Promise.resolve().then(() => target.focus());
        }
    }

    _requestClose() {
        this.dispatchEvent(new CustomEvent('close'));
    }

    handleClose() {
        this._requestClose();
    }

    handleScrimClick() {
        if (!this.disableScrimClose) this._requestClose();
    }

    handleKeydown(event) {
        if (event.key === 'Escape') {
            event.stopPropagation();
            this._requestClose();
        }
    }

    /** Focus left the dialog by tabbing: send it back to the close button. */
    handleSentinel() {
        const close = this.template.querySelector('.close');
        if (close) close.focus();
    }
}
