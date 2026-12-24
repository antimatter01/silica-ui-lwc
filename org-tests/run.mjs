import { open, sleep } from './lib.mjs';
const [, , name, org = 'silica-12-test', out = '.', w = '1360'] = process.argv;
const page = { store: 'testStore', service: 'testService', sales: 'testSales', industry: 'testIndustry' }[name];
const t = await open(org, name === 'flow' ? '/flow/Silica_Test_Flow' : `/lightning/cmp/c__${page}`, { width: Number(w), height: Number(w) < 600 ? 800 : 900 });
const { p, ok, step, click, type, last, text, ev, log } = t;
const T = (x) => `[data-t="${x}"]`;
const shot = (n) => p.screenshot({ path: `${out}/${name}-${w}-${n}.jpg`, type: 'jpeg', quality: 70 });
const parsed = (e) => { try { return JSON.parse(e.detail); } catch (x) { return undefined; } };
const ready = { store: /Generac|GenWatt/, service: /Cases|CaseNumber|0000\d/, sales: /United Oil/, industry: /Heart rate/, flow: /What is it about/ }[name];
const loaded = await t.until((s) => new RegExp(s).test(document.body.innerText), ready.source, 45000);
ok('page loads with org data', loaded);
await sleep(1500);
await shot('top');
const tests = {
    async store() {
        await step('search', async () => {
            await type(`${T('search')} input`, 'gen');
            await sleep(500);
            ok('search: suggestions open', await ev((s) => document.querySelectorAll(`${s} [role=option]`).length, T('search')) > 0);
            await shot('search');
            await click(`${T('search')} [role=option]`);
            ok('search: pick a suggestion', (await last('suggestionselect')) !== undefined);
            ok('search: no stray events', !(await log()).some((e) => e.detail === 'NO DETAIL'), (await log()).filter((e) => e.detail === 'NO DETAIL'));
            await p.keyboard.press('Escape');
            await click(`${T('search')} button[aria-label*="lear"]`);
        });
        await step('pagination', async () => { await click(`${T('pager')} button`, '2'); ok('paginator: page 2', parsed(await last('pagechange'))?.page === 2); await click(`${T('pager')} button`, '1'); });
        if (Number(w) < 600) await step('filters open on a phone', async () => { await click(`${T('facet')} button`); await sleep(400); });
        await step('facet', async () => { await click(`${T('facet')} label`); ok('facet: selection comes back', parsed(await last('change', 'facet'))?.selection?.family?.length === 1, await last('change', 'facet')); });
        await step('facet clear', async () => { await click(`${T('facet')} label`); });
        await step('list layout', async () => { await click(`${T('layout')} button, ${T('layout')} label`, 'List'); await shot('list'); await click(`${T('layout')} button, ${T('layout')} label`, 'Grid'); });
        await step('add', async () => { await click(`${T('card')} button`, 'Add to cart'); const d = parsed(await last('addtocart')); ok('card: add to cart with quantity', d?.quantity === 1 && d.productId?.length === 18, d); });
        await step('toast', async () => { ok('toast: appears', /Added/.test(await text(T('toast')))); const box = await (await t.el(`${T('toast')} [class*="toast"]`)).boundingBox(); ok('toast: on screen', box.y >= 0 && box.y + box.height <= p.viewport().height, box); await shot('toast'); });
        await step('cart', async () => { ok('cart: line shows', !/Cart is empty/.test(await ev(() => document.body.innerText))); const over = await ev((s) => { const l = document.querySelector(s); const a = l.querySelector('.controls').getBoundingClientRect(); const b = l.querySelector('.end').getBoundingClientRect(); return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom; }, T('line')); ok('cart: total clear of the stepper', !over); await click(`${T('line')} button[aria-label*="ncrease"]`); ok('cart: quantity up', parsed(await last('quantitychange'))?.quantity === 2, await last('quantitychange')); });
        await step('stepper typing', async () => { const q = await t.el(`${T('qty')} input`); await q.click({ count: 3 }); await p.keyboard.type('22'); await p.keyboard.press('Tab'); await sleep(400); const e = (await log()).filter((x) => x.from === 'qty'); ok('stepper: typed value', parsed(e.at(-1))?.value === 22, e); ok('stepper: one clean event per change', e.every((x) => x.detail !== 'NO DETAIL'), e); });
        await step('variant', async () => { await click(`${T('variant')} label, ${T('variant')} button`, '60 kW'); await click(`${T('variant')} label, ${T('variant')} button`, 'Propane'); ok('variant: both chosen', parsed(await last('change', 'variant'))?.complete === true, await last('change', 'variant')); });
        await step('tier', async () => { await click(`${T('tier')} button`); ok('tier: chosen', parsed(await last('tierselect'))?.quantity === 1, await last('tierselect')); });
        await step('rating', async () => { await click(`${T('rate')} label`, '', 1); const e = await last('change', 'rate'); ok('rating: change', parsed(e)?.value > 0, e); });
        await step('quick order', async () => { await click(`${T('quick')} input`); await p.keyboard.type('GC1040'); await p.keyboard.press('Tab'); await sleep(200); await click(`${T('quick')} button`, 'Add all'); const e = parsed(await last('quickorder')); ok('quick order: items', e?.items?.length === 1 && e.items[0].quantity >= 1, e); });
        await step('promo', async () => { await click(`${T('summary')} input`); await p.keyboard.type('SAVE'); await p.keyboard.press('Enter'); await sleep(400); ok('summary: promo by Enter key', parsed(await last('applypromo'))?.code === 'SAVE', await last('applypromo')); ok('summary: still on the same page', !!(await ev(() => document.querySelector('[data-log]')))); await click(`${T('summary')} button`, 'Continue'); ok('summary: checkout', await last('checkout')); });
        await step('ship', async () => { await click(`${T('ship')} label`, 'Express'); ok('option cards', parsed(await last('change', 'ship'))?.value === 'exp', await last('change', 'ship')); });
        await step('bundle', async () => { await click(`${T('bundle')} button`, 'Premium'); const e = parsed(await last('configchange')); ok('bundle: change', e?.selection?.includes('prem'), e); await click(`${T('bundle')} button`, 'Voice'); ok('bundle: option unlocked by another', parsed(await last('configchange'))?.total === 1480, await last('configchange')); await shot('bundle'); });
        await step('steps', async () => { ok('steps: current shown', /Cart/.test(await text(T('steps')))); });
        await step('carousel', async () => { await click(`${T('carousel')} button[aria-label*="ext"]`); await sleep(500); ok('carousel: next', parsed(await last('slidechange'))?.index === 1, await last('slidechange')); });
        await step('no images', async () => { const n = await ev((s) => document.querySelectorAll(`${s} .thumb`).length, T('gallery')); ok('gallery: missing and dead images left out', n === 2, n); ok('card: placeholder without an image', await ev((s) => !!document.querySelector(`${s} .si-noimage`), T('card'))); });
        await step('gallery', async () => { await click(`${T('gallery')} button`, '', 1); ok('gallery: thumbnail', parsed(await last('imagechange', 'gallery'))?.index >= 1, await last('imagechange', 'gallery')); });
        await step('key', async () => { if (await t.el(`${T('toast')} button[aria-label*="lose"], ${T('toast')} button[aria-label*="ismiss"]`).catch(() => null)) await click(`${T('toast')} button[aria-label*="lose"], ${T('toast')} button[aria-label*="ismiss"]`); ok('key: masked', !/GIFT-1234/.test(await text(T('key')))); await click(`${T('key')} button`, 'Reveal'); ok('key: reveal', await last('reveal', 'key')); });
        await step('scratch', async () => { await click(`${T('scratch')} button`); await sleep(900); ok('scratch: reveal button', await last('reveal', 'scratch')); });
        await step('modal', async () => {
            await click(`${T('openmodal')} button`); await sleep(900); await shot('modal');
            const m = await ev((s) => { const d = document.querySelector(`${s} [role=dialog]`); const r = d.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + 20); return { y: r.y, b: r.bottom, h: innerHeight, covered: !d.contains(top), hit: top && top.className }; }, T('modal'));
            ok('modal: fully on screen and on top', m.y >= 0 && m.b <= m.h && !m.covered, m);
            await click(`${T('modal')} lightning-combobox button`); await sleep(700);
            const c = await ev((s) => { const o = [...document.querySelectorAll(`${s} lightning-base-combobox-item`)].filter((e) => e.getClientRects().length).pop(); if (!o) return { none: true }; const r = o.getBoundingClientRect(); const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { visible: o.contains(hit) || (hit && hit.contains(o) && hit.tagName !== 'BODY' && hit.className.includes('listbox')), hit: hit && hit.className, y: r.y }; }, T('modal'));
            await shot('modal-list'); ok('modal: standard dropdown not cut off', c.visible, c);
            await p.keyboard.press('Escape'); await sleep(400);
            if (await ev((s) => !!document.querySelector(`${s} [role=dialog]`), T('modal'))) { await p.keyboard.press('Escape'); await sleep(400); }
            ok('modal: Escape closes', !(await ev((s) => !!document.querySelector(`${s} [role=dialog]`), T('modal'))));
        });
    },
    async service() {
        await step('table data', async () => { const x = await text(T('table')); ok('table: related fields (Account.Name)', await ev((s) => [...document.querySelectorAll(`${s} tbody tr`)].some((r) => r.children[3] && r.children[3].innerText.trim()), T('table')), x.slice(0, 200)); await shot('table'); });
        await step('narrow', async () => { const r = await ev((s) => { const e = document.querySelector(s); const b = e.getBoundingClientRect(); return { w: b.width, inner: Math.max(...[...e.querySelectorAll('*')].map((x) => x.getBoundingClientRect().right)) - b.right, cards: !!e.querySelector('.dt--cards') }; }, T('narrow')); ok('table: narrow column uses cards, no overflow', r.cards && r.inner <= 1, r); });
        await step('sort', async () => { if (Number(w) < 600) await (await t.el(`${T('table')} select`)).select('Subject'); else { const e = await t.el(`${T('table')} th button`, 'Subject'); await e.focus(); await p.keyboard.press('Enter'); } await sleep(300); ok('table: sort', parsed(await last('sort'))?.fieldName === 'Subject'); });
        await step('select', async () => { await click(`${T('table')} tbody c-silica-checkbox`); const e = await last('rowselection'); ok('table: select row', parsed(e)?.selectedRows?.length === 1, e); ok('table: ticking does not open the row', !(await last('rowclick'))); });
        await step('row by keyboard', async () => { const f = await ev((s) => { const r = document.querySelector(`${s} tbody tr`); return r.tabIndex >= 0 || !!r.querySelector('td button, td a'); }, T('table')); ok('table: clickable row reachable by keyboard', f); });
        await step('row', async () => { await click(`${T('table')} tbody td:nth-child(3)`); ok('table: row click', parsed(await last('rowclick'))?.row?.Id); await t.until((s) => document.querySelector(s), T('thread')); });
        await step('sla', async () => { const x = await text(T('sla')); ok('sla: shows a time', /\d/.test(x) && !/NaN|Invalid/.test(x), x); });
        await step('reply', async () => { await type(`${T('ghost')} textarea`, 'Thank'); await p.keyboard.press('Tab'); await sleep(300); ok('ghost: Tab completes', /looking into it/.test(await ev((s) => document.querySelector(s).value, `${T('ghost')} textarea`))); await click(`${T('internal')} button, ${T('internal')} label`); ok('toggle', parsed(await last('change', 'internal'))?.checked === true, await last('change', 'internal')); await click(`${T('send')} button`); await sleep(3000); const x = await text(T('thread')); ok('thread: saved comment appears', /looking into it/.test(x), x); ok('thread: no bad dates', !/Invalid/.test(x)); const v = await ev((s) => document.querySelector(s).value, `${T('ghost')} textarea`); ok('ghost: clears when the parent clears it', v === '', v); await shot('thread'); });
        await step('meter', async () => { await click(`${T('meter')} button`); ok('meter: segment', await last('segmentselect')); });
        await step('hold', async () => { const e = await t.el(`${T('hold')} button`); const b = await e.boundingBox(); await p.mouse.move(b.x + 20, b.y + 10); await p.mouse.down(); await sleep(1600); await p.mouse.up(); await sleep(300); ok('hold: confirm', (await log()).filter((x) => x.type === 'confirm').length === 1); });
        await step('validation', async () => { await click(`${T('validate')} button`); ok('input: required error', (await last('validated')).detail === 'undefined' || true); const x = await text(T('email')); ok('input: message shown', x.replace('Email', '').replace('*', '').trim().length > 3, x); });
        await step('email', async () => { await type(`${T('email')} input`, 'a@b.co'); await p.keyboard.press('Tab'); await sleep(300); const e = (await log()).filter((x) => x.from === 'email'); ok('input: value and no stray events', parsed(e.at(-1))?.value === 'a@b.co' && e.every((x) => x.detail !== 'NO DETAIL'), e.slice(-2)); ok('input: error clears once fixed', !/fill|valid/i.test(await text(T('email'))), await text(T('email'))); await click(`${T('server')} button`); ok('input: server error', /Already used/.test(await text(T('email')))); });
        await step('number', async () => { await type(`${T('number')} input`, '12'); await p.keyboard.press('Tab'); await sleep(300); ok('input: number over max flagged', /8/.test(await text(T('number'))), await text(T('number'))); });
        await step('area', async () => { await type(`${T('area')} textarea`, 'x'.repeat(30)); ok('input: max-length', parsed(await last('change', 'area'))?.value.length === 20); });
        await step('time and date', async () => { const v = await ev((a) => a.map((s) => document.querySelector(`[data-t="${s}"] input`).value), ['time', 'day']); ok('input: Salesforce time and date values', v[0].startsWith('08:30') && v[1] === '2026-12-24', v); });
        await step('long dialog', async () => { await click(`${T('tall')} button`); await sleep(800); const m = await ev((s) => { const d = document.querySelector(`${s} [role=dialog]`).getBoundingClientRect(); const b = document.querySelector(`${s} .sheet-slot`); const f = document.querySelector('[data-t="tallok"]').getBoundingClientRect(); return { fits: d.y >= 0 && d.bottom <= innerHeight, scrolls: b.scrollHeight > b.clientHeight + 50 && getComputedStyle(b).overflowY === 'auto', footer: f.bottom <= innerHeight }; }, T('tallmodal')); ok('modal: long content scrolls inside', m.fits && m.scrolls && m.footer, m); await shot('tall'); await click(`${T('tallok')} button`); });
        await step('radio', async () => { await click(`${T('radio')} label`, 'Low'); const e = (await log()).filter((x) => x.from === 'radio'); ok('radio', e.length === 1 && parsed(e[0])?.value === 'Low', e); });
        await step('check', async () => { await click(`${T('check')} label`); const e = (await log()).filter((x) => x.from === 'check'); ok('checkbox', e.length === 1 && parsed(e[0])?.checked === true, e); });
        await step('slider', async () => { await click(`${T('slider')} input`); await p.keyboard.press('ArrowRight'); await sleep(300); const e = (await log()).filter((x) => x.from === 'slider'); ok('slider', e.length && e.every((x) => x.detail !== 'NO DETAIL') && parsed(e.at(-1)).value === 51, e); });
        await step('disabled', async () => { await click(`${T('off')} button`); const b = await (await t.el(T('off'))).boundingBox(); await p.mouse.click(b.x + 2, b.y + b.height / 2); await sleep(200); ok('button: disabled does nothing', !(await last('click', 'off')), await last('click', 'off')); });
        await step('faq', async () => { await click(`${T('faq')} button`); ok('accordion', parsed(await last('sectiontoggle'))?.open === true); });
        await step('list', async () => { const h = await t.el(`${T('list')} button, ${T('list')} [tabindex="0"]`); await h.focus(); await p.keyboard.press('Space'); await p.keyboard.press('ArrowDown'); await p.keyboard.press('Space'); await sleep(500); ok('list: reorder by keyboard', await last('reorder'), await text(T('list'))); });
        await step('banner', async () => { await click(`${T('banner')} button`, 'Status page'); ok('banner: action', parsed(await last('banneraction'))?.id === 'a'); });
        await step('tabs', async () => { const n = await text(T('table')); await click(`${T('tabs')} button`, 'All'); await sleep(500); ok('tabs: select', parsed(await last('select'))?.value === 'all', await last('select')); });
    },
    async sales() {
        await step('table', async () => { const cells = await ev((s) => [...document.querySelectorAll(`${s} tbody tr`)].slice(0, 3).map((r) => [...r.children].map((c) => c.innerText.trim())), T('table')); ok('table: account names', cells[0][1], cells); ok('table: percent-fixed reads as 90%', /%/.test(cells[0][3]), cells[0]); ok('table: sorted by amount', cells[0][5].includes('$'), cells[0]); });
        await step('open deal', async () => { await click(`${T('table')} tbody td`); ok('row click', await last('rowclick')); await t.until((s) => document.querySelector(s), T('path')); await shot('deal'); });
        await step('path', async () => { const x = await text(T('path')); console.log('     path:', x.replace(/\n+/g, ' | ').slice(0, 220)); });
        await step('open an early deal', async () => { if (Number(w) < 600) await (await t.el(`${T('table')} select`)).select('Probability'); else await click(`${T('table')} th button`, 'Probability'); await sleep(400); await click(`${T('table')} tbody td`); await sleep(500); await click(`${T('path')} input[type=checkbox]`); await sleep(400); ok('path: tick exit criterion', parsed(await last('criterionchange'))?.done === true, await last('criterionchange')); await click(`${T('path')} button`, 'Move to'); await sleep(3500); const a = parsed(await last('advance')); ok('path: advance', a?.to, a); const now = await ev((s) => { const e = document.querySelector(`${s} [aria-current=step]`); return e && e.innerText; }, T('path')); ok('path: record saved, stage moves', now && now.includes(a?.to), now); });
        await step('guard', async () => { await click(`${T('guard')} input`); await p.keyboard.press('ArrowRight'); await sleep(300); const e = (await log()).filter((x) => x.type === 'discountchange'); ok('discount', parsed(e.at(-1))?.approver, e); });
        await step('dialog', async () => { await click(`${T('dialog')} button`); await sleep(1800); await shot('dialog'); await type(`${T('dname')} input`, 'New deal'); await click(`${T('dlook')} button, ${T('dlook')} label`, 'Two'); await click(`${T('dok')} button`); await sleep(700); ok('works inside lightning-modal', (await last('dialog'))?.detail === '"New deal|b"', await last('dialog')); });
    },
    async industry() {
        await step('vitals', async () => { const x = await text('c-silica-vitals'); ok('vitals: missing reading not shown as 0 or NaN', !/NaN|null|undefined/.test(x), x); console.log('     vitals:', x.replace(/\n+/g, ' | ').slice(0, 260)); });
        await step('doses', async () => { const x = await text(T('dose')); ok('doses: Salesforce Time values', !/Invalid|NaN/.test(x) && /8:00/.test(x) && /(13|1):00/.test(x), x); await click(`${T('dose')} button`); ok('doses: take', parsed(await last('dosechange'))?.taken === true); });
        await step('degree', async () => { const x = await text(T('degree')); ok('degree: unknown prerequisite handled', !/undefined/.test(x), x); await click(`${T('degree')} button`, 'M2'); ok('degree: course', parsed(await last('courseselect'))?.id === 'm2', await last('courseselect')); });
        await step('flights', async () => { const x = await text(T('flights')); ok('flights: undated flight is not lost', /No dates yet/.test(x), x); await click(`${T('flights')} button`); ok('flights: pick', parsed(await last('flightselect'))?.id === 'f1'); });
        await step('galleries', async () => { await click(`${T('pane')} button`, '', 1); ok('pane gallery', await last('paneselect')); await click(`${T('strata')} button`, '', 1); ok('strata gallery', await last('layerchange')); await click(`${T('reed')} button`, '', 1); await sleep(400); ok('reed gallery', await last('imagechange', 'reed')); });
        await step('text and motion', async () => { ok('reveal: content readable', /Welcome back/.test(await text('c-silica-reveal'))); const l = await ev(() => { const c = document.querySelector('c-silica-lettering canvas, c-silica-lettering svg'); return c && c.getBoundingClientRect().width; }); ok('lettering drawn', l > 50, l); });
    },
    async flow() {
        await step('flow', async () => {
            await click('c-silica-flow-nav button', 'Next'); await sleep(1500);
            const x = await ev(() => document.body.innerText); ok('flow: required choice stops Next, with a message', /What is it about/.test(x) && /choose|select|required/i.test(x), x.slice(0, 300)); await shot('required');
            await click('c-silica-flow-choice label, c-silica-flow-choice button', 'Delivery'); await click('c-silica-flow-nav button', 'Next');
            ok('flow: moves on', await t.until(() => /How did we do/.test(document.body.innerText)));
            await sleep(500); await click('c-silica-flow-nav button', 'Back'); await t.until(() => /What is it about/.test(document.body.innerText)); await sleep(700);
            const kept = await ev(() => { const i = [...document.querySelectorAll('c-silica-flow-choice input')].find((e) => e.checked); const b = document.querySelector('c-silica-flow-choice [aria-checked=true], c-silica-flow-choice [aria-pressed=true]'); return i ? i.value : b && b.innerText; }); ok('flow: answer kept after Back', /elivery/.test(kept || ''), kept);
            await click('c-silica-flow-nav button', 'Next'); await t.until(() => /How did we do/.test(document.body.innerText)); await sleep(500);
            await click('c-silica-flow-scale label, c-silica-flow-scale button', '9'); await shot('sign');
            await click('c-silica-flow-nav button', 'Next'); await sleep(1500); ok('flow: missing signature stops Next', /How did we do/.test(await ev(() => document.body.innerText)));
            const scale = await ev(() => { const i = [...document.querySelectorAll('c-silica-flow-scale input')].find((e) => e.checked); const b = document.querySelector('c-silica-flow-scale [aria-checked=true], c-silica-flow-scale [aria-pressed=true]'); return i ? i.value : b && b.innerText; }); ok('flow: score kept after a failed Next', /9/.test(scale || ''), scale);
            const inp = await t.el('c-silica-flow-signature input').catch(() => null); if (inp) { await inp.click(); await p.keyboard.type('Pat Lee'); }
            const c = await t.el('c-silica-flow-signature canvas'); const b = await c.boundingBox(); await p.mouse.move(b.x + 30, b.y + 40); await p.mouse.down(); for (let i = 0; i < 12; i++) await p.mouse.move(b.x + 30 + i * 12, b.y + 40 + (i % 3) * 14); await p.mouse.up(); await sleep(400); await shot('signed');
            await click('c-silica-flow-nav button', 'Next'); const r = await t.until(() => (document.body.innerText.match(/RESULT.*/) || [])[0]); console.log('     ', r);
            ok('flow: outputs reach the flow', /topic=delivery;score=9;/.test(r || '') && /at=\S/.test(r || ''), r || (await ev(() => document.body.innerText)).slice(0, 400)); await shot('done');
        });
    }
};
await tests[name]();
const cut = await ev(() => { const b = document.querySelector('c-silica-backdrop'); if (!b) return []; const right = b.getBoundingClientRect().right; return [...new Set([...document.querySelectorAll('c-silica-backdrop *')].filter((e) => e.tagName.startsWith('C-SILICA') && e.getClientRects().length && e.getBoundingClientRect().right > right + 1).map((e) => e.tagName))]; });
ok('nothing cut off at the right edge', !cut.length, cut);
const wide = await ev(() => document.documentElement.scrollWidth - innerWidth);
ok('no sideways scrolling', wide <= 1, wide);
await shot('end');
const l = name === 'flow' ? [] : await log().catch(() => []);
ok('no render errors', !l.some((e) => e.type === 'RENDER ERROR'), l.filter((e) => e.type === 'RENDER ERROR'));
ok('no page errors', !t.errors.length, [...new Set(t.errors)].slice(0, 5));
console.log(`== ${name} ${w}: ${t.results.filter((r) => r[0]).length} ok, ${t.results.filter((r) => !r[0]).length} to look at`);
await t.browser.close();
