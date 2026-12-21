import { LightningElement, api } from 'lwc';
import { SilicaSurface, placeIndicator } from 'c/silicaUtils';

/**
 * Segmented control with a sliding glass thumb.
 * options: [{ label, value }]. Fires `change` with detail { value }.
 * Keyboard: arrow keys, Home and End move the selection.
 */
export default class SilicaSegmentedControl extends SilicaSurface(LightningElement) {
    /** Accessible name for the group. */
    @api label;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _options = [];
    _value;

    @api
    get options() {
        return this._options;
    }
    set options(v) {
        this._options = Array.isArray(v) ? v : [];
    }

    @api
    get value() {
        return this._value !== undefined ? this._value : this._options[0] && this._options[0].value;
    }
    set value(v) {
        this._value = v;
    }

    get surfaceClass() {
        return `lg seg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }

    get items() {
        const current = String(this.value);
        return this._options.map((o) => {
            const selected = String(o.value) === current;
            return {
                label: o.label,
                value: String(o.value),
                ariaChecked: selected ? 'true' : 'false',
                tabIndex: selected ? '0' : '-1',
                className: `seg-btn lg-focus${selected ? ' seg-btn--on' : ''}`
            };
        });
    }

    renderedCallback() {
        this._placeThumb();
        super.renderedCallback();
    }

    onSilicaResize() {
        this._placeThumb();
    }

    _placeThumb() {
        const on = this.template.querySelector('.seg-btn--on');
        placeIndicator(this.template.querySelector('.seg-thumb'), on);
        this._revealSelected(on);
    }

    // when the track scrolls, keep the selected option in view (without moving the page)
    _revealSelected(btn) {
        const track = this.template.querySelector('.seg-track');
        if (!btn || !track || track.scrollWidth <= track.clientWidth) return;
        const left = btn.offsetLeft;
        const right = left + btn.offsetWidth;
        if (left < track.scrollLeft) track.scrollLeft = left - 4;
        else if (right > track.scrollLeft + track.clientWidth) track.scrollLeft = right - track.clientWidth + 4;
    }

    _select(value, focus) {
        if (String(value) === String(this.value)) return;
        this._value = value;
        this.dispatchEvent(new CustomEvent('change', { detail: { value } }));
        if (focus) {
            // focus the newly selected button once it has re-rendered
            Promise.resolve().then(() => {
                const btn = this.template.querySelector('.seg-btn--on');
                if (btn) btn.focus();
            });
        }
    }

    _originalValue(str) {
        const match = this._options.find((o) => String(o.value) === str);
        return match ? match.value : str;
    }

    handleClick(event) {
        this._select(this._originalValue(event.currentTarget.dataset.value), false);
    }

    handleKeydown(event) {
        const n = this._options.length;
        if (!n) return;
        const idx = Math.max(
            0,
            this._options.findIndex((o) => String(o.value) === String(this.value))
        );
        let next = null;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (idx + 1) % n;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (idx - 1 + n) % n;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = n - 1;
        if (next === null) return;
        event.preventDefault();
        this._select(this._options[next].value, true);
    }
}
