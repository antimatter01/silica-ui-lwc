import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { formatMoney, toNumber } from 'c/silicaUtils';

const BANDS = [
    { key: 'closed', label: 'Closed' },
    { key: 'commit', label: 'Commit' },
    { key: 'best', label: 'Best case' },
    { key: 'pipeline', label: 'Pipeline' }
];

/**
 * One beam of light split by certainty. Each amount is what that category adds, not a
 * running total. Press a band to count up to it and see the gap to quota.
 */
export default class SilicaForecastPrism extends LightningElement {
    @api label = 'This quarter';
    @api quota = 0;
    @api closed = 0;
    @api commit = 0;
    @api best = 0;
    @api pipeline = 0;
    @api currencyCode = 'USD';
    /** light | dark */
    @api tone = 'light';

    through = 'commit';

    _money(n) {
        return formatMoney(n, this.currencyCode, Math.max(toNumber(this.quota, 0), n) >= 100000 ? { notation: 'compact', maximumFractionDigits: 1, minimumFractionDigits: 0 } : { maximumFractionDigits: 0, minimumFractionDigits: 0 });
    }
    _amount(key) {
        return Math.max(0, toNumber(this[key], 0));
    }
    get _scale() {
        return Math.max(1, toNumber(this.quota, 0), BANDS.reduce((n, b) => n + this._amount(b.key), 0));
    }
    get _limit() {
        return BANDS.findIndex((b) => b.key === this.through);
    }
    get bands() {
        return BANDS.map((b, i) => ({
            ...b,
            amount: this._money(this._amount(b.key)),
            pressed: i === this._limit ? 'true' : 'false',
            style: `width:${((this._amount(b.key) / this._scale) * 100).toFixed(2)}%`,
            cls: `fp-band fp-band--${b.key}${i > this._limit ? ' fp-band--off' : ''}`,
            rowCls: `fp-key${i <= this._limit ? ' fp-key--on' : ''}`,
            dot: `fp-dot fp-band--${b.key}`
        }));
    }
    get total() {
        return BANDS.slice(0, this._limit + 1).reduce((n, b) => n + this._amount(b.key), 0);
    }
    get totalText() {
        return this._money(this.total);
    }
    get quotaStyle() {
        return `left:${clamp((toNumber(this.quota, 0) / this._scale) * 100, 0, 100).toFixed(2)}%`;
    }
    get hasQuota() {
        return toNumber(this.quota, 0) > 0;
    }
    get gapText() {
        const q = toNumber(this.quota, 0);
        if (!q) return '';
        const gap = q - this.total;
        const pct = (this.total / q).toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 0 });
        return gap > 0 ? `${pct} of ${this._money(q)} quota, ${this._money(gap)} to go` : `${pct} of ${this._money(q)} quota, ${this._money(-gap)} above`;
    }
    get rootClass() {
        return `si fp${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handlePick(event) {
        this.through = event.currentTarget.dataset.key;
    }
}
