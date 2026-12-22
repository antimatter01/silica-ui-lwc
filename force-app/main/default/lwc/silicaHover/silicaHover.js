import { LightningElement, api } from 'lwc';
import { pointIn } from 'c/silicaMotion';
import { prefersReducedMotion } from 'c/silicaUtils';

const EFFECTS = new Set(['thaw', 'tilt', 'sheen', 'magnet']);

/** Wraps any content and answers the pointer. It never hides content from touch or keyboard users. */
export default class SilicaHover extends LightningElement {
    /** thaw: frost clears around the pointer. tilt: leans in depth. sheen: light follows. magnet: drifts towards the pointer. */
    @api effect = 'tilt';

    _still = prefersReducedMotion();

    get name() {
        return EFFECTS.has(this.effect) ? this.effect : 'tilt';
    }
    get rootClass() {
        return `hv hv--${this.name}`;
    }
    get hasFrost() {
        return this.name === 'thaw';
    }
    get hasSheen() {
        return this.name === 'sheen' || this.name === 'tilt';
    }
    handleMove(event) {
        if (event.pointerType === 'touch') return;
        const el = event.currentTarget;
        const p = pointIn(el, event);
        const lean = this._still ? 0 : 1;
        const set = (k, v) => el.style.setProperty(k, v);
        set('--_hv-x', `${p.x.toFixed(1)}px`);
        set('--_hv-y', `${p.y.toFixed(1)}px`);
        set('--_hv-dx', ((p.fx - 0.5) * 2 * lean).toFixed(3));
        set('--_hv-dy', ((p.fy - 0.5) * 2 * lean).toFixed(3));
        el.classList.add('hv--on');
    }
    handleLeave(event) {
        const el = event.currentTarget;
        el.style.setProperty('--_hv-dx', '0');
        el.style.setProperty('--_hv-dy', '0');
        el.classList.remove('hv--on');
    }
}
