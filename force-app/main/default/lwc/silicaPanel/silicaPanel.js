import { LightningElement, api } from 'lwc';
import { SilicaSurface, trackGlow, resetGlow } from 'c/silicaUtils';

const VARIANTS = new Set(['regular', 'clear', 'tinted']);
const PADDINGS = new Set(['none', 'small', 'medium', 'large']);

export default class SilicaPanel extends SilicaSurface(LightningElement) {
    /** regular | clear | tinted */
    @api variant = 'regular';
    /** light | dark */
    @api tone = 'light';
    /** none | small | medium | large */
    @api padding = 'medium';
    /** Hover lift, press squish and a pointer-following highlight. */
    @api interactive = false;
    /** Turn off edge refraction and use blur only. */
    @api disableLiquid = false;

    get surfaceClass() {
        const v = VARIANTS.has(this.variant) ? this.variant : 'regular';
        const p = PADDINGS.has(this.padding) ? this.padding : 'medium';
        let cls = `lg panel panel--pad-${p}`;
        if (v !== 'regular') cls += ` lg--${v}`;
        if (this.tone === 'dark') cls += ' lg--dark';
        if (this.interactive) cls += ' lg--interactive';
        return cls;
    }

    handleMove(event) {
        if (this.interactive) trackGlow(event);
    }

    handleLeave(event) {
        if (this.interactive) resetGlow(event);
    }
}
