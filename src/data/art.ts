import type { L10n } from '@/i18n';

/**
 * Paintings used on the site.
 * The Smithsonian works carry a CC0 dedication from the National Museum of Asian Art.
 * Crops are made by scripts/paintings.py; the credits page lists every entry here.
 */
export interface Painting {
  src: string;
  thumb: string;
  w: number;
  h: number;
  /** what the picture shows; used as alt text */
  alt: L10n;
  source: 'freer' | 'pahari' | 'pahari-ashram' | 'ravi-varma';
}

export const SOURCES: Record<Painting['source'], { work: L10n; made: L10n; holder: L10n; url?: string }> = {
  freer: {
    work: { hi: 'फ़्रीयर रामायण (सचित्र पांडुलिपि)', en: 'The Freer Ramayana (illustrated manuscript)' },
    made: { hi: 'उत्तर भारत, 1597–1605', en: 'Northern India, 1597–1605' },
    holder: { hi: 'नेशनल म्यूज़ियम ऑफ़ एशियन आर्ट, स्मिथसोनियन (CC0)', en: 'National Museum of Asian Art, Smithsonian (CC0)' },
    url: 'https://asia.si.edu/object/F1907.271.1-172/',
  },
  pahari: {
    work: { hi: 'विश्वामित्र मुनि के साथ राम और लक्ष्मण, रामायण का एक पन्ना', en: 'Rama and Lakshman with the sage Vishvamitra, from a Ramayana' },
    made: { hi: 'बाहु या जम्मू, लगभग 1680–1690', en: 'Bahu or Jammu, about 1680–1690' },
    holder: { hi: 'नेशनल म्यूज़ियम ऑफ़ एशियन आर्ट, स्मिथसोनियन (CC0)', en: 'National Museum of Asian Art, Smithsonian (CC0)' },
    url: 'https://asia.si.edu/object/S2018.1.9/',
  },
  'pahari-ashram': {
    work: { hi: 'आश्रम में लक्ष्मण, रामायण का एक पन्ना', en: 'Lakshmana at the hermitage, folio from a Ramayana' },
    made: { hi: 'कुल्लू या बिलासपुर, लगभग 1690–1710', en: 'Kulu or Bilaspur, about 1690–1710' },
    holder: { hi: 'नेशनल म्यूज़ियम ऑफ़ एशियन आर्ट, स्मिथसोनियन (CC0)', en: 'National Museum of Asian Art, Smithsonian (CC0)' },
    url: 'https://asia.si.edu/object/S2018.1.10/',
  },
  'ravi-varma': {
    work: { hi: 'राम दरबार, पुरानी रंगीन छपाई (ओलियोग्राफ़)', en: 'Ram Darbar, old colour print (oleograph)' },
    made: { hi: 'भारत, बीसवीं सदी का आरंभ', en: 'India, early 20th century' },
    holder: { hi: 'संस्थान द्वारा उपलब्ध चित्र', en: 'Picture supplied by the Sansthan' },
  },
};

const p = (name: string, w: number, h: number, source: Painting['source'], hi: string, en: string): Painting => ({
  src: `/images/paintings/${name}.webp`,
  thumb: `/images/paintings/${name}-sm.webp`,
  w,
  h,
  alt: { hi, en },
  source,
});

/* Every picture must be fit for the whole family: dressed figures only, or none.
   The one exception is the Ram Darbar, a devotional print the site's owner supplied. */
export const ART = {
  krauncha: p('krauncha-van', 1150, 868, 'freer', 'नदी तट का वन, पेड़ पर पक्षी और उड़ता हुआ क्रौंच', 'The wood by the river, birds in the tree and a krauncha in flight'),
  parvat: p('parvat', 468, 1206, 'freer', 'नीले आकाश के नीचे पर्वत, पेड़ और सफ़ेद हिरण', 'A mountain with a tree and white antelope under a blue sky'),
  ayodhya: p('ayodhya', 930, 430, 'freer', 'हरी पहाड़ी पर बसी नगरी, ऊँची दीवारें और गुंबद', 'The walled city on a green hill, with its towers and domes'),
  bhai: p('ram-lakshman', 1400, 1478, 'pahari', 'हाथ जोड़े खड़े राम और लक्ष्मण, कंधे पर धनुष-बाण', 'Rama and Lakshman with folded hands, their bows on their shoulders'),
  vatika: p('pushp-vatika', 1120, 441, 'freer', 'जनकपुर के बाग़ में पेड़ों के बीच मंडप', 'A pavilion among the trees in the garden of Janakpur'),
  vivah: p('vivah-mandap', 1179, 1307, 'freer', 'जनकपुर में फूलों का विवाह मंडप, चारों भाई और उनकी वधुएँ', 'The flower-hung wedding pavilion at Janakpur with the four brothers and their brides'),
  rath: p('rath-ke-ghode', 980, 1229, 'freer', 'वन की ओर बढ़ते रथ के सजे हुए घोड़े', 'The decked horses of the chariot on the road to the forest'),
  van: p('chitrakoot-van', 1200, 900, 'freer', 'चित्रकूट का वन: पहाड़ से उतरता झरना, हिरण और पक्षी', 'The forest of Chitrakoot: a waterfall coming down the hill, deer and birds'),
  jharna: p('jharna', 1150, 1364, 'freer', 'पहाड़ से उतरती जलधारा, पीछे मंदिर और ऊपर फूलों से भरी डाल', 'A stream falling from the hill, temples behind it and a flowering branch above'),
  sarovar: p('kamal-sarovar', 490, 820, 'freer', 'कमल का सरोवर, तैरते हंस और पानी पीते हिरण', 'A lotus lake with swimming geese and deer drinking'),
  hiran: p('swarna-hiran', 930, 1527, 'freer', 'पंचवटी में दौड़ता स्वर्ण मृग, नीचे झरना और पेड़', 'The golden deer running through Panchavati, with a stream and trees below'),
  jatayu: p('jatayu-pakshi', 1000, 1202, 'freer', 'पंख फैलाए जटायु', 'Jatayu with his wings spread'),
  lanka: p('sone-ki-lanka', 1400, 906, 'freer', 'सोने की लंका: पहाड़ी पर सुनहरे महल', 'Golden Lanka: gilded palaces on the hill'),
  ghat: p('baagh-aur-gaay', 1200, 1354, 'pahari-ashram', 'एक ही घाट पर साथ पानी पीते गाय और बाघ', 'A cow and a tiger drinking side by side at the same bank'),
  darbar: { ...p('ram-darbar-ravi-varma', 735, 1024, 'ravi-varma', 'राम दरबार: श्रीराम, सीता जी, लक्ष्मण जी और चरणों में हनुमान जी', 'Ram Darbar: Shri Ram with Sita, Lakshman and Hanuman at his feet'), thumb: '/images/paintings/ram-darbar-ravi-varma.webp' },
} satisfies Record<string, Painting>;

export type ArtId = keyof typeof ART;
