export type Lang = 'hi' | 'en';
export const LANGS: Lang[] = ['hi', 'en'];
export type L10n = { hi: string; en: string };

/** getStaticPaths helper for pages that exist in both languages. */
export function langPaths() {
  return [
    { params: { lang: undefined }, props: { lang: 'hi' as Lang } },
    { params: { lang: 'en' }, props: { lang: 'en' as Lang } },
  ];
}

export function langFromParam(p: string | undefined): Lang {
  return p === 'en' ? 'en' : 'hi';
}

/** Prefix an internal path with the language folder. */
export function lp(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : '/' + path;
  return lang === 'en' ? (clean === '/' ? '/en/' : '/en' + clean) : clean;
}

/** Path of the same page in the other language (pages under [...lang] only). */
export function switchPath(path: string, to: Lang): string {
  const bare = path.replace(/^\/en(\/|$)/, '/');
  return lp(to, bare);
}

export function pick(lang: Lang, v: L10n | string | undefined): string {
  if (v == null) return '';
  return typeof v === 'string' ? v : v[lang] ?? v.hi;
}

const HI_DIGITS = '०१२३४५६७८९';
export function hiNum(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => HI_DIGITS[+d]);
}

const MONTHS: Record<Lang, string[]> = {
  hi: ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
export function monthName(lang: Lang, m: number) {
  return MONTHS[lang][m];
}
export function formatDate(lang: Lang, iso: string | Date, opts: { day?: boolean } = { day: true }) {
  const d = typeof iso === 'string' ? new Date(iso + (iso.length === 10 ? 'T00:00:00+05:30' : '')) : iso;
  const ist = new Date(d.getTime() + 5.5 * 3600 * 1000);
  const day = ist.getUTCDate();
  const m = ist.getUTCMonth();
  const y = ist.getUTCFullYear();
  if (opts.day === false) return `${MONTHS[lang][m]} ${y}`;
  return lang === 'hi' ? `${day} ${MONTHS.hi[m]} ${y}` : `${day} ${MONTHS.en[m]} ${y}`;
}

export const UI = {
  home: { hi: 'मुख्य पृष्ठ', en: 'Home' },
  ramKatha: { hi: 'राम कथा', en: 'Ram Katha' },
  aboutRamKatha: { hi: 'राम कथा परिचय', en: 'About Ram Katha' },
  kathaList: { hi: 'सम्पन्न कथाएँ', en: 'Katha List' },
  upcoming: { hi: 'आगामी कथाएँ व कैलेंडर', en: 'Upcoming Kathas & Calendar' },
  upcomingShort: { hi: 'आगामी कथाएँ', en: 'Upcoming Kathas' },
  calendar: { hi: 'कथा कैलेंडर', en: 'Katha Calendar' },
  kathaChaupai: { hi: 'कथा चौपाइयाँ', en: 'Katha Chaupais' },
  glossary: { hi: 'कथा शब्दकोश', en: 'Katha Glossary' },
  granth: { hi: 'ग्रंथ', en: 'Scriptures' },
  manas: { hi: 'श्रीरामचरितमानस', en: 'Shri Ramcharitmanas' },
  valmiki: { hi: 'वाल्मीकि रामायण', en: 'Valmiki Ramayan' },
  dailyChaupai: { hi: 'आज की चौपाई', en: "Today's Chaupai" },
  hanumanChalisa: { hi: 'श्री हनुमान चालीसा', en: 'Shri Hanuman Chalisa' },
  blog: { hi: 'कथा सागर (ब्लॉग)', en: 'Katha Sagar (Blog)' },
  blogShort: { hi: 'ब्लॉग', en: 'Blog' },
  gallery: { hi: 'गैलरी', en: 'Gallery' },
  photos: { hi: 'फ़ोटो गैलरी', en: 'Photo Gallery' },
  videos: { hi: 'वीडियो', en: 'Videos' },
  about: { hi: 'परिचय', en: 'About' },
  raviJi: { hi: "रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi'" },
  sansthan: { hi: 'मेरे राम सेवा संस्थान', en: 'Mere Ram Seva Sansthan' },
  seva: { hi: 'सेवा प्रकल्प', en: 'Seva Projects' },
  contact: { hi: 'संपर्क', en: 'Contact' },
  contactUs: { hi: 'संपर्क करें', en: 'Contact Us' },
  bookKatha: { hi: 'कथा बुक करें', en: 'Book a Katha' },
  bookNow: { hi: 'अभी बुक करें', en: 'Book Now' },
  callNow: { hi: 'कॉल करें', en: 'Call Now' },
  whatsapp: { hi: 'व्हाट्सऐप', en: 'WhatsApp' },
  search: { hi: 'खोजें', en: 'Search' },
  readMore: { hi: 'आगे पढ़ें', en: 'Read more' },
  viewAll: { hi: 'सभी देखें', en: 'View all' },
  language: { hi: 'भाषा', en: 'Language' },
  menu: { hi: 'मेनू', en: 'Menu' },
  close: { hi: 'बंद करें', en: 'Close' },
  privacy: { hi: 'गोपनीयता नीति', en: 'Privacy Policy' },
  followUs: { hi: 'हमसे जुड़ें', en: 'Follow us' },
  madeBy: { hi: 'निर्माण एवं प्रबंधन', en: 'Made and managed by' },
  rights: { hi: 'सर्वाधिकार सुरक्षित', en: 'All rights reserved' },
  share: { hi: 'साझा करें', en: 'Share' },
  previous: { hi: 'पिछला', en: 'Previous' },
  next: { hi: 'अगला', en: 'Next' },
  minutesRead: { hi: 'मिनट में पढ़ें', en: 'min read' },
  relatedPosts: { hi: 'संबंधित लेख', en: 'Related articles' },
  skip: { hi: 'मुख्य सामग्री पर जाएँ', en: 'Skip to main content' },
} satisfies Record<string, L10n>;

export type UIKey = keyof typeof UI;
export function t(lang: Lang, key: UIKey): string {
  return UI[key][lang];
}
