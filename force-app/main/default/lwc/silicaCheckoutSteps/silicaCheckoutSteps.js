import { LightningElement, api } from 'lwc';
import { SilicaSurface, toList } from 'c/silicaUtils';

/**
 * Step progress. steps: [{ label, value }]; `value` is the current step. Finished steps
 * are buttons that fire `stepselect` with detail { value }.
 */
export default class SilicaCheckoutSteps extends SilicaSurface(LightningElement) {
    @api steps = [];
    @api value;
    @api label = 'Checkout progress';
    /** Finished steps can't be reopened. */
    @api locked = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    get surfaceClass() {
        return `lg bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get listClass() {
        return `si si-list lg-content list${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get items() {
        const list = toList(this.steps);
        const at = Math.max(0, list.findIndex((s) => s.value === this.value));
        return list.map((s, i) => {
            const state = i < at ? 'done' : i === at ? 'now' : 'next';
            return {
                value: s.value,
                label: s.label,
                mark: i < at ? '✓' : i + 1,
                canOpen: i < at && !this.locked,
                current: i === at ? 'step' : undefined,
                cls: `step step--${state}`,
                hidden: state === 'done' ? ', done' : ''
            };
        });
    }

    handleClick(event) {
        this.dispatchEvent(new CustomEvent('stepselect', { detail: { value: event.currentTarget.dataset.value } }));
    }
}
