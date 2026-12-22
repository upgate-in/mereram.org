import type { L10n } from '@/i18n';

export type CategoryId = 'ram-katha' | 'characters' | 'manas' | 'hanuman' | 'festivals' | 'teachings' | 'places' | 'sadhana';

export const CATEGORIES: Record<CategoryId, { label: L10n; art: string; word: string; intro: L10n }> = {
  'ram-katha': {
    label: { hi: 'राम कथा', en: 'Ram Katha' },
    art: 'ayodhya',
    word: 'कथा',
    intro: { hi: 'श्रीराम के जन्म से राज्याभिषेक तक के प्रसंग।', en: 'Episodes from the birth of Ram to his coronation.' },
  },
  characters: {
    label: { hi: 'मानस के पात्र', en: 'Characters' },
    art: 'dhanush',
    word: 'पात्र',
    intro: { hi: 'रामायण के पात्र और उनके जीवन से मिलने वाली सीख।', en: 'The people of the Ramayan and what their lives teach.' },
  },
  manas: {
    label: { hi: 'मानस चिंतन', en: 'Manas Reflections' },
    art: 'pothi',
    word: 'मानस',
    intro: { hi: 'श्रीरामचरितमानस की चौपाइयों का भाव और अर्थ।', en: 'The meaning and feeling behind the chaupais of the Manas.' },
  },
  hanuman: {
    label: { hi: 'हनुमत कथा', en: 'Hanuman Katha' },
    art: 'gada',
    word: 'हनुमान',
    intro: { hi: 'श्री हनुमान जी के प्रसंग, सुन्दरकाण्ड और हनुमान चालीसा।', en: 'Stories of Shri Hanuman, the Sundar Kand and the Hanuman Chalisa.' },
  },
  festivals: {
    label: { hi: 'पर्व और उत्सव', en: 'Festivals' },
    art: 'diyas',
    word: 'उत्सव',
    intro: { hi: 'राम नवमी, दीपावली, विवाह पंचमी और अन्य पर्व।', en: 'Ram Navami, Diwali, Vivah Panchami and other festivals.' },
  },
  teachings: {
    label: { hi: 'जीवन संदेश', en: 'Life Lessons' },
    art: 'vat',
    word: 'संदेश',
    intro: { hi: 'राम कथा से परिवार, कर्तव्य और समाज के लिए सीख।', en: 'Lessons from the Ram Katha for family, duty and society.' },
  },
  places: {
    label: { hi: 'राम तीर्थ', en: 'Sacred Places' },
    art: 'chitrakoot',
    word: 'तीर्थ',
    intro: { hi: 'अयोध्या से रामेश्वरम् तक, वे जगहें जहाँ से श्रीराम गुज़रे।', en: 'From Ayodhya to Rameshwaram, the places Ram passed through.' },
  },
  sadhana: {
    label: { hi: 'साधना और भक्ति', en: 'Sadhana & Bhakti' },
    art: 'lotusPond',
    word: 'भक्ति',
    intro: { hi: 'नाम जप, पाठ-विधि, व्रत और भक्ति के नियम।', en: 'Naam jap, how to recite, vows and the ways of devotion.' },
  },
};
