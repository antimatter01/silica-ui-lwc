import { LightningElement, api } from 'lwc';
import { formatWhen, toList } from 'c/silicaUtils';

const CHANNELS = { __proto__: null, email: '✉', chat: '…', phone: '☏', social: '#', web: '⌂', note: '✎', system: '•' };

/**
 * One timeline for a case: email, chat, calls and internal notes. Notes look frosted and are
 * labelled, so nobody mistakes them for something the customer can see. Fires `reply`
 * { id } from customer messages.
 */
export default class SilicaCaseThread extends LightningElement {
    /** [{ id, author, from: customer|agent|system, channel, timestamp, text, internal }] */
    @api messages = [];
    @api label = 'Case conversation';
    /** Hide the Reply buttons. */
    @api readOnly = false;
    /** light | dark */
    @api tone = 'light';

    filter = 'all';

    get filters() {
        const list = toList(this.messages);
        const notes = list.filter((m) => m.internal).length;
        return [
            { value: 'all', label: `All ${list.length}` },
            { value: 'public', label: `Customer view ${list.length - notes}` },
            { value: 'notes', label: `Internal ${notes}` }
        ].map((f) => ({ ...f, pressed: f.value === this.filter ? 'true' : 'false', cls: `ct-tab${f.value === this.filter ? ' ct-tab--on' : ''}` }));
    }
    get rows() {
        return toList(this.messages)
            .filter((m) => this.filter === 'all' || Boolean(m.internal) === (this.filter === 'notes'))
            .map((m, i) => {
                const side = m.internal ? 'note' : ['agent', 'system'].includes(m.from) ? m.from : 'customer';
                return {
                    ...m,
                    key: m.id || i,
                    when: formatWhen(m.timestamp),
                    icon: CHANNELS[m.internal ? 'note' : m.channel] || CHANNELS.web,
                    channelName: m.internal ? 'Internal note' : m.channel,
                    cls: `ct-row ct-row--${side}`,
                    canReply: side === 'customer' && !this.readOnly
                };
            });
    }
    get isEmpty() {
        return !this.rows.length;
    }
    get rootClass() {
        return `si ct${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handleFilter(event) {
        this.filter = event.currentTarget.dataset.value;
    }
    handleReply(event) {
        this.dispatchEvent(new CustomEvent('reply', { detail: { id: event.currentTarget.dataset.id } }));
    }
}
