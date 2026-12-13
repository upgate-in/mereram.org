/**
 * Kathas and programmes. Add new ones at the top of the right list.
 * Dates are ISO (YYYY-MM-DD). `approx: true` shows "लगभग / approx." because
 * the date was worked out from a news report rather than an official notice.
 * `placeholder: true` marks sample entries — replace them with real programmes.
 */
import type { L10n } from '@/i18n';

export interface Katha {
  id: string;
  title: L10n;
  /** ISO date; omitted when the date is not known */
  start?: string;
  end?: string;
  approx?: boolean;
  place: L10n;
  district: L10n;
  organiser?: L10n;
  /** episodes (prasang) narrated, as reported */
  prasang?: L10n;
  quote?: L10n;
  sources?: { name: string; url: string }[];
  placeholder?: boolean;
  kind?: 'katha' | 'pravachan' | 'event';
}

export const PAST_KATHAS: Katha[] = [
  {
    id: 'risauli-2026',
    title: { hi: 'श्रीराम कथा — रिसौली', en: 'Shri Ram Katha — Risauli' },
    start: '2026-04-01',
    approx: true,
    place: { hi: 'रिसौली', en: 'Risauli' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    organiser: { hi: 'मेरे राम कथा समिति, रिसौली', en: 'Mere Ram Katha Samiti, Risauli' },
    prasang: {
      hi: 'अहिल्या उद्धार, गंगा अवतरण, विश्वामित्र जी के साथ जनकपुर आगमन, धनुष भंग एवं सीता–राम विवाह',
      en: 'Ahilya’s liberation, the descent of the Ganga, arrival in Janakpur with Vishwamitra, the breaking of the bow and the Sita–Ram wedding',
    },
    sources: [
      { name: 'Badaun Express', url: 'https://www.badaunexpress.com/?p=641707' },
      { name: 'Badaun Express', url: 'https://www.badaunexpress.com/?p=642136' },
    ],
  },
  {
    id: 'nekpur-2026',
    title: { hi: 'श्रीराम कथा महोत्सव — नेकपुर', en: 'Shri Ram Katha Mahotsav — Nekpur' },
    start: '2026-03-01',
    approx: true,
    place: { hi: 'भगवान परशुराम विद्या मंदिर इंटर कॉलेज, नेकपुर', en: 'Bhagwan Parshuram Vidya Mandir Inter College, Nekpur' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    prasang: {
      hi: 'मानस महिमा, याज्ञवल्क्य–भरद्वाज संवाद, शिव–पार्वती विवाह, श्रीराम की बाल लीलाएँ एवं गुरुकुल प्रसंग',
      en: 'Glory of the Manas, the Yajnavalkya–Bharadwaj dialogue, the Shiva–Parvati wedding, Shri Ram’s childhood and the gurukul',
    },
    sources: [
      { name: 'Badaun Express', url: 'https://www.badaunexpress.com/?p=635250' },
      { name: 'Badaun Express', url: 'https://www.badaunexpress.com/?p=635711' },
    ],
  },
  {
    id: 'risauli-mohanpatti-2024',
    title: { hi: 'नौ दिवसीय श्रीराम कथा — रिसौली (मोहन पट्टी)', en: 'Nine-day Shri Ram Katha — Risauli (Mohan Patti)' },
    start: '2024-02-12',
    end: '2024-02-20',
    approx: true,
    place: { hi: 'मोहन पट्टी, रिसौली', en: 'Mohan Patti, Risauli' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    quote: { hi: 'निर्मल मन से ही भगवान राम के दर्शन संभव हैं।', en: 'Only a pure mind can have the darshan of Bhagwan Ram.' },
    prasang: {
      hi: 'कथा के दूसरे दिन मन की निर्मलता, हनुमान चालीसा के पाठ से संकटों से मुक्ति पर प्रवचन',
      en: 'On day two: purity of mind, and how reciting the Hanuman Chalisa frees one from troubles',
    },
    sources: [
      {
        name: 'Amar Ujala',
        url: 'https://www.amarujala.com/uttar-pradesh/budaun/recitation-of-hanuman-chalisa-gives-relief-from-troubles-badaun-news-c-123-1-sbly1006-113416-2024-02-13',
      },
    ],
  },
  {
    id: 'ujhani-krishna-market-2023',
    title: { hi: 'श्रीराम कथा — कृष्णा मार्केट, उझानी', en: 'Shri Ram Katha — Krishna Market, Ujhani' },
    start: '2023-02-01',
    approx: true,
    place: { hi: 'कृष्णा मार्केट परिसर, उझानी', en: 'Krishna Market complex, Ujhani' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    organiser: { hi: 'मेरे राम सेवा समिति', en: 'Mere Ram Seva Samiti' },
    prasang: { hi: 'लगभग दस दिवसीय श्रीराम कथा', en: 'A Shri Ram Katha of about ten days' },
    sources: [{ name: 'Badaun Express', url: 'http://www.badaunexpress.com/?p=533793' }],
  },
  {
    id: 'ujhani-dharamshala-2019',
    title: { hi: 'नौ दिवसीय श्रीराम कथा — बाबूराम धर्मशाला, उझानी', en: 'Nine-day Shri Ram Katha — Babu Ram Dharamshala, Ujhani' },
    start: '2019-01-24',
    end: '2019-02-01',
    approx: true,
    place: { hi: 'बाबूराम धर्मशाला, उझानी', en: 'Babu Ram Dharamshala, Ujhani' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    organiser: { hi: 'मेरे राम सेवा समिति', en: 'Mere Ram Seva Samiti' },
    quote: {
      hi: 'श्रीराम से मिलती है मर्यादित जीवन जीने की प्रेरणा।',
      en: 'Shri Ram inspires us to live a life within maryada (right conduct).',
    },
    prasang: {
      hi: 'छठे दिन श्रीराम वनवास, केवट प्रसंग एवं गंगा महिमा',
      en: 'Day six: Shri Ram’s exile, the Kevat (boatman) episode and the glory of the Ganga',
    },
    sources: [{ name: 'Badaun Today', url: 'https://www.badauntoday.com/sriram-inspiration-living-limited-life-ravi-g-samarshakshi/' }],
  },
];

export const OTHER_PROGRAMMES: Katha[] = [
  {
    id: 'handloom-ujhani',
    kind: 'event',
    title: { hi: 'हथकरघा उत्सव — मेरे राम आश्रम', en: 'Handloom festival — Mere Ram Ashram' },
    place: { hi: 'मेरे राम आश्रम, उझानी', en: 'Mere Ram Ashram, Ujhani' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    prasang: {
      hi: "मुख्य वक्ता के रूप में रवि जी 'समदर्शी' ने हथकरघा परंपरा को सांस्कृतिक चेतना और आत्मनिर्भरता का प्रतीक बताया।",
      en: "As chief speaker, Ravi Ji 'Samdarshi' described the handloom tradition as a symbol of cultural awareness and self-reliance.",
    },
    sources: [
      {
        name: 'Rashtriya News Today',
        url: 'https://www.rashtriyanewstoday.com/ujjaini-handloom-tradition-is-a-symbol-of-cultural-consciousness-and-self-reliance-ravi-ji-samadarshi/',
      },
    ],
  },
];

/** Sample upcoming programmes (placeholders) — replace with confirmed dates. */
export const UPCOMING_KATHAS: Katha[] = [
  {
    id: 'sample-ujhani-2027-01',
    placeholder: true,
    title: { hi: 'नौ दिवसीय श्रीराम कथा', en: 'Nine-day Shri Ram Katha' },
    start: '2027-01-18',
    end: '2027-01-26',
    place: { hi: 'मेरे राम सेवा आश्रम, उझानी', en: 'Mere Ram Seva Ashram, Ujhani' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
    organiser: { hi: 'मेरे राम सेवा संस्थान', en: 'Mere Ram Seva Sansthan' },
  },
  {
    id: 'sample-budaun-2027-02',
    placeholder: true,
    title: { hi: 'श्रीराम कथा — सात दिवसीय', en: 'Shri Ram Katha — seven days' },
    start: '2027-02-15',
    end: '2027-02-21',
    place: { hi: 'स्थान शीघ्र घोषित होगा', en: 'Venue to be announced' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
  },
  {
    id: 'sample-sundarkand-2027-03',
    placeholder: true,
    title: { hi: 'संगीतमय सुन्दरकाण्ड एवं प्रवचन', en: 'Musical Sundar Kand and pravachan' },
    start: '2027-03-09',
    place: { hi: 'मेरे राम सेवा आश्रम, उझानी', en: 'Mere Ram Seva Ashram, Ujhani' },
    district: { hi: 'बदायूँ, उत्तर प्रदेश', en: 'Budaun, Uttar Pradesh' },
  },
];

/** Places where kathas have been reported (used on the Katha List map/list). */
export function kathaPlaces() {
  const all = [...PAST_KATHAS];
  const seen = new Map<string, { place: L10n; district: L10n; count: number; years: Set<string> }>();
  for (const k of all) {
    const key = k.place.en.split(',').pop()!.trim();
    const e = seen.get(key) ?? { place: k.place, district: k.district, count: 0, years: new Set<string>() };
    e.count++;
    if (k.start) e.years.add(k.start.slice(0, 4));
    seen.set(key, e);
  }
  return [...seen.values()];
}
