import { LightningElement, api, track } from 'lwc';

/** A parent that changes its tracked rows in place, as many real pages do. */
export default class StressParent extends LightningElement {
    columns = [{ label: 'N', fieldName: 'n' }];
    @track rows = [
        { id: 1, n: 'b' },
        { id: 2, n: 'a' }
    ];
    @api add(row) {
        this.rows.push(row);
    }
    @api rename(i, n) {
        this.rows[i].n = n;
    }
}
