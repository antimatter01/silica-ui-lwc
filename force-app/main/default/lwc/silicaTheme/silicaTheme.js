import { LightningElement, api } from 'lwc';

const THEMES = new Set(['liquid', 'frost', 'frost-light']);
// names removed after 1.0.0 show the nearest look, so pages that still use them stay readable
const RETIRED = { __proto__: null, 'frost-dark': 'frost' };

/**
 * Restyles every glass component inside it by setting design tokens, which inherit
 * through shadow DOM. Components need no changes.
 *
 *   liquid       default look: specular rim, refraction on Chromium
 *   frost        clean, flat frosted glass: hairline borders, no rim, no refraction.
 *                Follows `tone`: light text and a lavender accent on dark wallpapers,
 *                dark text and an indigo accent on light ones
 *   frost-light  frost with tone="light" fixed
 *
 * Any token can still be overridden on an element inside the theme.
 */
export default class SilicaTheme extends LightningElement {
    /** liquid | frost | frost-light */
    @api name = 'liquid';
    /** What the glass sits on: dark (default) or light. Frost picks its text colour from it. */
    @api tone = 'dark';

    get themeClass() {
        let name = RETIRED[this.name] || this.name;
        if (!THEMES.has(name)) name = 'liquid';
        if (name === 'frost' && this.tone === 'light') name = 'frost-light';
        return `theme theme--${name}${this.tone === 'light' ? ' theme--on-light' : ''}`;
    }
}
