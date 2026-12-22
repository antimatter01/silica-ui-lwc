import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { toNumber } from 'c/silicaUtils';

const two = (n) => String(n).padStart(2, '0');

/**
 * Counts down to a case milestone as sand running through glass. Fires `warn` and `breach`
 * once each. Times come from you, e.g. CaseMilestone.TargetDate; business hours are not
 * worked out here.
 */
export default class SilicaSlaTimer extends LightningElement {
    @api label = 'First response';
    /** When the clock started and when it is due: ISO dates. */
    @api startedAt;
    @api targetAt;
    /** Set when met; the clock stops there. */
    @api completedAt;
    /** Share of time left at which it warns. */
    @api warnAt = 0.25;
    @api paused = false;
    /** light | dark */
    @api tone = 'light';

    now = Date.now();
    _clock;
    _said = {};

    connectedCallback() {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._clock = setInterval(() => {
            if (this.paused || this.completedAt) return;
            this.now = Date.now();
            this._announce();
        }, 1000);
    }
    disconnectedCallback() {
        clearInterval(this._clock);
    }
    _announce() {
        const s = this.state;
        if ((s === 'warn' || s === 'late') && !this._said[s]) {
            this._said[s] = true;
            this.dispatchEvent(new CustomEvent(s === 'warn' ? 'warn' : 'breach'));
        }
    }
    get _left() {
        const end = this.completedAt ? new Date(this.completedAt).getTime() : this.now;
        return new Date(this.targetAt).getTime() - end;
    }
    get share() {
        const total = new Date(this.targetAt).getTime() - new Date(this.startedAt).getTime();
        return total > 0 ? clamp(this._left / total) : 0;
    }
    get valid() {
        return Number.isFinite(this._left);
    }
    get state() {
        if (!this.valid) return 'none';
        if (this.completedAt) return this._left >= 0 ? 'met' : 'missed';
        if (this._left < 0) return 'late';
        return this.share <= toNumber(this.warnAt, 0.25) ? 'warn' : 'ok';
    }
    get time() {
        if (!this.valid) return '–';
        const s = Math.floor(Math.abs(this._left) / 1000);
        const d = Math.floor(s / 86400);
        const h = Math.floor((s % 86400) / 3600);
        const m = Math.floor((s % 3600) / 60);
        return d ? `${d}d ${h}h ${two(m)}m` : `${h}:${two(m)}:${two(s % 60)}`;
    }
    get status() {
        if (this.paused && !this.completedAt) return 'Paused';
        return { none: 'No target set', met: 'Met, with this to spare', missed: 'Met late, by', late: 'Overdue by', warn: 'Due soon', ok: 'Time left' }[this.state];
    }
    get rootClass() {
        return `si sla sla--${this.state}${this.paused ? ' sla--paused' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rootStyle() {
        return `--_sla:${this.share.toFixed(3)}`;
    }
}
