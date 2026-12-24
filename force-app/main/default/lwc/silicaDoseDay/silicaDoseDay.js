import { LightningElement, api } from 'lwc';
import { toList } from 'c/silicaUtils';

// '08:00', or a Salesforce Time field: '08:00:00.000Z' from a record, milliseconds from Apex
const minutes = (t) => {
    if (typeof t === 'number') return Math.floor(t / 60000);
    const m = /^(\d{1,2}):(\d{2})(?::\d{2}(?:\.\d+)?)?Z?$/.exec(String(t || ''));
    return m ? Number(m[1]) * 60 + Number(m[2]) : 0;
};
const nowTime = () => {
    const d = new Date();
    return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
};

/**
 * Today's medication for a patient or caregiver. Fires `dosechange` { id, taken }. It shows
 * the schedule you pass and never works out or suggests a dose.
 */
export default class SilicaDoseDay extends LightningElement {
    @api label = "Today's medication";
    /** [{ id, time: '08:00' or a Time field, name, amount, note, taken }] */
    @api doses = [];
    /** Current time as HH:MM; defaults to the device clock. */
    @api now;
    @api readOnly = false;
    /** light | dark */
    @api tone = 'light';

    get slots() {
        const at = minutes(this.now || nowTime());
        const groups = new Map();
        [...toList(this.doses)]
            .sort((a, b) => minutes(a.time) - minutes(b.time))
            .forEach((d) => {
                const due = minutes(d.time);
                const state = d.taken ? 'taken' : due + 60 < at ? 'missed' : due <= at + 30 ? 'due' : 'later';
                const row = { ...d, state, word: { taken: 'Taken', missed: 'Not marked', due: 'Due now', later: 'Later' }[state], pressed: d.taken ? 'true' : 'false', cls: `dd-dose dd-dose--${state}` };
                if (!groups.has(due)) groups.set(due, []);
                groups.get(due).push(row);
            });
        return [...groups].map(([time, doses]) => ({ time, doses, text: this._clock(time) }));
    }
    _clock(m) {
        return new Date(2000, 0, 1, Math.floor(m / 60), m % 60).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
    }
    get summary() {
        const all = toList(this.doses);
        return `${all.filter((d) => d.taken).length} of ${all.length} taken`;
    }
    get rootClass() {
        return `si dd${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleToggle(event) {
        const { id } = event.currentTarget.dataset;
        const dose = toList(this.doses).find((d) => String(d.id) === id);
        this.dispatchEvent(new CustomEvent('dosechange', { detail: { id: dose.id, taken: !dose.taken } }));
    }
}
