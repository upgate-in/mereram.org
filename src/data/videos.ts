import type { L10n } from '@/i18n';

/**
 * The videos come from the YouTube channel by themselves (see src/lib/youtube.ts). The saved list is
 * `src/data/youtube.json`: there, `name` replaces a video's YouTube title on this site, and `kind`
 * puts it in a section of the videos page when the title alone does not say where it belongs.
 */
export interface Video {
  id: string;
  title: L10n;
  /** the title as written on YouTube */
  raw: string;
  date?: string;
  /** Running time, as YouTube writes it: 1:02:45. */
  length?: string;
  tab?: 'live' | 'short';
  kind?: 'bhajan' | 'katha' | 'prasang' | 'other';
}

/**
 * Kathas recorded day by day, recognised by the words in the video titles. For a katha in a new
 * place add a line here; the first matching line wins.
 */
export const SERIES: { place: L10n; test: RegExp; year?: number }[] = [
  { place: { hi: 'आगरा', en: 'Agra' }, test: /\(AGRA\)|आगरा/i },
  { place: { hi: 'इस्लामनगर', en: 'Islamnagar' }, test: /ISLAMNAGAR/i },
  { place: { hi: 'बरेली', en: 'Bareilly' }, test: /Baraily \(U\.P\)/, year: 2026 },
  { place: { hi: 'वनगवां', en: 'Vangawan' }, test: /= Vangawa/, year: 2026 },
  { place: { hi: 'जिनोल, कासगंज', en: 'Jinol, Kasganj' }, test: /कासगंज/, year: 2026 },
  { place: { hi: 'रिसौली, बदायूँ', en: 'Risauli, Budaun' }, test: /DAY.*रिसौली/ },
  { place: { hi: 'नेकपुर, बदायूँ', en: 'Nekpur, Budaun' }, test: /DAY.*नेकपुर/, year: 2026 },
  { place: { hi: 'माघ मेला, प्रयागराज', en: 'Magh Mela, Prayagraj' }, test: /माघ मेला/, year: 2026 },
  { place: { hi: 'बरसुआ, उझानी', en: 'Barsua, Ujhani' }, test: /बरसुआ/ },
  { place: { hi: 'SSN इंटर कॉलेज, वनगवां', en: 'SSN Inter College, Vangawan' }, test: /SSN/ },
  { place: { hi: 'उझानी', en: 'Ujhani' }, test: /DAY.*उझानी \(उत्तर प्रदेश\)/ },
  { place: { hi: 'एटा', en: 'Etah' }, test: /DAY.*एटा/ },
  { place: { hi: 'बरेली', en: 'Bareilly' }, test: /DAY.*बरेली/ },
  { place: { hi: 'बदायूँ', en: 'Budaun' }, test: /DAY.*बदायूँ/ },
  { place: { hi: 'रिसौली, प्राण प्रतिष्ठा कथा', en: 'Risauli, Pran Pratishtha katha' }, test: /कथा रिसौली दिन/, year: 2024 },
];
