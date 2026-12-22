import { SITE } from '@/config/site';
import type { Lang } from '@/i18n';
import { lp } from '@/i18n';
import { withBase } from '@/lib/base';
import { youtubeUrl } from '@/lib/youtube';

/** Absolute URL for a root-relative path, including the base path (see lib/base.ts). */
export const abs = (site: URL | string | undefined, path: string) =>
  new URL(withBase(path), site ?? 'https://mereram.org').toString();

/** Only real profile pages: the YouTube link counts once the channel id is known. */
const SAME_AS = [SITE.social.facebook, ...(SITE.social.youtubeChannelId ? [youtubeUrl] : [])];

export function orgId(site?: URL) {
  return abs(site, '/#organization');
}
export function personId(site?: URL) {
  return abs(site, '/#ravi-ji-samdarshi');
}

export function organizationSchema(lang: Lang, site?: URL) {
  return {
    '@type': ['NGO', 'Organization'],
    '@id': orgId(site),
    name: SITE.org[lang],
    alternateName: [SITE.org.hi, SITE.org.en, SITE.ashram.hi, 'Mere Ram Seva Samiti'],
    url: abs(site, lp(lang, '/')),
    logo: abs(site, '/images/logo-512.png'),
    image: abs(site, '/images/banner-mere-ram-seva-sansthan.jpg'),
    slogan: SITE.tagline[lang],
    description:
      lang === 'hi'
        ? 'उझानी (बदायूँ) का मेरे राम सेवा संस्थान श्रीराम कथा, सुन्दरकाण्ड पाठ, देवी यज्ञ हवन, निःशुल्क शिक्षा संस्कार केंद्र, रक्तदान, ध्यान योग, निःशुल्क होम्योपैथिक चिकित्सालय और पुस्तकालय चलाता है।'
        : 'Mere Ram Seva Sansthan in Ujhani (Budaun) holds Shri Ram Kathas, a weekly Sundar Kand and a full-moon havan, and runs a free school for children, blood donation, meditation and yoga, a free homeopathic clinic and a library.',
    founder: { '@id': personId(site) },
    telephone: SITE.phone,
    address: postalAddress(),
    areaServed: ['Budaun', 'Uttar Pradesh', 'India'],
    sameAs: SAME_AS,
  };
}

export function postalAddress() {
  const a = SITE.addressParts;
  return {
    '@type': 'PostalAddress',
    streetAddress: a.street,
    addressLocality: a.locality,
    addressRegion: a.region,
    postalCode: a.postalCode,
    addressCountry: a.country,
  };
}

export function personSchema(lang: Lang, site?: URL) {
  return {
    '@type': 'Person',
    '@id': personId(site),
    name: SITE.person[lang],
    alternateName: ['Ravi Ji Samdarshi', 'रवि जी समदर्शी', 'Samdarshi Ravi Maharaj', 'रवि महाराज समदर्शी'],
    jobTitle: lang === 'hi' ? 'श्रीराम कथा वाचक' : 'Shri Ram Katha Vachak (narrator)',
    description:
      lang === 'hi'
        ? "रवि जी 'समदर्शी' उझानी (बदायूँ) के श्रीराम कथा वाचक एवं मेरे राम सेवा संस्थान के संस्थापक हैं।"
        : "Ravi Ji 'Samdarshi' is a Shri Ram Katha narrator from Ujhani (Budaun) and founder of Mere Ram Seva Sansthan.",
    image: abs(site, '/images/ravi-ji-vyaspeeth.jpg'),
    url: abs(site, lp(lang, '/ravi-ji-samdarshi/')),
    telephone: SITE.phone,
    knowsAbout: ['Ramcharitmanas', 'Ram Katha', 'Sundar Kand', 'Valmiki Ramayana', 'Hindu dharma'],
    worksFor: { '@id': orgId(site) },
    homeLocation: { '@type': 'Place', name: 'Ujhani, Budaun, Uttar Pradesh', address: postalAddress() },
    sameAs: SAME_AS,
  };
}

export function websiteSchema(lang: Lang, site?: URL) {
  return {
    '@type': 'WebSite',
    '@id': abs(site, lp(lang, '/') + '#website'),
    url: abs(site, lp(lang, '/')),
    name: SITE.siteName[lang],
    inLanguage: lang === 'hi' ? 'hi-IN' : 'en-IN',
    publisher: { '@id': orgId(site) },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: abs(site, lp(lang, '/search/')) + '?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[], site?: URL) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(site, it.url),
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
