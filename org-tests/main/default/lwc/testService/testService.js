import { LightningElement, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import { withLog, pick } from 'c/testLog';
import cases from '@salesforce/apex/SilicaTestData.cases';
import messages from '@salesforce/apex/SilicaTestData.messages';
import addMessage from '@salesforce/apex/SilicaTestData.addMessage';

export default class TestService extends withLog(LightningElement) {
    @wire(cases) wired;
    caseId;
    @wire(messages, { caseId: '$caseId' }) wiredMessages;
    tab = 'open';
    draft = '';
    internal = false;
    sendState = '';
    priority = 'High';
    agree = false;
    email = '';
    dark = false;
    tall = false;
    lines = Array.from({ length: 80 }, (_, i) => i + 1);
    tabs = [{ label: 'Open', value: 'open', icon: '✉' }, { label: 'All', value: 'all', icon: '☰' }];
    priorities = [{ label: 'High', value: 'High' }, { label: 'Low', value: 'Low' }];
    columns = [
        { label: 'Case', fieldName: 'CaseNumber', sortable: true },
        { label: 'Subject', fieldName: 'Subject', sortable: true },
        { label: 'Account', fieldName: 'Account.Name', sortable: true },
        { label: 'Contact', fieldName: 'Contact.Name' },
        { label: 'Priority', fieldName: 'Priority', type: 'badge', variants: { High: 'error', Medium: 'warning' } },
        { label: 'Opened', fieldName: 'CreatedDate', type: 'date', sortable: true }
    ];
    phrases = ['Thank you for getting in touch. We are looking into it.', 'A technician will visit tomorrow.'];
    notices = [{ id: 'a', variant: 'warning', title: 'Phones are down', message: 'Use chat', actionLabel: 'Status page' }, { id: 'b', variant: 'info', title: 'New macros' }];
    segments = [{ id: 'kb', label: 'Knowledge', value: 31000 }, { id: 'case', label: 'Case', value: 52000 }];
    items = [{ id: 1, label: 'Call customer' }, { id: 2, label: 'Order part' }, { id: 3, label: 'Close case' }];

    get rows() {
        return pick(this.wired, (d) => d.filter((c) => this.tab === 'all' || c.Status !== 'Closed'));
    }
    get current() {
        return pick(this.wired).find((c) => c.Id === this.caseId);
    }
    get target() {
        return new Date(Date.parse(this.current.CreatedDate) + 48 * 3600000).toISOString();
    }
    get thread() {
        const c = this.current;
        const first = c ? [{ id: c.Id, author: c.SuppliedName, from: 'customer', channel: 'web', timestamp: c.CreatedDate, text: c.Description || c.Subject }] : [];
        return [...first, ...pick(this.wiredMessages)];
    }
    get faqs() {
        return pick(this.wired, (d) => d.slice(0, 3).map((c) => ({ id: c.Id, label: c.Subject, content: c.Description || 'No description' })));
    }
    get themeTone() {
        return this.dark ? 'dark' : 'light';
    }
    openTall() { this.tall = true; }
    closeTall() { this.tall = false; }
    onTab(e) { this.log(e); this.tab = e.detail.value; }
    onRow(e) { this.log(e); this.caseId = e.detail.row.Id; }
    onDraft(e) { this.draft = e.detail.value; }
    onInternal(e) { this.log(e); this.internal = e.detail.checked; }
    async onSend(e) {
        this.log(e);
        this.sendState = 'busy';
        await addMessage({ caseId: this.caseId, body: this.draft, internal: this.internal });
        this.draft = '';
        await refreshApex(this.wiredMessages);
        this.sendState = 'done';
    }
    onEmail(e) { this.log(e); this.email = e.detail.value; }
    onValidate() {
        const ok = [...this.template.querySelectorAll('c-silica-input')].reduce((all, i) => i.reportValidity() && all, true);
        this.log({ type: 'validated', detail: ok });
    }
    serverError() { this.template.querySelector('c-silica-input[data-t="email"]').setCustomValidity('Already used'); }
    onReorder(e) { this.log(e); this.items = e.detail.ids.map((id) => this.items.find((x) => x.id === id)); }
}
