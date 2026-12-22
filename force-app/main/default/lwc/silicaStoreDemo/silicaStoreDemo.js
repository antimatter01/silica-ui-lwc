import { LightningElement, api } from 'lwc';
import { formatMoney } from 'c/silicaUtils';
import { art, scene, COLORS, PRODUCTS, SHAPES, TIERS } from 'c/silicaDemoData';

const SHIPPING = { standard: 9.5, express: 24, pickup: 0 };
const FREE_DELIVERY_AT = 250;
const round = (n) => Math.round(n * 100) / 100;

/**
 * Demo only: full-page examples that wire the commerce and site components together.
 * The products, prices and orders are made up, and nothing is saved.
 */
export default class SilicaStoreDemo extends LightningElement {
    /** catalog | orders | site */
    @api page = 'catalog';
    @api tone = 'light';

    term = '';
    filters = {};
    selection = { color: 'teal', size: '750' };
    quantity = 24;
    cart = [
        { productId: 'p2', quantity: 48 },
        { productId: 'p1', quantity: 2 }
    ];
    codes = [];
    promoError = '';
    step = 'delivery';
    shipping = 'standard';
    payment = 'po';
    orderErrors = {};
    review = 4;

    steps = [
        { label: 'Cart', value: 'cart' },
        { label: 'Delivery', value: 'delivery' },
        { label: 'Payment', value: 'payment' },
        { label: 'Review', value: 'review' }
    ];
    tiers = TIERS;
    variants = [
        {
            name: 'color',
            label: 'Colour',
            options: [
                { label: 'Teal', value: 'teal', color: '#2f7f79' },
                { label: 'Rust', value: 'rust', color: '#c2512f' },
                { label: 'Ink', value: 'ink', color: '#2c3350' }
            ]
        },
        {
            name: 'size',
            label: 'Size',
            options: [
                { label: '500 ml', value: '500' },
                { label: '750 ml', value: '750' },
                { label: '1 litre', value: '1000', disabled: true }
            ]
        }
    ];
    paymentOptions = [
        { value: 'po', label: 'Purchase order', description: 'Net 30 on your account', badge: 'Default' },
        { value: 'card', label: 'Card ending 4242', description: 'Expires 08/29' }
    ];
    timeline = [
        { id: 1, label: 'Order placed', description: 'PO 88-1042', timestamp: '2027-03-01T09:12:00', status: 'done' },
        { id: 2, label: 'Approved', description: 'By your purchasing team', timestamp: '2027-03-01T11:40:00', status: 'done' },
        { id: 3, label: 'Packing', description: '2 of 3 boxes ready', timestamp: '2027-03-02', status: 'current' },
        { id: 4, label: 'Delivery', timestamp: '2027-03-05', status: 'upcoming' }
    ];
    slides = [
        { id: 's1', eyebrow: 'New season', heading: 'Kit out the whole office in one order', text: 'Lighting, seating and audio at your contract prices.', buttonLabel: 'Shop the range', imageUrl: scene('#3b3f8f', '#e4572e', 'lamp') },
        { id: 's2', eyebrow: 'Volume pricing', heading: 'Buy 144 bottles, save 18%', text: 'Price breaks apply in the cart. No code needed.', buttonLabel: 'See bottles', imageUrl: scene('#0e4f52', '#54b8a6', 'bottle') },
        { id: 's3', eyebrow: 'For partners', heading: 'Reorder last month in two clicks', text: 'Your saved lists are ready.', buttonLabel: 'Open lists', imageUrl: scene('#5c2b45', '#d98ba4', 'notebook') }
    ];
    faqs = [
        { id: 'a', label: 'Can I order against a purchase order?', content: 'Yes. Choose Purchase order at checkout and enter the number. Terms are net 30 for approved accounts.' },
        { id: 'b', label: 'How do volume prices work?', content: 'The unit price drops once a line reaches the next tier.\nMixed colours of one product count together.' },
        { id: 'c', label: 'What is the returns window?', content: 'You can return unused items within 30 days of delivery.' }
    ];
    openFaq = ['a'];
    spark = {
        orders: [12, 15, 14, 19, 18, 24, 27],
        spend: [40, 38, 52, 49, 61, 58, 72],
        returns: [9, 8, 8, 6, 7, 5, 4]
    };

    get isCatalog() {
        return this.page === 'catalog';
    }
    get isOrders() {
        return this.page === 'orders';
    }
    get isSite() {
        return this.page === 'site';
    }

    /* ---- catalog ---- */
    get matches() {
        const t = this.term.toLowerCase();
        return PRODUCTS.filter((x) => !t || `${x.name} ${x.sku} ${x.category}`.toLowerCase().includes(t));
    }
    get suggestions() {
        return this.matches.slice(0, 5).map((x) => ({ id: x.id, label: x.name, sublabel: x.sku, imageUrl: x.imageUrl }));
    }
    get products() {
        const f = this.filters;
        return this.matches.filter(
            (x) =>
                (!f.category || f.category.includes(x.category)) &&
                (!f.brand || f.brand.includes(x.brand)) &&
                (!f.stock || x.stock > 0)
        );
    }
    get noProducts() {
        return !this.products.length;
    }
    get facets() {
        const count = (key) => {
            const n = {};
            this.matches.forEach((x) => {
                n[x[key]] = (n[x[key]] || 0) + 1;
            });
            return Object.keys(n).sort().map((v) => ({ label: v, value: v, count: n[v] }));
        };
        return [
            { name: 'category', label: 'Category', options: count('category') },
            { name: 'brand', label: 'Brand', options: count('brand') },
            { name: 'stock', label: 'Availability', options: [{ label: 'In stock', value: 'yes', count: this.matches.filter((x) => x.stock > 0).length }] }
        ];
    }
    get bottleImages() {
        const [c, bg] = COLORS[this.selection.color] || COLORS.teal;
        const name = `Steel bottle, ${this.selection.color}`;
        return [
            { url: art(bg, SHAPES.bottle(c)), alt: `${name}, front` },
            { url: art(c, SHAPES.bottle(bg)), alt: `${name}, reversed` },
            { url: art(bg, `<g transform="translate(-200 -200) scale(2)">${SHAPES.bottle(c)}</g>`), alt: `${name}, close up` }
        ];
    }
    priceFor(productId, quantity) {
        const product = PRODUCTS.find((x) => x.id === productId);
        return productId === 'p2' ? TIERS.reduce((price, t) => (quantity >= t.min ? t.price : price), product.price) : product.price;
    }
    get bottlePrice() {
        return this.priceFor('p2', this.quantity);
    }
    get addLabel() {
        return `Add ${this.quantity} to cart, ${formatMoney(this.bottlePrice * this.quantity, 'USD')}`;
    }

    handleTerm(event) {
        this.term = event.detail.term;
    }
    handleSuggestion(event) {
        this.term = event.detail.label;
    }
    handleFilter(event) {
        this.filters = event.detail.selection;
    }
    handleVariant(event) {
        this.selection = event.detail.selection;
    }
    handleQuantity(event) {
        this.quantity = event.detail.value;
    }
    handleTier(event) {
        this.quantity = event.detail.quantity;
    }
    handleAdd(event) {
        this.add(event.detail.productId, event.detail.quantity);
    }
    handleAddBottle() {
        this.add('p2', this.quantity);
    }
    add(productId, quantity) {
        const line = this.cart.find((l) => l.productId === productId);
        this.cart = line
            ? this.cart.map((l) => (l === line ? { ...l, quantity: l.quantity + quantity } : l))
            : [...this.cart, { productId, quantity }];
        const { name } = PRODUCTS.find((x) => x.id === productId);
        this.toast({ variant: 'success', title: 'Added to cart', message: `${quantity} × ${name}` });
    }
    toast(options) {
        this.template.querySelector('c-silica-toast').show(options);
    }

    /* ---- orders ---- */
    get cartItems() {
        return this.cart.map((l) => {
            const x = PRODUCTS.find((q) => q.id === l.productId);
            const price = this.priceFor(l.productId, l.quantity);
            return {
                ...x,
                quantity: l.quantity,
                price,
                listPrice: x.listPrice || x.price,
                details: x.brand,
                message: x.stock < l.quantity ? `Only ${x.stock} available now` : ''
            };
        });
    }
    get cartEmpty() {
        return !this.cart.length;
    }
    get subtotal() {
        return round(this.cartItems.reduce((n, l) => n + l.price * l.quantity, 0));
    }
    get discount() {
        return this.codes.length ? round(this.subtotal * 0.1) : 0;
    }
    deliveryCost(method) {
        return method === 'standard' && this.subtotal >= FREE_DELIVERY_AT ? 0 : SHIPPING[method];
    }
    get delivery() {
        return this.deliveryCost(this.shipping);
    }
    get shippingOptions() {
        return [
            { value: 'standard', label: 'Standard', description: '3 to 5 working days' },
            { value: 'express', label: 'Express', description: 'Next working day' },
            { value: 'pickup', label: 'Collect', description: 'Leeds depot, from 2 pm' }
        ].map((o) => ({ ...o, meta: this.deliveryCost(o.value) ? formatMoney(this.deliveryCost(o.value), 'USD') : 'Free' }));
    }
    get lines() {
        const list = [{ label: 'Subtotal', value: this.subtotal }];
        if (this.discount) list.push({ label: 'Promo SPRING10', value: -this.discount, type: 'discount' });
        list.push({ label: 'Delivery', value: this.delivery || 'Free' });
        return list;
    }
    get total() {
        return round(this.subtotal - this.discount + this.delivery);
    }
    get freeAt() {
        return FREE_DELIVERY_AT;
    }

    handleStep(event) {
        this.step = event.detail.value;
    }
    handleLine(event) {
        const { itemId, quantity } = event.detail;
        this.cart = this.cart.map((l) => (l.productId === itemId ? { ...l, quantity } : l));
    }
    handleRemove(event) {
        this.removed = this.cart.find((l) => l.productId === event.detail.itemId);
        this.cart = this.cart.filter((l) => l !== this.removed);
        this.toast({ title: 'Item removed', actionLabel: 'Undo', duration: 8000 });
    }
    handleUndo() {
        if (this.removed) this.cart = [...this.cart, this.removed];
        this.removed = undefined;
    }
    handleShipping(event) {
        this.shipping = event.detail.value;
    }
    handlePayment(event) {
        this.payment = event.detail.value;
    }
    handlePromo(event) {
        const ok = event.detail.code.toUpperCase() === 'SPRING10';
        this.promoError = ok ? '' : `"${event.detail.code}" isn't a valid code. Try SPRING10.`;
        if (ok) this.codes = ['SPRING10'];
    }
    handlePromoRemove() {
        this.codes = [];
    }
    handleCheckout() {
        const i = this.steps.findIndex((s) => s.value === this.step);
        if (i < this.steps.length - 1) this.step = this.steps[i + 1].value;
        else this.toast({ variant: 'success', title: 'Order placed', message: 'Demo only, nothing was sent.' });
    }
    handleQuickOrder(event) {
        const errors = {};
        event.detail.items.forEach(({ sku, quantity }) => {
            const x = PRODUCTS.find((q) => q.sku.toLowerCase() === sku.toLowerCase());
            if (!x) errors[sku] = 'We couldn\'t find this SKU';
            else if (!x.stock) errors[sku] = `${x.name} is out of stock`;
            else this.add(x.id, quantity);
        });
        this.orderErrors = errors;
        if (!Object.keys(errors).length) event.target.clear();
    }

    handleReview(event) {
        this.review = event.detail.value;
    }
    handleSlide(event) {
        const slide = this.slides.find((s) => s.id === event.detail.id);
        this.toast({ title: slide.buttonLabel, message: 'This would open the page.' });
    }
}
