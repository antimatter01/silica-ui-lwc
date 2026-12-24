import { LightningElement, wire } from 'lwc';
import { withLog, pick } from 'c/testLog';
import fixture from '@salesforce/apex/SilicaTestData.fixture';

const pic = (c) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 50"><rect width="80" height="50" fill="${c}"/><circle cx="40" cy="25" r="14" fill="#fff"/></svg>`)}`;
const DATA = JSON.stringify({
    readings: [{ id: 'hr', label: 'Heart rate', value: 72, unit: 'bpm', low: 60, high: 100, history: [78, 75, 72], takenAt: '2026-12-24T08:00:00.000Z' }, { id: 'bp', label: 'Systolic', value: 138, unit: 'mmHg', low: 90, high: 120, history: [] }, { id: 'none', label: 'Not taken', value: null, unit: '%', low: 95, high: 100 }],
    doses: [{ id: 'a0A000000000001', time: '08:00:00.000Z', name: 'Medicine A', amount: '1 tablet', taken: false }, { id: 'a0A000000000002', time: '21:00:00.000Z', name: 'Medicine B', amount: '5 ml', taken: true }, { id: 'a0A000000000003', time: 46800000, name: 'Medicine C', amount: '1 capsule', taken: false }],
    terms: [{ id: 't1', label: 'Autumn', courses: [{ id: 'm1', code: 'M1', name: 'Calculus', credits: 4, status: 'done' }] }, { id: 't2', label: 'Spring', courses: [{ id: 'm2', code: 'M2', name: 'Calculus II', credits: 4, status: 'active', requires: ['m1'] }, { id: 'm3', code: 'M3', name: 'Statistics', credits: 3, status: 'planned', requires: ['m2', 'gone'] }] }],
    flights: [{ id: 'f1', label: 'Homepage', channel: 'Web', start: '2026-12-01', end: '2026-12-31', booked: 100000, delivered: 74000 }, { id: 'f2', label: 'No dates yet', channel: 'Audio', booked: 5000 }],
    pictures: [{ id: 'a', heading: 'One', text: 'First', alt: 'one', imageUrl: pic('#3b3f8f') }, { id: 'b', heading: 'Two', text: 'Second', alt: 'two', imageUrl: pic('#14505c') }, { id: 'c', heading: 'Three', text: 'Third', alt: 'three', imageUrl: pic('#6b3f1d') }]
});
export default class TestIndustry extends withLog(LightningElement) {
    json = DATA;
    @wire(fixture, { json: '$json' }) wired;
    taken = {};
    get ready() { return Boolean(this.wired && this.wired.data); }
    get d() { return this.wired.data; }
    get doses() { return this.d.doses.map((x) => ({ ...x, taken: this.taken[x.id] === undefined ? x.taken : this.taken[x.id] })); }
    onDose(e) { this.log(e); this.taken = { ...this.taken, [e.detail.id]: e.detail.taken }; }
}
