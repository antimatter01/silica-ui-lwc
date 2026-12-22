import { LightningElement, api } from 'lwc';
import { formatMoney, toList, toNumber } from 'c/silicaUtils';

/**
 * Volume pricing. tiers: [{ min, price }], in any order. Highlights the tier for
 * `quantity`. Fires `tierselect` with detail { quantity } when a tier is picked.
 */
export default class SilicaTierPricing extends LightningElement {
    @api tiers = [];
    @api quantity = 1;
    @api currencyCode = 'USD';
    @api label = 'Volume pricing';
    /** Unit of measure, e.g. "case". */
    @api unit;
    /** light | dark */
    @api tone = 'light';

    get rootClass() {
        return `si${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get sorted() {
        return toList(this.tiers)
            .map((t) => ({ min: toNumber(t.min, 1), price: toNumber(t.price, 0) }))
            .sort((a, b) => a.min - b.min);
    }
    get activeIndex() {
        const q = toNumber(this.quantity, 1);
        return this.sorted.reduce((found, t, i) => (q >= t.min ? i : found), -1);
    }
    get rows() {
        const list = this.sorted;
        const base = list.length ? list[0].price : 0;
        return list.map((t, i) => {
            const next = list[i + 1];
            const last = next ? next.min - 1 : undefined;
            const off = base > 0 ? Math.round((1 - t.price / base) * 100) : 0;
            const on = i === this.activeIndex;
            return {
                min: t.min,
                range: last === undefined ? `${t.min}+` : last > t.min ? `${t.min}–${last}` : `${t.min}`,
                price: formatMoney(t.price, this.currencyCode),
                off: off > 0 ? `−${off}%` : '',
                pressed: on ? 'true' : 'false',
                cls: `tier${on ? ' tier--on' : ''}`
            };
        });
    }
    get nudge() {
        const next = this.sorted[this.activeIndex + 1];
        if (!next) return '';
        const more = next.min - toNumber(this.quantity, 1);
        const each = this.unit ? `per ${this.unit}` : 'each';
        return `Add ${more} more to pay ${formatMoney(next.price, this.currencyCode)} ${each}`;
    }

    handleClick(event) {
        const quantity = Number(event.currentTarget.dataset.min);
        this.dispatchEvent(new CustomEvent('tierselect', { detail: { quantity } }));
    }
}
