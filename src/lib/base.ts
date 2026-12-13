/**
 * The path the site is served from: '' at a domain root (www.example.com/),
 * '/ramkatha' on GitHub Pages without a custom domain (user.github.io/ramkatha/).
 * Set with the BASE_PATH env variable at build time (see astro.config.mjs).
 *
 * Code keeps internal paths root-relative ('/blog/'). The base is added only where
 * a URL leaves the code: HTML attributes are rewritten after the build
 * (integrations/base-path.mjs), absolute URLs go through abs() in lib/schema.ts,
 * and browser scripts call withBase().
 */
export const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** '/blog/' → '/ramkatha/blog/'. Leaves full URLs, '//' URLs and already-based paths alone. */
export function withBase(path: string): string {
  if (!BASE || !path.startsWith('/') || path.startsWith('//')) return path;
  if (path === BASE || path.startsWith(BASE + '/')) return path;
  return BASE + path;
}

/** '/ramkatha/blog/' → '/blog/' (e.g. for Astro.url.pathname). */
export function stripBase(path: string): string {
  if (!BASE) return path;
  if (path === BASE || path === BASE + '/') return '/';
  return path.startsWith(BASE + '/') ? path.slice(BASE.length) : path;
}
