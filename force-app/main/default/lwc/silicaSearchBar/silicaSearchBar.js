import { LightningElement, api } from 'lwc';
import { SilicaSurface, toList } from 'c/silicaUtils';

const WAIT = 250;

/**
 * Store search with suggestions. suggestions: [{ id, label, sublabel, imageUrl }]
 * Fires `termchange` { term } (debounced; look up suggestions here), `search` { term },
 * and `suggestionselect` { id, label }.
 */
export default class SilicaSearchBar extends SilicaSurface(LightningElement) {
    @api label = 'Search';
    @api placeholder = 'Search products';
    @api suggestions = [];
    @api loading = false;
    /** light | dark */
    @api tone = 'light';
    @api disableLiquid = false;

    _term = '';
    _open = false;
    _active = -1;
    _timer;

    @api
    get value() {
        return this._term;
    }
    set value(v) {
        this._term = v === undefined || v === null ? '' : String(v);
    }
    @api focus() {
        const input = this.template.querySelector('input');
        if (input) input.focus();
    }

    get rootClass() {
        return `si root${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get surfaceClass() {
        return `lg bar${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get listClass() {
        return `lg drop${this.tone === 'dark' ? ' lg--dark' : ''}`;
    }
    get options() {
        return toList(this.suggestions).map((s, i) => ({
            id: s.id,
            i,
            label: s.label,
            sublabel: s.sublabel,
            imageUrl: s.imageUrl,
            domId: `opt-${i}`,
            selected: i === this._active ? 'true' : 'false',
            cls: `opt${i === this._active ? ' opt--on' : ''}`
        }));
    }
    get isOpen() {
        return this._open && this._term.trim() !== '' && this.options.length > 0;
    }
    get isClosed() {
        return !this.isOpen;
    }
    get expanded() {
        return this.isOpen ? 'true' : 'false';
    }
    get activeId() {
        return this.isOpen && this._active >= 0 ? `opt-${this._active}` : undefined;
    }
    get hasTerm() {
        return this._term !== '';
    }
    get status() {
        if (this.loading) return 'Searching';
        const n = this.options.length;
        return this.isOpen ? `${n} ${n === 1 ? 'suggestion' : 'suggestions'}` : '';
    }

    disconnectedCallback() {
        clearTimeout(this._timer);
        super.disconnectedCallback();
    }

    handleInput(event) {
        this._term = event.target.value;
        this._open = true;
        this._active = -1;
        this._announce(WAIT);
    }
    _announce(wait) {
        clearTimeout(this._timer);
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timer = setTimeout(() => {
            this.dispatchEvent(new CustomEvent('termchange', { detail: { term: this._term.trim() } }));
        }, wait);
    }
    handleFocus() {
        this._open = true;
    }
    handleBlur() {
        this._open = false;
        this._active = -1;
    }
    handleKey(event) {
        const n = this.options.length;
        if (event.key === 'Escape') {
            if (this.isOpen) event.stopPropagation(); // don't also close a surrounding modal
            this._open = false;
            this._active = -1;
        } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && n) {
            event.preventDefault();
            this._open = true;
            const dir = event.key === 'ArrowDown' ? 1 : -1;
            // -1 is the text field itself, so the arrows pass through it
            this._active = ((this._active + 1 + dir + n + 1) % (n + 1)) - 1;
        } else if (event.key === 'Enter' && this.activeId) {
            event.preventDefault();
            this._pick(this._active);
        }
    }
    // mousedown would blur the field and close the list before the click lands
    keepFocus(event) {
        event.preventDefault();
    }
    handleOption(event) {
        this._pick(Number(event.currentTarget.dataset.i));
    }
    _pick(i) {
        const s = toList(this.suggestions)[i];
        if (!s) return;
        clearTimeout(this._timer);
        this._term = s.label;
        this._open = false;
        this._active = -1;
        this.dispatchEvent(new CustomEvent('suggestionselect', { detail: { id: s.id, label: s.label } }));
    }
    handleSubmit(event) {
        event.preventDefault();
        clearTimeout(this._timer);
        this._open = false;
        this.dispatchEvent(new CustomEvent('search', { detail: { term: this._term.trim() } }));
    }
    handleClear() {
        this._term = '';
        this._announce(0);
        this.focus();
    }
}
