import { LightningElement, api } from 'lwc';
import { FlowAttributeChangeEvent } from 'lightning/flowSupport';
import { pointIn, trackPointer } from 'c/silicaMotion';

const W = 600;
const H = 200;

/**
 * Screen Flow input: draw a signature, or type it. Hands back a PNG data URL and the time.
 * It records a mark; whether that is legally enough depends on your process.
 */
export default class SilicaFlowSignature extends LightningElement {
    @api label = 'Signature';
    @api required = false;
    @api tone = 'light';
    @api signature;
    @api signedAt;

    typing = false;
    signed = false;
    _signerName = '';
    _last;
    _ready = false;

    @api
    get signerName() {
        return this._signerName;
    }
    set signerName(v) {
        this._signerName = v || '';
    }
    // coming Back to the screen: Flow hands the signature in again, so redraw it
    renderedCallback() {
        if (this._ready) return;
        this._ready = true;
        const src = String(this.signature || '');
        if (!src.startsWith('data:image/png;base64,')) return;
        const image = new Image();
        image.onload = () => {
            if (this.signed) return;
            this._ctx.drawImage(image, 0, 0, W, H);
            this.signed = true;
        };
        image.src = src;
    }
    get rootClass() {
        return `si sg${this.signed ? ' sg--signed' : ''}${this.tone === 'dark' ? ' si--dark' : ''}`;
    }
    get modeText() {
        return this.typing ? 'Draw instead' : 'Type instead';
    }
    get hint() {
        return this.typing ? 'Type your full name' : 'Sign above the line';
    }
    get _ctx() {
        const g = this.template.querySelector('canvas').getContext('2d');
        // always dark ink on a light pad, so the saved image is readable anywhere
        g.strokeStyle = '#14213d';
        g.fillStyle = '#14213d';
        g.lineCap = 'round';
        g.lineJoin = 'round';
        return g;
    }
    _at(event) {
        const p = pointIn(this.template.querySelector('canvas'), event);
        return { x: p.fx * W, y: p.fy * H, t: event.timeStamp, w: 4 };
    }
    handleDown(event) {
        if (this.typing || event.button) return;
        this._last = this._at(event);
        trackPointer(event, (e) => this.handleMove(e), () => this.handleUp());
        const g = this._ctx;
        g.beginPath();
        g.arc(this._last.x, this._last.y, 2, 0, Math.PI * 2);
        g.fill();
    }
    handleMove(event) {
        if (!this._last) return;
        const p = this._at(event);
        const a = this._last;
        // slower strokes lay down more ink
        const speed = Math.hypot(p.x - a.x, p.y - a.y) / Math.max(1, p.t - a.t);
        p.w = a.w * 0.7 + Math.max(1.6, 5.5 - speed * 1.6) * 0.3;
        const g = this._ctx;
        g.lineWidth = p.w;
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(p.x, p.y);
        g.stroke();
        this._last = p;
    }
    handleUp() {
        if (!this._last) return;
        this._last = undefined;
        this._save();
    }
    handleName(event) {
        this._signerName = event.target.value;
        this.dispatchEvent(new FlowAttributeChangeEvent('signerName', this._signerName));
        const g = this._ctx;
        g.clearRect(0, 0, W, H);
        const name = this._signerName.trim();
        if (!name) {
            this._forget();
            return;
        }
        g.font = 'italic 64px "Snell Roundhand", "Segoe Script", "Brush Script MT", cursive';
        g.textAlign = 'center';
        g.fillText(name, W / 2, 128, W - 40);
        this._save();
    }
    _save() {
        this.signed = true;
        this.signature = this.template.querySelector('canvas').toDataURL('image/png');
        this.signedAt = new Date().toISOString();
        this._tell();
    }
    _forget() {
        this.signed = false;
        this.signature = '';
        this.signedAt = null;
        this._tell();
    }
    _tell() {
        this.dispatchEvent(new FlowAttributeChangeEvent('signature', this.signature));
        this.dispatchEvent(new FlowAttributeChangeEvent('signedAt', this.signedAt));
    }
    clear() {
        this._ctx.clearRect(0, 0, W, H);
        this._forget();
    }
    toggleMode() {
        this.clear();
        this.typing = !this.typing;
    }
    @api validate() {
        const ok = !this.required || this.signed;
        return ok ? { isValid: true } : { isValid: false, errorMessage: 'Add your signature to continue.' };
    }
}
