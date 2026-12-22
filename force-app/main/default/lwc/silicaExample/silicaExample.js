import { LightningElement, api } from 'lwc';
import { art, scene, PRODUCTS, SHAPES, TIERS } from 'c/silicaDemoData';

/** Demo only: one live example, picked by its id in silicaCatalog. */
export default class SilicaExample extends LightningElement {
    @api name;
    @api tone = 'light';
    toastEffect = 'rise';

    modalOpen = false;
    term = '';
    step = 'details';
    quantity = 48;

    // { productCard: true } for name "product-card"
    get is() {
        return { [String(this.name).replace(/-(.)/g, (m, c) => c.toUpperCase())]: true };
    }

    priorities = [
        { label: 'Normal', value: 'normal' },
        { label: 'High', value: 'high' }
    ];
    delivery = [
        { value: 'standard', label: 'Standard', description: '3 to 5 working days', meta: 'Free' },
        { value: 'express', label: 'Express', description: 'Next working day', meta: '$24.00' }
    ];
    tabs = [
        { label: 'Home', value: 'home', icon: '⌂' },
        { label: 'Cases', value: 'cases', icon: '✉' },
        { label: 'Team', value: 'team', icon: '☺' }
    ];
    ranges = [
        { label: 'Day', value: 'day' },
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' }
    ];
    steps = [
        { label: 'Account', value: 'account' },
        { label: 'Details', value: 'details' },
        { label: 'Review', value: 'review' }
    ];
    facets = [
        {
            name: 'status',
            label: 'Status',
            options: [
                { label: 'Open', value: 'open', count: 12 },
                { label: 'Waiting', value: 'waiting', count: 5 },
                { label: 'Closed', value: 'closed', count: 41 }
            ]
        }
    ];
    facetValue = { status: ['open'] };
    columns = [
        { label: 'Account', fieldName: 'account', sortable: true },
        { label: 'Stage', fieldName: 'stage', type: 'badge', variants: { Won: 'success', Proposal: 'info' } },
        { label: 'Amount', fieldName: 'amount', type: 'currency', currencyCode: 'USD', sortable: true }
    ];
    rows = [
        { id: 1, account: 'Northlight', stage: 'Won', amount: 48200 },
        { id: 2, account: 'Fieldline', stage: 'Proposal', amount: 31750 },
        { id: 3, account: 'Paperworks', stage: 'Proposal', amount: 12400 }
    ];
    trend = [40, 38, 52, 49, 61, 58, 72];
    slides = [
        { id: 'a', eyebrow: 'Partner portal', heading: 'Everything your team needs', text: 'Guides, cases and orders in one place.', imageUrl: scene('#3b3f8f', '#e4572e', 'lamp') },
        { id: 'b', eyebrow: 'New', heading: 'Notebooks are back', imageUrl: scene('#5c2b45', '#d98ba4', 'notebook') }
    ];
    faqs = [
        { id: 'a', label: 'Who can open a case?', content: 'Anyone with a login to this site.' },
        { id: 'b', label: 'How fast do you reply?', content: 'Within one working day.' }
    ];
    product = PRODUCTS[0];
    images = [
        { url: art('#e0e4f5', SHAPES.headset('#4457c4')), alt: 'Headset in blue' },
        { url: art('#f3e6da', SHAPES.headset('#e4572e')), alt: 'Headset in orange' }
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
                { label: 'S', value: 's' },
                { label: 'M', value: 'm' },
                { label: 'L', value: 'l', disabled: true }
            ]
        }
    ];
    variant = { color: 'teal', size: 'm' };
    cartItem = { ...PRODUCTS[3], details: PRODUCTS[3].brand, quantity: 4 };
    lines = [
        { label: 'Subtotal', value: 210 },
        { label: 'Delivery', value: 9.5 }
    ];
    events = [
        { id: 1, label: 'Received', timestamp: '2027-03-01', status: 'done' },
        { id: 2, label: 'In progress', description: 'With the support team', status: 'current' },
        { id: 3, label: 'Resolved', status: 'upcoming' }
    ];

    get suggestions() {
        const t = this.term.toLowerCase();
        return PRODUCTS.filter((p) => t && p.name.toLowerCase().includes(t)).map((p) => ({
            id: p.id,
            label: p.name,
            sublabel: p.sku,
            imageUrl: p.imageUrl
        }));
    }
    handleTerm(event) {
        this.term = event.detail.term;
    }
    handleStep(event) {
        this.step = event.detail.value;
    }
    handleTier(event) {
        this.quantity = event.detail.quantity;
    }
    openModal() {
        this.modalOpen = true;
    }
    closeModal() {
        this.modalOpen = false;
    }
    showToast(event) {
        this.toastEffect = event.currentTarget.dataset.effect;
        this.template.querySelector('c-silica-toast').show({ variant: 'success', title: 'Saved', message: 'Your changes are live.' });
    }
    // one toast that changes, rather than two in a row
    saveToast() {
        const toast = this.template.querySelector('c-silica-toast');
        const id = toast.show({ variant: 'busy', title: 'Saving' });
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => toast.update(id, { variant: 'success', title: 'Saved', message: 'Your changes are live.' }), 1500);
    }
}
