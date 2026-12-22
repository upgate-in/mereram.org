import type { L10n } from '@/i18n';
import type { ArtId } from '@/data/art';

/** The usual order of a nine-day Shri Ram Katha, one painting for each day. */
export const NINE_DAYS: { day: L10n; title: L10n; text: L10n; art: ArtId }[] = [
  {
    day: { hi: 'पहला दिन', en: 'Day one' },
    title: { hi: 'कलश यात्रा और मानस की महिमा', en: 'The kalash yatra and the glory of the Manas' },
    text: { hi: 'गाँव की माताएँ-बहनें कलश लेकर कथा स्थल तक आती हैं। गुरु वंदना के बाद बात वहाँ से शुरू होती है जहाँ से रामकथा शुरू हुई: वाल्मीकि जी की करुणा से।', en: 'The women of the village carry kalashes to the venue. After the guru vandana the story begins where it first began, with Valmiki’s compassion for a wounded bird.' },
    art: 'valmiki',
  },
  {
    day: { hi: 'दूसरा दिन', en: 'Day two' },
    title: { hi: 'सती का संशय, शिव विवाह', en: 'Sati’s doubt and Shiva’s wedding' },
    text: { hi: 'सती जी के मन में शंका उठती है, पार्वती जी तप करती हैं और शिव जी की अनोखी बारात निकलती है।', en: 'Sati doubts, Parvati does penance, and Shiva’s strange and joyful wedding procession sets out.' },
    art: 'shiva',
  },
  {
    day: { hi: 'तीसरा दिन', en: 'Day three' },
    title: { hi: 'श्रीराम जन्म', en: 'The birth of Shri Ram' },
    text: { hi: 'राजा दशरथ के यज्ञ से पायस मिलता है और अयोध्या में चार राजकुमार जन्म लेते हैं। इस दिन पंडाल में बधाई गाई जाती है।', en: 'The bowl of payas rises from Dasharatha’s yagya and four princes are born in Ayodhya. Songs of celebration fill the pandal.' },
    art: 'payas',
  },
  {
    day: { hi: 'चौथा दिन', en: 'Day four' },
    title: { hi: 'विश्वामित्र जी के साथ वन यात्रा', en: 'Into the forest with Vishvamitra' },
    text: { hi: 'दो किशोर राजकुमार मुनि के पीछे चल पड़ते हैं। ताड़का वध, यज्ञ की रक्षा और अहिल्या उद्धार।', en: 'Two young princes follow the sage: the fall of Tadka, the guarding of the yagya and the freeing of Ahilya.' },
    art: 'vishwamitra',
  },
  {
    day: { hi: 'पाँचवाँ दिन', en: 'Day five' },
    title: { hi: 'धनुष भंग और सीता-राम विवाह', en: 'The bow is broken, Sita and Ram are wed' },
    text: { hi: 'पुष्पवाटिका की पहली भेंट, शिव धनुष का टूटना और जनकपुर का विवाह, जिसमें पूरा पंडाल बाराती बन जाता है।', en: 'The first meeting in the flower garden, the breaking of Shiva’s bow and the wedding at Janakpur.' },
    art: 'vivah',
  },
  {
    day: { hi: 'छठा दिन', en: 'Day six' },
    title: { hi: 'वनवास और केवट', en: 'Exile and the boatman' },
    text: { hi: 'पिता का वचन रखने के लिए राम राज छोड़ देते हैं। गंगा किनारे केवट पहले पाँव धोता है, फिर नाव में बैठाता है।', en: 'Ram gives up a kingdom to keep his father’s word. On the Ganga, the boatman washes his feet before letting him aboard.' },
    art: 'rath',
  },
  {
    day: { hi: 'सातवाँ दिन', en: 'Day seven' },
    title: { hi: 'चित्रकूट, भरत मिलाप, शबरी', en: 'Chitrakoot, Bharat and Shabari' },
    text: { hi: 'भरत जी पादुका लेकर लौटते हैं। पंचवटी से सीता हरण, जटायु का बलिदान और शबरी के बेर।', en: 'Bharat returns with the padukas. Then Panchavati, Sita’s abduction, Jatayu’s sacrifice and Shabari’s berries.' },
    art: 'chitrakoot',
  },
  {
    day: { hi: 'आठवाँ दिन', en: 'Day eight' },
    title: { hi: 'हनुमान जी और सुन्दरकाण्ड', en: 'Hanuman and the Sundar Kand' },
    text: { hi: 'सुग्रीव से मित्रता, लंका में सीता जी की खोज, विभीषण की शरणागति और सेतु बंध।', en: 'Friendship with Sugriva, the search for Sita in Lanka, Vibhishan’s surrender and the bridge.' },
    art: 'hanuman',
  },
  {
    day: { hi: 'नौवाँ दिन', en: 'Day nine' },
    title: { hi: 'राम राज्याभिषेक और भंडारा', en: 'The coronation and the community meal' },
    text: { hi: 'रावण वध के बाद अयोध्या में दीप जलते हैं। हवन, आरती और सबके साथ भंडारे से कथा पूरी होती है।', en: 'Ravana falls and Ayodhya lights its lamps. The katha closes with a havan, aarti and a meal shared by all.' },
    art: 'rajya',
  },
];
