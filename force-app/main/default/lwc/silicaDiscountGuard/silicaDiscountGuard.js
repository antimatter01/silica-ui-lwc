import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { formatMoney, toList, toNumber } from 'c/silicaUtils';

/**
 * Shows, before a quote is sent, what a discount does to margin and whose approval it needs.
 * Fires `discountchange` { discount, net, approver }. It informs; enforce limits in your
 * approval process.
 */
export default class SilicaDiscountGuard extends LightningElement {
    @api label = 'Discount';
    @api listPrice = 0;
    /** Leave out to hide margin from people who should not see it. */
    @api cost;
    @api currencyCode = 'USD';
    @api max = 50;
    /** [{ upTo: 10, label: 'No approval needed' }, { upTo: 25, label: 'Manager' }] in rising order */
    @api levels = [];
    /** light | dark */
    @api tone = 'light';

    _value = 0;

    /** Discount in percent. */
    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = toNumber(v, 0);
    }
    get _max() {
        return clamp(toNumber(this.max, 50), 1, 100);
    }
    get zones() {
        let from = 0;
        return toList(this.levels).map((l, i) => {
            const to = Math.min(this._max, toNumber(l.upTo, this._max));
            const zone = { key: i, label: l.label, on: this._level === i, style: `width:${((Math.max(0, to - from) / this._max) * 100).toFixed(2)}%`, cls: `dg-zone dg-zone--${Math.min(i, 3)}${this._level === i ? ' dg-zone--on' : ''}` };
            from = Math.max(from, to);
            return zone;
        });
    }
    get _level() {
        const list = toList(this.levels);
        const i = list.findIndex((l) => this._value <= toNumber(l.upTo, this._max));
        return i < 0 ? list.length - 1 : i;
    }
    get approver() {
        return (toList(this.levels)[this._level] || {}).label || '';
    }
    get _net() {
        return Math.round(toNumber(this.listPrice, 0) * (100 - this._value)) / 100;
    }
    get netText() {
        return formatMoney(this._net, this.currencyCode);
    }
    get valueText() {
        return `${this._value.toLocaleString(undefined, { maximumFractionDigits: 1 })}%`;
    }
    get hasMargin() {
        return toNumber(this.cost) !== undefined;
    }
    get marginText() {
        const m = this._net > 0 ? (this._net - toNumber(this.cost)) / this._net : -1;
        return this._net > 0 ? m.toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 0 }) : 'None';
    }
    get marginClass() {
        return this._net < toNumber(this.cost, -Infinity) ? 'dg-fig dg-fig--bad' : 'dg-fig';
    }
    get rootClass() {
        return `si dg dg--${Math.min(Math.max(0, this._level), 3)}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleInput(event) {
        this._value = Number(event.target.value);
        this.dispatchEvent(new CustomEvent('discountchange', { detail: { discount: this._value, net: this._net, approver: this.approver } }));
    }
}
