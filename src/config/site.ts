/**
 * Central site settings. Edit this file to change phone numbers, booking e-mail,
 * social links or branding. Everything on the site reads from here.
 */
export const SITE = {
  person: { hi: "रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi'" },
  personPlain: { hi: 'रवि जी समदर्शी', en: 'Ravi Ji Samdarshi' },
  org: { hi: 'मेरे राम सेवा संस्थान', en: 'Mere Ram Seva Sansthan' },
  orgState: { hi: 'मेरे राम सेवा संस्थान (उत्तर प्रदेश)', en: 'Mere Ram Seva Sansthan (Uttar Pradesh)' },
  ashram: { hi: 'मेरे राम सेवा आश्रम', en: 'Mere Ram Seva Ashram' },
  siteName: { hi: "रवि जी 'समदर्शी' | मेरे राम सेवा संस्थान", en: "Ravi Ji 'Samdarshi' | Mere Ram Seva Sansthan" },
  shortTitle: { hi: "रवि जी 'समदर्शी'", en: "Ravi Ji 'Samdarshi'" },
  tagline: { hi: 'कथा से सेवा की गंगा', en: 'From Katha flows the Ganga of Seva' },
  motto: { hi: 'सेवा और संस्कार को समर्पित', en: 'Dedicated to service and sanskar' },
  role: { hi: 'श्रीराम कथा वाचक, मेरे राम सेवा संस्थान के संस्थापक', en: 'Shri Ram Katha vachak and founder of Mere Ram Seva Sansthan' },

  /** Phone / WhatsApp (shown on the banner). */
  phone: '+919411048839',
  phoneDisplay: '+91 94110 48839',
  whatsapp: '919411048839',

  /**
   * Booking e-mail. Booking requests are e-mailed to this address.
   * - provider 'formsubmit': free, no signup. The first booking sends a one-time
   *   activation mail to this address; click it once and all later bookings arrive.
   * - provider 'web3forms': get a free access key at web3forms.com and paste it below.
   * Leave email empty to send bookings over WhatsApp only.
   */
  booking: {
    provider: 'formsubmit' as 'formsubmit' | 'web3forms' | 'none',
    email: '',
    web3formsKey: '',
  },

  address: {
    hi: 'मेरे राम सेवा आश्रम, बाईपास, बदायूँ रोड, उझानी, ज़िला बदायूँ, उत्तर प्रदेश – 243639',
    en: 'Mere Ram Seva Ashram, Bypass, Budaun Road, Ujhani, District Budaun, Uttar Pradesh – 243639',
  },
  addressParts: {
    street: 'Mere Ram Seva Ashram, Bypass, Budaun Road',
    locality: 'Ujhani',
    district: 'Budaun',
    region: 'Uttar Pradesh',
    regionCode: 'IN-UP',
    postalCode: '243639',
    country: 'IN',
  },
  geo: { lat: 28.0036, lng: 79.0073 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Mere+Ram+Seva+Ashram+Bypass+Budaun+Road+Ujhani+243639',

  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61571865200458',
    // Replace with the channel URL (e.g. https://www.youtube.com/@handle) once confirmed.
    youtube: 'https://www.youtube.com/results?search_query=%E0%A4%AE%E0%A5%87%E0%A4%B0%E0%A5%87+%E0%A4%B0%E0%A4%BE%E0%A4%AE+%E0%A4%B8%E0%A4%AE%E0%A4%A6%E0%A4%B0%E0%A5%8D%E0%A4%B6%E0%A5%80',
    // Replace with the X/Twitter profile URL once confirmed.
    x: 'https://x.com/search?q=%E0%A4%AE%E0%A5%87%E0%A4%B0%E0%A5%87%20%E0%A4%B0%E0%A4%BE%E0%A4%AE%20%E0%A4%B8%E0%A4%AE%E0%A4%A6%E0%A4%B0%E0%A5%8D%E0%A4%B6%E0%A5%80',
    youtubeName: 'मेरे राम समदर्शी',
    /**
     * YouTube channel id (starts with UC…, see youtube.com/account_advanced). Once it is set, the
     * videos page plays every upload of the channel and new kathas appear there by themselves.
     */
    youtubeChannelId: '' as string,
  },

  /** Paste your Google Search Console / Bing verification codes here. */
  verification: { google: '', bing: '' },

  credit: { name: 'upgate.in', url: 'https://upgate.in' },
} as const;

export type SiteConfig = typeof SITE;
