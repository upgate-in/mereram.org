import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@/config/site';
import { lp, type Lang } from '@/i18n';
import { postsFor } from './blog';
import { abs } from './schema';

export async function blogFeed(ctx: APIContext, lang: Lang) {
  const posts = await postsFor(lang);
  return rss({
    title: lang === 'hi' ? `कथा सागर — ${SITE.org.hi}` : `Katha Sagar — ${SITE.org.en}`,
    description:
      lang === 'hi'
        ? "रवि जी 'समदर्शी' एवं मेरे राम सेवा संस्थान का राम कथा ब्लॉग"
        : "The Ram Katha blog of Ravi Ji 'Samdarshi' and Mere Ram Seva Sansthan",
    site: abs(ctx.site, lp(lang, '/')),
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: abs(ctx.site, lp(lang, `/blog/${p.data.slug}/`)),
      categories: [p.data.category, ...p.data.tags],
    })),
    customData: `<language>${lang === 'hi' ? 'hi-in' : 'en-in'}</language>`,
  });
}
