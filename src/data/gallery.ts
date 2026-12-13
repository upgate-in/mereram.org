import type { L10n } from '@/i18n';

/**
 * Photo gallery. To add photos from Facebook or a camera: copy the JPG/WebP into
 * public/images/gallery/ and add an entry at the top of this list.
 * `symbolic: true` marks illustrated placeholder tiles (no real photo yet).
 */
export interface Photo {
  src: string;
  thumb?: string;
  w: number;
  h: number;
  alt: L10n;
  caption?: L10n;
  album: 'katha' | 'seva' | 'ashram' | 'darshan';
  symbolic?: boolean;
}

export const ALBUMS: Record<Photo['album'], L10n> = {
  katha: { hi: 'कथा', en: 'Katha' },
  seva: { hi: 'सेवा प्रकल्प', en: 'Seva' },
  ashram: { hi: 'संस्थान', en: 'Sansthan' },
  darshan: { hi: 'दर्शन', en: 'Darshan' },
};

export const PHOTOS: Photo[] = [
  {
    src: '/images/banner-mere-ram-seva-sansthan.webp',
    w: 1458,
    h: 778,
    album: 'ashram',
    alt: { hi: 'मेरे राम सेवा संस्थान का बैनर — सेवा और संस्कार को समर्पित', en: 'Mere Ram Seva Sansthan banner — dedicated to service and sanskar' },
    caption: { hi: 'मेरे राम सेवा संस्थान — कथा से सेवा की गंगा', en: 'Mere Ram Seva Sansthan — from Katha flows the Ganga of Seva' },
  },
  {
    src: '/images/ravi-ji-samdarshi.jpg',
    w: 680,
    h: 724,
    album: 'katha',
    alt: { hi: "श्रीराम कथा वाचक रवि जी 'समदर्शी'", en: "Shri Ram Katha Vachak Ravi Ji 'Samdarshi'" },
    caption: { hi: "रवि जी 'समदर्शी' — संस्थापक, मेरे राम सेवा संस्थान", en: "Ravi Ji 'Samdarshi' — founder, Mere Ram Seva Sansthan" },
  },
  {
    src: '/images/shri-ram.jpg',
    w: 540,
    h: 824,
    album: 'darshan',
    alt: { hi: 'प्रभु श्रीराम का चित्र', en: 'Picture of Prabhu Shri Ram' },
    caption: { hi: 'जय सियाराम', en: 'Jai Siyaram' },
  },
  {
    src: '/images/art/pothi.webp',
    thumb: '/images/art/pothi-sm.webp',
    w: 1600,
    h: 900,
    album: 'katha',
    symbolic: true,
    alt: { hi: 'व्यासपीठ पर श्रीरामचरितमानस — प्रतीकात्मक चित्र', en: 'The Ramcharitmanas on the vyas-peeth — illustration' },
    caption: { hi: 'कथा प्रवचन — मानसिक शांति', en: 'Katha pravachan — for peace of mind' },
  },
  {
    src: '/images/art/havan.webp',
    thumb: '/images/art/havan-sm.webp',
    w: 1600,
    h: 900,
    album: 'seva',
    symbolic: true,
    alt: { hi: 'यज्ञ कुण्ड में हवन — प्रतीकात्मक चित्र', en: 'Havan in the yagya kund — illustration' },
    caption: { hi: 'देवी यज्ञ हवन — प्रत्येक पूर्णिमा', en: 'Devi Yagya Havan — every Purnima' },
  },
  {
    src: '/images/art/gada.webp',
    thumb: '/images/art/gada-sm.webp',
    w: 1600,
    h: 900,
    album: 'seva',
    symbolic: true,
    alt: { hi: 'हनुमान जी की गदा और ध्वज — प्रतीकात्मक चित्र', en: 'Hanuman’s mace and flag — illustration' },
    caption: { hi: 'सुन्दरकाण्ड पाठ — प्रत्येक मंगलवार', en: 'Sundar Kand path — every Tuesday' },
  },
  {
    src: '/images/art/vat.webp',
    thumb: '/images/art/vat-sm.webp',
    w: 1600,
    h: 900,
    album: 'seva',
    symbolic: true,
    alt: { hi: 'वट वृक्ष के नीचे सत्संग — प्रतीकात्मक चित्र', en: 'Satsang under a banyan tree — illustration' },
    caption: { hi: 'निशुल्क शिक्षा संस्कार केंद्र — प्रतिदिन', en: 'Free education & sanskar centre — daily' },
  },
  {
    src: '/images/art/diyas.webp',
    thumb: '/images/art/diyas-sm.webp',
    w: 1600,
    h: 900,
    album: 'katha',
    symbolic: true,
    alt: { hi: 'आरती के दीप — प्रतीकात्मक चित्र', en: 'Aarti lamps — illustration' },
    caption: { hi: 'कथा के पश्चात आरती', en: 'Aarti at the close of the katha' },
  },
  {
    src: '/images/art/ayodhya.webp',
    thumb: '/images/art/ayodhya-sm.webp',
    w: 1600,
    h: 900,
    album: 'darshan',
    symbolic: true,
    alt: { hi: 'सरयू तट पर अयोध्या का सूर्योदय — प्रतीकात्मक चित्र', en: 'Sunrise over Ayodhya on the Saryu — illustration' },
    caption: { hi: 'सरयू तट, अयोध्या', en: 'The banks of the Saryu, Ayodhya' },
  },
];
