import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { prefersReducedMotion, toList, toNumber } from 'c/silicaUtils';

/** Words or logos drift past, changing colour as they cross the lens in the middle. */
export default class SilicaMarquee extends LightningElement {
    /** Strings, or { id, label, imageUrl }. */
    @api items = [];
    /** Seconds for one full pass. */
    @api duration = 24;
    @api reverse = false;
    /** Hide the lens in the middle. */
    @api hideLens = false;
    /** Accessible name for the row. */
    @api label = 'Highlights';
    /** light | dark */
    @api tone = 'light';

    paused = prefersReducedMotion();

    get list() {
        return toList(this.items).map((x, i) => {
            const o = x && typeof x === 'object' ? x : { label: x };
            return { key: o.id || i, label: o.label, imageUrl: o.imageUrl };
        });
    }
    // four copies, moved by one, so a short list still fills a wide screen
    get copies() {
        return [0, 1, 2, 3].map((n) => ({ key: n, hidden: n ? 'true' : null, items: this.list.map((x) => ({ ...x, k: `${n}-${x.key}` })) }));
    }
    get rootClass() {
        return `si mq${this.paused ? ' mq--paused' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get trackStyle() {
        return `animation-duration:${clamp(toNumber(this.duration, 24), 4, 300)}s;animation-direction:${this.reverse ? 'reverse' : 'normal'}`;
    }
    get buttonLabel() {
        return this.paused ? 'Play movement' : 'Pause movement';
    }
    get buttonIcon() {
        return this.paused ? '▶' : '❚❚';
    }
    // stays in the page when hidden, so both copies keep in step
    get lensClass() {
        return `mq-lens${this.hideLens ? ' mq-lens--off' : ''}`;
    }
    get showLens() {
        return !this.hideLens;
    }
    toggle() {
        this.paused = !this.paused;
    }
}
