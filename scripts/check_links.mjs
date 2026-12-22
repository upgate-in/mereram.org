#!/usr/bin/env node
// Checks the built site for broken internal links: every root-relative href, src, srcset,
// action and CSS url() in dist/ must point to a file that exists. When BASE_PATH is set
// (GitHub Pages sub-folder), every such URL must also start with it.
//
// Usage: npm run build && npm run check:links
//        BASE_PATH=/ramkatha npm run check:links   (after a build with the same BASE_PATH)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = process.argv[2] || 'dist';
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const exists = new Map();
function target(path) {
  let p = path.split('#')[0].split('?')[0];
  try {
    p = decodeURIComponent(p);
  } catch {}
  if (p.endsWith('/')) p += 'index.html';
  if (!exists.has(p)) {
    const f = join(DIST, p);
    let ok = existsSync(f);
    if (ok && statSync(f).isDirectory()) ok = existsSync(join(f, 'index.html'));
    exists.set(p, ok);
  }
  return exists.get(p);
}

const ATTR = /\s(?:href|src|action|formaction|poster)=(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/g;
const SRCSET = /\s(?:image)?srcset=(?:"([^"]*)"|'([^']*)')/g;
const CSSURL = /url\(\s*["']?([^"')\s]+)/g;

const problems = new Map(); // message -> [files]
const note = (msg, file) => {
  if (!problems.has(msg)) problems.set(msg, []);
  problems.get(msg).push(relative(DIST, file));
};

let files = 0;
let links = 0;
for (const file of walk(DIST)) {
  const isHtml = file.endsWith('.html');
  if (!isHtml && !file.endsWith('.css')) continue;
  files++;
  const s = readFileSync(file, 'utf8');
  const urls = [];
  if (isHtml) {
    for (const m of s.matchAll(ATTR)) urls.push(m[1] ?? m[2] ?? m[3]);
    for (const m of s.matchAll(SRCSET)) for (const c of (m[1] ?? m[2]).split(',')) urls.push(c.trim().split(/\s+/)[0]);
  }
  for (const m of s.matchAll(CSSURL)) urls.push(m[1]);
  for (const u of new Set(urls)) {
    if (!u || !u.startsWith('/') || u.startsWith('//')) continue;
    links++;
    let path = u;
    if (BASE) {
      if (u !== BASE && !u.startsWith(BASE + '/')) {
        note(`missing base path ${BASE}: ${u}`, file);
        continue;
      }
      path = u.slice(BASE.length) || '/';
    }
    if (!target(path)) note(`broken: ${u}`, file);
  }
}

for (const [msg, where] of [...problems].sort()) {
  const shown = where.slice(0, 3).join(', ');
  console.log(`${msg}\n    in ${shown}${where.length > 3 ? ` and ${where.length - 3} more` : ''}`);
}
console.log(`${files} files, ${links} internal links checked${BASE ? ` (base ${BASE})` : ''}, ${problems.size} problem(s)`);
process.exit(problems.size ? 1 : 0);
