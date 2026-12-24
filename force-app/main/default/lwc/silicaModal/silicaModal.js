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
    _fits = false;
    _watched;
    _stop;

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
        return `lg sheet${this._fits ? ' sheet--fits' : ''}${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }

    renderedCallback() {
        if (this._open && this._needsFocus) {
            this._needsFocus = false;
            const close = this.template.querySelector('.close');
            if (close) close.focus();
        }
        this._watch();
        super.renderedCallback();
    }

    disconnectedCallback() {
        this._unwatch();
        super.disconnectedCallback();
    }

    // The content is measured by its own box, so an open dropdown (which is positioned on
    // top of it) does not count as content that needs scrolling.
    _watch() {
        const content = this.template.querySelector('.sheet-measure');
        if (content && content === this._watched) {
            this._measure();
            return;
        }
        this._unwatch();
        if (!content) return;
        this._watched = content;
        const check = () => this._measure();
        const box = content.parentElement;
        window.addEventListener('resize', check);
        // focus moving inside covers content that grew while Lightning held back the observer
        box.addEventListener('focusin', check);
        let ro;
        if (typeof ResizeObserver !== 'undefined') {
            ro = new ResizeObserver(check);
            ro.observe(content);
        }
        this._stop = () => {
            window.removeEventListener('resize', check);
            box.removeEventListener('focusin', check);
            if (ro) ro.disconnect();
        };
        this._measure();
    }

    _unwatch() {
        if (this._stop) this._stop();
        this._stop = undefined;
        this._watched = undefined;
    }

    _measure() {
        const content = this._watched;
        if (!content || !content.parentElement) return;
        const fits = content.offsetHeight <= content.parentElement.clientHeight + 1;
        if (fits !== this._fits) this._fits = fits;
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
