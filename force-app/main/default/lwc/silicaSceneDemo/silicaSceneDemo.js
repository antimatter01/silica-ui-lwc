import { LightningElement, api } from 'lwc';

const HOUR = 3600000;
const DATA = {
    layouts: [
        { label: 'Help site', value: 'welcome' },
        { label: 'Service desk', value: 'service' },
        { label: 'Sales', value: 'sales' },
        { label: 'Membership', value: 'member' }
    ],
    topics: [
        { id: 'track', label: 'Track an order' },
        { id: 'return', label: 'Return an item' },
        { id: 'invoice', label: 'Download an invoice' }
    ],
    cards: [
        { id: 'o', title: 'Orders', text: 'Track, change or return an order.', action: 'View orders' },
        { id: 'g', title: 'Guides', text: 'Set up and look after your products.', action: 'Read guides' },
        { id: 'c', title: 'Contact', text: 'Message us. We reply within a day.', action: 'Get in touch' }
    ],
    thread: [
        { id: '1', author: 'Asha Rao', from: 'customer', channel: 'email', timestamp: '2027-03-04T09:12:00', text: 'The lamp arrived with a cracked base. Can you replace it?' },
        { id: '2', author: 'Priya, Support', internal: true, timestamp: '2027-03-04T09:30:00', text: 'Second report from this batch. Flagged to quality.' }
    ],
    phrases: [
        'Thank you for getting in touch. A replacement is on its way.',
        'Please let me know if there is anything else I can help with.'
    ],
    stats: [
        { label: 'Pipeline', value: 570000, format: 'currency', change: 0.08, trend: [410, 440, 430, 490, 520, 570] },
        { label: 'Open deals', value: 42, format: 'number', change: 0.05, trend: [33, 36, 35, 39, 40, 42] },
        { label: 'Win rate', value: 0.31, format: 'percent', change: 0.03, trend: [26, 27, 29, 28, 30, 31] }
    ],
    slaStart: new Date(Date.now() - 3 * HOUR).toISOString(),
    slaTarget: new Date(Date.now() + 2.4 * HOUR).toISOString()
};

/** Demo only: working Silica components in whole layouts, on the page's scene. */
export default class SilicaSceneDemo extends LightningElement {
    @api tone = 'light';

    layout = 'welcome';
    topicNote = '';
    reply = '';
    sendState = '';
    frozen = false;
    codeOpen = false;
    _timers = [];

    layouts = DATA.layouts;
    topics = DATA.topics;
    cards = DATA.cards;
    thread = DATA.thread;
    phrases = DATA.phrases;
    stats = DATA.stats;
    slaStart = DATA.slaStart;
    slaTarget = DATA.slaTarget;

    disconnectedCallback() {
        this._timers.forEach((t) => clearTimeout(t));
    }

    get rootClass() {
        return `si root${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get is() {
        return { [this.layout]: true };
    }
    get noReply() {
        return !this.reply.trim();
    }
    get codeLabel() {
        return this.codeOpen ? 'Hide code' : 'Show code';
    }
    get codeExpanded() {
        return this.codeOpen ? 'true' : 'false';
    }
    get code() {
        return [
            '<c-silica-backdrop scene="lattice">',
            '    <c-silica-panel>',
            '        <c-silica-button label="Get in touch"></c-silica-button>',
            '    </c-silica-panel>',
            '</c-silica-backdrop>'
        ].join('\n');
    }

    setLayout(event) {
        this.layout = event.detail.value;
    }
    pickTopic(event) {
        const { label, term } = event.detail;
        const text = label || term;
        this.topicNote = text ? `You searched for “${text}”.` : '';
    }
    openCard(event) {
        this.topicNote = `You opened ${event.currentTarget.dataset.topic}.`;
    }
    setReply(event) {
        this.reply = event.detail.value;
    }
    send() {
        if (this.sendState) return;
        this.sendState = 'busy';
        this._later(() => {
            this.sendState = 'done';
        }, 1300);
        this._later(() => {
            this.sendState = '';
            this.reply = '';
        }, 2800);
    }
    setFrozen(event) {
        this.frozen = event.detail.checked;
    }
    toggleCode() {
        this.codeOpen = !this.codeOpen;
    }
    _later(fn, ms) {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timers.push(setTimeout(fn, ms));
    }
}
