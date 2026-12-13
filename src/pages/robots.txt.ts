import type { APIRoute } from 'astro';
import { withBase } from '@/lib/base';
import { abs } from '@/lib/schema';

// Crawlers only read robots.txt at a domain root, so this matters once the site has its own domain.
export const GET: APIRoute = ({ site }) => {
  const lines = [
    'User-agent: *',
    `Allow: ${withBase('/')}`,
    `Disallow: ${withBase('/search/')}`,
    `Disallow: ${withBase('/en/search/')}`,
    '',
    `Sitemap: ${abs(site, '/sitemap-index.xml')}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
