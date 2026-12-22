import type { L10n } from '@/i18n';

export interface NavItem {
  label: L10n;
  href?: string;
  /** href without language prefix; scripture routes are language-neutral */
  neutral?: boolean;
  children?: NavItem[];
}

export const NAV: NavItem[] = [
  { label: { hi: 'मुख्य पृष्ठ', en: 'Home' }, href: '/' },
  {
    label: { hi: 'राम कथा', en: 'Ram Katha' },
    href: '/ram-katha/',
    children: [
      { label: { hi: 'राम कथा परिचय', en: 'About Ram Katha' }, href: '/ram-katha/' },
      { label: { hi: 'सम्पन्न कथाएँ', en: 'Full Katha List' }, href: '/katha-list/' },
      { label: { hi: 'आगामी कथाएँ व कैलेंडर', en: 'Upcoming Kathas & Calendar' }, href: '/upcoming-kathas/' },
      { label: { hi: 'कथा बुक करें', en: 'Book a Katha' }, href: '/book-katha/' },
      { label: { hi: 'कथा चौपाइयाँ', en: 'Katha Chaupais' }, href: '/katha-chaupai/' },
      { label: { hi: 'कथा शब्दकोश', en: 'Katha Glossary' }, href: '/glossary/' },
    ],
  },
  {
    label: { hi: 'ग्रंथ', en: 'Scriptures' },
    href: '/ramcharitmanas/',
    neutral: true,
    children: [
      { label: { hi: 'श्रीरामचरितमानस', en: 'Shri Ramcharitmanas' }, href: '/ramcharitmanas/', neutral: true },
      { label: { hi: 'वाल्मीकि रामायण', en: 'Valmiki Ramayan' }, href: '/valmiki-ramayan/', neutral: true },
      { label: { hi: 'सुन्दरकाण्ड', en: 'Sundar Kand' }, href: '/ramcharitmanas/sundar-kand/', neutral: true },
      { label: { hi: 'श्री हनुमान चालीसा', en: 'Hanuman Chalisa' }, href: '/hanuman-chalisa/' },
      { label: { hi: 'आज की चौपाई', en: "Today's Chaupai" }, href: '/daily-chaupai/' },
    ],
  },
  { label: { hi: 'कथा सागर', en: 'Blog' }, href: '/blog/' },
  {
    label: { hi: 'गैलरी', en: 'Gallery' },
    href: '/gallery/',
    children: [
      { label: { hi: 'फ़ोटो', en: 'Photos' }, href: '/gallery/' },
      { label: { hi: 'वीडियो', en: 'Videos' }, href: '/videos/' },
      { label: { hi: 'चित्र कहाँ से आए', en: 'About the paintings' }, href: '/chitra-sabhar/' },
    ],
  },
  {
    label: { hi: 'परिचय', en: 'About' },
    href: '/ravi-ji-samdarshi/',
    children: [
      { label: { hi: "रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi'" }, href: '/ravi-ji-samdarshi/' },
      { label: { hi: 'मेरे राम सेवा संस्थान', en: 'Mere Ram Seva Sansthan' }, href: '/mere-ram-seva-sansthan/' },
      { label: { hi: 'सेवा प्रकल्प', en: 'Seva Projects' }, href: '/mere-ram-seva-sansthan/#seva' },
    ],
  },
  {
    label: { hi: 'संपर्क', en: 'Contact' },
    href: '/contact/',
    children: [
      { label: { hi: 'कथा बुक करें', en: 'Book a Katha' }, href: '/book-katha/' },
      { label: { hi: 'संपर्क करें', en: 'Contact Us' }, href: '/contact/' },
    ],
  },
];

export const FOOTER_COLS: { title: L10n; links: NavItem[] }[] = [
  {
    title: { hi: 'परिचय', en: 'About' },
    links: [
      { label: { hi: "रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi'" }, href: '/ravi-ji-samdarshi/' },
      { label: { hi: 'मेरे राम सेवा संस्थान', en: 'Mere Ram Seva Sansthan' }, href: '/mere-ram-seva-sansthan/' },
      { label: { hi: 'राम कथा', en: 'Ram Katha' }, href: '/ram-katha/' },
      { label: { hi: 'सेवा प्रकल्प', en: 'Seva Projects' }, href: '/mere-ram-seva-sansthan/#seva' },
    ],
  },
  {
    title: { hi: 'कथा', en: 'Sections' },
    links: [
      { label: { hi: 'सम्पन्न कथाएँ', en: 'Katha List' }, href: '/katha-list/' },
      { label: { hi: 'आगामी कथाएँ', en: 'Upcoming Ram Kathas' }, href: '/upcoming-kathas/' },
      { label: { hi: 'कथा बुक करें', en: 'Book a Katha' }, href: '/book-katha/' },
      { label: { hi: 'कथा चौपाइयाँ', en: 'Katha Chaupais' }, href: '/katha-chaupai/' },
      { label: { hi: 'कथा शब्दकोश', en: 'Katha Glossary' }, href: '/glossary/' },
    ],
  },
  {
    title: { hi: 'ग्रंथ व संसाधन', en: 'Resources' },
    links: [
      { label: { hi: 'श्रीरामचरितमानस', en: 'Shri Ramcharitmanas' }, href: '/ramcharitmanas/', neutral: true },
      { label: { hi: 'वाल्मीकि रामायण', en: 'Valmiki Ramayan' }, href: '/valmiki-ramayan/', neutral: true },
      { label: { hi: 'आज की चौपाई', en: "Today's Chaupai" }, href: '/daily-chaupai/' },
      { label: { hi: 'कथा सागर (ब्लॉग)', en: 'Blog' }, href: '/blog/' },
      { label: { hi: 'वीडियो', en: 'Videos' }, href: '/videos/' },
      { label: { hi: 'चित्र कहाँ से आए', en: 'About the paintings' }, href: '/chitra-sabhar/' },
      { label: { hi: 'फ़ोटो गैलरी', en: 'Photos' }, href: '/gallery/' },
    ],
  },
  {
    title: { hi: 'संपर्क', en: 'Connect' },
    links: [
      { label: { hi: 'संपर्क करें', en: 'Contact Us' }, href: '/contact/' },
      { label: { hi: 'गोपनीयता नीति', en: 'Privacy Policy' }, href: '/privacy-policy/' },
      { label: { hi: 'खोजें', en: 'Search' }, href: '/search/' },
    ],
  },
];
