import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { toNumber } from 'c/silicaUtils';

const KINDS = new Set(['hourglass', 'crystal', 'sift', 'ripple', 'anneal']);

/** A loading indicator. Give it a value (0 to 100) and it reports real progress. */
export default class SilicaLoader extends LightningElement {
    /** hourglass | crystal | sift | ripple | anneal (a bar that cools as it fills) */
    @api kind = 'hourglass';
    @api label = 'Loading';
    /** Hide the label visually; it is still announced. */
    @api hideLabel = false;
    @api value;
    /** Icon size in px. */
    @api size = 56;
    /** light | dark */
    @api tone = 'light';

    facets = [0, 1, 2, 3, 4, 5].map((i) => ({ key: i, style: `transform:rotate(${i * 60}deg);animation-delay:${i * 0.14}s`, d: 'M50 50 L32 19 L50 8 L68 19 Z' }));
    grains = Array.from({ length: 9 }, (_, i) => ({ key: i, style: `left:${8 + i * 10}%;animation-delay:${((i * 5) % 9) * 0.13}s` }));
    rings = [0, 1, 2].map((i) => ({ key: i, style: `animation-delay:${i * 0.6}s` }));

    get type() {
        return KINDS.has(this.kind) ? this.kind : 'hourglass';
    }
    get isHourglass() {
        return this.type === 'hourglass';
    }
    get isCrystal() {
        return this.type === 'crystal';
    }
    get isSift() {
        return this.type === 'sift';
    }
    get isRipple() {
        return this.type === 'ripple';
    }
    get isAnneal() {
        return this.type === 'anneal';
    }
    get percent() {
        const v = toNumber(this.value);
        return v === undefined ? undefined : Math.round(clamp(v, 0, 100));
    }
    get role() {
        return this.percent === undefined ? 'status' : 'progressbar';
    }
    get min() {
        return this.percent === undefined ? null : '0';
    }
    get max() {
        return this.percent === undefined ? null : '100';
    }
    get rootClass() {
        return `si ld${this.percent === undefined ? '' : ' ld--known'}${this.isAnneal ? ' ld--bar' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rootStyle() {
        const p = this.percent;
        return `--_ld-size:${clamp(toNumber(this.size, 56), 16, 240)}px;--_ld-p:${p === undefined ? 0 : p / 100}`;
    }
    get text() {
        return this.percent === undefined ? this.label : `${this.label} ${this.percent}%`;
    }
    get labelClass() {
        return this.hideLabel ? 'si-sr' : 'ld-label';
    }
}
