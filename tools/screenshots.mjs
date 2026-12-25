// Captures the documentation screenshots from the local preview (npm run preview).
// Usage: node tools/screenshots.mjs [outDir]   (Chrome must be installed)
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const OUT = process.argv[2] || 'docs/assets/screenshots';
const BASE = 'http://localhost:5178/synthetic.html';
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
mkdirSync(OUT, { recursive: true });

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars'] });
const page = await browser.newPage();

async function open(width, height, mobile = false) {
    await page.setViewport({ width, height, deviceScaleFactor: 2, isMobile: mobile, hasTouch: mobile });
    await page.goto(BASE, { waitUntil: 'networkidle0' });
    await page.addStyleTag({ content: '.mode{display:none} body{padding:0 !important;background:#fff}' });
    await sleep(600);
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// clicks the first button-like element (deep in shadow roots) whose text is `label`
async function click(label) {
    const ok = await page.evaluate((label) => {
        const all = [];
        const walk = (r) => r.querySelectorAll('*').forEach((e) => { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); });
        walk(document);
        const t = all.find((e) => (e.tagName === 'BUTTON' || e.getAttribute('role') === 'tab') && e.textContent.replace(/\s+/g, ' ').trim() === label)
            || all.find((e) => e.tagName === 'BUTTON' && e.textContent.replace(/\s+/g, ' ').trim().endsWith(label));
        if (!t) return false;
        t.click();
        return true;
    }, label);
    if (!ok) throw new Error(`no button "${label}"`);
    await sleep(700);
}

async function shot(name, clip) {
    await sleep(400);
    await page.screenshot({ path: `${OUT}/${name}.jpg`, type: 'jpeg', quality: 86, ...(clip ? { clip } : { fullPage: false }) });
    console.log('saved', name);
}

async function scrollTo(y) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await sleep(300);
}

// desktop
await open(1280, 860);
await click('Lattice');
await shot('liquid-lattice');
await click('Open modal');
await shot('modal');
await page.keyboard.press('Escape');
await sleep(400);

await click('Frost');
await click('Data');
await shot('frost-datatable');
await click('Forms');
await shot('frost-forms');

await click('Liquid');
await click('Explore');
await sleep(1500);
await shot('explore');
await click('Catalog example');
await sleep(800);
await shot('catalog');
await click('Orders example');
await sleep(800);
await shot('orders');
await click('Dunes');
await click('Scene example');
await click('Service desk');
await sleep(1200);
await shot('service-desk');

// tablet-ish and phone
await open(390, 844, true);
await scrollTo(0);
await shot('phone-overview');
await click('Data');
await scrollTo(250);
await shot('phone-datatable');
await click('Overview');
await click('Open modal');
await shot('phone-modal');

await browser.close();
