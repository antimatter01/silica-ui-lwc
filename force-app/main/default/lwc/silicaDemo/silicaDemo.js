import { LightningElement } from 'lwc';

const DARK_WALLPAPERS = new Set(['graphite', 'dusk', 'photo']);
// a picked photo is scaled to fit this before use, so huge camera files stay light
const PHOTO_MAX_EDGE = 2400;
const PHOTO_MAX_BYTES = 25 * 1024 * 1024; // larger files could stall the tab while decoding

const EMPTY_FORM = {
    name: '',
    email: '',
    amount: '',
    notes: '',
    discount: 10,
    probability: 50,
    priority: 'medium',
    autoSend: true,
    terms: false
};

const ACCOUNTS = ['Acme', 'Globex', 'Initech', 'Umbrella', 'Stark', 'Wayne', 'Wonka', 'Hooli', 'Soylent', 'Tyrell', 'Cyberdyne', 'Vandelay'];
const STAGES = ['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
const PRODUCTS = ['Renewal', 'Expansion', 'Pilot', 'Platform deal', 'Add-on seats'];

function sampleOpportunities() {
    const rows = [];
    for (let i = 0; i < 23; i++) {
        const stage = STAGES[(i * 5 + 2) % STAGES.length];
        const account = ACCOUNTS[i % ACCOUNTS.length];
        const month = (i % 12) + 1;
        rows.push({
            id: `opp-${i + 1}`,
            name: `${account} ${PRODUCTS[i % PRODUCTS.length]}`,
            account,
            stage,
            amount: 4000 + ((i * 7919) % 160) * 750,
            probability: stage === 'Closed Won' ? 1 : stage === 'Closed Lost' ? 0 : ((i * 13) % 9) / 10 + 0.1,
            closeDate: `2027-${String(month).padStart(2, '0')}-${String(((i * 3) % 27) + 1).padStart(2, '0')}`
        });
    }
    return rows;
}

export default class SilicaDemo extends LightningElement {
    preset = 'aurora';
    customPhoto;
    customPhotoName;
    look = 'liquid';
    range = 'week';
    tab = 'overview';
    notifications = true;
    modalOpen = false;

    form = { ...EMPTY_FORM };
    formResult = '';

    opportunities = sampleOpportunities();
    selectedCount = 0;
    lastClicked = '';
    sortInfo = 'Amount, high to low';
    bigPage = 1;

    presetOptions = [
        { label: 'Aurora', value: 'aurora' },
        { label: 'Sunset', value: 'sunset' },
        { label: 'Ocean', value: 'ocean' },
        { label: 'Graphite', value: 'graphite' },
        { label: 'Dusk', value: 'dusk' },
        { label: 'Photo', value: 'photo' }
    ];

    lookOptions = [
        { label: 'Liquid', value: 'liquid' },
        { label: 'Frost', value: 'frost' },
        { label: 'Frost dark', value: 'frost-dark' }
    ];

    rangeOptions = [
        { label: 'Day', value: 'day' },
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' },
        { label: 'Year', value: 'year' }
    ];

    tabs = [
        { label: 'Overview', value: 'overview', icon: '◎' },
        { label: 'Forms', value: 'forms', icon: '✎' },
        { label: 'Data', value: 'data', icon: '▦' }
    ];

    priorityOptions = [
        { label: 'Low', value: 'low' },
        { label: 'Medium', value: 'medium' },
        { label: 'High', value: 'high' },
        { label: 'Critical (disabled)', value: 'critical', disabled: true }
    ];

    columns = [
        { label: 'Opportunity', fieldName: 'name', sortable: true },
        { label: 'Account', fieldName: 'account', sortable: true },
        {
            label: 'Stage',
            fieldName: 'stage',
            type: 'badge',
            sortable: true,
            variants: {
                Prospecting: 'neutral',
                Qualification: 'info',
                Proposal: 'info',
                Negotiation: 'warning',
                'Closed Won': 'success',
                'Closed Lost': 'error'
            }
        },
        { label: 'Amount', fieldName: 'amount', type: 'currency', currencyCode: 'USD', sortable: true },
        { label: 'Probability', fieldName: 'probability', type: 'percent', sortable: true },
        { label: 'Close date', fieldName: 'closeDate', type: 'date', sortable: true }
    ];

    /** what the glass sits on; frost and the components' text follow it */
    get wallpaperTone() {
        return this.isDarkWallpaper ? 'dark' : 'light';
    }

    get tone() {
        return this.look === 'frost-dark' ? 'dark' : this.wallpaperTone;
    }

    get isOverview() {
        return this.tab === 'overview';
    }

    get isForms() {
        return this.tab === 'forms';
    }

    get isData() {
        return this.tab === 'data';
    }

    get notificationsLabel() {
        return this.notifications ? 'on' : 'off';
    }

    get formSummary() {
        const f = this.form;
        return `${f.name || 'Untitled'} · ${f.discount}% discount · ${f.probability}% probability · ${f.priority} priority`;
    }

    get dataSummary() {
        let text = `${this.opportunities.length} opportunities · ${this.selectedCount} selected · sorted by ${this.sortInfo}`;
        if (this.lastClicked) text += ` · last clicked: ${this.lastClicked}`;
        return text;
    }

    get isDarkWallpaper() {
        return DARK_WALLPAPERS.has(this.preset);
    }

    // Every look works on every wallpaper (text follows the wallpaper's tone), so
    // changing one row never changes the other.
    handleLook(event) {
        this.look = event.detail.value;
    }

    get isPhoto() {
        return this.preset === 'photo';
    }

    get photoStatus() {
        return this.customPhoto ? `Your photo: ${this.customPhotoName}` : 'Default photo (the silicaPhoto static resource)';
    }

    choosePhoto() {
        const input = this.template.querySelector('.photo-input');
        if (input) {
            input.value = '';
            input.click();
        }
    }

    resetPhoto() {
        this.customPhoto = undefined;
        this.customPhotoName = undefined;
    }

    // The picked file stays in the browser: it is drawn to a canvas, scaled down and
    // turned into a data URL for the backdrop. Nothing is uploaded or saved.
    handlePhotoFile(event) {
        const file = event.target.files && event.target.files[0];
        if (!file || !file.type.startsWith('image/') || file.size > PHOTO_MAX_BYTES) return;
        const reader = new FileReader();
        reader.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, PHOTO_MAX_EDGE / Math.max(img.naturalWidth, img.naturalHeight));
                const canvas = document.createElement('canvas');
                canvas.width = Math.round(img.naturalWidth * scale);
                canvas.height = Math.round(img.naturalHeight * scale);
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
                this.customPhoto = canvas.toDataURL('image/jpeg', 0.85);
                this.customPhotoName = file.name;
            };
            img.src = reader.result;
        };
        reader.readAsDataURL(file);
    }

    handlePreset(event) {
        this.preset = event.detail.value;
    }

    handleRange(event) {
        this.range = event.detail.value;
    }

    handleTab(event) {
        this.tab = event.detail.value;
    }

    handleNotifications(event) {
        this.notifications = event.detail.checked;
    }

    handleField(event) {
        const field = event.currentTarget.dataset.field;
        this.form = { ...this.form, [field]: event.detail.value };
        this.formResult = '';
    }

    handleCheck(event) {
        const field = event.currentTarget.dataset.field;
        this.form = { ...this.form, [field]: event.detail.checked };
        this.formResult = '';
    }

    submitForm() {
        const fields = [...this.template.querySelectorAll('c-silica-input')];
        // reportValidity on every field so all errors show at once
        const valid = fields.map((f) => f.reportValidity()).every(Boolean);
        if (!valid) {
            this.formResult = 'Fix the highlighted fields first.';
            return;
        }
        if (!this.form.terms) {
            this.formResult = 'Agree to the terms to continue.';
            return;
        }
        this.formResult = `Saved "${this.form.name}" (demo only, nothing was sent).`;
    }

    resetForm() {
        this.form = { ...EMPTY_FORM };
        this.formResult = '';
    }

    handleSelection(event) {
        this.selectedCount = event.detail.selectedRows.length;
    }

    handleRowClick(event) {
        this.lastClicked = event.detail.row.name;
    }

    handleSort(event) {
        const col = this.columns.find((c) => c.fieldName === event.detail.fieldName);
        this.sortInfo = `${col ? col.label : event.detail.fieldName}, ${event.detail.sortDirection === 'asc' ? 'ascending' : 'descending'}`;
    }

    handleBigPage(event) {
        this.bigPage = event.detail.page;
    }

    openModal() {
        this.modalOpen = true;
    }

    closeModal() {
        this.modalOpen = false;
    }
}
