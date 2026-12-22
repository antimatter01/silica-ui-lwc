import { LightningElement, api } from 'lwc';
import { extent, formatMoney, prefersReducedMotion, toList, toNumber } from 'c/silicaUtils';

const DURATION = 900;

/** A headline number that counts up, with an optional change and trend line. */
export default class SilicaStat extends LightningElement {
    @api label;
    /** number | currency | percent (0.42 shows as 42%) */
    @api format = 'number';
    @api currencyCode = 'USD';
    /** Shorten large numbers: 128,400 becomes 128K. */
    @api compact = false;
    /** Change as a fraction: 0.12 shows as +12%. */
    @api change;
    /** e.g. "vs last quarter" */
    @api changeLabel;
    /** Set when a fall is good news (returns, open cases). */
    @api lowerIsBetter = false;
    /** Numbers for the trend line. */
    @api trend = [];
    @api disableAnimation = false;
    /** light | dark */
    @api tone = 'light';

    _value;
    _shown = 0;
    _frame;
    _connected = false;

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = toNumber(v);
        if (this._connected) this._run();
    }

    connectedCallback() {
        this._connected = true;
        this._run();
    }
    disconnectedCallback() {
        this._connected = false;
        cancelAnimationFrame(this._frame);
    }

    _run() {
        cancelAnimationFrame(this._frame);
        const to = this._value === undefined ? 0 : this._value;
        const from = this._shown;
        // hidden tabs don't get animation frames, so show the final number at once
        if (this.disableAnimation || prefersReducedMotion() || document.hidden || from === to) {
            this._shown = to;
            return;
        }
        let start;
        const tick = (now) => {
            if (start === undefined) start = now;
            const t = Math.min(1, (now - start) / DURATION);
            this._shown = t === 1 ? to : from + (to - from) * (1 - Math.pow(1 - t, 3));
            // eslint-disable-next-line @lwc/lwc/no-async-operation
            if (t < 1) this._frame = requestAnimationFrame(tick);
        };
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._frame = requestAnimationFrame(tick);
    }

    _format(n) {
        const whole = Number.isInteger(this._value);
        const digits = this.compact ? {} : { maximumFractionDigits: whole ? 0 : 2 };
        const notation = this.compact ? { notation: 'compact', maximumFractionDigits: 1 } : {};
        if (this.format === 'currency') {
            return formatMoney(n, this.currencyCode, { minimumFractionDigits: 0, ...digits, ...notation });
        }
        if (this.format === 'percent') {
            return n.toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 1 });
        }
        return n.toLocaleString(undefined, { ...digits, ...notation });
    }

    get rootClass() {
        return `si${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get shown() {
        return this._value === undefined ? '–' : this._format(this._shown);
    }
    get finalText() {
        return this._value === undefined ? 'No data' : this._format(this._value);
    }
    get hasChange() {
        return toNumber(this.change) !== undefined;
    }
    get changeText() {
        const c = toNumber(this.change);
        const pct = Math.abs(c).toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 1 });
        return c > 0 ? `+${pct}` : c < 0 ? `−${pct}` : pct;
    }
    get changeClass() {
        const c = toNumber(this.change, 0) * (this.lowerIsBetter ? -1 : 1);
        return `delta${c > 0 ? ' delta--good' : c < 0 ? ' delta--bad' : ''}`;
    }
    get points() {
        const v = toList(this.trend).map(Number).filter(Number.isFinite);
        if (v.length < 2) return '';
        const [lo, hi] = extent(v);
        const span = hi - lo || 1;
        return v
            .map((n, i) => `${((i / (v.length - 1)) * 100).toFixed(1)},${(28 - ((n - lo) / span) * 24).toFixed(1)}`)
            .join(' ');
    }
}
