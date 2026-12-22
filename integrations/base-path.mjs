// Adds the base path (e.g. /ramkatha) to every root-relative URL in the built HTML and CSS.
//
// On GitHub Pages without a custom domain the site is served from a sub-folder
// (https://user.github.io/ramkatha/), but the code writes links as '/blog/'. Astro adds
// the base only to its own assets, so after the build this rewrites href, src, srcset, imagesrcset,
// action, poster and CSS url() values that start with a single '/'.
// With no base (a site on its own domain) it does nothing.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** @param {string} base e.g. '/ramkatha' ('' for none) */
export function makeRewriter(base) {
  const seg = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // a single leading '/', not '//' (protocol-relative) and not already under the base
  const root = `\\/(?!\\/|${seg}(?:\\/|["')\\s]|$))`;
  const attr = new RegExp(`(\\s(?:href|src|action|formaction|poster)=["']?)${root}`, 'g');
  const cssUrl = new RegExp(`(url\\(\\s*["']?)${root}`, 'g');
  const srcset = /(\s(?:image)?srcset=)(["'])([^"']*)\2/g;
  const fix = (u) => (u.startsWith('/') && !u.startsWith('//') && !u.startsWith(base + '/') ? base + u : u);
  return {
    html: (s) =>
      s
        .replace(attr, `$1${base}/`)
        .replace(cssUrl, `$1${base}/`)
        .replace(srcset, (_, a, q, list) => a + q + list.split(',').map((c) => c.replace(/^(\s*)(\S+)/, (m, sp, u) => sp + fix(u))).join(',') + q),
    css: (s) => s.replace(cssUrl, `$1${base}/`),
  };
}

/** @param {string} base */
export default function basePath(base) {
  return {
    name: 'base-path-links',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        if (!base) return;
        const rw = makeRewriter(base);
        let changed = 0;
        for (const file of walk(fileURLToPath(dir))) {
          const kind = file.endsWith('.html') ? 'html' : file.endsWith('.css') ? 'css' : null;
          if (!kind) continue;
          const before = readFileSync(file, 'utf8');
          const after = rw[kind](before);
          if (after !== before) {
            writeFileSync(file, after);
            changed++;
          }
        }
        logger.info(`added base path ${base} to links in ${changed} files`);
      },
    },
  };
}
