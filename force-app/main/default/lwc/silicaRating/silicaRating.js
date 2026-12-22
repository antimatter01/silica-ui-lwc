import { LightningElement, api } from 'lwc';
import { toNumber, uid } from 'c/silicaUtils';

/** Stars with fractional fill. With `editable`, fires `change` with detail { value }. */
export default class SilicaRating extends LightningElement {
    /** Number of reviews, shown after the stars. */
    @api count;
    @api max = 5;
    @api editable = false;
    @api label = 'Rating';
    /** light | dark */
    @api tone = 'light';

    _value = 0;
    _group = uid('rating');

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = toNumber(v, 0);
    }

    get rootClass() {
        return `si rating${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get outOf() {
        return Math.min(10, Math.max(1, Math.round(toNumber(this.max, 5))));
    }
    get stars() {
        return Array.from({ length: this.outOf }, (_, i) => {
            const fill = Math.min(1, Math.max(0, this._value - i));
            return {
                key: i + 1,
                style: `width:${Math.round(fill * 100)}%`,
                checked: Math.round(this._value) === i + 1,
                name: `${i + 1} ${i ? 'stars' : 'star'}`
            };
        });
    }
    get summary() {
        const reviews = this.hasCount ? `, ${this.count} reviews` : '';
        return `${this.label}: ${this._value} out of ${this.outOf}${reviews}`;
    }
    get hasCount() {
        return toNumber(this.count) !== undefined;
    }
    get countText() {
        return `(${toNumber(this.count).toLocaleString()})`;
    }

    handleChange(event) {
        this._value = Number(event.target.value);
        this.dispatchEvent(new CustomEvent('change', { detail: { value: this._value } }));
    }
}
