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
  source: 'freer' | 'pahari' | 'pahari-ashram' | 'kangra' | 'ravi-varma';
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
  kangra: {
    work: { hi: 'गंगा अवतरण', en: 'The Descent of the Ganges' },
    made: { hi: 'काँगड़ा, लगभग 1800', en: 'Kangra, about 1800' },
    holder: { hi: 'नेशनल म्यूज़ियम ऑफ़ एशियन आर्ट, स्मिथसोनियन (CC0)', en: 'National Museum of Asian Art, Smithsonian (CC0)' },
    url: 'https://asia.si.edu/object/S2018.1.18/',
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

export const ART = {
  valmiki: p('valmiki-krauncha', 900, 1646, 'freer', 'नदी तट पर वाल्मीकि जी, पास में घायल क्रौंच पक्षी और बहेलिया', 'Valmiki at the river as a hunter strikes down a krauncha bird'),
  shiva: p('shiva-ganga', 1000, 1492, 'kangra', 'शिव जी की जटाओं से उतरती गंगा', 'The Ganga descending through Shiva’s hair'),
  payas: p('payas', 1000, 1433, 'freer', 'यज्ञ की अग्नि से प्रकट देव राजा दशरथ को पायस का पात्र देते हुए, नीचे रानियाँ', 'King Dasharatha receives the bowl of payas from the yagya fire while the queens watch'),
  vishwamitra: p('vishwamitra', 1400, 1045, 'pahari', 'विश्वामित्र मुनि के सामने हाथ जोड़े राम और लक्ष्मण', 'Rama and Lakshman with folded hands before the sage Vishvamitra'),
  dhanush: p('dhanush', 1200, 491, 'freer', 'जनक की सभा में शिव धनुष खींचते श्रीराम', 'Rama draws Shiva’s bow in Janaka’s court'),
  vivah: p('vivah', 1200, 1210, 'freer', 'जनकपुर में विवाह मंडप के चारों ओर चारों भाई और उनकी वधुएँ', 'The wedding pavilion at Janakpur with the four brothers and their brides'),
  rath: p('vanvas-rath', 1200, 966, 'freer', 'अयोध्या से वन की ओर जाता रथ, सारथी सुमंत्र के पीछे राम, लक्ष्मण और सीता', 'The chariot carrying Rama, Lakshman and Sita away from Ayodhya'),
  nishadraj: p('nishadraj', 1200, 855, 'freer', 'गंगा तट पर रात: राम और सीता विश्राम में, निषादराज गुह और लक्ष्मण जागते हुए', 'Night by the Ganga: Rama and Sita asleep while Guha and Lakshman keep watch'),
  chitrakoot: p('chitrakoot', 1200, 1636, 'freer', 'चित्रकूट के वन में नदी किनारे राम, सीता और लक्ष्मण', 'Rama, Sita and Lakshman beside the river in the forest of Chitrakoot'),
  mrig: p('swarna-mrig', 1200, 1137, 'freer', 'स्वर्ण मृग पर बाण साधते श्रीराम', 'Rama takes aim at the golden deer'),
  jatayu: p('jatayu', 1200, 1392, 'freer', 'सीता जी को बचाने के लिए रावण से लड़ते जटायु', 'Jatayu fights Ravana to save Sita'),
  hanuman: p('hanuman-parvat', 1200, 1217, 'freer', 'पर्वत उठाकर आकाश में उड़ते हनुमान जी', 'Hanuman flying through the sky with the mountain in his hands'),
  rajya: p('rajyabhishek', 1200, 1945, 'freer', 'सिंहासन पर विराजमान श्रीराम, चारों ओर अयोध्या की सभा', 'Rama enthroned, with the court of Ayodhya around him'),
  ashram: p('ashram', 1600, 1016, 'pahari-ashram', 'तपोवन के आश्रम में ऋषि, और द्वार पर आते लक्ष्मण', 'A sage reading in a forest hermitage as Lakshman arrives at the gate'),
  darbar: { ...p('ram-darbar-ravi-varma', 735, 1024, 'ravi-varma', 'राम दरबार: श्रीराम, सीता जी, लक्ष्मण जी और चरणों में हनुमान जी', 'Ram Darbar: Shri Ram with Sita, Lakshman and Hanuman at his feet'), thumb: '/images/paintings/ram-darbar-ravi-varma.webp' },
} satisfies Record<string, Painting>;

export type ArtId = keyof typeof ART;
