import { LightningElement, api } from 'lwc';
import { SilicaSurface, toNumber } from 'c/silicaUtils';

let rowId = 0;
const blank = (sku = '', quantity = '1') => ({ key: ++rowId, sku, quantity });

/**
 * B2B quick order: type SKUs or paste two columns (SKU, quantity) from a spreadsheet.
 * Fires `quickorder` with detail { items: [{ sku, quantity }] }; repeated SKUs are merged.
 * After your lookup, set `errors` ({ sku: message }) for lines that failed, or call clear().
 */
export default class SilicaQuickOrder extends SilicaSurface(LightningElement) {
    @api heading = 'Quick order';
    @api helpText = 'Type SKUs, or paste two columns (SKU and quantity) from a spreadsheet.';
    @api buttonLabel = 'Add all to cart';
    /** { [sku]: message } */
    @api errors = {};
    @api maxRows = 50;
    @api busy = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _rows = [blank(), blank(), blank()];
    _note = '';

    /** Empties the form. */
    @api clear() {
        this._rows = [blank(), blank(), blank()];
        this._note = '';
    }

    get surfaceClass() {
        return `lg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get bodyClass() {
        return `si lg-content body${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get limit() {
        return Math.max(1, toNumber(this.maxRows, 50));
    }
    get rows() {
        const errors = this.errors || {};
        return this._rows.map((r, i) => {
            const sku = r.sku.trim();
            const badQuantity = sku && !(toNumber(r.quantity, 0) > 0);
            const error = badQuantity ? 'Enter a quantity above 0' : Object.prototype.hasOwnProperty.call(errors, sku) ? errors[sku] : '';
            return {
                ...r,
                error,
                invalid: error ? 'true' : undefined,
                skuLabel: `SKU, line ${i + 1}`,
                quantityLabel: `Quantity, line ${i + 1}`,
                removeLabel: `Remove line ${i + 1}`
            };
        });
    }
    get items() {
        const merged = new Map();
        this._rows.forEach((r) => {
            const sku = r.sku.trim();
            const q = toNumber(r.quantity, 0);
            if (sku && q > 0) merged.set(sku, (merged.get(sku) || 0) + q);
        });
        return Array.from(merged, ([sku, quantity]) => ({ sku, quantity }));
    }
    get hasBadLine() {
        return this._rows.some((r) => r.sku.trim() && !(toNumber(r.quantity, 0) > 0));
    }
    get cannotSubmit() {
        return this.busy || !this.items.length || this.hasBadLine;
    }
    get status() {
        if (this._note) return this._note;
        const n = this.items.length;
        return n ? `${n} ${n === 1 ? 'item' : 'items'} ready` : '';
    }
    get full() {
        return this._rows.length >= this.limit;
    }

    handleInput(event) {
        const { key, field } = event.target.dataset;
        const value = event.target.value;
        this._note = '';
        this._rows = this._rows.map((r) => (String(r.key) === key ? { ...r, [field]: value } : r));
        this._spare();
    }
    handlePaste(event) {
        const text = event.clipboardData ? event.clipboardData.getData('text') : '';
        const lines = text.split(/\r?\n/).filter((l) => l.trim());
        if (lines.length < 2 && !/\t/.test(text)) return; // a single SKU pastes normally
        event.preventDefault();
        const pasted = lines
            .map((l) => l.split(/[\t,;]/).map((c) => c.trim()))
            .filter((c) => c[0] && !/^(sku|product code|item)$/i.test(c[0]))
            .map((c) => blank(c[0], c[1] || '1'));
        const kept = this._rows.filter((r) => r.sku.trim());
        const room = Math.max(0, this.limit - kept.length);
        this._rows = [...kept, ...pasted.slice(0, room)];
        const missed = pasted.length - Math.min(room, pasted.length);
        this._note = missed
            ? `Pasted ${pasted.length - missed} lines. ${missed} left out: the limit is ${this.limit}.`
            : `Pasted ${pasted.length} lines`;
        this._spare();
    }
    // keeps one empty line at the end to type into
    _spare() {
        const last = this._rows[this._rows.length - 1];
        if ((!last || last.sku.trim()) && !this.full) this._rows = [...this._rows, blank()];
    }
    handleRemove(event) {
        const { key } = event.currentTarget.dataset;
        this._rows = this._rows.filter((r) => String(r.key) !== key);
        this._note = '';
        this._spare();
    }
    handleSubmit(event) {
        event.preventDefault();
        if (this.cannotSubmit) return;
        this.dispatchEvent(new CustomEvent('quickorder', { detail: { items: this.items } }));
    }
}
