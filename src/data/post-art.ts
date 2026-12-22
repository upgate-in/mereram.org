import { ART, type ArtId, type Painting } from '@/data/art';
import type { CategoryId } from '@/data/blog-categories';

/** Painting shown with each article; other articles use the one for their category. */
const BY_SLUG: Record<string, ArtId> = {
  'shri-ram-janm-katha': 'payas',
  'tadka-vadh-yagya-raksha': 'vishwamitra',
  'ahilya-uddhar': 'ashram',
  'shiv-dhanush-bhang': 'dhanush',
  'pushp-vatika-prasang': 'vivah',
  'sita-ram-vivah': 'vivah',
  'parshuram-lakshman-samvad': 'dhanush',
  'kaikeyi-ke-do-var': 'payas',
  'ram-vanvas-ka-nirnay': 'rath',
  'kevat-prasang': 'nishadraj',
  'bharat-milap-chitrakoot': 'chitrakoot',
  'bharat-ki-charan-paduka': 'rajya',
};
const BY_CATEGORY: Record<CategoryId, ArtId> = {
  'ram-katha': 'rajya',
  characters: 'jatayu',
  manas: 'ashram',
  hanuman: 'hanuman',
  festivals: 'rajya',
  teachings: 'ashram',
  places: 'chitrakoot',
  sadhana: 'shiva',
};

export function postArt(slug: string, category: CategoryId): Painting {
  return ART[BY_SLUG[slug] ?? BY_CATEGORY[category]];
}
