import { ART, type ArtId, type Painting } from '@/data/art';
import type { CategoryId } from '@/data/blog-categories';

/** Painting shown with each article; other articles use the one for their category. */
const BY_SLUG: Record<string, ArtId> = {
  'shri-ram-janm-katha': 'ayodhya',
  'tadka-vadh-yagya-raksha': 'bhai',
  'ahilya-uddhar': 'krauncha',
  'shiv-dhanush-bhang': 'bhai',
  'pushp-vatika-prasang': 'vatika',
  'sita-ram-vivah': 'vivah',
  'parshuram-lakshman-samvad': 'bhai',
  'kaikeyi-ke-do-var': 'ayodhya',
  'ram-vanvas-ka-nirnay': 'rath',
  'kevat-prasang': 'jharna',
  'bharat-milap-chitrakoot': 'van',
  'bharat-ki-charan-paduka': 'ghat',
};
const BY_CATEGORY: Record<CategoryId, ArtId> = {
  'ram-katha': 'bhai',
  characters: 'jatayu',
  manas: 'sarovar',
  hanuman: 'lanka',
  festivals: 'vivah',
  teachings: 'ghat',
  places: 'van',
  sadhana: 'krauncha',
};

export function postArt(slug: string, category: CategoryId): Painting {
  return ART[BY_SLUG[slug] ?? BY_CATEGORY[category]];
}
