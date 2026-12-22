import { LightningElement, api } from 'lwc';
import { safeHref, toList } from 'c/silicaUtils';

const VARIANTS = { __proto__: null, info: 'i', success: '✓', warning: '!', error: '!' };

/**
 * A notice across the page: outages, renewals, announcements. Several messages share one
 * strip and people step through them; nothing moves on its own. Fires `bannerdismiss` { id }
 * and `banneraction` { id }.
 */
export default class SilicaBanner extends LightningElement {
    /** [{ id, variant, title, message, actionLabel, url, sticky }] sticky messages can't be closed */
    @api messages = [];
    /** light | dark */
    @api tone = 'light';

    index = 0;
    gone = [];

    get open() {
        return toList(this.messages)
            .map((m, i) => ({ ...m, id: m.id === undefined ? i : m.id }))
            .filter((m) => !this.gone.includes(m.id));
    }
    get at() {
        return Math.min(this.index, Math.max(0, this.open.length - 1));
    }
    // a list of one: a new key replays the entrance when the message changes
    get shown() {
        const m = this.open[this.at];
        if (!m) return [];
        const variant = VARIANTS[m.variant] ? m.variant : 'info';
        return [
            {
                ...m,
                icon: VARIANTS[variant],
                role: variant === 'error' ? 'alert' : 'status',
                cls: `bn-strip bn--${variant}`,
                href: safeHref(m.url),
                asButton: Boolean(m.actionLabel && !safeHref(m.url)),
                closable: !m.sticky
            }
        ];
    }
    get rootClass() {
        return `si bn${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get many() {
        return this.open.length > 1;
    }
    get position() {
        return `${this.at + 1} of ${this.open.length}`;
    }
    next() {
        this.index = (this.at + 1) % this.open.length;
    }
    previous() {
        this.index = (this.at - 1 + this.open.length) % this.open.length;
    }
    handleAction() {
        this.dispatchEvent(new CustomEvent('banneraction', { detail: { id: this.open[this.at].id } }));
    }
    handleClose() {
        const { id } = this.open[this.at];
        this.index = this.at;
        this.gone = [...this.gone, id];
        this.dispatchEvent(new CustomEvent('bannerdismiss', { detail: { id } }));
    }
}
