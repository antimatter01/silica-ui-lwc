import { LightningElement, api } from 'lwc';
import { formatWhen, toNumber } from 'c/silicaUtils';

const TEXT = {
    __proto__: null,
    'in-stock': 'In stock',
    low: 'Low stock',
    out: 'Out of stock',
    backorder: 'On backorder'
};

/** Availability. Pass `status`, or `quantity` and let it work the status out. */
export default class SilicaStockStatus extends LightningElement {
    /** in-stock | low | out | backorder */
    @api status;
    @api quantity;
    /** At or below this quantity counts as low. */
    @api lowThreshold = 10;
    /** Restock date (YYYY-MM-DD), shown for out-of-stock and backorder. */
    @api availableDate;
    /** Replaces the default wording. */
    @api message;
    /** Full meter level; shows a small bar when set together with quantity. */
    @api capacity;
    /** light | dark */
    @api tone = 'light';

    get state() {
        if (TEXT[this.status]) return this.status;
        const q = toNumber(this.quantity);
        if (q === undefined) return 'in-stock';
        if (q <= 0) return 'out';
        return q <= toNumber(this.lowThreshold, 10) ? 'low' : 'in-stock';
    }
    get rootClass() {
        return `si stock stock--${this.state}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get text() {
        if (this.message) return this.message;
        const q = toNumber(this.quantity);
        if (this.state === 'low' && q > 0) return `Only ${q.toLocaleString()} left`;
        if (this.state === 'in-stock' && q > 0) return `${q.toLocaleString()} in stock`;
        return TEXT[this.state];
    }
    get dateText() {
        const waiting = this.state === 'out' || this.state === 'backorder';
        return waiting && this.availableDate ? `Expected ${formatWhen(this.availableDate)}` : '';
    }
    get hasMeter() {
        return toNumber(this.capacity, 0) > 0 && toNumber(this.quantity) !== undefined;
    }
    get meterStyle() {
        const pct = (toNumber(this.quantity, 0) / toNumber(this.capacity, 1)) * 100;
        return `width:${Math.min(100, Math.max(0, pct)).toFixed(1)}%`;
    }
}
