import { LightningElement, api } from 'lwc';
import { SilicaSurface, formatMoney, toList, toNumber } from 'c/silicaUtils';

/**
 * Order totals. lines: [{ label, value, type }] where value is an amount or text ("Free")
 * and type "discount" shows it in green. Totals come from your cart API; nothing is
 * calculated here. Fires `checkout`, `applypromo` { code } and `removepromo` { code }.
 */
export default class SilicaOrderSummary extends SilicaSurface(LightningElement) {
    @api heading = 'Order summary';
    @api lines = [];
    @api total;
    @api totalLabel = 'Total';
    @api currencyCode = 'USD';
    /** Codes already applied, shown as removable chips. */
    @api promoCodes = [];
    @api showPromo = false;
    @api promoError;
    /** Amount that earns free delivery; with `subtotal`, shows a progress bar. */
    @api freeDeliveryAt;
    @api subtotal;
    /** Leave empty to hide the button. */
    @api buttonLabel;
    @api buttonDisabled = false;
    /** Small print under the button. */
    @api note;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    get surfaceClass() {
        return `lg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get bodyClass() {
        return `si lg-content body${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rows() {
        return toList(this.lines).map((l, i) => ({
            key: `${i}-${l.label}`,
            label: l.label,
            value: typeof l.value === 'number' ? formatMoney(l.value, this.currencyCode) : l.value,
            cls: l.type === 'discount' ? 'amount good' : 'amount'
        }));
    }
    get totalText() {
        return formatMoney(this.total, this.currencyCode);
    }
    get codes() {
        return toList(this.promoCodes).map((code) => ({ code, removeLabel: `Remove code ${code}` }));
    }
    get hasGoal() {
        return toNumber(this.freeDeliveryAt, 0) > 0 && toNumber(this.subtotal) !== undefined;
    }
    get goalText() {
        const left = toNumber(this.freeDeliveryAt, 0) - toNumber(this.subtotal, 0);
        return left > 0
            ? `${formatMoney(left, this.currencyCode)} away from free delivery`
            : 'Your order ships free';
    }
    get goalStyle() {
        const pct = (toNumber(this.subtotal, 0) / toNumber(this.freeDeliveryAt, 1)) * 100;
        return `width:${Math.min(100, Math.max(0, pct)).toFixed(1)}%`;
    }
    get promoInvalid() {
        return this.promoError ? 'true' : undefined;
    }

    handleApply(event) {
        event.preventDefault();
        const input = this.template.querySelector('.promo-input');
        const code = input.value.trim();
        if (!code) return;
        this.dispatchEvent(new CustomEvent('applypromo', { detail: { code } }));
        input.value = '';
    }
    handleRemove(event) {
        this.dispatchEvent(new CustomEvent('removepromo', { detail: { code: event.currentTarget.dataset.code } }));
    }
    handleCheckout() {
        this.dispatchEvent(new CustomEvent('checkout'));
    }
}
