import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { extent, formatWhen, toList, toNumber } from 'c/silicaUtils';

/**
 * Readings for a care team. Each sits on its reference range, with a word as well as a
 * colour when it falls outside. Ranges come from you; this does not interpret results.
 */
export default class SilicaVitals extends LightningElement {
    @api label = 'Vitals';
    /** [{ id, label, value, unit, low, high, history: [numbers], takenAt }] */
    @api readings = [];
    /** light | dark */
    @api tone = 'light';

    get rows() {
        return toList(this.readings).map((r, i) => {
            const v = toNumber(r.value);
            const low = toNumber(r.low);
            const high = toNumber(r.high);
            const ranged = low !== undefined && high !== undefined && high > low;
            const state = v === undefined ? 'none' : ranged && v < low ? 'low' : ranged && v > high ? 'high' : 'ok';
            // the range fills the middle half, leaving equal room to be under or over
            const at = ranged && v !== undefined ? clamp(25 + ((v - low) / (high - low)) * 50, 2, 98) : 50;
            const h = toList(r.history).map(Number).filter(Number.isFinite);
            const [lo, hi] = extent(h);
            const span = hi - lo || 1;
            const points = h.length > 1 ? h.map((n, k) => `${((k / (h.length - 1)) * 80).toFixed(1)},${(24 - ((n - lo) / span) * 20).toFixed(1)}`).join(' ') : '';
            return {
                key: r.id || i,
                label: r.label,
                unit: r.unit,
                valueText: v === undefined ? '–' : v.toLocaleString(),
                word: { low: 'Below range', high: 'Above range', ok: ranged ? 'In range' : '', none: 'No reading' }[state],
                rangeText: ranged ? `Range ${low.toLocaleString()} to ${high.toLocaleString()}` : '',
                when: formatWhen(r.takenAt),
                ranged,
                points,
                pin: `left:${at.toFixed(1)}%`,
                cls: `vt-row vt-row--${state}`
            };
        });
    }
    get rootClass() {
        return `si vt${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
}
