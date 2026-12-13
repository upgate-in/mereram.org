// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change SITE_URL (or set the SITE_URL env variable) to the real domain before going live.
// It is used for canonical URLs, hreflang, the sitemap, RSS and social share links.
const SITE_URL = process.env.SITE_URL || 'https://www.ravijisamdarshi.com';

export default defineConfig({
  site: SITE_URL,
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
        if (/\/(en\/)?$/.test(new URL(url).pathname)) {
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
  ],
  vite: {
    build: { chunkSizeWarningLimit: 4000 },
  },
});
