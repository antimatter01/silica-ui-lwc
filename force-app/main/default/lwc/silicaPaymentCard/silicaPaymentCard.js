import { LightningElement, api } from 'lwc';
import { pointIn } from 'c/silicaMotion';
import { prefersReducedMotion } from 'c/silicaUtils';

const FINISHES = new Set(['frost', 'obsidian', 'aurora', 'sandstone']);

/**
 * A stored payment method. By design it only takes the last four digits and has no property
 * for a full number or security code, so card data never reaches the page through it.
 */
export default class SilicaPaymentCard extends LightningElement {
    @api holder = '';
    /** Last four digits. Anything longer is cut to its last four. */
    @api last4 = '';
    /** e.g. 08/29 */
    @api expiry = '';
    /** Issuer or programme name, top left. */
    @api issuer = '';
    /** Network name as text, bottom right. */
    @api network = '';
    /** frost | obsidian | aurora | sandstone */
    @api finish = 'aurora';
    /** Shown on the back, e.g. a support number. */
    @api backText = '';
    @api frozen = false;

    flipped = false;

    get digits() {
        return String(this.last4 || '').replace(/\D/g, '').slice(-4).padStart(4, '•');
    }
    get spoken() {
        return `${this.network || 'Card'} ending in ${this.digits}${this.frozen ? ', frozen' : ''}. Press to see the ${this.flipped ? 'front' : 'back'}.`;
    }
    get cardClass() {
        const f = FINISHES.has(this.finish) ? this.finish : 'aurora';
        return `pc-card pc--${f}${this.flipped ? ' pc-card--back' : ''}${this.frozen ? ' pc-card--frozen' : ''}`;
    }
    handleFlip() {
        this.flipped = !this.flipped;
    }
    handleMove(event) {
        if (event.pointerType === 'touch') return;
        const p = pointIn(event.currentTarget, event);
        const el = this.template.querySelector('.pc-card');
        el.style.setProperty('--_pc-x', p.fx.toFixed(3));
        el.style.setProperty('--_pc-y', p.fy.toFixed(3));
        if (prefersReducedMotion()) return;
        el.style.setProperty('--_pc-ry', `${((p.fx - 0.5) * 22).toFixed(1)}deg`);
        el.style.setProperty('--_pc-rx', `${((0.5 - p.fy) * 18).toFixed(1)}deg`);
    }
    handleLeave() {
        const el = this.template.querySelector('.pc-card');
        ['--_pc-x', '--_pc-y', '--_pc-rx', '--_pc-ry'].forEach((k) => el.style.removeProperty(k));
    }
}
