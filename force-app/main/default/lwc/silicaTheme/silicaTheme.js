import { LightningElement, api } from 'lwc';

const THEMES = new Set(['liquid', 'frost', 'frost-dark', 'frost-light']);

/**
 * Restyles every glass component inside it by setting design tokens, which inherit
 * through shadow DOM. Components need no changes.
 *
 *   liquid       default look: specular rim, refraction on Chromium
 *   frost        clean, flat frosted glass: hairline borders, no rim, no refraction.
 *                Follows `tone`: light text and a lavender accent on dark wallpapers,
 *                dark text and an indigo accent on light ones
 *   frost-dark   smoked frosted glass with light text, for photos; on tone="light"
 *                the smoke gets heavier so the text still reads on a pale wallpaper
 *   frost-light  frost with tone="light" fixed
 *
 * Any token can still be overridden on an element inside the theme.
 */
export default class SilicaTheme extends LightningElement {
    /** liquid | frost | frost-dark | frost-light */
    @api name = 'liquid';
    /** What the glass sits on: dark (default) or light. Frost picks its text colour from it. */
    @api tone = 'dark';

    get themeClass() {
        let name = THEMES.has(this.name) ? this.name : 'liquid';
        if (name === 'frost' && this.tone === 'light') name = 'frost-light';
        return `theme theme--${name}${this.tone === 'light' ? ' theme--on-light' : ''}`;
    }
}
