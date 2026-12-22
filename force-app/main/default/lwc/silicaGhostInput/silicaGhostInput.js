import { LightningElement, api } from 'lwc';
import { toList } from 'c/silicaUtils';

/**
 * Suggests how the sentence might continue. Tab accepts it, Right Arrow at the end takes one
 * word, Escape hides it. Give it `phrases` to match against, or set `completion` yourself
 * from a prompt or Apex on `draftchange` { value }. Fires `accept` { text, value }.
 */
export default class SilicaGhostInput extends LightningElement {
    @api label = 'Reply';
    @api placeholder = '';
    /** Ready-made sentences to complete from. */
    @api phrases = [];
    /** Text to offer after the current value; wins over phrases. */
    @api completion = '';
    @api rows = 3;
    /** light | dark */
    @api tone = 'light';

    _value = '';
    _dismissed = '';

    @api
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v === undefined || v === null ? '' : String(v);
    }
    get ghost() {
        if (this._dismissed && this._dismissed === this._value) return '';
        if (this.completion) return this.completion;
        // complete the sentence being typed, so it keeps working after the first one
        const part = this._value.split(/[.!?\n]\s*/).pop();
        if (part.trim().length < 2) return '';
        const low = part.toLowerCase();
        const hit = toList(this.phrases).find((p) => p.length > part.length && p.toLowerCase().startsWith(low));
        return hit ? hit.slice(part.length) : '';
    }
    get spoken() {
        return this.ghost ? `Suggestion: ${this.ghost}. Press Tab to accept.` : '';
    }
    get rootClass() {
        return `si gh${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    @api focus() {
        this.template.querySelector('textarea').focus();
    }
    renderedCallback() {
        const t = this.template.querySelector('textarea');
        if (t && t.value !== this._value) t.value = this._value;
    }
    handleInput(event) {
        this._set(event.target.value);
    }
    handleScroll(event) {
        this.template.querySelector('.gh-mirror').scrollTop = event.target.scrollTop;
    }
    handleKey(event) {
        const g = this.ghost;
        if (!g) return;
        const t = event.target;
        const atEnd = t.selectionStart === this._value.length && t.selectionEnd === t.selectionStart;
        if (event.key === 'Tab' && !event.shiftKey && atEnd) {
            event.preventDefault();
            this._accept(g);
        } else if (event.key === 'ArrowRight' && atEnd) {
            event.preventDefault();
            this._accept(g.match(/^\s*\S+/)[0]);
        } else if (event.key === 'Escape') {
            event.stopPropagation();
            this._dismissed = this._value;
        }
    }
    acceptAll() {
        this._accept(this.ghost);
        this.focus();
    }
    _accept(text) {
        this._set(this._value + text);
        this.dispatchEvent(new CustomEvent('accept', { detail: { text, value: this._value } }));
    }
    _set(v) {
        this._value = v;
        this.dispatchEvent(new CustomEvent('draftchange', { detail: { value: v } }));
    }
}
