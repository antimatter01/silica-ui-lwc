import { LightningElement, api } from 'lwc';
import { clamp, pointIn } from 'c/silicaMotion';
import { safeCssLength, toList } from 'c/silicaUtils';

/**
 * Accordion gallery. Panes widen by how close the pointer is, so the row flows like soft
 * glass instead of snapping open. Fires `paneselect` { id, index }.
 */
export default class SilicaPaneGallery extends LightningElement {
    /** [{ id, imageUrl, alt, heading, text }] */
    @api items = [];
    @api label = 'Gallery';
    /** One CSS length. */
    @api height = '340px';
    /** light | dark */
    @api tone = 'light';

    active = 0;

    get panes() {
        return toList(this.items).map((x, i) => ({
            ...x,
            key: x.id || i,
            i,
            alt: x.alt || '',
            current: i === this.active ? 'true' : null,
            cls: `pn-pane${i === this.active ? ' pn-pane--on' : ''}`
        }));
    }
    get rootClass() {
        return `si pn${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rootStyle() {
        return `--_pn-h:${safeCssLength(this.height, '340px')}`;
    }
    get _els() {
        return [...this.template.querySelectorAll('.pn-pane')];
    }
    // flex-grow falls away smoothly on both sides of the pointer
    handleMove(event) {
        if (event.pointerType === 'touch') return;
        const els = this._els;
        const at = pointIn(event.currentTarget, event).fx * els.length - 0.5;
        els.forEach((el, i) => {
            el.style.flexGrow = (0.55 + 4.2 * Math.exp(-Math.pow((i - at) / 0.75, 2))).toFixed(3);
        });
        const near = clamp(Math.round(at), 0, els.length - 1);
        if (near !== this.active) this.active = near;
    }
    handleLeave() {
        this._els.forEach((el) => {
            el.style.flexGrow = '';
        });
    }
    handleFocus(event) {
        this.active = Number(event.currentTarget.dataset.i);
    }
    handleClick(event) {
        const i = Number(event.currentTarget.dataset.i);
        this.active = i;
        this.dispatchEvent(new CustomEvent('paneselect', { detail: { id: toList(this.items)[i].id, index: i } }));
    }
}
