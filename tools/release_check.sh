#!/bin/sh
# Pre-requisites for a release: npm run release:check
# Stops at the first problem. Run it on the exact commit you are about to release.
set -e
cd "$(dirname "$0")/.."

echo "1. Commit emails"
sh tools/check_commit_email.sh identity
sh tools/check_commit_email.sh commits HEAD

echo "2. Nothing uncommitted"
if [ -n "$(git status --porcelain)" ]; then
    git status --short >&2
    exit 1
fi

echo "3. One version number everywhere"
node --input-type=module -e "
import { readFileSync as read } from 'node:fs';
const v = JSON.parse(read('package.json')).version;
const project = JSON.parse(read('sfdx-project.json'));
const id = Object.entries(project.packageAliases).find(([k]) => k.startsWith('Silica UI@' + v + '-'))?.[1];
const wrong = [
    ['sfdx-project.json version', project.packageDirectories[0].versionNumber.startsWith(v + '.')],
    ['package id for ' + v + ' in sfdx-project.json', id],
    ['CHANGELOG.md', read('CHANGELOG.md', 'utf8').includes('## ' + v + ' (')],
    ['README.md install links', id && read('README.md', 'utf8').split(id).length > 3],
    ['docs/index.html install links', id && read('docs/index.html', 'utf8').split(id).length > 3]
].filter(([, ok]) => !ok).map(([n]) => n);
if (wrong.length) { console.error('Out of step with ' + v + ': ' + wrong.join(', ')); process.exit(1); }
console.log('   ' + v + ', ' + id);
"

echo "4. Known vulnerabilities"
npm audit --audit-level=low

echo "5. Scale, leak and security tests"
PORT=5188 node preview/serve.js >/dev/null &
server=$!
trap 'kill $server' EXIT
PREVIEW_URL=http://localhost:5188/ npm run --silent test:stress 2>/dev/null

echo "Ready to release"
