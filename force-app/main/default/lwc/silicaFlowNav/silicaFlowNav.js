import { LightningElement, api } from 'lwc';
import { FlowNavigationBackEvent, FlowNavigationFinishEvent, FlowNavigationNextEvent } from 'lightning/flowSupport';
import { clamp } from 'c/silicaMotion';
import { toList, toNumber } from 'c/silicaUtils';

/**
 * Screen Flow navigation. Hide the standard footer on the screen and place this last. Only
 * the moves Flow allows on that screen are offered.
 */
export default class SilicaFlowNav extends LightningElement {
    @api steps = [];
    /** Starts at 1. */
    @api current = 1;
    @api nextLabel = 'Next';
    @api backLabel = 'Back';
    @api finishLabel = 'Finish';
    @api tone = 'light';
    /** Filled in by Flow. */
    @api availableActions = [];

    get _at() {
        return clamp(Math.round(toNumber(this.current, 1)), 1, Math.max(1, toList(this.steps).length));
    }
    get beads() {
        return toList(this.steps).map((label, i) => ({
            key: i,
            label,
            current: i + 1 === this._at ? 'step' : null,
            cls: `fn-bead${i + 1 < this._at ? ' fn-bead--done' : i + 1 === this._at ? ' fn-bead--now' : ''}`
        }));
    }
    get hasSteps() {
        return toList(this.steps).length > 1;
    }
    get stepText() {
        return `Step ${this._at} of ${toList(this.steps).length}: ${toList(this.steps)[this._at - 1]}`;
    }
    _can(action) {
        return toList(this.availableActions).includes(action);
    }
    get canBack() {
        return this._can('BACK');
    }
    get canNext() {
        return this._can('NEXT');
    }
    get canFinish() {
        return this._can('FINISH');
    }
    get rootClass() {
        return `si fn${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    back() {
        this.dispatchEvent(new FlowNavigationBackEvent());
    }
    next() {
        this.dispatchEvent(new FlowNavigationNextEvent());
    }
    finish() {
        this.dispatchEvent(new FlowNavigationFinishEvent());
    }
}
