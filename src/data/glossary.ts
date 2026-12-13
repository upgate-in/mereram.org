import type { L10n } from '@/i18n';

export interface Term {
  term: string;
  roman: string;
  hi: string;
  en: string;
  link?: string;
}

/** Katha glossary — words you hear in a Ram Katha, explained simply. */
export const GLOSSARY: Term[] = [
  { term: 'अयोध्या', roman: 'Ayodhya', hi: 'सरयू तट पर बसी श्रीराम की जन्मभूमि और कोसल राज्य की राजधानी। "अयोध्या" का अर्थ है — जिसे युद्ध से जीता न जा सके।', en: 'Shri Ram’s birthplace on the Saryu and capital of Kosala. The name means “that which cannot be conquered by war”.' },
  { term: 'अरण्यकाण्ड', roman: 'Aranya Kand', hi: 'मानस का तीसरा काण्ड — वन-जीवन, अत्रि-अनसूया, शबरी के पूर्व के प्रसंग, पंचवटी, सीता हरण और जटायु।', en: 'Third book of the Manas — forest life, Atri and Anasuya, Panchavati, the abduction of Sita and Jatayu.', link: '/ramcharitmanas/aranya-kand/' },
  { term: 'आरती', roman: 'Aarti', hi: 'दीप जलाकर भगवान की स्तुति; कथा का प्रत्येक दिन आरती से पूर्ण होता है।', en: 'Worship with a lit lamp and a hymn; every day of a katha closes with aarti.' },
  { term: 'उत्तरकाण्ड', roman: 'Uttar Kand', hi: 'मानस का सातवाँ काण्ड — राम राज्याभिषेक, रामराज्य, काकभुशुण्डि–गरुड़ संवाद और भक्ति का सार।', en: 'Seventh book of the Manas — the coronation, Ram Rajya, the Kakbhushundi–Garuda dialogue and the essence of bhakti.', link: '/ramcharitmanas/uttar-kand/' },
  { term: 'कथावाचक', roman: 'Kathavachak', hi: 'व्यासपीठ से ग्रंथ की कथा सुनाने और उसकी व्याख्या करने वाले संत या विद्वान।', en: 'A saint or scholar who narrates and explains a scripture from the vyas-peeth.' },
  { term: 'काण्ड', roman: 'Kand', hi: 'रामायण का एक खंड या अध्याय-समूह। मानस में सात काण्ड हैं — बाल, अयोध्या, अरण्य, किष्किन्धा, सुन्दर, लंका और उत्तर।', en: 'A book or section of the Ramayan. The Manas has seven: Bal, Ayodhya, Aranya, Kishkindha, Sundar, Lanka and Uttar.', link: '/ramcharitmanas/' },
  { term: 'केवट', roman: 'Kevat', hi: 'गंगा पार कराने वाला नाविक, जिसने प्रभु के चरण धोकर ही उन्हें नाव में बैठाया — निश्छल प्रेम का प्रतीक।', en: 'The boatman who ferried Ram across the Ganga only after washing His feet — a symbol of innocent love.' },
  { term: 'किष्किन्धाकाण्ड', roman: 'Kishkindha Kand', hi: 'मानस का चौथा काण्ड — हनुमान मिलन, सुग्रीव से मित्रता, बालि वध और सीता की खोज की तैयारी।', en: 'Fourth book of the Manas — meeting Hanuman, friendship with Sugriva, Vali and the search for Sita.', link: '/ramcharitmanas/kishkindha-kand/' },
  { term: 'चौपाई', roman: 'Chaupai', hi: 'चार चरणों वाला छंद (प्रत्येक चरण में 16 मात्राएँ)। मानस का अधिकांश भाग चौपाइयों में है; दो पंक्तियों की एक चौपाई गिनी जाती है।', en: 'A metre of four quarters (16 morae each). Most of the Manas is in chaupais; two lines make one numbered chaupai.', link: '/katha-chaupai/' },
  { term: 'चित्रकूट', roman: 'Chitrakoot', hi: 'मंदाकिनी तट का वह पावन वन जहाँ श्रीराम ने वनवास का बड़ा समय बिताया और भरत मिलाप हुआ।', en: 'The holy forest on the Mandakini where Ram spent much of His exile and where Bharat met Him.' },
  { term: 'छंद', roman: 'Chhand', hi: 'मानस में बीच-बीच में आने वाले हरिगीतिका आदि लंबे छंद, जो प्रायः स्तुति या भाव की चरम अवस्था में आते हैं।', en: 'Longer metres such as Harigitika that appear at moments of praise or peak emotion in the Manas.' },
  { term: 'जटायु', roman: 'Jatayu', hi: 'गिद्धराज, जिन्होंने सीता जी की रक्षा के लिए रावण से युद्ध किया और प्रभु की गोद में प्राण त्यागे।', en: 'King of vultures who fought Ravan to save Sita and breathed his last in Ram’s lap.' },
  { term: 'तुलसीदास', roman: 'Tulsidas', hi: 'गोस्वामी तुलसीदास (16वीं शताब्दी) — श्रीरामचरितमानस, हनुमान चालीसा, विनय पत्रिका, कवितावली आदि के रचयिता।', en: 'Goswami Tulsidas (16th century) — author of the Ramcharitmanas, Hanuman Chalisa, Vinay Patrika and more.' },
  { term: 'दोहा', roman: 'Doha', hi: 'दो पंक्तियों का छंद (13+11 मात्राएँ)। मानस में प्रायः कुछ चौपाइयों के बाद एक दोहा आता है और उसी से अंश की गिनती होती है।', en: 'A two-line couplet (13+11 morae). In the Manas a doha follows a group of chaupais, and passages are counted by it.' },
  { term: 'नवधा भक्ति', roman: 'Navadha Bhakti', hi: 'शबरी को श्रीराम द्वारा बताए भक्ति के नौ प्रकार — सत्संग, कथा-प्रेम, गुरु सेवा, गुणगान, नाम जप, संयम, सर्वत्र प्रभु दर्शन, संतोष और सरलता।', en: 'The nine forms of devotion Ram taught Shabari — satsang, love of katha, service of the guru, singing His glories, naam jap, restraint, seeing Him everywhere, contentment and simplicity.' },
  { term: 'नवाह्न पारायण', roman: 'Navahn Parayan', hi: 'नौ दिनों में सम्पूर्ण रामचरितमानस का पाठ; नवरात्र में विशेष रूप से किया जाता है।', en: 'Reading the entire Ramcharitmanas in nine days, especially during Navratri.' },
  { term: 'नाम जप', roman: 'Naam Jap', hi: '"राम" नाम का स्मरण और जप। तुलसीदास जी कहते हैं — कलियुग में नाम ही आधार है।', en: 'Remembering and repeating the name “Ram”. Tulsidas says that in Kaliyug the Name alone is the support.' },
  { term: 'पंचवटी', roman: 'Panchavati', hi: 'गोदावरी तट का वह स्थान जहाँ पर्णकुटी बनाकर श्रीराम, सीता और लक्ष्मण रहे; यहीं से सीता हरण हुआ।', en: 'The place on the Godavari where Ram, Sita and Lakshman lived in a leaf hut; from here Sita was abducted.' },
  { term: 'पादुका', roman: 'Paduka', hi: 'श्रीराम की खड़ाऊँ, जिन्हें सिंहासन पर रखकर भरत जी ने चौदह वर्ष राज्य की सेवा की।', en: 'Ram’s wooden sandals, which Bharat placed on the throne while serving the kingdom for fourteen years.' },
  { term: 'पारायण', roman: 'Parayan', hi: 'नियमपूर्वक, आरंभ से अंत तक ग्रंथ का पाठ — जैसे मासपारायण (एक माह में) या नवाह्न पारायण (नौ दिन में)।', en: 'Reading a scripture from beginning to end in a set discipline — e.g. in a month (Masparayan) or nine days (Navahn).' },
  { term: 'प्रसंग', roman: 'Prasang', hi: 'कथा का कोई एक प्रकरण या घटना, जैसे — केवट प्रसंग, शबरी प्रसंग, भरत मिलाप।', en: 'An episode of the story, e.g. the Kevat episode, Shabari, or Bharat’s meeting with Ram.' },
  { term: 'प्रसाद', roman: 'Prasad', hi: 'भगवान को अर्पित कर बाँटा गया भोजन या मिष्ठान्न; कृपा का प्रतीक।', en: 'Food offered to God and then shared — a token of grace.' },
  { term: 'बालकाण्ड', roman: 'Bal Kand', hi: 'मानस का पहला काण्ड — वंदना, शिव–पार्वती कथा, राम जन्म, बाल लीला, विश्वामित्र यज्ञ रक्षा, धनुष भंग और सीता–राम विवाह।', en: 'First book of the Manas — invocations, Shiva–Parvati, Ram’s birth and childhood, Vishwamitra, the bow and the wedding.', link: '/ramcharitmanas/bal-kand/' },
  { term: 'भक्ति', roman: 'Bhakti', hi: 'प्रेमपूर्ण समर्पण। मानस का केंद्रीय संदेश — "रामहि केवल प्रेमु पिआरा"।', en: 'Loving surrender — the central message of the Manas: “Ram loves only love.”' },
  { term: 'मंगलाचरण', roman: 'Mangalacharan', hi: 'ग्रंथ या कथा के आरंभ में की जाने वाली वंदना; मानस प्रत्येक काण्ड का आरंभ संस्कृत श्लोकों से करता है।', en: 'The opening invocation of a scripture or katha; each Kand of the Manas begins with Sanskrit shlokas.' },
  { term: 'मर्यादा पुरुषोत्तम', roman: 'Maryada Purushottam', hi: 'श्रीराम का विशेषण — मर्यादा (उचित आचरण की सीमा) में रहने वाले पुरुषों में श्रेष्ठ।', en: 'A title of Shri Ram — the best of persons, who never crosses the bounds of right conduct.' },
  { term: 'मानस', roman: 'Manas', hi: 'श्रीरामचरितमानस का संक्षिप्त नाम। तुलसीदास जी के अनुसार यह शिव जी के मन (मानस) में बसा राम-चरित्र रूपी सरोवर है।', en: 'Short for the Ramcharitmanas — in Tulsidas’s image, a lake (manas) of Ram’s deeds held in Shiva’s heart.', link: '/ramcharitmanas/' },
  { term: 'रामराज्य', roman: 'Ram Rajya', hi: 'ऐसा शासन जहाँ कोई दुखी, दरिद्र या भयभीत न हो — "दैहिक दैविक भौतिक तापा, राम राज नहिं काहुहि ब्यापा"।', en: 'Rule in which no one suffers, is poor or afraid — “no affliction of body, fate or the world touched anyone in Ram’s reign.”' },
  { term: 'लंकाकाण्ड', roman: 'Lanka Kand', hi: 'मानस का छठा काण्ड — सेतु बंध, रामेश्वर स्थापना, अंगद दूत, युद्ध, रावण वध और विभीषण का राज्याभिषेक।', en: 'Sixth book of the Manas — the bridge, Rameshwaram, Angad’s embassy, the war, Ravan’s end and Vibhishan’s coronation.', link: '/ramcharitmanas/lanka-kand/' },
  { term: 'वनवास', roman: 'Vanvas', hi: 'श्रीराम का चौदह वर्ष का वन-निवास, जिसे उन्होंने पिता के वचन की रक्षा के लिए सहर्ष स्वीकार किया।', en: 'Ram’s fourteen years in the forest, accepted gladly to keep His father’s word.' },
  { term: 'वाल्मीकि', roman: 'Valmiki', hi: 'आदिकवि महर्षि वाल्मीकि, संस्कृत रामायण के रचयिता; उन्हीं के आश्रम में लव-कुश का जन्म हुआ।', en: 'Maharshi Valmiki, the first poet and author of the Sanskrit Ramayan; Luv and Kush were born in his ashram.', link: '/valmiki-ramayan/' },
  { term: 'विवाह पंचमी', roman: 'Vivah Panchami', hi: 'मार्गशीर्ष शुक्ल पंचमी — श्रीराम–सीता विवाह की वर्षगाँठ का उत्सव।', en: 'Margashirsha Shukla Panchami — the festival marking the wedding of Ram and Sita.' },
  { term: 'व्यासपीठ', roman: 'Vyas-peeth', hi: 'वह आसन जिस पर बैठकर कथावाचक कथा कहते हैं; वेदव्यास जी के सम्मान में इसे व्यासपीठ कहा जाता है।', en: 'The seat from which the narrator speaks, named in honour of Ved Vyas.' },
  { term: 'शबरी', roman: 'Shabari', hi: 'भील जाति की वृद्ध भक्त, जिन्होंने वर्षों प्रतीक्षा की और प्रेम से चखे हुए बेर प्रभु को अर्पित किए।', en: 'The aged tribal devotee who waited for years and offered Ram berries she had lovingly tasted.' },
  { term: 'सत्संग', roman: 'Satsang', hi: 'सज्जनों और संतों का संग, जहाँ भगवान की चर्चा होती है — "बिनु सतसंग बिबेक न होई"।', en: 'The company of the good, where God is spoken of — “without satsang, discernment does not arise.”' },
  { term: 'समदर्शी', roman: 'Samdarshi', hi: 'जो सबको समान दृष्टि से देखे। गीता (5.18) में ज्ञानी को "समदर्शी" कहा गया है — जो ब्राह्मण, गाय, हाथी, कुत्ते और चाण्डाल में एक ही परमात्मा देखता है।', en: 'One who sees all with an equal eye. The Gita (5.18) calls the wise “samadarshi” — seeing the same Self in a scholar, a cow, an elephant, a dog and an outcaste.' },
  { term: 'सरयू', roman: 'Saryu', hi: 'अयोध्या की पावन नदी, जिसके तट पर श्रीराम का बचपन बीता।', en: 'The sacred river of Ayodhya, on whose banks Ram grew up.' },
  { term: 'सुन्दरकाण्ड', roman: 'Sundar Kand', hi: 'मानस का पाँचवाँ काण्ड — हनुमान जी का समुद्र लंघन, सीता जी से भेंट, लंका दहन और प्रभु को संदेश। मंगलवार को इसका पाठ विशेष फलदायी माना जाता है।', en: 'Fifth book of the Manas — Hanuman’s leap, meeting Sita, the burning of Lanka and the message to Ram. Reciting it on Tuesdays is especially loved.', link: '/ramcharitmanas/sundar-kand/' },
  { term: 'सेतु बंध', roman: 'Setu Bandh', hi: 'नल-नील और वानर सेना द्वारा समुद्र पर बनाया गया पुल, जिस पर "राम" लिखे पत्थर तैरते थे।', en: 'The bridge built across the ocean by Nal, Neel and the vanar army — stones inscribed with “Ram” floated.' },
  { term: 'सोरठा', roman: 'Sortha', hi: 'दोहे का उलटा छंद (11+13 मात्राएँ); मानस में कई स्थानों पर दोहे के स्थान पर सोरठा आता है।', en: 'The reverse of a doha (11+13 morae); in several places the Manas uses a sortha instead of a doha.' },
  { term: 'संस्कार', roman: 'Sanskar', hi: 'अच्छे गुणों और आदतों की वह छाप जो परिवार, गुरु और सत्संग से जीवन पर पड़ती है।', en: 'The imprint of good values and habits formed by family, teachers and satsang.' },
  { term: 'हनुमान चालीसा', roman: 'Hanuman Chalisa', hi: 'गोस्वामी तुलसीदास रचित चालीस चौपाइयों की हनुमान स्तुति।', en: 'Tulsidas’s hymn of forty chaupais in praise of Hanuman.', link: '/hanuman-chalisa/' },
  { term: 'हवन', roman: 'Havan', hi: 'अग्नि में मंत्रों के साथ आहुति देने की वैदिक विधि; संस्थान में हर पूर्णिमा देवी यज्ञ हवन होता है।', en: 'The Vedic rite of offering oblations into fire with mantras; the Sansthan holds a Devi Yagya Havan every Purnima.' },
];

export const GLOSSARY_INTRO: L10n = {
  hi: 'कथा में बार-बार आने वाले शब्द — सरल अर्थ सहित। किसी शब्द पर क्लिक कर संबंधित ग्रंथ-भाग भी पढ़ सकते हैं।',
  en: 'Words you hear again and again in a katha — explained simply. Where a link is given, you can read the related part of the scripture.',
};
