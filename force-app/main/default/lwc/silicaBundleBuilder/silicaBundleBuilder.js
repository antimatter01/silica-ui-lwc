import { LightningElement, api } from 'lwc';
import { formatMoney, toList, toNumber } from 'c/silicaUtils';

/**
 * Configure a bundle. Choices that need something else say so, and conflicts are explained
 * instead of silently greyed out. Fires `configchange` { selection, total, valid }. Prices
 * are for display: price the quote on the server.
 */
export default class SilicaBundleBuilder extends LightningElement {
    @api label = 'Configure bundle';
    @api basePrice = 0;
    @api currencyCode = 'USD';
    /** [{ id, label, min, max, options: [{ id, label, description, price, requires: [], excludes: [] }] }] */
    @api groups = [];
    /** light | dark */
    @api tone = 'light';

    _picked = [];

    /** Chosen option ids. */
    @api
    get selection() {
        return this._picked;
    }
    set selection(v) {
        this._picked = [...toList(v)];
    }
    get _all() {
        return toList(this.groups).flatMap((g) => toList(g.options));
    }
    get _byId() {
        return new Map(this._all.map((o) => [o.id, o]));
    }
    // a rule can be written on either product, so look both ways for conflicts
    _clash(o, byId) {
        return this._picked.find((id) => {
            const other = byId.get(id);
            return id !== o.id && (toList(o.excludes).includes(id) || (other && toList(other.excludes).includes(o.id)));
        });
    }
    get sections() {
        const byId = this._byId;
        const name = (id) => (byId.has(id) ? byId.get(id).label : id);
        return toList(this.groups).map((g) => {
            const max = toNumber(g.max, Infinity);
            const min = toNumber(g.min, 0);
            const one = max === 1;
            const count = toList(g.options).filter((o) => this._picked.includes(o.id)).length;
            const rule = one ? (min ? 'Choose 1' : 'Choose up to 1') : min && max < Infinity ? `Choose ${min} to ${max}` : min ? `Choose at least ${min}` : max < Infinity ? `Choose up to ${max}` : 'Optional';
            return {
                id: g.id,
                label: g.label,
                rule,
                ruleCls: `bb-rule${count < min ? ' bb-rule--open' : ''}`,
                options: toList(g.options).map((o) => {
                    const on = this._picked.includes(o.id);
                    const clash = this._clash(o, byId);
                    const needs = toList(o.requires).filter((id) => !this._picked.includes(id));
                    const full = !on && !one && count >= max;
                    const blocked = !on && (clash !== undefined || full);
                    const note = clash !== undefined ? `Not available with ${name(clash)}` : needs.length ? `${on ? 'Needs' : 'Adds'} ${needs.map(name).join(', ')}` : full ? 'Limit reached' : '';
                    const price = toNumber(o.price, 0);
                    return {
                        ...o,
                        on,
                        blocked,
                        note,
                        group: g.id,
                        priceText: price ? `+${formatMoney(price, this.currencyCode)}` : 'Included',
                        cls: `bb-opt${on ? ' bb-opt--on' : ''}${blocked ? ' bb-opt--off' : ''}`
                    };
                })
            };
        });
    }
    get _total() {
        return this._all.filter((o) => this._picked.includes(o.id)).reduce((n, o) => n + toNumber(o.price, 0), toNumber(this.basePrice, 0));
    }
    get totalText() {
        return formatMoney(this._total, this.currencyCode);
    }
    get _problems() {
        const byId = this._byId;
        const chosen = this._all.filter((o) => this._picked.includes(o.id));
        const open = toList(this.groups).filter((g) => toList(g.options).filter((o) => this._picked.includes(o.id)).length < toNumber(g.min, 0)).map((g) => g.label);
        const needs = chosen.flatMap((o) => toList(o.requires).filter((id) => !this._picked.includes(id)).map((id) => (byId.has(id) ? byId.get(id).label : id)));
        const clash = chosen.some((o) => this._clash(o, byId) !== undefined);
        return { todo: [...new Set([...open, ...needs])], clash };
    }
    get statusText() {
        const { todo, clash } = this._problems;
        return clash ? 'Two choices do not work together' : todo.length ? `Still needed: ${todo.join(', ')}` : 'Configuration complete';
    }
    get statusClass() {
        const { todo, clash } = this._problems;
        return todo.length || clash ? 'bb-status' : 'bb-status bb-status--ok';
    }
    get rootClass() {
        return `si bb${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleToggle(event) {
        const { dataset } = event.currentTarget;
        const byId = this._byId;
        // dataset values are strings; work with the ids as they were given
        const g = toList(this.groups).find((x) => String(x.id) === dataset.group);
        const option = toList(g.options).find((o) => String(o.id) === dataset.id);
        const { id } = option;
        if (this._picked.includes(id)) {
            this._picked = this._picked.filter((x) => x !== id);
        } else {
            const one = toNumber(g.max, Infinity) === 1;
            const siblings = one ? toList(g.options).map((o) => o.id) : [];
            const next = [...this._picked.filter((x) => !siblings.includes(x)), id];
            // bring along what it needs, unless that would break another rule
            toList(option.requires).forEach((need) => {
                const home = toList(this.groups).find((x) => toList(x.options).some((o) => o.id === need));
                const used = home ? toList(home.options).filter((o) => next.includes(o.id)).length : 0;
                const needed = byId.get(need);
                if (needed && !next.includes(need) && used < toNumber(home.max, Infinity) && this._clash(needed, byId) === undefined) next.push(need);
            });
            this._picked = next;
        }
        const { todo, clash } = this._problems;
        this.dispatchEvent(new CustomEvent('configchange', { detail: { selection: [...this._picked], total: this._total, valid: !todo.length && !clash } }));
    }
}
