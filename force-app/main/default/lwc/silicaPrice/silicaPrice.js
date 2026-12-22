import { LightningElement, api } from 'lwc';
import { formatMoney, toNumber } from 'c/silicaUtils';

/** A price, with an optional struck-through list price, saving and unit of measure. */
export default class SilicaPrice extends LightningElement {
    @api price;
    /** Shown struck through when it is higher than the price. */
    @api listPrice;
    @api currencyCode = 'USD';
    /** Unit of measure, e.g. "case". */
    @api unit;
    /** Small text above, e.g. "Your contract price". */
    @api label;
    /** Shown when there is no price, e.g. "Sign in to see prices". */
    @api emptyText = 'Price on request';
    @api showSavings = false;
    /** small | medium | large */
    @api size = 'medium';
    /** light | dark */
    @api tone = 'light';

    get rootClass() {
        const s = ['small', 'large'].includes(this.size) ? this.size : 'medium';
        return `si price price--${s}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get hasPrice() {
        return toNumber(this.price) !== undefined;
    }
    get priceText() {
        return formatMoney(this.price, this.currencyCode);
    }
    get isReduced() {
        return this.hasPrice && toNumber(this.listPrice, 0) > toNumber(this.price);
    }
    get listText() {
        return formatMoney(this.listPrice, this.currencyCode);
    }
    get savingText() {
        if (!this.showSavings || !this.isReduced) return '';
        const pct = Math.round((1 - toNumber(this.price) / toNumber(this.listPrice)) * 100);
        return pct > 0 ? `Save ${pct}%` : '';
    }
}
