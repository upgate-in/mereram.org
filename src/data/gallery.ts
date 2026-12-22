import type { L10n } from '@/i18n';
import { ART, SOURCES } from './art';

/**
 * Photo gallery. To add photos from Facebook or a camera: copy the JPG/WebP into
 * public/images/gallery/ and add an entry at the top of PHOTOS.
 * The Ramayana paintings come from data/art.ts by themselves.
 */
export interface Photo {
  src: string;
  thumb?: string;
  w: number;
  h: number;
  alt: L10n;
  caption?: L10n;
  album: 'katha' | 'ashram' | 'chitra';
}

export const ALBUMS: Record<Photo['album'], L10n> = {
  katha: { hi: 'कथा', en: 'Katha' },
  ashram: { hi: 'संस्थान', en: 'Sansthan' },
  chitra: { hi: 'रामायण के पुराने चित्र', en: 'Old Ramayana paintings' },
};

const paintings: Photo[] = Object.values(ART).map((a) => ({
  src: a.src,
  thumb: a.thumb,
  w: a.w,
  h: a.h,
  album: 'chitra',
  alt: a.alt,
  caption: { hi: `${a.alt.hi} (${SOURCES[a.source].made.hi})`, en: `${a.alt.en} (${SOURCES[a.source].made.en})` },
}));

export const PHOTOS: Photo[] = [
  {
    src: '/images/ravi-ji-vyaspeeth.webp',
    thumb: '/images/ravi-ji-vyaspeeth-sm.webp',
    w: 996,
    h: 1126,
    album: 'katha',
    alt: { hi: "व्यासपीठ से कथा कहते रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi' telling the katha from the vyas-peeth" },
  },
  {
    src: '/images/banner-mere-ram-seva-sansthan.webp',
    w: 1458,
    h: 778,
    album: 'ashram',
    alt: { hi: 'मेरे राम सेवा संस्थान का बैनर', en: 'The banner of Mere Ram Seva Sansthan' },
  },
  {
    src: '/images/ravi-ji-samdarshi.jpg',
    w: 680,
    h: 724,
    album: 'katha',
    alt: { hi: "श्रीराम कथा वाचक रवि जी 'समदर्शी'", en: "Shri Ram Katha vachak Ravi Ji 'Samdarshi'" },
  },
  ...paintings,
];
