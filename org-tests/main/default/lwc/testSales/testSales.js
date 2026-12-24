import { LightningElement, wire } from 'lwc';
import { updateRecord } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';
import { withLog, pick } from 'c/testLog';
import deals from '@salesforce/apex/SilicaTestData.deals';
import TestDialog from 'c/testDialog';

const PATH = ['Prospecting', 'Qualification', 'Needs Analysis', 'Value Proposition', 'Negotiation/Review', 'Closed Won'];
export default class TestSales extends withLog(LightningElement) {
    @wire(deals) wired;
    dealId;
    discount = 5;
    done = {};
    columns = [
        { label: 'Deal', fieldName: 'Name', sortable: true },
        { label: 'Account', fieldName: 'Account.Name', sortable: true },
        { label: 'Stage', fieldName: 'StageName', type: 'badge', variants: { 'Closed Won': 'success' } },
        { label: 'Probability', fieldName: 'Probability', type: 'percent-fixed', sortable: true },
        { label: 'Close', fieldName: 'CloseDate', type: 'date', sortable: true },
        { label: 'Amount', fieldName: 'Amount', type: 'currency', sortable: true }
    ];
    levels = [{ upTo: 10, label: 'No approval' }, { upTo: 30, label: 'Manager' }];
    get rows() {
        return pick(this.wired);
    }
    get deal() {
        return this.rows.find((d) => d.Id === this.dealId);
    }
    sum(test) {
        return this.rows.filter(test).reduce((n, d) => n + (d.Amount || 0), 0);
    }
    get won() { return this.sum((d) => d.IsWon); }
    get commit() { return this.sum((d) => !d.IsClosed && d.Probability >= 75); }
    get best() { return this.sum((d) => !d.IsClosed && d.Probability >= 50 && d.Probability < 75); }
    get pipeline() { return this.sum((d) => !d.IsClosed && d.Probability < 50); }
    get stages() {
        return PATH.map((s) => ({ value: s, label: s, typicalDays: 10, criteria: [{ id: `${s}-1`, label: 'Decision maker met', done: Boolean(this.done[`${s}-1`]) }] }));
    }
    onRow(e) { this.log(e); this.dealId = e.detail.row.Id; }
    onCriterion(e) { this.log(e); this.done = { ...this.done, [e.detail.id]: e.detail.done }; }
    async onAdvance(e) {
        this.log(e);
        await updateRecord({ fields: { Id: this.dealId, StageName: e.detail.to } });
        await refreshApex(this.wired);
    }
    async openDialog() {
        const result = await TestDialog.open({ size: 'small' });
        this.log({ type: 'dialog', detail: result });
    }
}
