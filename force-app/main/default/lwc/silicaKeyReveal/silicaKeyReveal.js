import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { toNumber } from 'c/silicaUtils';

const GLYPHS = '▚▞▓▒░◆◇▪▫';

/**
 * API keys, member IDs and other values people should not leave on screen. It clears one
 * character at a time and frosts over after a few seconds. Fires `reveal` and `conceal`, so
 * you can log access. Masking is visual: only pass values this user may see.
 */
export default class SilicaKeyReveal extends LightningElement {
    @api label = 'Key';
    @api value = '';
    /** Characters left readable at the end. */
    @api keep = 4;
    /** Seconds before it hides again, 0 to stay open. */
    @api seconds = 10;
    /** Show a copy button. */
    @api copyable = false;
    /** light | dark */
    @api tone = 'light';

    open = false;
    note = '';
    _timer;

    get _chars() {
        return [...String(this.value === undefined || this.value === null ? '' : this.value)];
    }
    get cells() {
        const all = this._chars;
        const keep = clamp(toNumber(this.keep, 4), 0, Math.max(0, all.length - 1));
        return all.map((c, i) => {
            const shown = this.open || i >= all.length - keep;
            return {
                key: `${i}-${shown}`,
                c: shown ? c : GLYPHS[(i * 7 + 3) % GLYPHS.length],
                cls: `kr-c${shown ? '' : ' kr-c--masked'}`,
                style: `animation-delay:${Math.min(i * 28, 900)}ms`
            };
        });
    }
    get spoken() {
        const all = this._chars;
        if (this.open) return all.join('');
        const keep = clamp(toNumber(this.keep, 4), 0, Math.max(0, all.length - 1));
        return keep ? `Hidden, ends in ${all.slice(-keep).join('')}` : 'Hidden';
    }
    get rootClass() {
        return `si kr${this.open ? ' kr--open' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get buttonText() {
        return this.open ? 'Hide' : 'Reveal';
    }
    get lifeStyle() {
        return `animation-duration:${toNumber(this.seconds, 10)}s`;
    }
    get timed() {
        return this.open && toNumber(this.seconds, 10) > 0;
    }
    // Lightning can move or cache a page; never come back with the value still showing
    disconnectedCallback() {
        clearTimeout(this._timer);
        this.open = false;
        this.note = '';
    }
    toggle() {
        clearTimeout(this._timer);
        this.open = !this.open;
        this.note = '';
        this.dispatchEvent(new CustomEvent(this.open ? 'reveal' : 'conceal'));
        if (this.timed) {
            // eslint-disable-next-line @lwc/lwc/no-async-operation
            this._timer = setTimeout(() => this.toggle(), toNumber(this.seconds, 10) * 1000);
        }
    }
    async handleCopy() {
        try {
            await navigator.clipboard.writeText(this._chars.join(''));
            this.note = 'Copied';
        } catch (e) {
            this.note = 'Copying is blocked here';
        }
    }
}
