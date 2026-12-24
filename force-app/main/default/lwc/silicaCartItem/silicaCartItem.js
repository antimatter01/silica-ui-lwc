import { LightningElement, api } from 'lwc';
import { formatMoney, safeHref, toNumber } from 'c/silicaUtils';

/**
 * One cart line; put several in a c-silica-panel. item: { id, name, sku, details, imageUrl,
 * url, price, listPrice, currencyCode, unit, quantity, min, max, step, message }
 * Fires `quantitychange` { itemId, quantity } and `itemremove` { itemId }.
 */
export default class SilicaCartItem extends LightningElement {
    /** Read-only line, e.g. on an order confirmation. */
    @api readOnly = false;
    /** Dims the line and blocks input while the cart updates. */
    @api busy = false;
    /** light | dark */
    @api tone = 'light';

    _item = {};
    _quantity = 1;
    _badUrl;

    @api
    get item() {
        return this._item;
    }
    set item(v) {
        this._item = v || {};
        this._quantity = toNumber(this._item.quantity, 1);
    }

    get rootClass() {
        return `si line${this.tone === 'dark' ? ' si--dark' : ''}${this.busy ? ' line--busy' : ''}`;
    }
    get ariaBusy() {
        return this.busy ? 'true' : 'false';
    }
    get canRemove() {
        return !this.readOnly;
    }
    get hasImage() {
        return Boolean(this._item.imageUrl) && this._item.imageUrl !== this._badUrl;
    }
    handleNoImage() {
        this._badUrl = this._item.imageUrl;
    }
    get href() {
        return safeHref(this._item.url);
    }
    get quantity() {
        return this._quantity;
    }
    get total() {
        return formatMoney(toNumber(this._item.price, 0) * this._quantity, this._item.currencyCode);
    }
    get quantityLabel() {
        return `Quantity of ${this._item.name}`;
    }
    get removeLabel() {
        return `Remove ${this._item.name}`;
    }

    handleQuantity(event) {
        event.stopPropagation();
        this._quantity = event.detail.value;
        this.dispatchEvent(
            new CustomEvent('quantitychange', { detail: { itemId: this._item.id, quantity: this._quantity } })
        );
    }
    handleRemove() {
        this.dispatchEvent(new CustomEvent('itemremove', { detail: { itemId: this._item.id } }));
    }
}
