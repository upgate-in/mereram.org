import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '@/i18n';

export type Post = CollectionEntry<'blog'>;
export const PAGE_SIZE = 12;

export async function postsFor(lang: Lang): Promise<Post[]> {
  const all = await getCollection('blog', (p) => p.data.lang === lang && (import.meta.env.DEV || p.data.date <= new Date()));
  return all.sort((a, b) => +b.data.date - +a.data.date || a.data.title.localeCompare(b.data.title));
}

/** Words in a markdown body (Devanagari or Latin). */
export function wordCount(body = '') {
  return body.replace(/[#>*_`\-\[\]()!]/g, ' ').split(/\s+/).filter(Boolean).length;
}
export function readingMinutes(body = '', lang: Lang) {
  return Math.max(2, Math.round(wordCount(body) / (lang === 'hi' ? 170 : 210)));
}

/** Slugs that exist in both languages. */
export async function bothLangSlugs() {
  const all = await getCollection('blog');
  const hi = new Set(all.filter((p) => p.data.lang === 'hi').map((p) => p.data.slug));
  return new Set(all.filter((p) => p.data.lang === 'en' && hi.has(p.data.slug)).map((p) => p.data.slug));
}
