// Stress and security checks for Silica UI, run against the local preview:
//   npm run preview   (in one terminal)
//   npm run test:stress
// Prints a line per check and exits with 1 if any fails. MEASURE=1 only prints numbers.
import puppeteer from 'puppeteer-core';

const base = process.env.PREVIEW_URL || 'http://localhost:5178/';
const browser = await puppeteer.launch({
    executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
    args: ['--js-flags=--expose-gc']
});
const p = await browser.newPage();
const errors = [];
let dialogs = 0;
const requests = [];
p.on('pageerror', (e) => errors.push(e.message));
p.on('console', (m) => m.type() === 'error' && !/404|ERR_/.test(m.text()) && errors.push(m.text().slice(0, 200)));
p.on('dialog', (d) => { dialogs += 1; d.dismiss(); });
p.on('request', (r) => requests.push(r.url()));
await p.setViewport({ width: 1280, height: 900 });
await p.goto(`${base}stress.html`);
await p.waitForFunction(() => window.make);

let failed = 0;
const check = (name, pass, value) => {
    if (!pass) failed += 1;
    console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}${value === undefined ? '' : `: ${JSON.stringify(value)}`}`);
};

await p.evaluate(() => {
    const root = document.querySelector('#root');
    window.root = root;
    window.pause = (ms) => new Promise((r) => later(r, ms));
    const settle = () => Promise.resolve().then(() => Promise.resolve());
    // script time to render, including layout
    window.time = async (fn) => {
        const t = performance.now();
        await fn();
        await settle();
        root.offsetHeight; // eslint-disable-line no-unused-expressions
        return Math.round(performance.now() - t);
    };
    window.mount = async (name, props) => {
        const el = make(name, props);
        const ms = await time(() => root.appendChild(el));
        return { el, ms };
    };
    window.within = (el, sel) => {
        const out = [];
        const walk = (n) => n.querySelectorAll('*').forEach((e) => {
            if (e.matches(sel)) out.push(e);
            if (e.shadowRoot) walk(e.shadowRoot);
        });
        walk(el.shadowRoot);
        return out;
    };
});

/* ---------- scale: large data ---------- */
// limits are generous: about 5x what a 2023 laptop needs, so only a real regression fails
const scale = async (name, limit, fn, arg) => {
    const ms = await Promise.race([
        p.evaluate(fn, arg),
        new Promise((r) => { setTimeout(() => r('over 25 s'), 25000); })
    ]).catch((e) => e.message.slice(0, 120));
    const list = Array.isArray(ms) ? ms : [ms];
    check(`scale: ${name} (limit ${limit} ms)`, list.every((x) => typeof x === 'number' && x <= limit), ms);
    await p.evaluate(() => { root.textContent = ''; }).catch(() => {});
};
const table = async ({ n, keyed }) => {
    const stage = ['Won', 'Lost', 'Open'];
    const data = Array.from({ length: n }, (_, i) => ({ ...(keyed ? { id: `r${i}` } : {}), name: `Account ${(i * 7919) % n}`, amount: (i * 104729) % 1000000, close: `2026-${String((i % 12) + 1).padStart(2, '0')}-15`, stage: stage[i % 3] }));
    const columns = [{ label: 'Name', fieldName: 'name', sortable: true }, { label: 'Amount', fieldName: 'amount', type: 'currency', sortable: true }, { label: 'Close', fieldName: 'close', type: 'date' }, { label: 'Stage', fieldName: 'stage', type: 'badge' }];
    const { el, ms } = await mount('datatable', { columns, data, pageSize: 25, selectable: true });
    const sort = await time(() => within(el, '.dt-sort')[0].click());
    const page = await time(() => within(el, '[aria-label="Page 2"]')[0].click());
    const pick = await time(() => within(el, 'tbody input')[0].click());
    return [ms, sort, page, pick];
};
await scale('table 10,000 rows [show, sort, page, select]', 400, table, { n: 10000, keyed: true });
await scale('table 10,000 rows without ids', 400, table, { n: 10000, keyed: false });
await scale('table 50,000 rows', 1500, table, { n: 50000, keyed: true });
await scale('table 500 rows on one page', 1500, async () => (await mount('datatable', { columns: [{ label: 'N', fieldName: 'n' }, { label: 'A', fieldName: 'a', type: 'currency' }, { label: 'D', fieldName: 'd', type: 'date' }], data: Array.from({ length: 500 }, (_, i) => ({ id: i, n: i, a: i, d: '2026-01-02' })) })).ms);
await scale('planner 300 flights', 800, async () => (await mount('flight-planner', { flights: Array.from({ length: 300 }, (_, i) => ({ id: `f${i}`, label: `F${i}`, start: '2026-01-01', end: `2026-0${(i % 9) + 1}-20`, booked: 100, delivered: i })) })).ms);
await scale('degree map 300 courses [show, pick]', 800, async () => {
    const terms = Array.from({ length: 10 }, (_, t) => ({ id: t, label: `T${t}`, courses: Array.from({ length: 30 }, (__, c) => ({ id: `${t}-${c}`, label: 'x', credits: 3, requires: t ? [`${t - 1}-${c}`, `${t - 1}-${(c + 1) % 30}`, `${t - 1}-${(c + 2) % 30}`] : [] })) }));
    const { el, ms } = await mount('degree-map', { terms });
    return [ms, await time(() => within(el, '[data-id="5-3"]')[0].click())];
});
await scale('bundle 400 options [show, pick]', 800, async () => {
    const groups = Array.from({ length: 20 }, (_, g) => ({ id: `g${g}`, label: `G${g}`, options: Array.from({ length: 20 }, (__, o) => ({ id: `${g}-${o}`, label: `O${o}`, price: 1, requires: g ? [`${g - 1}-${o}`] : [], excludes: [`${g}-${o + 1}`] })) }));
    const { el, ms } = await mount('bundle-builder', { groups, selection: groups.map((g, i) => `${i}-0`) });
    return [ms, await time(() => within(el, '[data-id="3-5"]')[0].click())];
});
await scale('filter 2,000 options [show, pick]', 500, async () => {
    const { el, ms } = await mount('facet-filter', { facets: Array.from({ length: 10 }, (_, f) => ({ name: `f${f}`, label: 'F', options: Array.from({ length: 200 }, (__, o) => ({ value: `${o}`, label: `O${o}`, count: 1 })) })) });
    return [ms, await time(() => within(el, 'input')[0].click())];
});
await scale('case thread 2,000 messages', 800, async () => (await mount('case-thread', { messages: Array.from({ length: 2000 }, (_, i) => ({ id: i, from: i % 2 ? 'agent' : 'customer', author: 'A', text: 'Hello there', channel: 'email', timestamp: '2026-01-01T10:00:00Z' })) })).ms);
await scale('search 2,000 suggestions', 500, async () => {
    const { el } = await mount('search-bar', { value: 'a', suggestions: Array.from({ length: 2000 }, (_, i) => ({ id: i, label: `S${i}` })) });
    return time(() => within(el, 'input')[0].focus());
});
await scale('quick order paste 20,000 lines', 800, async () => {
    const { el } = await mount('quick-order', {});
    return time(() => {
        const e = new Event('paste', { bubbles: true, composed: true, cancelable: true });
        e.clipboardData = { getData: () => Array.from({ length: 20000 }, (_, i) => `SKU${i}\t2`).join('\n') };
        within(el, 'input')[0].dispatchEvent(e);
    });
});
await scale('stat with 200,000 trend points', 800, async () => (await mount('stat', { value: 5, trend: Array.from({ length: 200000 }, (_, i) => i % 97) })).ms);
await scale('paginator with a huge sibling count', 300, async () => (await mount('paginator', { totalPages: 1000000, siblingCount: 1000000 })).ms);
await scale('100 product cards', 1500, async () => time(() => { for (let i = 0; i < 100; i++) root.appendChild(make('product-card', { product: { id: i, name: `P${i}`, price: 10, stock: 5, rating: 4 } })); }));

/* ---------- idle cost ---------- */
const idle = await p.evaluate(async () => {
    const box = document.createElement('div');
    box.style.display = 'none';
    root.appendChild(box);
    for (let i = 0; i < 100; i++) box.appendChild(make('panel', {}));
    await pause(1500);
    const f = live.frames;
    const seen = new Set(live.timeouts);
    await pause(2100);
    const woken = [...seen].filter((x) => !live.timeouts.has(x)).length;
    const out = { frames: live.frames - f, wakeups: woken };
    box.style.display = '';
    await pause(1600);
    out.refracting = [...box.children].filter((e) => within(e, '.lg-refract--on').length).length;
    root.textContent = '';
    return out;
});
check('idle: 100 hidden panels stay quiet', idle.frames < 5 && idle.wakeups <= 5, idle);
check('idle: they get their glass when shown', idle.refracting === 100, idle.refracting);

const resize = await p.evaluate(async () => {
    const box = document.createElement('div');
    root.appendChild(box);
    for (let i = 0; i < 40; i++) box.appendChild(make('panel', {}));
    await pause(500);
    let busy = 0;
    const po = new PerformanceObserver((l) => l.getEntries().forEach((e) => { busy += e.duration; }));
    po.observe({ entryTypes: ['longtask'] });
    for (let w = 1200; w > 900; w -= 7) { box.style.width = `${w}px`; await new Promise((r) => requestAnimationFrame(r)); }
    await pause(400);
    po.disconnect();
    root.textContent = '';
    return Math.round(busy);
});
check('resize: 40 panels while dragging a window, long-task time (limit 600 ms)', resize < 600, resize);

/* ---------- leaks ---------- */
const leak = await p.evaluate(async () => {
    await pause(1200);
    const demo = {
        carousel: { slides: [{ id: 1, heading: 'a' }, { id: 2, heading: 'b' }], autoplay: 3 },
        'sla-timer': { startedAt: Date.now() - 1000, targetAt: Date.now() + 90000 },
        datatable: { columns: [{ label: 'A', fieldName: 'a' }], data: [{ id: 1, a: 1 }] },
        toast: {}, reveal: {}, scene: {}, lettering: {}, stat: { value: 9 }, modal: { open: true }, paginator: { totalPages: 9 }, panel: {}, input: { label: 'x' }, 'search-bar': {}, backdrop: {}
    };
    const cycle = async () => {
        for (const n of Object.keys(demo)) { const e = make(n, demo[n]); root.appendChild(e); if (n === 'toast') e.show({ title: 'x' }); }
        await pause(30);
        root.textContent = '';
        await pause(5);
    };
    for (let i = 0; i < 5; i++) await cycle();
    gc(); await pause(200); gc();
    const heap = performance.memory.usedJSHeapSize;
    const before = { t: live.timeouts.size, i: live.intervals.size, l: live.listeners };
    for (let i = 0; i < 60; i++) await cycle();
    await pause(1300); gc(); await pause(200); gc();
    const f = live.frames;
    await pause(500);
    return { timeouts: live.timeouts.size - before.t, intervals: live.intervals.size - before.i, listeners: live.listeners - before.l, frames: live.frames - f, heapMB: Number(((performance.memory.usedJSHeapSize - heap) / 1048576).toFixed(1)) };
});
check('leak: 60 rounds of 14 components leave nothing running', leak.timeouts <= 0 && leak.intervals <= 0 && leak.listeners <= 0 && leak.frames <= 1 && leak.heapMB < 6, leak);

/* ---------- behaviour found in review ---------- */
const late = await p.evaluate(async () => {
    const { el } = await mount('carousel', { autoplay: 2 });
    el.slides = [{ id: 1, heading: 'a' }, { id: 2, heading: 'b' }];
    await pause(3200);
    const i = within(el, '.dot--on')[0]?.dataset.i;
    root.textContent = '';
    return i;
});
check('carousel plays when its slides arrive late', late === '1', late);

const cells = await p.evaluate(async () => {
    const col = (i) => (el) => within(el, 'tbody tr').map((r) => r.querySelectorAll('td')[i].textContent);
    const out = {};
    const columns = [{ label: 'N', fieldName: 'n', sortable: true }, { label: 'A', fieldName: 'a', type: 'number', sortable: true }, { label: 'D', fieldName: 'd', type: 'date', sortable: true }];
    const rows = [{ id: 1, n: 'item 10', a: 5, d: '2026-03-01' }, { id: 2, n: 'Item 9', a: null, d: '' }, { id: 3, n: 'item 2', a: -1, d: '2025-12-31' }, { id: 4, a: 'n/a', n: 'item 2', d: '2026-01-05' }];
    const { el } = await mount('datatable', { columns, data: rows });
    const sorted = async (f, dir) => { el.sortedBy = f; el.sortedDirection = dir; await pause(20); return el.isConnected && within(el, 'tbody tr').map((r) => r.dataset.key).join(''); };
    out.sorts = [await sorted('n', 'asc'), await sorted('n', 'desc'), await sorted('a', 'asc'), await sorted('a', 'desc'), await sorted('d', 'asc'), await sorted('d', 'desc')].join();
    // a parent changing its tracked array in place
    const parent = (await mount('stress-parent', {})).el;
    parent.add({ id: 3, n: 'aa' });
    await pause(20);
    parent.rename(0, 'A0');
    await pause(20);
    out.inPlace = col(0)({ shadowRoot: parent.shadowRoot }).join();
    // selection without ids survives sorting
    const s = (await mount('datatable', { columns: columns.slice(0, 1), data: [{ n: 'c' }, { n: 'a' }, { n: 'b' }], selectable: true })).el;
    within(s, 'tbody input')[0].click();
    s.sortedBy = 'n';
    await pause(20);
    out.kept = [s.selectedRows.map((r) => r.n).join(), within(s, '.dt-row--selected td').map((c) => c.textContent).join('')];
    within(s, 'thead input')[0].click();
    await pause(20);
    out.all = s.selectedRows.length;
    // number ids
    const picks = [];
    const hear = (e, n) => e.addEventListener(n, (x) => picks.push(x.detail.id ?? x.detail.selection.join()));
    const b = (await mount('bundle-builder', { groups: [{ id: 1, label: 'g', options: [{ id: 7, label: 'x', price: 2, requires: [8] }, { id: 8, label: 'y', price: 3 }] }] })).el; hear(b, 'configchange');
    within(b, '[data-id="7"]')[0].click();
    const d = (await mount('degree-map', { terms: [{ id: 1, courses: [{ id: 1, requires: [2] }, { id: 2, requires: [1] }] }] })).el; hear(d, 'courseselect');
    within(d, '[data-id="2"]')[0].click();
    const f = (await mount('flight-planner', { flights: [{ id: 5, label: 'f', start: '2026-01-01', end: '2026-01-31' }] })).el; hear(f, 'flightselect');
    within(f, '[data-id="5"]')[0].click();
    out.picks = JSON.stringify(picks);
    root.textContent = '';
    return out;
});
check('table: sorts text, numbers and dates with blanks last', cells.sorts === '3421,1234,3124,1324,3412,1432', cells.sorts);
check('table: shows changes a parent makes in place', cells.inPlace === 'a,A0,aa' || cells.inPlace === 'A0,a,aa', cells.inPlace);
check('table: selection without ids', cells.kept[0] === 'c' && cells.kept[1].includes('c') && cells.all === 3, [cells.kept, cells.all]);
check('number ids work and come back as numbers', cells.picks === '["7,8",2,5]', cells.picks);

/* ---------- security ---------- */
const sec = await p.evaluate(async () => {
    const out = {};
    const { el: key } = await mount('key-reveal', { value: 'TOPSECRET-1234', seconds: 1 });
    out.hiddenAtFirst = !within(key, '.kr-value')[0].textContent.includes('TOPSECRET') && !key.shadowRoot.innerHTML.includes('TOPSECRET');
    within(key, '.kr-btn')[0].click();
    await pause(50);
    out.opens = key.shadowRoot.innerHTML.includes('TOPSECRET') || within(key, '.kr-value')[0].textContent.includes('TOPSECRET');
    root.removeChild(key); root.appendChild(key); // moved, as Lightning does with cached pages
    await pause(1600);
    out.closesAfterMove = !within(key, '.kr-value')[0].textContent.includes('TOPSECRET');
    root.textContent = '';

    const js = ['javascript:alert(1)', ' JaVaScRiPt:alert(1)', 'java\tscript:alert(1)', 'java\nscript:alert(1)', '\u0001javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', 'vbscript:x', 'blob:x', 'file:///etc/passwd', 'view-source:x'];
    out.hrefLeaks = js.filter((u) => utils.safeHref(u) !== undefined);
    out.hrefKeeps = ['https://a.com', '/x', '?a=1', '#b', 'mailto:a@b.c', 'tel:1'].every((u) => utils.safeHref(u) === u);
    const xss = '<img src=x onerror=alert(1)><script>alert(1)</script>';
    const css = 'red;background:url(https://evil.test/css)';
    out.cssLeaks = [utils.safeCssColor(css), utils.safeCssColor('url(https://evil.test/c)'), utils.safeCssLength(`1px;${css}`, ''), utils.safeCssUrl('https://a/");background:url(https://evil.test/u'), utils.safeCssUrl('javascript:alert(1)'), utils.safeCssUrl('data:text/html,x')].filter(Boolean);
    const props = {
        accordion: { sections: [{ id: 1, label: xss, content: xss }], openSections: [1] },
        banner: { messages: [{ id: 1, title: xss, text: xss, url: js[0], actionLabel: xss }] },
        'cart-item': { item: { id: 1, name: xss, url: js[0], price: 1 } },
        'case-thread': { messages: [{ id: 1, author: xss, text: xss, channel: 'constructor' }] },
        carousel: { height: `9px;${css}`, slides: [{ id: 1, heading: xss, text: xss, url: js[1], buttonLabel: 'x' }] },
        datatable: { maxHeight: `9px;${css}`, columns: [{ label: xss, fieldName: 'a' }], data: [{ id: xss, a: xss }] },
        'product-card': { product: { id: 1, name: xss, url: js[2], price: 1 } },
        'search-bar': { value: xss, suggestions: [{ id: 1, label: xss }] },
        'variant-picker': { attributes: [{ name: '__proto__', label: xss, options: [{ value: 'a', label: xss, color: css }] }] },
        backdrop: { minHeight: `9px;${css}`, imageUrl: 'x");background:url(https://evil.test/b' },
        toast: {}, 'quick-order': {}
    };
    for (const n of Object.keys(props)) { const { el } = await mount(n, props[n]); if (n === 'toast') el.show({ title: xss, message: xss, variant: 'constructor' }); }
    await pause(300);
    const all = [...root.children].flatMap((e) => within(e, '*'));
    out.injected = all.filter((e) => e.tagName === 'SCRIPT' || e.hasAttribute('onerror')).length;
    out.badLinks = all.filter((e) => e.tagName === 'A' && /^\s*(java|data|vb)/i.test(e.getAttribute('href') || '')).length;
    const qo = [...root.children].find((e) => e.tagName === 'C-SILICA-QUICK-ORDER');
    const sku = within(qo, 'input')[0];
    sku.value = 'constructor';
    sku.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await pause(50);
    out.builtInNamesShowCode = all.concat(within(qo, '*')).some((e) => !e.children.length && /native code/.test(e.textContent));
    out.polluted = {}.a !== undefined;
    root.textContent = '';
    const t = performance.now();
    utils.safeCssLength(`${'1'.repeat(50000)}x`, '');
    utils.safeCssColor(`rgb(${'1 '.repeat(50000)}`);
    out.regexMs = Math.round(performance.now() - t);
    return out;
});
check('security: key is not in the page until opened', sec.hiddenAtFirst && sec.opens);
check('security: an opened key hides again after being moved', sec.closesAfterMove);
check('security: script links are refused, normal links kept', !sec.hrefLeaks.length && sec.hrefKeeps, sec.hrefLeaks);
check('security: style values cannot carry extra CSS', !sec.cssLeaks.length, sec.cssLeaks);
check('security: HTML in data stays text', !sec.injected && !sec.badLinks && !dialogs, { injected: sec.injected, links: sec.badLinks, dialogs });
check('security: built-in names (constructor) are treated as plain data', !sec.builtInNamesShowCode && !sec.polluted);
check('security: long values do not stall the checks (limit 100 ms)', sec.regexMs < 100, sec.regexMs);
const outside = requests.filter((u) => !u.startsWith(base) && !u.startsWith('data:') && !u.startsWith('blob:'));
check('security: no request leaves the page', !outside.length, outside);

check('no script errors', !errors.length, [...new Set(errors)].slice(0, 5));
await browser.close();
process.exit(failed && !process.env.MEASURE ? 1 : 0);
