import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import lwc from '@lwc/rollup-plugin';
import replace from '@rollup/plugin-replace';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LWC_DIR = path.join(ROOT, 'force-app/main/default/lwc');
const P = (f) => path.join(ROOT, 'preview', f);

// Salesforce's flat lwc/<name> layout -> c/<name> module records
const modules = fs
    .readdirSync(LWC_DIR)
    .filter((n) => fs.statSync(path.join(LWC_DIR, n)).isDirectory())
    .map((n) => {
        const js = path.join(LWC_DIR, n, `${n}.js`);
        const css = path.join(LWC_DIR, n, `${n}.css`);
        return { name: `c/${n}`, path: fs.existsSync(js) ? js : css };
    });

// the LWC resolver looks upward from each importing file for a config,
// so the records are also written to the repo root (ignored by Salesforce)
fs.writeFileSync(
    path.join(ROOT, 'lwc.config.json'),
    JSON.stringify(
        { modules: modules.map((m) => ({ name: m.name, path: path.relative(ROOT, m.path) })) },
        null,
        2
    )
);

const RESOURCES = path.join(ROOT, 'force-app/main/default/staticresources');

// Salesforce resolves @salesforce/resourceUrl/<name> to the static resource's URL.
// Preview: the dev server serves staticresources/ under /resources/<name>.
// Site (GitHub Pages): files are copied next to the demo as resources/<name>.<ext>,
// because Pages picks the content type from the extension.
const salesforceResources = (site) => ({
    name: 'salesforce-resources',
    resolveId(id) {
        if (id === 'lightning/flowSupport') return P('src/flowSupport.js');
        return id.startsWith('@salesforce/resourceUrl/') ? `\0${id}` : null;
    },
    load(id) {
        const prefix = '\0@salesforce/resourceUrl/';
        if (!id.startsWith(prefix)) return null;
        const name = id.slice(prefix.length);
        if (!site) return `export default '/resources/${name}';`;
        const file = fs.readdirSync(RESOURCES).find((f) => f.startsWith(`${name}.`) && !f.endsWith('-meta.xml'));
        return `export default './resources/${file}';`;
    }
});

const build = (input, file, site = false) => ({
    input,
    output: { file, format: 'esm' },
    plugins: [
        salesforceResources(site),
        replace({ preventAssignment: true, 'process.env.NODE_ENV': JSON.stringify(site ? 'production' : 'development') }),
        lwc({ modules, rootDir: LWC_DIR })
    ]
});

// SITE=1 builds the live demo for the GitHub Pages site into docs/demo/
// STRESS=1 builds the stress page (preview/stress.html) as production code, for real timings
const stress = () => [build(P('src/stress.js'), P('dist/stress.js'), true)];

export default process.env.STRESS
    ? stress()
    : process.env.SITE
    ? [build(P('src/native.js'), path.join(ROOT, 'docs/demo/silica-demo.js'), true)]
    : [build(P('src/native.js'), P('dist/native.js')), build(P('src/synthetic.js'), P('dist/synthetic.js'))];
