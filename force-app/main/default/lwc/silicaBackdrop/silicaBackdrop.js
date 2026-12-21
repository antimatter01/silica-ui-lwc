import { LightningElement, api } from 'lwc';
import DEFAULT_PHOTO from '@salesforce/resourceUrl/silicaPhoto';
import { safeCssLength, safeCssUrl } from 'c/silicaUtils';

const PRESETS = new Set(['aurora', 'sunset', 'ocean', 'graphite', 'dusk', 'photo']);
// "photo" shows image-url when given, otherwise the bundled silicaPhoto static
// resource. Replace that resource to change the default photo org-wide.
const PHOTOS = { photo: DEFAULT_PHOTO };

/**
 * Wallpaper container. Glass needs something colourful behind it, and most
 * Lightning pages are flat white, so wrap glass components in this.
 */
export default class SilicaBackdrop extends LightningElement {
    /** aurora | sunset | ocean | graphite | dusk | photo */
    @api preset = 'aurora';
    /** Background image URL. With preset="photo" it replaces the default photo;
        with other presets it is drawn under the colour blobs. */
    @api imageUrl;
    /** One CSS length, e.g. 480px, 100vh or 100%. Anything else falls back to 360px. */
    @api minHeight = '360px';
    /** Disable the slow blob drift. */
    @api still = false;

    get presetName() {
        return PRESETS.has(this.preset) ? this.preset : 'aurora';
    }

    /** image-url wins; otherwise a photo preset supplies its own image */
    get image() {
        return this.imageUrl || PHOTOS[this.presetName];
    }

    get rootClass() {
        const p = this.presetName;
        const hasImage = Boolean(this.image && safeCssUrl(this.image));
        return `bd bd--${p}${hasImage ? ' bd--image' : ''}${this.still ? ' bd--still' : ''}`;
    }

    get rootStyle() {
        // both values are validated, not escaped: anything unexpected is dropped
        const parts = [`min-height:${safeCssLength(this.minHeight, '360px')}`];
        const url = this.image ? safeCssUrl(this.image) : '';
        if (url) parts.push(`--_bd-image:${url}`);
        return parts.join(';');
    }
}
