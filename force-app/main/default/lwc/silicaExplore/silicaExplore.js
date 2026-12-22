import { LightningElement, api } from 'lwc';
import { CATALOG, CLOUDS, USE_CASES } from 'c/silicaCatalog';

const cloudLabel = (value) => CLOUDS.find((c) => c.value === value).label;
const haystack = (c) =>
    [c.title, `c-silica-${c.id}`, c.summary, c.useCase, c.keywords, ...c.clouds.map(cloudLabel)].join(' ').toLowerCase();
const INDEX = new Map(CATALOG.map((c) => [c.id, haystack(c)]));

/** Demo only: searchable gallery of every component, by use case and cloud. */
export default class SilicaExplore extends LightningElement {
    @api tone = 'light';

    view = 'components';
    term = '';
    filters = {};
    openCode;
    copyNote = '';

    views = [
        { label: 'Components', value: 'components' },
        { label: 'Catalog example', value: 'catalog' },
        { label: 'Orders example', value: 'orders' },
        { label: 'Site example', value: 'site' },
        { label: 'Scene example', value: 'scenes' }
    ];

    get rootClass() {
        return `si stack${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get isGallery() {
        return this.view === 'components';
    }

    get isScenes() {
        return this.view === 'scenes';
    }

    get found() {
        const words = this.term.toLowerCase().split(/\s+/).filter(Boolean);
        return CATALOG.filter((c) => words.every((w) => INDEX.get(c.id).includes(w)));
    }
    _inUseCase(c) {
        const f = this.filters.useCase;
        return !f || f.includes(c.useCase);
    }
    _inCloud(c) {
        const f = this.filters.cloud;
        return !f || c.clouds.some((x) => f.includes(x));
    }
    // each group's counts respect the search and the other group's filter
    get facets() {
        const byCloud = this.found.filter((c) => this._inCloud(c));
        const byUse = this.found.filter((c) => this._inUseCase(c));
        const count = (list, test, value, label, picked) => ({ value, label, count: list.filter(test).length, picked });
        const keep = (o) => o.count > 0 || o.picked;
        return [
            {
                name: 'useCase',
                label: 'Use case',
                options: USE_CASES.map((u) =>
                    count(byCloud, (c) => c.useCase === u, u, u, (this.filters.useCase || []).includes(u))
                ).filter(keep)
            },
            {
                name: 'cloud',
                label: 'Cloud',
                options: CLOUDS.map((k) =>
                    count(byUse, (c) => c.clouds.includes(k.value), k.value, k.label, (this.filters.cloud || []).includes(k.value))
                ).filter(keep)
            }
        ];
    }
    get matches() {
        return this.found.filter((c) => this._inUseCase(c) && this._inCloud(c));
    }
    get sections() {
        const list = this.matches;
        return USE_CASES.map((u) => ({
            name: u,
            items: list
                .filter((c) => c.useCase === u)
                .map((c) => {
                    const open = this.openCode === c.id;
                    return {
                        ...c,
                        tag: `c-silica-${c.id}`,
                        cloudText: c.clouds.length === CLOUDS.length ? 'All clouds' : c.clouds.map(cloudLabel).join(', '),
                        cls: `card${c.wide ? ' card--wide' : ''}`,
                        open,
                        expanded: open ? 'true' : 'false',
                        codeLabel: open ? 'Hide code' : 'Show code'
                    };
                })
        })).filter((s) => s.items.length);
    }
    get resultText() {
        const n = this.matches.length;
        return `${n} ${n === 1 ? 'component' : 'components'}`;
    }
    get isEmpty() {
        return !this.matches.length;
    }

    handleView(event) {
        this.view = event.detail.value;
    }
    handleOpenPage(event) {
        this.view = event.currentTarget.dataset.page;
        // the link sits far down the gallery; bring the new page's top into view
        const top = this.template.querySelector('.views');
        top.focus();
        top.scrollIntoView();
    }
    handleTerm(event) {
        this.term = event.detail.term;
    }
    handleFilter(event) {
        this.filters = event.detail.selection;
    }
    handleReset() {
        this.term = '';
        this.filters = {};
        // the search field owns what was typed, so clear it there too
        this.template.querySelector('.search').value = '';
    }
    handleCode(event) {
        const { id } = event.currentTarget.dataset;
        this.openCode = this.openCode === id ? undefined : id;
        this.copyNote = '';
    }
    async handleCopy(event) {
        const { code } = CATALOG.find((c) => c.id === event.currentTarget.dataset.id);
        try {
            await navigator.clipboard.writeText(code);
            this.copyNote = 'Copied';
        } catch (e) {
            this.copyNote = 'Copying is blocked here. Select the code instead.';
        }
    }
}
