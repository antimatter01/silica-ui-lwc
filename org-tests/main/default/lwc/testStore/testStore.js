import { LightningElement, wire } from 'lwc';
import { withLog, pick } from 'c/testLog';
import products from '@salesforce/apex/SilicaTestData.products';

export default class TestStore extends withLog(LightningElement) {
    @wire(products) wired;
    term = '';
    filters = {};
    page = 1;
    layout = 'grid';
    cart = [];
    qty = 1;
    step = 'cart';
    ship = 'std';
    variant = {};
    open = false;
    errors = {};
    codes = [];
    layouts = [{ label: 'Grid', value: 'grid' }, { label: 'List', value: 'list' }];
    steps = [{ label: 'Cart', value: 'cart' }, { label: 'Delivery', value: 'delivery' }, { label: 'Review', value: 'review' }];
    ships = [{ value: 'std', label: 'Standard', meta: 'Free' }, { value: 'exp', label: 'Express', description: 'Next day', meta: '$24' }];
    attributes = [{ name: 'power', label: 'Power', options: [{ label: '10 kW', value: '10' }, { label: '60 kW', value: '60' }] }, { name: 'fuel', label: 'Fuel', options: [{ label: 'Diesel', value: 'd' }, { label: 'Propane', value: 'p' }] }];
    tiers = [{ min: 1, price: 5000 }, { min: 5, price: 4600 }, { min: 20, price: 4100 }];
    groups = [{ id: 'plan', label: 'Plan', min: 1, max: 1, options: [{ id: 'std', label: 'Standard', price: 0 }, { id: 'prem', label: 'Premium', price: 900 }] }, { id: 'ch', label: 'Channel', options: [{ id: 'voice', label: 'Voice', price: 480, requires: ['prem'] }] }];
    timeline = [{ id: 1, label: 'Placed', timestamp: '2026-12-01T09:12:00.000Z', status: 'done' }, { id: 2, label: 'Shipped', timestamp: '2026-12-03', status: 'current' }, { id: 3, label: 'Delivered', status: 'upcoming' }];

    get all() {
        return pick(this.wired);
    }
    get matches() {
        const t = this.term.toLowerCase();
        const f = this.filters.family;
        return this.all.filter((p) => (!t || `${p.name} ${p.sku}`.toLowerCase().includes(t)) && (!f || f.includes(p.family || 'None')));
    }
    get visible() {
        return this.matches.slice((this.page - 1) * 6, this.page * 6);
    }
    get total() {
        return this.matches.length;
    }
    get suggestions() {
        return this.matches.slice(0, 5).map((p) => ({ id: p.id, label: p.name, sublabel: p.sku }));
    }
    get facets() {
        const n = {};
        this.all.forEach((p) => {
            n[p.family || 'None'] = (n[p.family || 'None'] || 0) + 1;
        });
        return [{ name: 'family', label: 'Family', options: Object.keys(n).map((v) => ({ label: v, value: v, count: n[v] })) }];
    }
    // no picture, a dead link, and two good ones
    get images() {
        const dot = (c) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 9 9"><rect width="9" height="9" fill="${c}"/></svg>`)}`;
        return [undefined, '/resource/not_there.png', dot('teal'), dot('navy')].map((url, i) => ({ url, alt: `Picture ${i}` }));
    }
    get names() {
        return this.all.slice(0, 6).map((p) => p.name);
    }
    get slides() {
        return this.all.slice(0, 3).map((p) => ({ id: p.id, heading: p.name, text: p.sku, buttonLabel: 'View' }));
    }
    get lines() {
        return [{ label: 'Subtotal', value: this.sum }, { label: 'Delivery', value: 'Free' }];
    }
    get sum() {
        return this.cart.reduce((n, l) => n + l.price * l.quantity, 0);
    }
    get empty() {
        return !this.cart.length;
    }
    get price() {
        return this.tiers.reduce((p, t) => (this.qty >= t.min ? t.price : p), 5000);
    }
    onTerm(e) { this.log(e); this.term = e.detail.term; this.page = 1; }
    onSuggest(e) { this.log(e); this.term = e.detail.label; }
    onFacet(e) { this.log(e); this.filters = e.detail.selection; this.page = 1; }
    onPage(e) { this.log(e); this.page = e.detail.page; }
    onLayout(e) { this.log(e); this.layout = e.detail.value; }
    onQty(e) { this.log(e); this.qty = e.detail.value; }
    onTier(e) { this.log(e); this.qty = e.detail.quantity; }
    onVariant(e) { this.log(e); this.variant = e.detail.selection; }
    onStep(e) { this.log(e); this.step = e.detail.value; }
    onShip(e) { this.log(e); this.ship = e.detail.value; }
    onAdd(e) {
        this.log(e);
        const p = this.all.find((x) => x.id === e.detail.productId);
        this.cart = [...this.cart.filter((l) => l.id !== p.id), { ...p, quantity: e.detail.quantity }];
        this.template.querySelector('c-silica-toast').show({ variant: 'success', title: 'Added', message: p.name, actionLabel: 'Undo', duration: 0 });
    }
    onUndo(e) { this.log(e); this.cart = this.cart.slice(0, -1); }
    onLine(e) { this.log(e); this.cart = this.cart.map((l) => (l.id === e.detail.itemId ? { ...l, quantity: e.detail.quantity } : l)); }
    onRemove(e) { this.log(e); this.cart = this.cart.filter((l) => l.id !== e.detail.itemId); }
    onPromo(e) { this.log(e); this.codes = [e.detail.code]; }
    onQuick(e) {
        this.log(e);
        const errors = {};
        e.detail.items.forEach(({ sku, quantity }) => {
            const p = this.all.find((x) => x.sku === sku);
            if (p) this.cart = [...this.cart.filter((l) => l.id !== p.id), { ...p, quantity }];
            else errors[sku] = 'Not found';
        });
        this.errors = errors;
    }
    openModal() { this.open = true; }
    closeModal(e) { this.log(e); this.open = false; }
}
