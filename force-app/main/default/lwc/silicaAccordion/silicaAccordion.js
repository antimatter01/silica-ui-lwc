import { LightningElement, api } from 'lwc';
import { SilicaSurface, toList } from 'c/silicaUtils';

/**
 * Expandable sections. sections: [{ id, label, content }]; content is plain text and
 * keeps line breaks. Fires `sectiontoggle` with detail { id, open, openSections }.
 */
export default class SilicaAccordion extends SilicaSurface(LightningElement) {
    @api sections = [];
    /** Lets several sections stay open. */
    @api allowMultiple = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _open = [];

    /** Ids of the open sections. */
    @api
    get openSections() {
        return this._open;
    }
    set openSections(v) {
        this._open = Array.isArray(v) ? [...v] : v ? [v] : [];
    }

    get surfaceClass() {
        return `lg${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get bodyClass() {
        return `si lg-content body${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rows() {
        return toList(this.sections).map((s) => {
            const open = this._open.includes(s.id);
            return {
                id: s.id,
                label: s.label,
                content: s.content,
                expanded: open ? 'true' : 'false',
                buttonId: `btn-${s.id}`,
                panelId: `panel-${s.id}`,
                cls: `sec${open ? ' sec--open' : ''}`
            };
        });
    }

    handleClick(event) {
        const id = toList(this.sections)[Number(event.currentTarget.dataset.i)].id;
        const open = !this._open.includes(id);
        const others = this.allowMultiple ? this._open.filter((x) => x !== id) : [];
        this._open = open ? [...others, id] : others;
        this.dispatchEvent(
            new CustomEvent('sectiontoggle', { detail: { id, open, openSections: [...this._open] } })
        );
    }
}
