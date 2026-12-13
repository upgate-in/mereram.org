import type { L10n } from '@/i18n';

export interface Seva {
  id: string;
  icon: string;
  title: L10n;
  when: L10n;
  text: L10n;
}

/** The eight seva projects printed on the Sansthan's banner. */
export const SEVA: Seva[] = [
  {
    id: 'devi-yagya-havan',
    icon: 'havan',
    title: { hi: 'देवी यज्ञ हवन', en: 'Devi Yagya Havan' },
    when: { hi: 'प्रत्येक पूर्णिमा', en: 'Every full moon (Purnima)' },
    text: {
      hi: 'हर पूर्णिमा को आश्रम में वैदिक मंत्रों के साथ देवी यज्ञ एवं हवन होता है। श्रद्धालु परिवार सहित आहुति देकर लोक-कल्याण की कामना करते हैं।',
      en: 'On every Purnima a Devi Yagya and havan is performed at the ashram with Vedic mantras. Devotees join with their families to offer ahutis for the welfare of all.',
    },
  },
  {
    id: 'sundar-kand',
    icon: 'sundarkand',
    title: { hi: 'सुन्दर काण्ड', en: 'Sundar Kand' },
    when: { hi: 'प्रत्येक मंगलवार', en: 'Every Tuesday' },
    text: {
      hi: 'हर मंगलवार सामूहिक सुन्दरकाण्ड पाठ होता है — हनुमान जी के पराक्रम, भक्ति और बुद्धि की वह कथा जो मन से भय और निराशा दूर करती है।',
      en: 'Every Tuesday the Sundar Kand is recited together — the story of Hanuman’s courage, devotion and wisdom that drives fear and despair from the mind.',
    },
  },
  {
    id: 'katha-pravachan',
    icon: 'pravachan',
    title: { hi: 'कथा प्रवचन', en: 'Katha Pravachan' },
    when: { hi: 'मानसिक शांति', en: 'For peace of mind' },
    text: {
      hi: "रवि जी 'समदर्शी' की श्रीराम कथा और प्रवचन श्रीरामचरितमानस के प्रसंगों को आज के जीवन से जोड़ते हैं — परिवार, कर्तव्य, मर्यादा और सेवा का संदेश।",
      en: "Ravi Ji 'Samdarshi' connects the episodes of the Ramcharitmanas with daily life — a message of family, duty, maryada and service.",
    },
  },
  {
    id: 'shiksha-sanskar-kendra',
    icon: 'shiksha',
    title: { hi: 'निशुल्क शिक्षा संस्कार केंद्र', en: 'Free Education & Sanskar Centre' },
    when: { hi: 'प्रतिदिन', en: 'Daily' },
    text: {
      hi: 'बच्चों के लिए प्रतिदिन निःशुल्क पढ़ाई के साथ संस्कार — गीता-मानस के श्लोक, नैतिक कहानियाँ, अनुशासन और बड़ों के प्रति सम्मान।',
      en: 'Free daily classes for children, together with sanskar — verses from the Gita and Manas, moral stories, discipline and respect for elders.',
    },
  },
  {
    id: 'direct-raktdaan',
    icon: 'raktdaan',
    title: { hi: 'डायरेक्ट रक्तदान', en: 'Direct Blood Donation' },
    when: { hi: 'जीवन दान', en: 'The gift of life' },
    text: {
      hi: 'ज़रूरतमंद मरीज़ों के लिए सीधे रक्तदाताओं को जोड़ने की सेवा। आपात स्थिति में संस्थान से संपर्क करें — स्वयंसेवक रक्तदाता उपलब्ध कराने का प्रयास करते हैं।',
      en: 'A service that connects voluntary donors directly with patients in need. In an emergency, contact the Sansthan — volunteers try to arrange a donor.',
    },
  },
  {
    id: 'dhyan-yog',
    icon: 'dhyan',
    title: { hi: 'ध्यान योग', en: 'Meditation & Yoga' },
    when: { hi: 'अध्यात्म की ओर', en: 'Towards the spirit' },
    text: {
      hi: 'ध्यान, प्राणायाम और योग के माध्यम से शरीर को स्वस्थ और मन को स्थिर करने का अभ्यास — राम नाम के जप के साथ।',
      en: 'Practice of meditation, pranayama and yoga for a healthy body and a steady mind — together with the chanting of Ram Naam.',
    },
  },
  {
    id: 'homeopathic-chikitsalaya',
    icon: 'homeopathy',
    title: { hi: 'निशुल्क होम्योपैथिक चिकित्सालय', en: 'Free Homeopathic Clinic' },
    when: { hi: 'निःशुल्क परामर्श व दवा', en: 'Free consultation & medicine' },
    text: {
      hi: 'आश्रम में संचालित निःशुल्क होम्योपैथिक चिकित्सालय, जहाँ ग्रामीण एवं ज़रूरतमंद परिवारों को परामर्श और दवाएँ दी जाती हैं।',
      en: 'A free homeopathic clinic at the ashram, offering consultation and medicines to rural and needy families.',
    },
  },
  {
    id: 'pustakalaya',
    icon: 'library',
    title: { hi: 'पुस्तकालय', en: 'Library' },
    when: { hi: 'आध्यात्मिक व राष्ट्रीय', en: 'Spiritual & national' },
    text: {
      hi: 'आध्यात्मिक ग्रंथों, संत-साहित्य और राष्ट्रीय महापुरुषों की जीवनियों का पुस्तकालय — पढ़ने की आदत और विचारशील समाज के लिए।',
      en: 'A library of scriptures, saint literature and biographies of national heroes — to build a reading habit and a thoughtful society.',
    },
  },
];
