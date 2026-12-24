import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { extent, toList, toNumber } from 'c/silicaUtils';

const DAY = 86400000;
// dates without a time are calendar days, so read them all as UTC
const day = (v) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || ''));
    return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : NaN;
};
const show = (t) => new Date(t).toLocaleDateString(undefined, { timeZone: 'UTC', month: 'short', day: 'numeric' });
const compact = (n) => n.toLocaleString(undefined, { notation: 'compact', maximumFractionDigits: 1 });

/**
 * Ad placements across a campaign. The filled part of a bar is what has been delivered; the
 * mark is where it should be today. Fires `flightselect` { id }.
 */
export default class SilicaFlightPlanner extends LightningElement {
    @api label = 'Campaign flights';
    /** [{ id, label, channel, start: 'YYYY-MM-DD', end, booked, delivered }] */
    @api flights = [];
    /** Today as YYYY-MM-DD; defaults to the device date. */
    @api today;
    /** light | dark */
    @api tone = 'light';

    picked;

    get _list() {
        return toList(this.flights).filter((f) => day(f.end) >= day(f.start));
    }
    /** Flights that can't be drawn on the timeline are still listed, so none goes missing. */
    get _undated() {
        return toList(this.flights)
            .filter((f) => !(day(f.end) >= day(f.start)))
            .map((f) => ({
                ...f,
                dates: day(f.end) < day(f.start) ? 'Ends before it starts' : 'No dates yet',
                word: 'Not scheduled',
                amount: `${compact(Math.max(0, toNumber(f.booked, 0)))} booked`,
                noBar: true,
                pressed: this.picked === f.id ? 'true' : 'false',
                cls: `fl-row fl-row--soon${this.picked === f.id ? ' fl-row--on' : ''}`
            }));
    }
    /** The first day of the plan and its length, in ms. */
    _range(list) {
        const from = extent(list.map((f) => day(f.start)))[0];
        return { from, span: extent(list.map((f) => day(f.end)))[1] + DAY - from };
    }
    get _today() {
        const d = new Date();
        const given = day(this.today);
        return Number.isFinite(given) ? given : Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    }
    get rows() {
        const list = this._list;
        const { from, span } = this._range(list);
        const today = this._today;
        const dated = list.map((f) => {
            const s = day(f.start);
            const e = day(f.end) + DAY;
            const booked = Math.max(0, toNumber(f.booked, 0));
            const got = booked ? toNumber(f.delivered, 0) / booked : 0;
            const due = clamp((today + DAY - s) / (e - s));
            const pace = due ? got / due : 0;
            const state = today < s ? 'soon' : got >= 1 ? 'full' : pace < 0.9 ? 'under' : pace > 1.1 ? 'over' : 'on';
            return {
                ...f,
                dates: `${show(s)} – ${show(e - DAY)}`,
                word: { soon: 'Not started', full: 'Delivered in full', under: 'Behind pace', over: 'Ahead of pace', on: 'On pace' }[state],
                amount: `${Math.round(got * 100)}% of ${compact(booked)}`,
                style: `left:${(((s - from) / span) * 100).toFixed(2)}%;width:${(((e - s) / span) * 100).toFixed(2)}%`,
                fill: `width:${(clamp(got) * 100).toFixed(1)}%`,
                mark: `left:${(due * 100).toFixed(1)}%`,
                running: due > 0 && due < 1,
                pressed: this.picked === f.id ? 'true' : 'false',
                cls: `fl-row fl-row--${state}${this.picked === f.id ? ' fl-row--on' : ''}`
            };
        });
        return [...dated, ...this._undated];
    }
    get weeks() {
        const list = this._list;
        if (!list.length) return [];
        const { from, span } = this._range(list);
        const n = Math.min(6, Math.max(1, Math.round(span / (7 * DAY))));
        return Array.from({ length: n }, (_, i) => ({ key: i, label: show(from + (span * i) / n) }));
    }
    get isEmpty() {
        return !toList(this.flights).length;
    }
    get rootClass() {
        return `si fl${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handlePick(event) {
        // dataset values are strings; hand back the id as it was given
        const { id } = toList(this.flights).find((f) => String(f.id) === event.currentTarget.dataset.id);
        this.picked = this.picked === id ? undefined : id;
        this.dispatchEvent(new CustomEvent('flightselect', { detail: { id: this.picked } }));
    }
}
