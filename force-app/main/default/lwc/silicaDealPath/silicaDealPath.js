import { LightningElement, api } from 'lwc';
import { toList, toNumber } from 'c/silicaUtils';

/**
 * Sales path. Each stage lists what must be true before moving on, and time in stage shows
 * when a deal is stalling. Fires `criterionchange` { stage, id, done } and `advance`
 * { from, to }; you save the change and pass the new value back.
 */
export default class SilicaDealPath extends LightningElement {
    /** [{ value, label, criteria: [{ id, label, done }], typicalDays }] */
    @api stages = [];
    /** Current stage value. */
    @api value;
    @api daysInStage;
    /** Let people move on with open criteria. */
    @api allowSkip = false;
    /** light | dark */
    @api tone = 'light';

    _viewed;

    get _list() {
        return toList(this.stages);
    }
    get _at() {
        return Math.max(0, this._list.findIndex((s) => s.value === this.value));
    }
    get _open() {
        const i = this._list.findIndex((s) => s.value === this._viewed);
        return i < 0 ? this._at : i;
    }
    get steps() {
        return this._list.map((s, i) => {
            const c = toList(s.criteria);
            const state = i < this._at ? 'done' : i === this._at ? 'now' : 'next';
            return {
                ...s,
                current: i === this._at ? 'step' : null,
                open: i === this._open ? 'true' : 'false',
                style: `--_dp:${state === 'done' ? 1 : c.length ? c.filter((x) => x.done).length / c.length : 0}`,
                cls: `dp-step dp-step--${state}${i === this._open ? ' dp-step--open' : ''}`
            };
        });
    }
    get stage() {
        return this._list[this._open] || {};
    }
    get isCurrent() {
        return this._open === this._at;
    }
    get criteria() {
        return toList(this.stage.criteria);
    }
    get _missing() {
        return this.criteria.filter((c) => !c.done).length;
    }
    get readText() {
        if (!this.criteria.length) return 'No exit criteria for this stage.';
        return this._missing ? `${this._missing} of ${this.criteria.length} still open` : 'Ready to move on';
    }
    get stalled() {
        const typical = toNumber(this.stage.typicalDays);
        const days = toNumber(this.daysInStage);
        return this.isCurrent && typical && days > typical ? `${days} days in this stage; most deals take ${typical}` : '';
    }
    get nextStage() {
        return this.isCurrent ? this._list[this._at + 1] : undefined;
    }
    get nextText() {
        return `Move to ${this.nextStage.label}`;
    }
    get blocked() {
        return !this.allowSkip && this._missing > 0;
    }
    get rootClass() {
        return `si dp${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleView(event) {
        this._viewed = event.currentTarget.dataset.value;
    }
    handleCheck(event) {
        this.dispatchEvent(new CustomEvent('criterionchange', { detail: { stage: this.stage.value, id: event.target.value, done: event.target.checked } }));
    }
    handleAdvance() {
        const to = this.nextStage.value;
        this._viewed = undefined;
        this.dispatchEvent(new CustomEvent('advance', { detail: { from: this.value, to } }));
    }
}
