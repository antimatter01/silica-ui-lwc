import { LightningElement, api } from 'lwc';
import { clamp } from 'c/silicaMotion';
import { toList, toNumber } from 'c/silicaUtils';

const STATES = { __proto__: null, done: 'Completed', active: 'In progress', planned: 'Planned', risk: 'At risk' };

/**
 * A student's plan. Pick a course to light up what it needs and what it opens. Fires
 * `courseselect` { id }.
 */
export default class SilicaDegreeMap extends LightningElement {
    @api label = 'Degree plan';
    /** [{ id, label, courses: [{ id, code, name, credits, status: done|active|planned|risk, requires: [] }] }] */
    @api terms = [];
    @api creditsRequired = 120;
    /** light | dark */
    @api tone = 'light';

    picked;

    get _all() {
        return toList(this.terms).flatMap((t) => toList(t.courses));
    }
    // follow links (course id -> ids) as far as they go; loops are fine
    _follow(id, links) {
        const seen = new Set();
        const queue = [id];
        while (queue.length) {
            toList(links.get(queue.pop())).forEach((r) => {
                if (!seen.has(r)) {
                    seen.add(r);
                    queue.push(r);
                }
            });
        }
        return seen;
    }
    get columns() {
        const needs = new Map();
        const opens = new Map();
        if (this.picked !== undefined) {
            this._all.forEach((c) => {
                needs.set(c.id, toList(c.requires));
                toList(c.requires).forEach((r) => opens.set(r, [...(opens.get(r) || []), c.id]));
            });
        }
        const before = this._follow(this.picked, needs);
        const after = this._follow(this.picked, opens);
        return toList(this.terms).map((t, i) => ({
            key: t.id || i,
            label: t.label,
            credits: `${toList(t.courses).reduce((n, c) => n + toNumber(c.credits, 0), 0)} credits`,
            courses: toList(t.courses).map((c) => {
                const state = STATES[c.status] ? c.status : 'planned';
                const link = c.id === this.picked ? 'self' : before.has(c.id) ? 'before' : after.has(c.id) ? 'after' : '';
                const dim = this.picked !== undefined && !link;
                return {
                    ...c,
                    word: link === 'before' ? 'Needed first' : link === 'after' ? 'Opens up' : STATES[state],
                    pressed: link === 'self' ? 'true' : 'false',
                    cls: `dm-course dm-course--${state}${link ? ` dm-course--${link}` : ''}${dim ? ' dm-course--dim' : ''}`
                };
            })
        }));
    }
    get _done() {
        return this._all.filter((c) => c.status === 'done').reduce((n, c) => n + toNumber(c.credits, 0), 0);
    }
    get creditText() {
        return `${this._done} of ${toNumber(this.creditsRequired, 120)} credits completed`;
    }
    get barStyle() {
        return `width:${(clamp(this._done / Math.max(1, toNumber(this.creditsRequired, 120))) * 100).toFixed(1)}%`;
    }
    get rootClass() {
        return `si dm${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    handlePick(event) {
        // dataset values are strings; hand back the id as it was given
        const { id } = this._all.find((c) => String(c.id) === event.currentTarget.dataset.id);
        this.picked = this.picked === id ? undefined : id;
        this.dispatchEvent(new CustomEvent('courseselect', { detail: { id: this.picked } }));
    }
}
