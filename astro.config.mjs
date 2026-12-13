// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import basePath from './integrations/base-path.mjs';

// Change SITE_URL (or set the SITE_URL env variable) to the real domain before going live.
// It is used for canonical URLs, hreflang, the sitemap, RSS and social share links.
const SITE_URL = process.env.SITE_URL || 'https://www.ravijisamdarshi.com';
// Sub-folder the site is served from, e.g. BASE_PATH=/ramkatha for https://user.github.io/ramkatha/.
// Leave empty on its own domain. The GitHub Pages workflow sets SITE_URL and BASE_PATH itself.
const BASE_PATH = (process.env.BASE_PATH || '').replace(/\/+$/, '');

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'hi', locales: { hi: 'hi-IN', en: 'en-IN' } },
      filter: (page) => !/\/search\/$|\/404\/?$/.test(page),
      serialize(item) {
        const url = item.url;
        const path = new URL(url).pathname.slice(BASE_PATH.length);
        if (/^\/(en\/)?$/.test(path)) {
          item.priority = 1.0;
          item.changefreq = /** @type {any} */ ('daily');
        } else if (/\/(book-katha|upcoming-kathas|daily-chaupai|ravi-ji-samdarshi)\//.test(url)) {
          item.priority = 0.9;
          item.changefreq = /** @type {any} */ ('weekly');
        } else if (/\/blog\//.test(url)) {
          item.priority = 0.7;
          item.changefreq = /** @type {any} */ ('monthly');
        } else if (/\/(ramcharitmanas|valmiki-ramayan)\//.test(url)) {
          item.priority = 0.6;
          item.changefreq = /** @type {any} */ ('yearly');
        } else {
          item.priority = 0.8;
          item.changefreq = /** @type {any} */ ('monthly');
        }
        return item;
      },
    }),
    basePath(BASE_PATH),
  ],
  vite: {
    build: { chunkSizeWarningLimit: 4000 },
  },
});
