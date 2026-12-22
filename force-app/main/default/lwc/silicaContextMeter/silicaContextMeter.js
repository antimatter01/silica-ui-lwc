import { LightningElement, api } from 'lwc';
import { safeCssColor, toList, toNumber } from 'c/silicaUtils';

const COLORS = ['#3f7df0', '#8a63d8', '#1d9a8a', '#d9822b', '#c74a7e', '#6b7a90'];

/**
 * A glass vessel filled with coloured sand, one layer per source. Built for an AI agent's
 * context window; works for storage, API calls or any limit. Fires `segmentselect` { id }.
 */
export default class SilicaContextMeter extends LightningElement {
    @api label = 'Context used';
    /** [{ id, label, value, color }] */
    @api segments = [];
    @api limit = 100;
    /** e.g. "tokens" */
    @api unit = '';
    /** Share at which it warns, 0 to 1. */
    @api warnAt = 0.8;
    /** light | dark */
    @api tone = 'light';

    picked;

    get _limit() {
        return Math.max(1, toNumber(this.limit, 100));
    }
    get used() {
        return toList(this.segments).reduce((n, s) => n + Math.max(0, toNumber(s.value, 0)), 0);
    }
    get ratio() {
        return this.used / this._limit;
    }
    _n(v) {
        return v.toLocaleString(undefined, v >= 10000 ? { notation: 'compact', maximumFractionDigits: 1 } : { maximumFractionDigits: 1 });
    }
    get layers() {
        // over the limit, layers share the full vessel instead of spilling out
        const total = Math.max(this._limit, this.used);
        return toList(this.segments).map((s, i) => {
            const v = Math.max(0, toNumber(s.value, 0));
            const color = safeCssColor(s.color) || COLORS[i % COLORS.length];
            const id = s.id === undefined ? i : s.id;
            const on = this.picked === id;
            return {
                id,
                label: s.label,
                amount: this._n(v),
                share: (v / this._limit).toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 0 }),
                pressed: on ? 'true' : 'false',
                style: `height:${((v / total) * 100).toFixed(2)}%;background-color:${color}`,
                dot: `background-color:${color}`,
                cls: `cm-layer${this.picked !== undefined && !on ? ' cm-layer--dim' : ''}`,
                rowCls: `cm-row${on ? ' cm-row--on' : ''}`
            };
        });
    }
    get percentText() {
        return this.ratio.toLocaleString(undefined, { style: 'percent', maximumFractionDigits: 0 });
    }
    get leftText() {
        const left = this._limit - this.used;
        const unit = this.unit ? ` ${this.unit}` : '';
        return left >= 0 ? `${this._n(left)}${unit} left of ${this._n(this._limit)}` : `${this._n(-left)}${unit} over the limit of ${this._n(this._limit)}`;
    }
    get status() {
        return this.ratio >= 1 ? 'Full' : this.ratio >= toNumber(this.warnAt, 0.8) ? 'Nearly full' : '';
    }
    get rootClass() {
        const s = this.ratio >= 1 ? ' cm--full' : this.status ? ' cm--warn' : '';
        return `si cm${s}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handlePick(event) {
        const id = this.layers[Number(event.currentTarget.dataset.i)]?.id;
        this.picked = this.picked === id ? undefined : id;
        this.dispatchEvent(new CustomEvent('segmentselect', { detail: { id: this.picked } }));
    }
    get rows() {
        return this.layers.map((l, i) => ({ ...l, i }));
    }
}
