import { LightningElement, api } from 'lwc';
import { SilicaSurface, prefersReducedMotion, safeCssLength, safeHref, toList, toNumber } from 'c/silicaUtils';

/**
 * Hero carousel. slides: [{ id, eyebrow, heading, text, imageUrl, buttonLabel, url }]
 * Native scrolling, so touch swipes work. Autoplay is off unless `autoplay` (seconds) is
 * set; it pauses on hover and focus, has a pause button, and never runs with reduced motion.
 * Fires `slidechange` { index } and `slideclick` { id } (cancelable, for NavigationMixin).
 */
export default class SilicaCarousel extends SilicaSurface(LightningElement) {
    @api slides = [];
    @api label = 'Featured';
    /** Seconds per slide; 0 turns it off. */
    @api autoplay = 0;
    @api height = '380px';
    @api disableLiquid = false;

    _index = 0;
    _paused = false;
    _hold = false;
    _timer;

    get list() {
        return toList(this.slides);
    }
    get items() {
        return this.list.map((s, i) => {
            const on = i === this._index;
            return {
                id: s.id,
                eyebrow: s.eyebrow,
                heading: s.heading,
                text: s.text,
                imageUrl: s.imageUrl,
                buttonLabel: s.buttonLabel,
                href: safeHref(s.url),
                hidden: on ? 'false' : 'true',
                tab: on ? '0' : '-1',
                position: `${i + 1} of ${this.list.length}`,
                i,
                dotCls: `dot${on ? ' dot--on' : ''}`,
                dotLabel: `Go to slide ${i + 1}`,
                dotCurrent: on ? 'true' : undefined
            };
        });
    }
    get hasMany() {
        return this.list.length > 1;
    }
    get trackStyle() {
        return `height:${safeCssLength(this.height, '380px')}`;
    }
    get canPlay() {
        return this.hasMany && toNumber(this.autoplay, 0) > 0 && !prefersReducedMotion();
    }
    get playLabel() {
        return this._paused ? 'Start slideshow' : 'Pause slideshow';
    }
    get playIcon() {
        return this._paused ? 'M8 5l11 7-11 7z' : 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z';
    }
    get live() {
        return this.canPlay && !this._paused ? 'off' : 'polite';
    }

    connectedCallback() {
        this._schedule();
    }
    renderedCallback() {
        super.renderedCallback();
        // slides or autoplay often arrive after the first render
        if (!this._timer) this._schedule();
    }
    disconnectedCallback() {
        clearTimeout(this._timer);
        this._timer = undefined;
        super.disconnectedCallback();
    }
    // one timer at a time, re-armed after every change of slide or state
    _schedule() {
        clearTimeout(this._timer);
        this._timer = undefined;
        if (!this.canPlay || this._paused || this._hold) return;
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        this._timer = setTimeout(() => {
            this._go(this._index + 1);
            this._schedule();
        }, Math.max(2, toNumber(this.autoplay)) * 1000);
    }

    _go(i) {
        const n = this.list.length;
        const track = this.template.querySelector('.track');
        if (!n || !track) return;
        const to = (i + n) % n;
        // scrollTo({...}) throws under Lightning Web Security; CSS scroll-behavior makes this smooth
        track.scrollLeft = to * track.clientWidth;
    }
    // the scroll position is the source of truth, for swipes and buttons alike
    handleScroll(event) {
        const track = event.currentTarget;
        const i = Math.round(track.scrollLeft / (track.clientWidth || 1));
        if (i === this._index || i < 0 || i >= this.list.length) return;
        this._index = i;
        this.dispatchEvent(new CustomEvent('slidechange', { detail: { index: i } }));
        this._schedule();
    }
    previous() {
        this._go(this._index - 1);
    }
    next() {
        this._go(this._index + 1);
    }
    handleDot(event) {
        this._go(Number(event.currentTarget.dataset.i));
    }
    togglePlay() {
        this._paused = !this._paused;
        this._schedule();
    }
    hold() {
        this._hold = true;
        this._schedule();
    }
    release() {
        this._hold = false;
        this._schedule();
    }
    handleAction(event) {
        const go = this.dispatchEvent(
            new CustomEvent('slideclick', { detail: { id: event.currentTarget.dataset.id }, cancelable: true })
        );
        if (!go) event.preventDefault();
    }
}
