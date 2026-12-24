import { LightningElement, api } from 'lwc';
import { SilicaSurface, dateFormat, formatWhen, numberFormat, observeWidth, safeCssLength } from 'c/silicaUtils';

const BADGE_VARIANTS = new Set(['success', 'warning', 'error', 'info', 'neutral']);
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

// rows become cards below this width (of the table itself, not the screen), or
// whenever the columns would not fit without scrolling sideways
const CARD_BREAKPOINT = 600;

// one shared collator: comparing with localeCompare(…, options) builds a new one every time
const COLLATOR = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });

const ALIGN_RIGHT = new Set(['number', 'currency', 'percent', 'percent-fixed']);
const DATES = new Set(['date', 'datetime']);

/** row['Account.Name'] if the row has that key, otherwise row.Account.Name. */
const read = (row, path) => {
    if (!row || !path) return undefined;
    if (path in row || !String(path).includes('.')) return row[path];
    return String(path)
        .split('.')
        .reduce((v, k) => (v === undefined || v === null ? undefined : v[k]), row);
};

/**
 * Data table on a glass surface: sortable columns, row selection, built-in pagination.
 *
 * columns: [{ label, fieldName, type, sortable, currencyCode, variants }]
 *   fieldName may follow a relationship: 'Account.Name', 'Owner.Profile.Name'
 *   type: text (default) | number | currency | percent (0.25 → 25%) | percent-fixed (25 → 25%,
 *         how Salesforce stores percent fields) | date | datetime | badge
 *   variants (badge only): { 'Closed Won': 'success', 'Closed Lost': 'error', … }
 *   badge variants: neutral | success | warning | error | info
 * data: array of objects; key-field names the unique id field (default "id").
 *
 * Events:
 *   sort          { fieldName, sortDirection }  (rows are also sorted in place
 *                                                unless external-sort is set)
 *   rowselection  { selectedRows }
 *   rowclick      { row }
 *
 * Responsive: layout="auto" (default) switches to stacked cards, one per row with
 * "label  value" lines, when the table is narrower than 600px or its columns would
 * not fit. The header turns into
 * a toolbar with "Select all" and a "Sort by" picker. layout="table" or "cards" fixes one layout.
 */
export default class SilicaDatatable extends SilicaSurface(LightningElement) {
    @api keyField = 'id';
    @api label = 'Data table';
    @api selectable = false;
    /** Rows per page. 0 shows every row without a paginator. */
    @api pageSize = 0;
    /** Rows can be focused, and Enter or Space fires `rowclick`. Set it when rows open something. */
    @api clickableRows = false;
    /** CSS length; the body scrolls under a sticky header beyond this. */
    @api maxHeight;
    /** Don't sort locally; only fire `sort` (for server-side sorting). */
    @api externalSort = false;
    @api emptyMessage = 'No records to display';
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;
    /** auto | table | cards */
    @api layout = 'auto';

    _columns = [];
    _data = [];
    _sortedBy;
    _sortDirection = 'asc';
    _selected = new Set();
    _page = 1;
    _narrow = false;
    _width = 0;
    _memo = {}; // the page's rows, kept only while one render is running
    _tableWidth = 0; // natural width of the columns, measured in table layout

    @api
    get columns() {
        return this._columns;
    }
    set columns(v) {
        this._columns = Array.isArray(v) ? v : [];
    }

    @api
    get data() {
        return this._data;
    }
    set data(v) {
        this._data = Array.isArray(v) ? v : [];
        // drop selections that no longer exist
        const keys = new Set(this._data.map(this._keyer()));
        this._selected = new Set([...this._selected].filter((k) => keys.has(k)));
    }

    @api
    get sortedBy() {
        return this._sortedBy;
    }
    set sortedBy(v) {
        this._sortedBy = v;
    }

    /** asc | desc */
    @api
    get sortedDirection() {
        return this._sortDirection;
    }
    set sortedDirection(v) {
        this._sortDirection = v === 'desc' ? 'desc' : 'asc';
    }

    /** Keys of the selected rows. Set it to preselect. */
    @api
    get selectedRows() {
        const keyOf = this._keyer();
        return this._data.filter((r) => this._selected.has(keyOf(r)));
    }

    @api
    get selectedRowKeys() {
        return [...this._selected];
    }
    set selectedRowKeys(v) {
        this._selected = new Set((Array.isArray(v) ? v : []).map(String));
    }

    get isCards() {
        if (this.layout === 'cards') return true;
        if (this.layout === 'table') return false;
        return this._narrow;
    }

    get surfaceClass() {
        return `lg dt${this.tone === 'dark' ? ' lg--dark dt--dark' : ''}${this.isCards ? ' dt--cards' : ''}${this.isCards && this._width >= 520 ? ' dt--cards-wide' : ''}${this.selectable ? ' dt--selectable' : ''}`;
    }

    renderedCallback() {
        this._memo.rows = undefined;
        if (!this._stopWidth) {
            const root = this.template.querySelector('.dt');
            if (root) {
                this._stopWidth = observeWidth(root, (w) => {
                    this._width = w;
                    this._updateNarrow();
                });
            }
        }
        if (!this.isCards) {
            const table = this.template.querySelector('.dt-table');
            if (table && table.scrollWidth !== this._tableWidth) {
                this._tableWidth = table.scrollWidth;
                this._updateNarrow();
            }
        }
        super.renderedCallback();
    }

    _updateNarrow() {
        const need = Math.max(CARD_BREAKPOINT, this._tableWidth);
        const narrow = this._width > 0 && this._width < need;
        if (narrow !== this._narrow) this._narrow = narrow;
    }

    disconnectedCallback() {
        if (this._stopWidth) this._stopWidth();
        this._stopWidth = null;
        super.disconnectedCallback();
    }

    get scrollStyle() {
        const h = safeCssLength(this.maxHeight, '');
        return h ? `max-height:${h}` : '';
    }

    /**
     * Returns keyOf(row): the row's key-field value, or its position in `data` when that is
     * missing. Positions are looked up once per call of _keyer(), not once per row.
     */
    _keyer() {
        let places;
        return (row) => {
            const v = row ? row[this.keyField] : undefined;
            if (v !== undefined && v !== null) return String(v);
            if (!places) {
                places = new Map();
                this._data.forEach((r, i) => !places.has(r) && places.set(r, i));
            }
            return `__row-${places.has(row) ? places.get(row) : -1}`;
        };
    }

    get selectAllLabel() {
        return this.showPaginator ? 'Select page' : 'Select all';
    }

    get colspan() {
        return this._columns.length + (this.selectable ? 1 : 0);
    }

    get totalCount() {
        return this._data.length;
    }

    get isEmpty() {
        return this._data.length === 0;
    }

    get showPaginator() {
        return Number(this.pageSize) > 0 && this._data.length > Number(this.pageSize);
    }

    get pageCount() {
        const size = Number(this.pageSize);
        return size > 0 ? Math.max(1, Math.ceil(this._data.length / size)) : 1;
    }

    get currentPage() {
        return Math.min(this._page, this.pageCount);
    }

    get headerCells() {
        return this._columns.map((c) => {
            const sorted = this._sortedBy === c.fieldName;
            let className = 'dt-th';
            if (ALIGN_RIGHT.has(c.type)) className += ' dt-right';
            if (sorted) className += ' dt-th--sorted';
            return {
                label: c.label,
                fieldName: c.fieldName,
                sortable: Boolean(c.sortable),
                className,
                ariaSort: c.sortable ? (sorted ? (this._sortDirection === 'asc' ? 'ascending' : 'descending') : 'none') : undefined,
                arrowClass: `dt-arrow${sorted ? ' dt-arrow--on' : ''}${sorted && this._sortDirection === 'asc' ? ' dt-arrow--asc' : ''}`
            };
        });
    }

    get sortedData() {
        const rows = [...this._data];
        if (this.externalSort || !this._sortedBy) return rows;
        const col = this._columns.find((c) => c.fieldName === this._sortedBy) || {};
        const dir = this._sortDirection === 'desc' ? -1 : 1;
        const field = this._sortedBy;
        const value = (r) => {
            const v = read(r, field);
            if (v === undefined || v === null || v === '') return null;
            if (!DATES.has(col.type) && !ALIGN_RIGHT.has(col.type)) return v;
            const n = DATES.has(col.type) ? Date.parse(v) : Number(v);
            return Number.isNaN(n) ? null : n;
        };
        // read each value once, not once per comparison
        const pairs = rows.map((r) => [value(r), r]);
        pairs.sort(([va], [vb]) => {
            if (va === null && vb === null) return 0;
            if (va === null) return 1; // blanks last
            if (vb === null) return -1;
            if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * dir;
            return COLLATOR.compare(String(va), String(vb)) * dir;
        });
        return pairs.map(([, r]) => r);
    }

    get visibleData() {
        const rows = this.sortedData;
        const size = Number(this.pageSize);
        if (!(size > 0)) return rows;
        const start = (this.currentPage - 1) * size;
        return rows.slice(start, start + size);
    }

    // The template asks for this several times per render, and each answer needs the whole
    // sort, so it is worked out once. It is dropped after every render because a parent may
    // change a tracked array in place.
    get pageRows() {
        if (!this._memo.rows) this._memo.rows = this._buildRows();
        return this._memo.rows;
    }

    _buildRows() {
        const keyOf = this._keyer();
        return this.visibleData.map((row) => {
            const key = keyOf(row);
            const selected = this._selected.has(key);
            const first = this._columns[0];
            const name = first ? read(row, first.fieldName) : key;
            return {
                key,
                selected,
                ariaSelected: this.selectable ? String(selected) : undefined,
                selectLabel: `Select ${name}`,
                className: `dt-row${selected ? ' dt-row--selected' : ''}${this.clickableRows ? ' dt-row--click lg-focus' : ''}`,
                tabIndex: this.clickableRows ? '0' : undefined,
                cells: this._columns.map((c) => this._cell(row, c))
            };
        });
    }

    get allSelected() {
        const rows = this.pageRows;
        return rows.length > 0 && rows.every((r) => r.selected);
    }

    get someSelected() {
        const rows = this.pageRows;
        return !this.allSelected && rows.some((r) => r.selected);
    }

    _cell(row, col) {
        const raw = read(row, col.fieldName);
        let className = 'dt-td';
        if (ALIGN_RIGHT.has(col.type)) className += ' dt-right dt-num';
        if (col === this._columns[0]) className += ' dt-td--primary';
        const cell = { key: col.fieldName, className, label: col.label, display: this._format(raw, col), isBadge: false };
        if (col.type === 'badge' && raw !== undefined && raw !== null && raw !== '') {
            const wanted = col.variants && col.variants[raw];
            const variant = BADGE_VARIANTS.has(wanted) ? wanted : 'neutral';
            cell.isBadge = true;
            cell.badgeClass = `dt-badge dt-badge--${variant}`;
        }
        return cell;
    }

    _format(value, col) {
        if (value === undefined || value === null || value === '') return '';
        try {
            switch (col.type) {
                case 'number':
                    return numberFormat({ maximumFractionDigits: 2 }).format(value);
                case 'currency': {
                    // whole amounts drop the cents; anything else keeps the currency's decimals
                    const whole = Number.isInteger(Number(value));
                    return numberFormat({
                        style: 'currency',
                        currency: col.currencyCode || 'USD',
                        ...(whole ? { minimumFractionDigits: 0, maximumFractionDigits: 0 } : {})
                    }).format(value);
                }
                case 'percent':
                    return numberFormat({ style: 'percent', maximumFractionDigits: 1 }).format(value);
                case 'percent-fixed':
                    return numberFormat({ style: 'percent', maximumFractionDigits: 1 }).format(value / 100);
                case 'datetime':
                    return formatWhen(value);
                case 'date': {
                    // Salesforce date fields arrive as YYYY-MM-DD, which JavaScript reads as
                    // UTC midnight: format those in UTC so they don't show the day before
                    // west of Greenwich. Datetimes keep the user's time zone.
                    const d = new Date(value);
                    const opts = { year: 'numeric', month: 'short', day: 'numeric' };
                    if (DATE_ONLY.test(String(value))) opts.timeZone = 'UTC';
                    return Number.isNaN(d.getTime()) ? String(value) : dateFormat(opts).format(d);
                }
                default:
                    return String(value);
            }
        } catch (e) {
            return String(value);
        }
    }

    _emitSelection() {
        this.dispatchEvent(new CustomEvent('rowselection', { detail: { selectedRows: this.selectedRows } }));
    }

    handleSort(event) {
        const field = event.currentTarget.dataset.field;
        if (this._sortedBy === field) {
            this._applySort(field, this._sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            this._applySort(field, 'asc');
        }
    }

    _applySort(field, direction) {
        this._sortedBy = field;
        this._sortDirection = direction;
        this._page = 1;
        this.dispatchEvent(new CustomEvent('sort', { detail: { fieldName: field, sortDirection: direction } }));
    }

    // ---- card layout toolbar: select all + "Sort by" picker ----

    get sortableColumns() {
        return this._columns.filter((c) => c.sortable);
    }

    get hasSortable() {
        return this.sortableColumns.length > 0;
    }

    get showCardBar() {
        return this.isCards && (this.selectable || this.hasSortable);
    }

    get isUnsorted() {
        return !this._sortedBy;
    }

    get sortOptions() {
        const options = this.sortableColumns.map((c) => ({
            value: c.fieldName,
            label: c.label,
            selected: c.fieldName === this._sortedBy
        }));
        if (!this._sortedBy) options.unshift({ value: '', label: 'None', selected: true });
        return options;
    }

    get sortDirectionLabel() {
        return this._sortDirection === 'desc' ? 'Descending, switch to ascending' : 'Ascending, switch to descending';
    }

    get dirArrowClass() {
        return `dt-dir-arrow${this._sortDirection === 'asc' ? ' dt-arrow--asc' : ''}`;
    }

    handleSortSelect(event) {
        const field = event.target.value;
        if (field) this._applySort(field, 'asc');
    }

    handleSortDirection() {
        if (this._sortedBy) this._applySort(this._sortedBy, this._sortDirection === 'asc' ? 'desc' : 'asc');
    }

    handleSelectAll(event) {
        const checked = event.detail.checked;
        const next = new Set(this._selected);
        this.visibleData.map(this._keyer()).forEach((key) => (checked ? next.add(key) : next.delete(key)));
        this._selected = next;
        this._emitSelection();
    }

    handleRowSelect(event) {
        const key = event.currentTarget.dataset.key;
        const next = new Set(this._selected);
        if (event.detail.checked) next.add(key);
        else next.delete(key);
        this._selected = next;
        this._emitSelection();
    }

    stopClick(event) {
        event.stopPropagation();
    }

    handleRowClick(event) {
        const key = event.currentTarget.dataset.key;
        const keyOf = this._keyer();
        const row = this._data.find((r) => keyOf(r) === key);
        if (row) this.dispatchEvent(new CustomEvent('rowclick', { detail: { row } }));
    }

    handleRowKey(event) {
        // only when the row itself has focus, not a checkbox inside it
        if (!this.clickableRows || event.target !== event.currentTarget) return;
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        this.handleRowClick(event);
    }

    handlePage(event) {
        this._page = event.detail.page;
        const scroller = this.template.querySelector('.dt-scroll');
        if (scroller) scroller.scrollTop = 0;
    }
}
