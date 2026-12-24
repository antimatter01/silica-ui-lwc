import LightningModal from 'lightning/modal';

/** Silica controls inside Salesforce's own dialog. */
export default class TestDialog extends LightningModal {
    value = '';
    look = 'a';
    looks = [{ label: 'One', value: 'a' }, { label: 'Two', value: 'b' }];
    onName(e) { this.value = e.detail.value; }
    onLook(e) { this.look = e.detail.value; }
    ok() { this.close(`${this.value}|${this.look}`); }
}
