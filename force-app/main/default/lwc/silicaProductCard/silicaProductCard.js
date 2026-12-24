import { LightningElement, api } from 'lwc';
import { SilicaSurface, trackGlow, resetGlow, safeHref, toNumber } from 'c/silicaUtils';

/**
 * Product tile for grids and lists. product: { id, name, sku, imageUrl, imageAlt, url,
 * price, listPrice, currencyCode, unit, rating, reviewCount, badge, stock, min, max, step }
 * Fires `addtocart` { productId, quantity }, `productclick` { productId } (cancelable:
 * preventDefault() stops the link, for NavigationMixin) and `savetoggle` { productId, saved }.
 */
export default class SilicaProductCard extends SilicaSurface(LightningElement) {
    /** grid | list */
    @api layout = 'grid';
    @api buttonLabel = 'Add to cart';
    @api showQuantity = false;
    @api showSave = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _product = {};
    _quantity;
    _saved = false;
    _badUrl;

    @api
    get product() {
        return this._product;
    }
    set product(v) {
        const next = v || {};
        if (next.id !== this._product.id) this._quantity = undefined;
        this._product = next;
    }

    @api
    get saved() {
        return this._saved;
    }
    set saved(v) {
        this._saved = Boolean(v);
    }

    get surfaceClass() {
        const l = this.layout === 'list' ? 'list' : 'grid';
        return `lg card card--${l}${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get bodyClass() {
        return `si lg-content body${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get hasImage() {
        return Boolean(this._product.imageUrl) && this._product.imageUrl !== this._badUrl;
    }
    handleNoImage() {
        this._badUrl = this._product.imageUrl;
    }
    get href() {
        return safeHref(this._product.url);
    }
    get hasRating() {
        return toNumber(this._product.rating, 0) > 0;
    }
    get hasStock() {
        return toNumber(this._product.stock) !== undefined;
    }
    get soldOut() {
        return this.hasStock && Number(this._product.stock) <= 0;
    }
    get cannotAdd() {
        return this.soldOut || toNumber(this._product.price) === undefined;
    }
    get actionLabel() {
        return this.soldOut ? 'Out of stock' : this.buttonLabel;
    }
    get actionName() {
        return `${this.actionLabel}: ${this._product.name}`;
    }
    get quantity() {
        return this._quantity === undefined ? this._product.min || this._product.step || 1 : this._quantity;
    }
    get quantityLabel() {
        return `Quantity of ${this._product.name}`;
    }
    get canPickQuantity() {
        return this.showQuantity && !this.cannotAdd;
    }
    get savePressed() {
        return this._saved ? 'true' : 'false';
    }
    get saveName() {
        return `Save ${this._product.name}`;
    }
    get heartFill() {
        return this._saved ? 'currentColor' : 'none';
    }

    handleOpen(event) {
        const go = this.dispatchEvent(
            new CustomEvent('productclick', { detail: { productId: this._product.id }, cancelable: true })
        );
        if (!go) event.preventDefault();
    }
    handleQuantity(event) {
        event.stopPropagation();
        this._quantity = event.detail.value;
    }
    handleAdd() {
        this.dispatchEvent(
            new CustomEvent('addtocart', { detail: { productId: this._product.id, quantity: Number(this.quantity) } })
        );
    }
    handleSave() {
        this._saved = !this._saved;
        this.dispatchEvent(
            new CustomEvent('savetoggle', { detail: { productId: this._product.id, saved: this._saved } })
        );
    }
    handleMove(event) {
        trackGlow(event);
    }
    handleLeave(event) {
        resetGlow(event);
    }
}
