import { LightningElement, api } from 'lwc';
import { formatWhen, toList } from 'c/silicaUtils';

const STATUS = { __proto__: null, done: 'Done', current: 'In progress', upcoming: 'Upcoming', problem: 'Needs attention' };

/**
 * Order tracking. events: [{ id, label, description, timestamp, status }] in order;
 * status is done | current | upcoming | problem. timestamp is an ISO date or datetime.
 */
export default class SilicaOrderTimeline extends LightningElement {
    @api events = [];
    @api label = 'Order progress';
    /** light | dark */
    @api tone = 'light';

    get rootClass() {
        return `si si-list${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get rows() {
        return toList(this.events).map((e, i) => {
            const status = STATUS[e.status] ? e.status : 'upcoming';
            return {
                key: e.id || i,
                label: e.label,
                description: e.description,
                when: formatWhen(e.timestamp),
                statusText: STATUS[status],
                mark: status === 'done' ? '✓' : status === 'problem' ? '!' : '',
                cls: `event event--${status}`,
                current: status === 'current' ? 'step' : undefined
            };
        });
    }
}
