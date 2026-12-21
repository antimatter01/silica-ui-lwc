import { fileURLToPath } from 'node:url';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png' };
const resources = path.join(root, '..', 'force-app/main/default/staticresources');

// /resources/<name> -> staticresources/<name>.<ext>, as Salesforce serves a static resource
function resourceFile(url) {
    const name = url.slice('/resources/'.length);
    if (!/^[\w-]+$/.test(name)) return null;
    const hit = fs.readdirSync(resources).find((f) => path.parse(f).name === name && !f.endsWith('-meta.xml'));
    return hit ? path.join(resources, hit) : null;
}
const port = Number(process.env.PORT) || 5178;

http
    .createServer((req, res) => {
        const url = decodeURIComponent(req.url.split('?')[0]);
        const file = url.startsWith('/resources/')
            ? resourceFile(url)
            : path.join(root, url === '/' ? 'index.html' : url);
        if (!file || (!file.startsWith(root) && !file.startsWith(resources)) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
            res.writeHead(404);
            res.end('not found');
            return;
        }
        res.writeHead(200, {
            'content-type': types[path.extname(file)] || 'application/octet-stream',
            // the bundles are rebuilt in place; never let the browser show a stale one
            'cache-control': 'no-store',
        });
        fs.createReadStream(file).pipe(res);
    })
    .listen(port, '127.0.0.1', () => console.log(`Silica UI preview on http://localhost:${port}`));
