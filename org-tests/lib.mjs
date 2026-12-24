// Drives the test pages in a real org: node run.mjs <page> <org alias> <screenshot folder>
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
const puppeteer = createRequire(import.meta.url)('puppeteer-core');
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export async function open(org, path, { width = 1360, height = 900 } = {}) {
    const link = () => JSON.parse(execFileSync('sf', ['org', 'open', '--target-org', org, '--path', path, '--url-only', '--json'], { stdio: ['ignore', 'pipe', 'ignore'] })).result.url;
    const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
    const p = await browser.newPage();
    await p.setViewport({ width, height });
    const errors = [];
    p.on('pageerror', (e) => errors.push(String(e).slice(0, 300)));
    p.on('console', (m) => m.type() === 'error' && !/Failed to load resource|Content Security|Refused to/.test(m.text()) && errors.push('console: ' + m.text().slice(0, 300)));
    // the sign-in link works once and can fail when several sessions start together
    for (let i = 0; i < 4; i++) {
        await p.goto(link(), { waitUntil: 'domcontentloaded' });
        await sleep(4000 + i * 2000);
        if (!(await p.$('#username').catch(() => null))) break;
    }
    // puppeteer's own world sees the real DOM, not the one Salesforce's shadow patch shows
    const world = () => p.mainFrame().isolatedRealm();
    const ev = (fn, ...a) => world().evaluate(fn, ...a);
    const results = [];
    const t = {
        p, browser, errors, ev, results,
        ok(name, pass, info = '') { results.push([Boolean(pass), name, info]); console.log(pass ? 'ok  ' : 'BUG ', name, pass ? '' : typeof info === 'string' ? info : JSON.stringify(info)); },
        async until(fn, arg, ms = 25000) { for (const end = Date.now() + ms; Date.now() < end; await sleep(300)) { const v = await ev(fn, arg).catch(() => null); if (v) return v; } return null; },
        log: () => ev(() => JSON.parse(document.querySelector('[data-log]').textContent || '[]')),
        text: (sel) => ev((s) => (document.querySelector(s) || {}).innerText || '', sel),
        async el(sel, text, nth = 0) {
            const h = await world().evaluateHandle((s, x, n) => {
                const vis = (e) => e.getClientRects().length;
                const all = [...document.querySelectorAll(s)].filter((e) => vis(e) && (!x || (e.innerText || e.textContent || '').toLowerCase().includes(x.toLowerCase())));
                return all[n] || null;
            }, sel, text, nth);
            const e = h.asElement();
            if (!e) throw Error(`no element ${sel} ${text || ''}`);
            await e.evaluate((x) => x.scrollIntoView({ block: 'center', inline: 'nearest' }));
            await sleep(120);
            return e;
        },
        async click(sel, text, nth) { const e = await t.el(sel, text, nth); const b = await e.boundingBox(); await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await sleep(350); return e; },
        async type(sel, text) { await t.click(sel); await p.keyboard.type(text, { delay: 15 }); await sleep(400); },
        async step(name, fn) { try { await fn(); } catch (e) { t.ok(name, false, 'could not run: ' + e.message.slice(0, 200)); } },
        last: async (type, from) => (await t.log()).filter((e) => e.type === type && (!from || e.from === from)).pop()
    };
    return t;
}
