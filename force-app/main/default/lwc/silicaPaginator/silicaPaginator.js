import { LightningElement, api } from 'lwc';
import { SilicaSurface, placeIndicator, observeWidth } from 'c/silicaUtils';

const SLOT = 38; // a page button plus its gap (touch size)
const MAX_SIBLINGS = 10;
const CHROME = 8 + SLOT * 2; // track padding plus the previous and next buttons

/**
 * Pagination with a sliding glass lens on the current page.
 * Give it total-items + page-size (or total-pages). `page` is 1-based.
 * Fires `pagechange` with detail { page }.
 *
 * Responsive: it measures its own width and drops sibling pages, then shows
 * "4 / 24" between the arrows, so it never overflows a phone screen.
 */
export default class SilicaPaginator extends SilicaSurface(LightningElement) {
    @api totalItems;
    @api pageSize = 10;
    /** Use instead of total-items + page-size. */
    @api totalPages;
    /** Page buttons shown on each side of the current page. */
    @api siblingCount = 1;
    /** Show "11–20 of 95" next to the control (needs total-items). */
    @api showSummary = false;
    @api label = 'Pagination';
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _page = 1;
    _width = 0;

    @api
    get page() {
        return this._page;
    }
    set page(v) {
        const n = parseInt(v, 10);
        this._page = Number.isFinite(n) && n > 0 ? n : 1;
    }

    get pageCount() {
        if (this.totalPages !== undefined && this.totalPages !== null) {
            return Math.max(1, parseInt(this.totalPages, 10) || 1);
        }
        const total = Number(this.totalItems) || 0;
        const size = Math.max(1, Number(this.pageSize) || 10);
        return Math.max(1, Math.ceil(total / size));
    }

    get current() {
        return Math.min(Math.max(1, this._page), this.pageCount);
    }

    get isFirst() {
        return this.current <= 1;
    }

    get isLast() {
        return this.current >= this.pageCount;
    }

    get prevPage() {
        return this.current - 1;
    }

    get nextPage() {
        return this.current + 1;
    }

    get rootClass() {
        return `pg${this.tone === 'dark' ? ' pg--dark' : ''}`;
    }

    get surfaceClass() {
        return `lg pg-bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }

    get summary() {
        const total = Number(this.totalItems) || 0;
        if (!total) return '0 items';
        const size = Math.max(1, Number(this.pageSize) || 10);
        const start = (this.current - 1) * size + 1;
        const end = Math.min(total, this.current * size);
        return `${start}–${end} of ${total}`;
    }

    /** page slots that fit the measured width (unknown width: no limit) */
    get fitSlots() {
        return this._width ? Math.floor((this._width - CHROME) / SLOT) : Infinity;
    }

    /** too narrow for "1 … 5 … 24": show "5 / 24" instead */
    get isCompact() {
        return this.pageCount > this.fitSlots && this.fitSlots < 5;
    }

    get compactLabel() {
        return `${this.current} / ${this.pageCount}`;
    }

    get compactAriaLabel() {
        return `Page ${this.current} of ${this.pageCount}`;
    }

    /** 1 … 4 5 6 … 20  (first, last, current ± siblings, gaps) */
    get pages() {
        if (this.isCompact) return [];
        const count = this.pageCount;
        const cur = this.current;
        const wanted = Math.min(MAX_SIBLINGS, Math.max(0, parseInt(this.siblingCount, 10) || 0));
        // fewer siblings when the full set would not fit
        const sib = Math.min(wanted, Math.max(0, Math.floor((this.fitSlots - 5) / 2)));
        const slots = sib * 2 + 5; // first, last, current, two gaps
        const list = [];
        const range = (a, b) => {
            for (let i = a; i <= b; i++) list.push(i);
        };
        if (count <= slots) {
            range(1, count);
        } else if (cur <= 3 + sib) {
            // near the start: 1 2 3 4 5 … 24
            range(1, 3 + 2 * sib);
            list.push('gap-r', count);
        } else if (cur >= count - 2 - sib) {
            // near the end: 1 … 20 21 22 23 24
            list.push(1, 'gap-l');
            range(count - 2 - 2 * sib, count);
        } else {
            // middle: 1 … 11 12 13 … 24
            list.push(1, 'gap-l');
            range(cur - sib, cur + sib);
            list.push('gap-r', count);
        }
        return list.map((p) => {
            if (typeof p === 'string') return { key: p, isGap: true };
            const on = p === cur;
            return {
                key: `p${p}`,
                page: p,
                isGap: false,
                ariaLabel: `Page ${p}`,
                ariaCurrent: on ? 'page' : undefined,
                className: `pg-btn pg-num lg-focus${on ? ' pg-num--on' : ''}`
            };
        });
    }

    renderedCallback() {
        if (!this._stopWidth) {
            const root = this.template.querySelector('.pg');
            if (root) {
                this._stopWidth = observeWidth(root, (w) => {
                    // the summary sits on the same row when there is room for both
                    const summary = this.template.querySelector('.pg-summary');
                    const beside = summary && w > 520 ? summary.offsetWidth + 12 : 0;
                    this._width = w - beside;
                });
            }
        }
        this._placeLens();
        super.renderedCallback();
    }

    disconnectedCallback() {
        if (this._stopWidth) this._stopWidth();
        this._stopWidth = null;
        super.disconnectedCallback();
    }

    onSilicaResize() {
        this._placeLens();
    }

    _placeLens() {
        placeIndicator(this.template.querySelector('.pg-lens'), this.template.querySelector('.pg-num--on'));
    }

    handleClick(event) {
        const target = parseInt(event.currentTarget.dataset.page, 10);
        if (!Number.isFinite(target)) return;
        const next = Math.min(Math.max(1, target), this.pageCount);
        if (next === this.current) return;
        this._page = next;
        this.dispatchEvent(new CustomEvent('pagechange', { detail: { page: next } }));
    }
}
