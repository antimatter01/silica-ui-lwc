import { LightningElement, api } from 'lwc';
import DEFAULT_PHOTO from '@salesforce/resourceUrl/silicaPhoto';
import { safeCssLength, safeCssUrl } from 'c/silicaUtils';

const PRESETS = new Set(['aurora', 'ocean', 'photo']);
// names removed after 1.0.0 show one of the same brightness, so text on top stays readable
const RETIRED = { __proto__: null, sunset: 'aurora', graphite: 'photo', dusk: 'photo' };
// "photo" shows image-url when given, otherwise the bundled silicaPhoto static
// resource. Replace that resource to change the default photo org-wide.
const PHOTOS = { photo: DEFAULT_PHOTO };

/**
 * Page background. Glass needs something behind it, and most Lightning pages are flat
 * white, so wrap glass components in this. It shows one thing at a time: a quiet animated
 * scene, or, when preset or image-url is set, that wallpaper with the scene turned off.
 */
export default class SilicaBackdrop extends LightningElement {
    /** tunnel | lattice | dunes | caustics | dust. Shown unless a wallpaper is set. */
    @api scene = 'lattice';
    /** Scene colours: ice (default, for tone="light"), night or ember (for tone="dark"). */
    @api palette = 'ice';
    /** Wallpaper: aurora | ocean | photo. Setting it turns the scene off. */
    @api preset;
    /** Background image URL; also turns the scene off. With preset="photo" it replaces the default photo;
        with other presets it is drawn under the colour blobs. */
    @api imageUrl;
    /** One CSS length, e.g. 480px, 100vh or 100%. Anything else falls back to 360px. */
    @api minHeight = '360px';
    /** Disable the slow blob drift. */
    @api still = false;

    get isScene() {
        return !this.preset && !this.imageUrl;
    }

    get presetName() {
        const name = RETIRED[this.preset] || this.preset;
        return PRESETS.has(name) ? name : 'aurora';
    }

    /** image-url wins; otherwise a photo preset supplies its own image */
    get image() {
        return this.imageUrl || PHOTOS[this.presetName];
    }

    get rootClass() {
        if (this.isScene) return `bd bd--scene${['night', 'ember'].includes(this.palette) ? ' bd--scene-dark' : ''}`;
        const p = this.presetName;
        const hasImage = Boolean(this.image && safeCssUrl(this.image));
        return `bd bd--${p}${hasImage ? ' bd--image' : ''}${this.still ? ' bd--still' : ''}`;
    }

    get rootStyle() {
        // both values are validated, not escaped: anything unexpected is dropped
        const parts = [`min-height:${safeCssLength(this.minHeight, '360px')}`];
        const url = !this.isScene && this.image ? safeCssUrl(this.image) : '';
        if (url) parts.push(`--_bd-image:${url}`);
        return parts.join(';');
    }
}
