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
      hi: 'हर पूर्णिमा को आश्रम में मंत्रों के साथ हवन होता है। परिवार के साथ आइए और अपने हाथ से आहुति दीजिए।',
      en: 'On every full moon there is a havan at the ashram. Come with your family and offer the ahuti yourself.',
    },
  },
  {
    id: 'sundar-kand',
    icon: 'sundarkand',
    title: { hi: 'सुन्दर काण्ड', en: 'Sundar Kand' },
    when: { hi: 'प्रत्येक मंगलवार', en: 'Every Tuesday' },
    text: {
      hi: 'हर मंगलवार सब मिलकर सुन्दरकाण्ड पढ़ते हैं। पहली बार आ रहे हों तो भी बैठ जाइए, साथ-साथ लय पकड़ में आ जाती है।',
      en: 'Every Tuesday everyone recites the Sundar Kand together. If it is your first time, just sit down and follow along.',
    },
  },
  {
    id: 'katha-pravachan',
    icon: 'pravachan',
    title: { hi: 'कथा प्रवचन', en: 'Katha Pravachan' },
    when: { hi: 'मन की शांति के लिए', en: 'For peace of mind' },
    text: {
      hi: "रवि जी 'समदर्शी' मानस के प्रसंग सुनाते हैं और उन्हें आज के घर-परिवार से जोड़ते हैं।",
      en: "Ravi Ji 'Samdarshi' tells the stories of the Manas and connects them with family life today.",
    },
  },
  {
    id: 'shiksha-sanskar-kendra',
    icon: 'shiksha',
    title: { hi: 'निःशुल्क शिक्षा संस्कार केंद्र', en: 'Free Education & Sanskar Centre' },
    when: { hi: 'प्रतिदिन', en: 'Daily' },
    text: {
      hi: 'बच्चे यहाँ रोज़ पढ़ने आते हैं। पढ़ाई के साथ गीता और मानस के श्लोक, कहानियाँ और बड़ों का आदर भी सीखते हैं।',
      en: 'Children come here every day to study. Along with lessons they learn verses from the Gita and the Manas, stories, and respect for elders.',
    },
  },
  {
    id: 'direct-raktdaan',
    icon: 'raktdaan',
    title: { hi: 'डायरेक्ट रक्तदान', en: 'Direct Blood Donation' },
    when: { hi: 'ज़रूरत के समय', en: 'When it is needed' },
    text: {
      hi: 'मरीज़ को रक्त चाहिए तो संस्थान को फ़ोन कीजिए। स्वयंसेवक रक्तदाता को सीधे मरीज़ तक पहुँचाने की कोशिश करते हैं।',
      en: 'If a patient needs blood, call the Sansthan. Volunteers try to bring a donor directly to the patient.',
    },
  },
  {
    id: 'dhyan-yog',
    icon: 'dhyan',
    title: { hi: 'ध्यान योग', en: 'Meditation & Yoga' },
    when: { hi: 'तन और मन के लिए', en: 'For body and mind' },
    text: {
      hi: 'राम नाम के जप के साथ ध्यान, प्राणायाम और योग का अभ्यास।',
      en: 'Meditation, pranayama and yoga, together with the chanting of Ram Naam.',
    },
  },
  {
    id: 'homeopathic-chikitsalaya',
    icon: 'homeopathy',
    title: { hi: 'निःशुल्क होम्योपैथिक चिकित्सालय', en: 'Free Homeopathic Clinic' },
    when: { hi: 'निःशुल्क परामर्श व दवा', en: 'Free consultation & medicine' },
    text: {
      hi: 'आश्रम के चिकित्सालय में गाँव के और ज़रूरतमंद परिवारों को सलाह और दवा दोनों मुफ़्त मिलती हैं।',
      en: 'At the ashram clinic, village families and those in need get both advice and medicine free of charge.',
    },
  },
  {
    id: 'pustakalaya',
    icon: 'library',
    title: { hi: 'पुस्तकालय', en: 'Library' },
    when: { hi: 'ग्रंथ और जीवनियाँ', en: 'Scriptures and biographies' },
    text: {
      hi: 'ग्रंथ, संतों की वाणी और देश के महापुरुषों की जीवनियाँ। आइए, बैठकर पढ़िए।',
      en: 'Scriptures, the words of the saints and lives of the nation’s great figures. Come, sit and read.',
    },
  },
];
