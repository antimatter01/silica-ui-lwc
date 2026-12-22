import { LightningElement, api } from 'lwc';
import { SHAPES } from 'c/silicaDemoData';

const options = (...names) => names.map((n) => ({ label: n[0].toUpperCase() + n.slice(1), value: n }));
const HOUR = 3600000;

/** A made-up product shot: the subject stays centred, so it survives any crop. */
const shot = (a, b, kind) =>
    `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="400" cy="235" r="185" fill="#fff" opacity=".13"/><path d="M0 410q200-46 400-12t400-20v122H0z" fill="#000" opacity=".16"/><g transform="translate(200 25)">${SHAPES[kind]('#fff')}</g></svg>`
    )}`;

// shared by every example, so one copy is enough
const PICTURES = [
    { id: 'a', heading: 'Arc lamp', text: 'Light you can aim.', alt: 'Desk lamp', imageUrl: shot('#3b3f8f', '#e4572e', 'lamp') },
    { id: 'b', heading: 'Field notebook', text: 'Lies flat, stays flat.', alt: 'Notebook', imageUrl: shot('#5c2b45', '#d98ba4', 'notebook') },
    { id: 'c', heading: 'Studio headset', text: 'Quiet on long calls.', alt: 'Headset', imageUrl: shot('#14505c', '#5fc0b0', 'headset') },
    { id: 'd', heading: 'Stoneware mug', text: 'Fired twice.', alt: 'Mug', imageUrl: shot('#6b3f1d', '#e9b872', 'mug') },
    { id: 'e', heading: 'Task chair', text: 'Holds you up.', alt: 'Chair', imageUrl: shot('#2c3350', '#8b9bd6', 'chair') }
];
const DATA = {
    pictures: PICTURES,
    photo: PICTURES[0].imageUrl,
    letterings: options('vapor', 'mesh', 'ribbon', 'sand'),
    reveals: options('anneal', 'pour', 'facet', 'rise'),
    hovers: options('thaw', 'tilt', 'sheen', 'magnet'),
    scenes: options('lattice', 'dunes', 'caustics'),
    finishes: options('aurora', 'obsidian', 'frost', 'sandstone'),
    words: ['Frosted', 'Refracted', 'Annealed', 'Polished', 'Cut', 'Poured'],
    priorities: [
        { id: 1, label: 'Renew Northlight', sublabel: 'Closes Friday', meta: '$48K' },
        { id: 2, label: 'Call Fieldline', sublabel: 'Waiting on pricing', meta: '$31K' },
        { id: 3, label: 'Send Paperworks quote', sublabel: 'Draft ready', meta: '$12K' }
    ],
    phrases: [
        'Thank you for getting in touch. I have looked at your order and a replacement is on its way.',
        'Thanks for your patience while we look into this.',
        'Please let me know if there is anything else I can help with.',
        'Your refund has been approved and should arrive within five working days.'
    ],
    notices: [
        { id: 'm', variant: 'warning', title: 'Maintenance on Saturday.', message: 'Orders pause from 22:00 to 23:00.', actionLabel: 'See details' },
        { id: 'r', variant: 'info', title: 'New price list.', message: 'Contract prices change on 1 April.', actionLabel: 'Review' },
        { id: 's', variant: 'success', title: 'Import finished.', message: '1,204 contacts were added.' }
    ],
    segments: [
        { id: 'sys', label: 'Instructions', value: 14000 },
        { id: 'rec', label: 'Case records', value: 38000 },
        { id: 'kb', label: 'Knowledge', value: 31000 },
        { id: 'chat', label: 'Conversation', value: 22000 }
    ],
    flowOptions: ['Billing | Invoices, refunds and payments | billing', 'Delivery | Track or change a shipment | delivery', 'Something else | Tell us more | other'],
    flowSteps: ['About you', 'Your request', 'Review'],
    slaStart: new Date(Date.now() - 3 * HOUR).toISOString(),
    slaTarget: new Date(Date.now() + 2.4 * HOUR).toISOString(),
    slaPast: new Date(Date.now() - 0.4 * HOUR).toISOString(),
    thread: [
        { id: '1', author: 'Asha Rao', from: 'customer', channel: 'email', timestamp: '2027-03-04T09:12:00', text: 'The lamp arrived with a cracked base. Can you replace it?' },
        { id: '2', author: 'Priya, Support', internal: true, timestamp: '2027-03-04T09:30:00', text: 'Second report from this batch. Flagged to quality.' },
        { id: '3', author: 'Priya, Support', from: 'agent', channel: 'email', timestamp: '2027-03-04T09:41:00', text: 'Sorry about that. A new one ships today.' }
    ],
    levels: [
        { upTo: 10, label: 'No approval needed' },
        { upTo: 25, label: 'Needs your manager' },
        { upTo: 40, label: 'Needs the deal desk' },
        { upTo: 50, label: 'Needs the finance director' }
    ],
    bundle: ['std', 'mail'],
    groups: [
        { id: 'plan', label: 'Support plan', min: 1, max: 1, options: [
            { id: 'std', label: 'Standard', description: 'Weekdays, 9 to 5', price: 0 },
            { id: 'prem', label: 'Premium', description: 'Every day, all hours', price: 900 }
        ] },
        { id: 'chan', label: 'Channels', min: 1, max: 3, options: [
            { id: 'mail', label: 'Email', price: 0 },
            { id: 'chat', label: 'Chat', price: 240 },
            { id: 'voice', label: 'Voice', description: 'Includes 2,000 minutes', price: 480, requires: ['prem'], excludes: ['std'] }
        ] },
        { id: 'extra', label: 'Extras', options: [
            { id: 'bot', label: 'Chat assistant', price: 300, requires: ['chat'] },
            { id: 'data', label: 'Reporting pack', price: 180 }
        ] }
    ],
    readings: [
        { id: 'hr', label: 'Heart rate', value: 72, unit: 'bpm', low: 60, high: 100, history: [78, 75, 74, 76, 71, 72] },
        { id: 'sys', label: 'Systolic pressure', value: 138, unit: 'mmHg', low: 90, high: 120, history: [122, 126, 129, 131, 135, 138] },
        { id: 'o2', label: 'Oxygen saturation', value: 97, unit: '%', low: 95, high: 100, history: [96, 97, 97, 98, 97, 97] }
    ],
    terms: [
        { id: 't1', label: 'Autumn', courses: [
            { id: 'm1', code: 'MATH 101', name: 'Calculus I', credits: 4, status: 'done' },
            { id: 'c1', code: 'COMP 110', name: 'Programming', credits: 3, status: 'done' }
        ] },
        { id: 't2', label: 'Spring', courses: [
            { id: 'm2', code: 'MATH 102', name: 'Calculus II', credits: 4, status: 'active', requires: ['m1'] },
            { id: 'c2', code: 'COMP 210', name: 'Data structures', credits: 3, status: 'risk', requires: ['c1'] }
        ] },
        { id: 't3', label: 'Next autumn', courses: [
            { id: 's1', code: 'STAT 220', name: 'Probability', credits: 4, requires: ['m2'] },
            { id: 'c3', code: 'COMP 330', name: 'Algorithms', credits: 3, requires: ['c2', 'm2'] }
        ] },
        { id: 't4', label: 'Next spring', courses: [{ id: 'c4', code: 'COMP 440', name: 'Machine learning', credits: 3, requires: ['c3', 's1'] }] }
    ],
    flights: [
        { id: 'f1', label: 'Homepage takeover', channel: 'Web', start: '2027-03-01', end: '2027-03-14', booked: 2000000, delivered: 2010000 },
        { id: 'f2', label: 'Evening spots', channel: 'Streaming', start: '2027-03-08', end: '2027-04-04', booked: 1200000, delivered: 410000 },
        { id: 'f3', label: 'Podcast reads', channel: 'Audio', start: '2027-03-15', end: '2027-04-11', booked: 300000, delivered: 88000 },
        { id: 'f4', label: 'Finale sponsorship', channel: 'Broadcast', start: '2027-04-05', end: '2027-04-18', booked: 900000, delivered: 0 }
    ]
};

/** Demo only: live examples for the effects, Screen Flow and industry components. */
export default class SilicaExampleMore extends LightningElement {
    @api name;
    @api tone = 'light';

    lettering = 'vapor';
    reveal = 'anneal';
    hover = 'thaw';
    scene = 'dunes';
    finish = 'aurora';
    saveState = '';
    flowStep = 2;
    stageNow = 'proposal';
    stages = [
        { value: 'qualify', label: 'Qualify', criteria: [{ id: 'q1', label: 'Budget confirmed', done: true }] },
        { value: 'proposal', label: 'Proposal', typicalDays: 12, criteria: [
            { id: 'p1', label: 'Decision maker met', done: true },
            { id: 'p2', label: 'Quote sent', done: true },
            { id: 'p3', label: 'Security review passed', done: false }
        ] },
        { value: 'negotiate', label: 'Negotiate', criteria: [{ id: 'n1', label: 'Terms agreed', done: false }] },
        { value: 'close', label: 'Close', criteria: [] }
    ];
    doses = [
        { id: 'd1', time: '08:00', name: 'Medicine A', amount: '1 tablet', note: 'With food', taken: true },
        { id: 'd2', time: '08:00', name: 'Medicine B', amount: '5 ml', taken: false },
        { id: 'd3', time: '13:00', name: 'Medicine A', amount: '1 tablet', taken: false },
        { id: 'd4', time: '21:00', name: 'Medicine C', amount: '1 capsule', taken: false }
    ];
    _timers = [];

    get pictures() {
        return DATA.pictures;
    }
    get photo() {
        return DATA.photo;
    }
    get letterings() {
        return DATA.letterings;
    }
    get reveals() {
        return DATA.reveals;
    }
    get hovers() {
        return DATA.hovers;
    }
    get scenes() {
        return DATA.scenes;
    }
    get finishes() {
        return DATA.finishes;
    }
    get words() {
        return DATA.words;
    }
    get priorities() {
        return DATA.priorities;
    }
    get phrases() {
        return DATA.phrases;
    }
    get notices() {
        return DATA.notices;
    }
    get segments() {
        return DATA.segments;
    }
    get flowOptions() {
        return DATA.flowOptions;
    }
    get flowSteps() {
        return DATA.flowSteps;
    }
    get slaStart() {
        return DATA.slaStart;
    }
    get slaTarget() {
        return DATA.slaTarget;
    }
    get slaPast() {
        return DATA.slaPast;
    }
    get thread() {
        return DATA.thread;
    }
    get levels() {
        return DATA.levels;
    }
    get bundle() {
        return DATA.bundle;
    }
    get groups() {
        return DATA.groups;
    }
    get readings() {
        return DATA.readings;
    }
    get terms() {
        return DATA.terms;
    }
    get flights() {
        return DATA.flights;
    }
    get rootClass() {
        return `si${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    // { keyReveal: true } for name "key-reveal"
    get is() {
        return { [String(this.name).replace(/-(.)/g, (m, c) => c.toUpperCase())]: true };
    }
    get flowActions() {
        return [this.flowStep > 1 && 'BACK', this.flowStep < 3 ? 'NEXT' : 'FINISH'].filter(Boolean);
    }
    connectedCallback() {
        this.template.addEventListener('lightning__flownavigation', this._moveFlow);
    }
    disconnectedCallback() {
        this.template.removeEventListener('lightning__flownavigation', this._moveFlow);
        this._timers.forEach((t) => clearTimeout(t));
    }
    _moveFlow = (event) => {
        event.stopPropagation();
        this.flowStep = { NEXT: this.flowStep + 1, BACK: this.flowStep - 1 }[event.detail.navigationTarget] || 1;
    };
    _later(fn, ms) {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timers.push(setTimeout(fn, ms));
    }

    setLettering(event) {
        this.lettering = event.detail.value;
    }
    setReveal(event) {
        this.reveal = event.detail.value;
        this.playReveal();
    }
    playReveal() {
        this.template.querySelector('c-silica-reveal').play();
    }
    setHover(event) {
        this.hover = event.detail.value;
    }
    setScene(event) {
        this.scene = event.detail.value;
    }
    setFinish(event) {
        this.finish = event.detail.value;
    }
    save() {
        if (this.saveState) return;
        this.saveState = 'busy';
        this._later(() => {
            this.saveState = 'done';
        }, 1400);
        this._later(() => {
            this.saveState = '';
        }, 3200);
    }
    resetHold(event) {
        const button = event.target;
        this._later(() => button.reset(), 1800);
    }
    tickCriterion(event) {
        const { stage, id, done } = event.detail;
        this.stages = this.stages.map((s) => (s.value === stage ? { ...s, criteria: s.criteria.map((c) => (c.id === id ? { ...c, done } : c)) } : s));
    }
    advance(event) {
        this.stageNow = event.detail.to;
    }
    takeDose(event) {
        const { id, taken } = event.detail;
        this.doses = this.doses.map((d) => (d.id === id ? { ...d, taken } : d));
    }
}
