import { LightningElement, api } from 'lwc';
import { SilicaSurface, toList, toNumber } from 'c/silicaUtils';

/**
 * Search filters. facets: [{ name, label, options: [{ label, value, count }] }]
 * value: { brand: ['acme'] }. Fires `change` with detail { name, selection }.
 */
export default class SilicaFacetFilter extends SilicaSurface(LightningElement) {
    @api facets = [];
    @api heading = 'Filters';
    /** Options shown per group before "Show all". */
    @api visibleCount = 5;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _selection = {};
    _closed = {};
    _expanded = {};
    _shown = false; // narrow screens only; wide screens always show the groups

    @api
    get value() {
        return this._selection;
    }
    set value(v) {
        this._selection = { ...(v || {}) };
    }

    get surfaceClass() {
        return `lg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get bodyClass() {
        return `si lg-content body${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get groupsClass() {
        return `groups${this._shown ? ' groups--shown' : ''}`;
    }
    get shownState() {
        return this._shown ? 'true' : 'false';
    }
    get showLabel() {
        return this._shown ? 'Hide' : 'Show';
    }
    toggleShown() {
        this._shown = !this._shown;
    }
    _picked(name) {
        return toList(this._selection[name]);
    }
    get groups() {
        const limit = Math.max(1, toNumber(this.visibleCount, 5));
        return toList(this.facets).map((f) => {
            const picked = this._picked(f.name);
            const all = toList(f.options);
            const open = !this._closed[f.name];
            const showAll = this._expanded[f.name] || all.length <= limit;
            return {
                name: f.name,
                label: f.label,
                open,
                expanded: open ? 'true' : 'false',
                caret: `caret${open ? ' caret--open' : ''}`,
                hasMore: all.length > limit,
                moreText: this._expanded[f.name] ? 'Show less' : `Show all ${all.length}`,
                options: (showAll ? all : all.filter((o, i) => i < limit || picked.includes(o.value))).map((o) => ({
                    value: o.value,
                    label: o.label,
                    count: o.count,
                    checked: picked.includes(o.value)
                }))
            };
        });
    }
    get chips() {
        const out = [];
        toList(this.facets).forEach((f) =>
            toList(f.options).forEach((o) => {
                if (this._picked(f.name).includes(o.value)) {
                    out.push({
                        key: `${f.name}:${o.value}`,
                        name: f.name,
                        value: o.value,
                        label: o.label,
                        removeLabel: `Remove filter ${f.label}: ${o.label}`
                    });
                }
            })
        );
        return out;
    }
    get hasChips() {
        return this.chips.length > 0;
    }

    handleCheck(event) {
        this._toggle(event.target.dataset.name, event.target.value);
    }
    handleChip(event) {
        this._toggle(event.currentTarget.dataset.name, event.currentTarget.dataset.value);
    }
    _toggle(name, value) {
        const now = this._picked(name);
        const next = now.includes(value) ? now.filter((v) => v !== value) : [...now, value];
        const selection = { ...this._selection, [name]: next };
        if (!next.length) delete selection[name];
        this._set(selection, name);
    }
    handleClear() {
        this._set({});
    }
    _set(selection, name) {
        this._selection = selection;
        this.dispatchEvent(new CustomEvent('change', { detail: { name, selection: { ...selection } } }));
    }
    handleOpen(event) {
        const { name } = event.currentTarget.dataset;
        this._closed = { ...this._closed, [name]: !this._closed[name] };
    }
    handleMore(event) {
        const { name } = event.currentTarget.dataset;
        this._expanded = { ...this._expanded, [name]: !this._expanded[name] };
    }
}
