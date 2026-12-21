import { LightningElement, api } from 'lwc';
import { SilicaSurface, trackGlow, resetGlow } from 'c/silicaUtils';

const VARIANTS = new Set(['glass', 'prominent', 'tinted']);
const SIZES = new Set(['small', 'medium', 'large']);

/**
 * Glass pill button. Listen for the normal `click` event on <c-silica-button>.
 * Note: a button inside shadow DOM does not submit a <form> outside it.
 */
export default class SilicaButton extends SilicaSurface(LightningElement) {
    @api label;
    /** glass | prominent | tinted */
    @api variant = 'glass';
    /** small | medium | large */
    @api size = 'medium';
    /** light | dark */
    @api tone = 'light';
    @api disabled = false;
    /** button | submit | reset */
    @api type = 'button';
    /** Accessible name when the button only contains an icon. */
    @api ariaLabel;
    @api disableLiquid = false;

    get buttonType() {
        return ['submit', 'reset'].includes(this.type) ? this.type : 'button';
    }

    get surfaceClass() {
        const v = VARIANTS.has(this.variant) ? this.variant : 'glass';
        const s = SIZES.has(this.size) ? this.size : 'medium';
        let cls = `lg lg--interactive lg-focus btn btn--${s}`;
        if (v !== 'glass') cls += ` lg--${v}`;
        if (this.tone === 'dark') cls += ' lg--dark';
        return cls;
    }

    /** Programmatic focus, like a native button. */
    @api focus() {
        const b = this.template.querySelector('button');
        if (b) b.focus();
    }

    handleMove(event) {
        trackGlow(event);
    }

    handleLeave(event) {
        resetGlow(event);
    }
}
