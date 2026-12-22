import { LightningElement, api } from 'lwc';
import { SilicaSurface, placeIndicator } from 'c/silicaUtils';

/**
 * Floating glass tab bar with a sliding lens.
 * items: [{ label, value, icon }]  (icon is a short text glyph or emoji)
 * Fires `select` with detail { value }.
 */
export default class SilicaTabBar extends SilicaSurface(LightningElement) {
    /** Accessible name for the navigation landmark. */
    @api label = 'Tabs';
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _items = [];
    _value;

    @api
    get items() {
        return this._items;
    }
    set items(v) {
        this._items = Array.isArray(v) ? v : [];
    }

    @api
    get value() {
        return this._value !== undefined ? this._value : this._items[0] && this._items[0].value;
    }
    set value(v) {
        this._value = v;
    }

    get surfaceClass() {
        return `lg bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }

    get tabs() {
        const current = String(this.value);
        return this._items.map((t) => {
            const selected = String(t.value) === current;
            return {
                label: t.label,
                icon: t.icon,
                value: String(t.value),
                ariaSelected: selected ? 'true' : 'false',
                tabIndex: selected ? '0' : '-1',
                className: `tab lg-focus${selected ? ' tab--on' : ''}`
            };
        });
    }

    renderedCallback() {
        this._placeLens();
        super.renderedCallback();
    }

    onSilicaResize() {
        this._placeLens();
    }

    _placeLens() {
        const on = this.template.querySelector('.tab--on');
        placeIndicator(this.template.querySelector('.tab-lens'), on);
        // when the bar scrolls sideways, keep the selected tab in view
        const bar = this.template.querySelector('.tabs');
        if (!on || !bar || bar.scrollWidth <= bar.clientWidth) return;
        if (on.offsetLeft < bar.scrollLeft || on.offsetLeft + on.offsetWidth > bar.scrollLeft + bar.clientWidth) {
            bar.scrollLeft = on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2;
        }
    }

    _select(value, focus) {
        if (String(value) === String(this.value)) return;
        this._value = value;
        this.dispatchEvent(new CustomEvent('select', { detail: { value } }));
        if (focus) {
            Promise.resolve().then(() => {
                const btn = this.template.querySelector('.tab--on');
                if (btn) btn.focus();
            });
        }
    }

    _originalValue(str) {
        const match = this._items.find((t) => String(t.value) === str);
        return match ? match.value : str;
    }

    handleClick(event) {
        this._select(this._originalValue(event.currentTarget.dataset.value), false);
    }

    handleKeydown(event) {
        const n = this._items.length;
        if (!n) return;
        const idx = Math.max(
            0,
            this._items.findIndex((t) => String(t.value) === String(this.value))
        );
        let next = null;
        if (event.key === 'ArrowRight') next = (idx + 1) % n;
        else if (event.key === 'ArrowLeft') next = (idx - 1 + n) % n;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = n - 1;
        if (next === null) return;
        event.preventDefault();
        this._select(this._items[next].value, true);
    }
}
