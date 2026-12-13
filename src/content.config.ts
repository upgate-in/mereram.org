import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog ("Katha Sagar"). Every article exists twice: src/content/blog/hi/<slug>.md
 * and src/content/blog/en/<slug>.md, sharing the same slug so the two languages
 * link to each other (hreflang).
 */
const blog = defineCollection({
  // IDs come from the file path ('hi/kevat-prasang', 'en/kevat-prasang'): by default the
  // loader would use the shared `slug` and keep only one language of each article.
  loader: glob({ pattern: '**/*.md', base: './src/content/blog', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['ram-katha', 'characters', 'manas', 'hanuman', 'festivals', 'teachings', 'places', 'sadhana']),
    tags: z.array(z.string()).default([]),
    lang: z.enum(['hi', 'en']),
    slug: z.string(),
    image: z.string().optional(),
    chaupai: z.string().optional(),
  }),
});

export const collections = { blog };
