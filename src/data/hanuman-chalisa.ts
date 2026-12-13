/**
 * Shri Hanuman Chalisa (Goswami Tulsidas) — text as commonly printed by Gita Press,
 * with a roman transliteration and simple meanings written for this site.
 */
export interface ChalisaVerse {
  type: 'doha' | 'chaupai';
  n?: number;
  text: string;
  roman: string;
  hi: string;
  en: string;
}

export const CHALISA: ChalisaVerse[] = [
  {
    type: 'doha',
    text: 'श्रीगुरु चरन सरोज रज, निज मनु मुकुरु सुधारि।\nबरनउँ रघुबर बिमल जसु, जो दायकु फल चारि॥',
    roman: 'Shri Guru charan saroj raj, nij manu mukuru sudhari\nBaranau Raghubar bimal jasu, jo dayaku phal chari',
    hi: 'श्री गुरुदेव के चरण-कमलों की धूल से अपने मन रूपी दर्पण को निर्मल करके मैं श्री रघुवीर के उस निर्मल यश का वर्णन करता हूँ, जो धर्म, अर्थ, काम और मोक्ष — चारों फल देने वाला है।',
    en: 'Cleaning the mirror of my mind with the dust of my Guru’s lotus feet, I sing the spotless glory of Shri Raghuvir, which grants the four fruits of life — dharma, artha, kama and moksha.',
  },
  {
    type: 'doha',
    text: 'बुद्धिहीन तनु जानिके, सुमिरौं पवन-कुमार।\nबल बुधि बिद्या देहु मोहिं, हरहु कलेस बिकार॥',
    roman: 'Buddhiheen tanu janike, sumirau Pavan-Kumar\nBal buddhi bidya dehu mohi, harahu kalesh bikar',
    hi: 'स्वयं को बुद्धिहीन जानकर मैं पवनपुत्र हनुमान जी का स्मरण करता हूँ। हे प्रभु! मुझे बल, बुद्धि और विद्या दीजिए और मेरे क्लेश व विकार दूर कीजिए।',
    en: 'Knowing myself to be lacking in wisdom, I remember Hanuman, son of the Wind. Give me strength, understanding and knowledge, and take away my sorrows and faults.',
  },
  { type: 'chaupai', n: 1, text: 'जय हनुमान ज्ञान गुन सागर। जय कपीस तिहुँ लोक उजागर॥', roman: 'Jai Hanuman gyan gun sagar, Jai Kapis tihun lok ujagar', hi: 'ज्ञान और गुणों के सागर हनुमान जी की जय हो। तीनों लोकों को प्रकाशित करने वाले कपीश्वर की जय हो।', en: 'Victory to Hanuman, ocean of wisdom and virtue. Victory to the lord of the vanars, who lights up the three worlds.' },
  { type: 'chaupai', n: 2, text: 'राम दूत अतुलित बल धामा। अंजनि-पुत्र पवनसुत नामा॥', roman: 'Ram doot atulit bal dhama, Anjani-putra Pavansut nama', hi: 'आप श्रीराम के दूत और अतुलनीय बल के धाम हैं; अंजनीपुत्र और पवनसुत नाम से प्रसिद्ध हैं।', en: 'You are Ram’s messenger, home of matchless strength, known as Anjani’s son and the son of the Wind.' },
  { type: 'chaupai', n: 3, text: 'महाबीर बिक्रम बजरंगी। कुमति निवार सुमति के संगी॥', roman: 'Mahabir bikram Bajrangi, Kumati nivar sumati ke sangi', hi: 'हे महावीर, पराक्रमी बजरंगबली! आप कुबुद्धि को दूर करते हैं और सद्बुद्धि वालों के साथी हैं।', en: 'Great hero, mighty Bajrangi — you drive away wrong thinking and stand beside those of good mind.' },
  { type: 'chaupai', n: 4, text: 'कंचन बरन बिराज सुबेसा। कानन कुंडल कुंचित केसा॥', roman: 'Kanchan baran biraj subesa, Kanan kundal kunchit kesa', hi: 'आपका रंग सोने जैसा है और सुंदर वेश शोभित है; कानों में कुंडल और बाल घुँघराले हैं।', en: 'Your colour is golden and your dress is graceful; you wear earrings, and your hair is curly.' },
  { type: 'chaupai', n: 5, text: 'हाथ बज्र औ ध्वजा बिराजै। काँधे मूँज जनेऊ साजै॥', roman: 'Hath bajra au dhvaja biraje, Kandhe moonj janeu saje', hi: 'आपके हाथों में वज्र (गदा) और ध्वजा सुशोभित हैं, और कंधे पर मूँज का जनेऊ है।', en: 'The thunderbolt-mace and a flag shine in your hands; a sacred thread of munj grass adorns your shoulder.' },
  { type: 'chaupai', n: 6, text: 'संकर सुवन केसरीनंदन। तेज प्रताप महा जग बन्दन॥', roman: 'Sankar suvan Kesarinandan, Tej pratap maha jag bandan', hi: 'आप भगवान शंकर के अंश और केसरी जी के पुत्र हैं; आपके तेज और प्रताप की सारा संसार वंदना करता है।', en: 'You are a form of Shankar and the beloved son of Kesari; the whole world bows to your radiance and glory.' },
  { type: 'chaupai', n: 7, text: 'बिद्यावान गुनी अति चातुर। राम काज करिबे को आतुर॥', roman: 'Bidyavan guni ati chatur, Ram kaj karibe ko aatur', hi: 'आप विद्वान, गुणवान और अत्यंत चतुर हैं, और श्रीराम का कार्य करने को सदा उत्सुक रहते हैं।', en: 'Learned, virtuous and very wise, you are always eager to do Ram’s work.' },
  { type: 'chaupai', n: 8, text: 'प्रभु चरित्र सुनिबे को रसिया। राम लखन सीता मन बसिया॥', roman: 'Prabhu charitra sunibe ko rasiya, Ram Lakhan Sita man basiya', hi: 'आप प्रभु की कथा सुनने के रसिया हैं; श्रीराम, लक्ष्मण और सीता जी आपके मन में बसते हैं। (इसीलिए कहा जाता है कि जहाँ राम कथा होती है, वहाँ हनुमान जी अवश्य पधारते हैं।)', en: 'You love to hear the Lord’s story; Ram, Lakshman and Sita live in your heart. (That is why it is said that wherever Ram Katha is sung, Hanuman is present.)' },
  { type: 'chaupai', n: 9, text: 'सूक्ष्म रूप धरि सियहिं दिखावा। बिकट रूप धरि लंक जरावा॥', roman: 'Sukshma roop dhari Siyahi dikhava, Bikat roop dhari Lank jarava', hi: 'आपने सूक्ष्म रूप धरकर सीता जी को दर्शन दिए और विकराल रूप धरकर लंका जलाई।', en: 'Taking a tiny form you appeared before Sita; taking a fearsome form you set Lanka ablaze.' },
  { type: 'chaupai', n: 10, text: 'भीम रूप धरि असुर सँहारे। रामचंद्र के काज सँवारे॥', roman: 'Bheem roop dhari asur sanhare, Ramchandra ke kaj sanvare', hi: 'भयंकर रूप धारण कर आपने राक्षसों का संहार किया और श्री रामचंद्र जी के कार्य सँवारे।', en: 'Taking a mighty form you destroyed the demons and fulfilled Ramchandra’s purpose.' },
  { type: 'chaupai', n: 11, text: 'लाय सजीवन लखन जियाये। श्रीरघुबीर हरषि उर लाये॥', roman: 'Laye Sajivan Lakhan jiyaye, Shri Raghubir harashi ur laye', hi: 'संजीवनी बूटी लाकर आपने लक्ष्मण जी के प्राण बचाए, तब श्री रघुवीर ने हर्षित होकर आपको हृदय से लगा लिया।', en: 'You brought the Sanjivani herb and revived Lakshman; overjoyed, Shri Raghuvir held you to His heart.' },
  { type: 'chaupai', n: 12, text: 'रघुपति कीन्ही बहुत बड़ाई। तुम मम प्रिय भरतहि सम भाई॥', roman: 'Raghupati kinhi bahut badai, Tum mam priya Bharatahi sam bhai', hi: 'श्री रघुनाथ जी ने आपकी बहुत प्रशंसा की और कहा — तुम मुझे भरत के समान प्रिय भाई हो।', en: 'The Lord of the Raghus praised you greatly: “You are as dear to me as my brother Bharat.”' },
  { type: 'chaupai', n: 13, text: 'सहस बदन तुम्हरो जस गावैं। अस कहि श्रीपति कंठ लगावैं॥', roman: 'Sahas badan tumharo jas gavai, As kahi Shripati kanth lagavai', hi: '"हज़ार मुखों वाले शेषनाग भी तुम्हारा यश गाएँ" — ऐसा कहकर लक्ष्मीपति श्रीराम ने आपको गले लगा लिया।', en: '“May the thousand-mouthed Shesh sing your glory,” said the Lord of Lakshmi, and embraced you.' },
  { type: 'chaupai', n: 14, text: 'सनकादिक ब्रह्मादि मुनीसा। नारद सारद सहित अहीसा॥', roman: 'Sanakadik Brahmadi munisa, Narad Sarad sahit Ahisa', hi: 'सनक आदि ऋषि, ब्रह्मा आदि देवता, बड़े-बड़े मुनि, नारद जी, सरस्वती जी और शेषनाग —', en: 'Sanaka and the sages, Brahma and the gods, the great munis, Narad, Sharada and Shesh, king of serpents —' },
  { type: 'chaupai', n: 15, text: 'जम कुबेर दिगपाल जहाँ ते। कबि कोबिद कहि सके कहाँ ते॥', roman: 'Jam Kuber Digpal jahan te, Kabi kobid kahi sake kahan te', hi: 'यमराज, कुबेर और दिशाओं के रक्षक भी जब आपका यश पूरा नहीं कह पाते, तो कवि और विद्वान उसका वर्णन कैसे कर सकते हैं?', en: 'even Yama, Kubera and the guardians of the directions cannot fully tell your glory — how then could poets and scholars?' },
  { type: 'chaupai', n: 16, text: 'तुम उपकार सुग्रीवहिं कीन्हा। राम मिलाय राज पद दीन्हा॥', roman: 'Tum upkar Sugrivahi kinha, Ram milaye raj pad dinha', hi: 'आपने सुग्रीव पर उपकार किया — उन्हें श्रीराम से मिलाकर राजपद दिलाया।', en: 'You did Sugriva a great kindness: you brought him to Ram and he won back his kingdom.' },
  { type: 'chaupai', n: 17, text: 'तुम्हरो मंत्र बिभीषन माना। लंकेस्वर भए सब जग जाना॥', roman: 'Tumharo mantra Bibhishan mana, Lankeshvar bhaye sab jag jana', hi: 'विभीषण ने आपकी सलाह मानी और लंका के राजा बने — यह सारा संसार जानता है।', en: 'Vibhishan heeded your counsel and became king of Lanka — the whole world knows it.' },
  { type: 'chaupai', n: 18, text: 'जुग सहस्र जोजन पर भानू। लील्यो ताहि मधुर फल जानू॥', roman: 'Jug sahasra jojan par Bhanu, Leelyo tahi madhur phal janu', hi: 'हज़ारों योजन दूर स्थित सूर्य को आपने (बचपन में) मीठा फल समझकर निगल लिया।', en: 'As a child you swallowed the sun, thousands of yojanas away, thinking it a sweet fruit.' },
  { type: 'chaupai', n: 19, text: 'प्रभु मुद्रिका मेलि मुख माहीं। जलधि लाँघि गये अचरज नाहीं॥', roman: 'Prabhu mudrika meli mukh mahi, Jaladhi langhi gaye achraj nahi', hi: 'प्रभु की अँगूठी मुख में रखकर आप समुद्र लाँघ गए — इसमें कोई आश्चर्य नहीं।', en: 'Holding the Lord’s ring in your mouth you leapt across the ocean — no wonder in that.' },
  { type: 'chaupai', n: 20, text: 'दुर्गम काज जगत के जेते। सुगम अनुग्रह तुम्हरे तेते॥', roman: 'Durgam kaj jagat ke jete, Sugam anugrah tumhare tete', hi: 'संसार के जितने भी कठिन कार्य हैं, वे आपकी कृपा से सहज हो जाते हैं।', en: 'However hard the tasks of this world, by your grace they all become easy.' },
  { type: 'chaupai', n: 21, text: 'राम दुआरे तुम रखवारे। होत न आज्ञा बिनु पैसारे॥', roman: 'Ram duare tum rakhvare, Hot na agya binu paisare', hi: 'आप श्रीराम के द्वार के रक्षक हैं; आपकी आज्ञा के बिना वहाँ कोई प्रवेश नहीं कर सकता।', en: 'You guard Ram’s door; no one enters without your leave.' },
  { type: 'chaupai', n: 22, text: 'सब सुख लहै तुम्हारी सरना। तुम रच्छक काहू को डर ना॥', roman: 'Sab sukh lahai tumhari sarna, Tum rakshak kahu ko dar na', hi: 'आपकी शरण में आने वाला सब सुख पाता है; जब आप रक्षक हैं तो किसी का डर नहीं।', en: 'Whoever takes refuge in you finds every joy; with you as protector there is nothing to fear.' },
  { type: 'chaupai', n: 23, text: 'आपन तेज सम्हारो आपै। तीनों लोक हाँक तें काँपै॥', roman: 'Aapan tej samharo aapai, Teenon lok hank te kanpai', hi: 'अपने तेज को आप ही सँभाल सकते हैं; आपकी एक हुंकार से तीनों लोक काँप उठते हैं।', en: 'Only you can contain your own power; at your roar the three worlds tremble.' },
  { type: 'chaupai', n: 24, text: 'भूत पिसाच निकट नहिं आवै। महाबीर जब नाम सुनावै॥', roman: 'Bhoot pisach nikat nahi aavai, Mahabir jab naam sunavai', hi: 'जहाँ महावीर हनुमान जी का नाम लिया जाता है, वहाँ भूत-पिशाच पास नहीं आते।', en: 'Ghosts and evil spirits keep away wherever the name of Mahavir is spoken.' },
  { type: 'chaupai', n: 25, text: 'नासै रोग हरै सब पीरा। जपत निरंतर हनुमत बीरा॥', roman: 'Nasai rog harai sab peera, Japat nirantar Hanumat beera', hi: 'वीर हनुमान जी का निरंतर जप करने से रोग नष्ट होते हैं और सारी पीड़ा दूर होती है।', en: 'Constant remembrance of brave Hanuman destroys disease and takes away all pain.' },
  { type: 'chaupai', n: 26, text: 'संकट तें हनुमान छुड़ावै। मन क्रम बचन ध्यान जो लावै॥', roman: 'Sankat te Hanuman chhudavai, Man kram bachan dhyan jo lavai', hi: 'जो मन, कर्म और वचन से हनुमान जी का ध्यान करता है, उसे वे सब संकटों से छुड़ा देते हैं।', en: 'Hanuman frees from every crisis those who keep him in mind in thought, deed and word.' },
  { type: 'chaupai', n: 27, text: 'सब पर राम तपस्वी राजा। तिन के काज सकल तुम साजा॥', roman: 'Sab par Ram tapasvi raja, Tin ke kaj sakal tum saja', hi: 'तपस्वी राजा श्रीराम सबसे श्रेष्ठ हैं, और उनके सब कार्य आपने ही सँवारे।', en: 'Ram, the ascetic king, is above all — and it was you who carried out all His work.' },
  { type: 'chaupai', n: 28, text: 'और मनोरथ जो कोई लावै। सोइ अमित जीवन फल पावै॥', roman: 'Aur manorath jo koi lavai, Soi amit jeevan phal pavai', hi: 'जो कोई भी मनोकामना लेकर आपके पास आता है, वह जीवन का असीम फल पाता है।', en: 'Whoever comes to you with any longing receives the boundless fruit of life.' },
  { type: 'chaupai', n: 29, text: 'चारों जुग परताप तुम्हारा। है परसिद्ध जगत उजियारा॥', roman: 'Charon jug partap tumhara, Hai parsiddh jagat ujiyara', hi: 'चारों युगों में आपका प्रताप है; आपकी कीर्ति संसार में प्रसिद्ध है और उसे प्रकाशित करती है।', en: 'Your glory shines through all four ages; your fame lights up the world.' },
  { type: 'chaupai', n: 30, text: 'साधु संत के तुम रखवारे। असुर निकंदन राम दुलारे॥', roman: 'Sadhu sant ke tum rakhvare, Asur nikandan Ram dulare', hi: 'आप साधु-संतों के रक्षक, असुरों का नाश करने वाले और श्रीराम के दुलारे हैं।', en: 'You protect the saints and the good, destroy the demons, and are dear to Ram.' },
  { type: 'chaupai', n: 31, text: 'अष्ट सिद्धि नौ निधि के दाता। अस बर दीन जानकी माता॥', roman: 'Ashta siddhi nau nidhi ke data, As bar deen Janaki mata', hi: 'माता जानकी ने आपको वर दिया है कि आप आठों सिद्धियाँ और नौ निधियाँ दे सकें।', en: 'Mother Janaki blessed you to be the giver of the eight siddhis and the nine treasures.' },
  { type: 'chaupai', n: 32, text: 'राम रसायन तुम्हरे पासा। सदा रहो रघुपति के दासा॥', roman: 'Ram rasayan tumhare pasa, Sada raho Raghupati ke dasa', hi: 'आपके पास राम-नाम रूपी रसायन (औषधि) है; आप सदा रघुपति के दास बने रहें।', en: 'You hold the elixir of Ram’s name; may you ever remain the servant of the Lord of the Raghus.' },
  { type: 'chaupai', n: 33, text: 'तुम्हरे भजन राम को पावै। जनम जनम के दुख बिसरावै॥', roman: 'Tumhare bhajan Ram ko pavai, Janam janam ke dukh bisravai', hi: 'आपके भजन से श्रीराम मिलते हैं और जन्म-जन्म के दुख भूल जाते हैं।', en: 'Through devotion to you one reaches Ram and forgets the sorrows of many lifetimes.' },
  { type: 'chaupai', n: 34, text: 'अंत काल रघुबर पुर जाई। जहाँ जन्म हरि-भक्त कहाई॥', roman: 'Ant kaal Raghubar pur jai, Jahan janam Hari-bhakt kahai', hi: 'ऐसा भक्त अंत समय में श्री रघुवीर के धाम जाता है, और जहाँ भी जन्म ले, हरि-भक्त कहलाता है।', en: 'At the end such a devotee goes to Raghuvir’s abode, and wherever born again is known as a devotee of Hari.' },
  { type: 'chaupai', n: 35, text: 'और देवता चित्त न धरई। हनुमत सेइ सर्ब सुख करई॥', roman: 'Aur devta chitt na dharai, Hanumat sei sarb sukh karai', hi: 'दूसरे देवताओं का ध्यान न करने पर भी, केवल हनुमान जी की सेवा से सब सुख मिल जाते हैं।', en: 'Even without turning the mind to other gods, one who serves Hanuman gains every happiness.' },
  { type: 'chaupai', n: 36, text: 'संकट कटै मिटै सब पीरा। जो सुमिरै हनुमत बलबीरा॥', roman: 'Sankat katai mitai sab peera, Jo sumirai Hanumat balbeera', hi: 'जो बलवीर हनुमान जी का स्मरण करता है, उसके संकट कट जाते हैं और सारी पीड़ा मिट जाती है।', en: 'Whoever remembers the mighty hero Hanuman is freed from troubles, and every pain is wiped away.' },
  { type: 'chaupai', n: 37, text: 'जै जै जै हनुमान गोसाईं। कृपा करहु गुरुदेव की नाईं॥', roman: 'Jai jai jai Hanuman Gosain, Kripa karahu gurudev ki nain', hi: 'हे स्वामी हनुमान जी! आपकी जय हो, जय हो, जय हो। आप मुझ पर गुरुदेव की भाँति कृपा कीजिए।', en: 'Victory, victory, victory to you, Lord Hanuman! Be gracious to me as a Guru is.' },
  { type: 'chaupai', n: 38, text: 'जो सत बार पाठ कर कोई। छूटहि बंदि महा सुख होई॥', roman: 'Jo sat bar path kar koi, Chhutahi bandi maha sukh hoi', hi: 'जो कोई इसका सौ बार पाठ करता है, वह बंधनों से छूट जाता है और उसे महान सुख मिलता है।', en: 'Whoever recites this a hundred times is released from bondage and finds great joy.' },
  { type: 'chaupai', n: 39, text: 'जो यह पढ़ै हनुमान चालीसा। होय सिद्धि साखी गौरीसा॥', roman: 'Jo yah padhai Hanuman Chalisa, Hoy siddhi sakhi Gaurisa', hi: 'जो यह हनुमान चालीसा पढ़ता है, उसे सिद्धि प्राप्त होती है — इसके साक्षी स्वयं गौरीपति शंकर जी हैं।', en: 'Whoever reads this Hanuman Chalisa attains fulfilment — Shiva, Lord of Gauri, is witness.' },
  { type: 'chaupai', n: 40, text: 'तुलसीदास सदा हरि चेरा। कीजै नाथ हृदय महँ डेरा॥', roman: 'Tulsidas sada Hari chera, Keejai nath hriday mah dera', hi: 'तुलसीदास सदा हरि का सेवक है; हे नाथ! मेरे हृदय में निवास कीजिए।', en: 'Tulsidas is forever the servant of Hari — O Lord, make your home in my heart.' },
  {
    type: 'doha',
    text: 'पवनतनय संकट हरन, मंगल मूरति रूप।\nराम लखन सीता सहित, हृदय बसहु सुर भूप॥',
    roman: 'Pavantanay sankat haran, mangal moorati roop\nRam Lakhan Sita sahit, hriday basahu sur bhoop',
    hi: 'हे संकट हरने वाले, मंगल मूर्ति पवनपुत्र! हे देवराज! आप श्रीराम, लक्ष्मण और सीता जी सहित मेरे हृदय में निवास कीजिए।',
    en: 'O son of the Wind, remover of troubles, embodiment of all that is auspicious — O king among gods, dwell in my heart with Ram, Lakshman and Sita.',
  },
];

export const CHALISA_FAQ = [
  {
    q: { hi: 'हनुमान चालीसा किसने लिखी?', en: 'Who wrote the Hanuman Chalisa?' },
    a: { hi: 'हनुमान चालीसा की रचना गोस्वामी तुलसीदास जी ने अवधी भाषा में की थी, जिन्होंने श्रीरामचरितमानस भी रचा।', en: 'The Hanuman Chalisa was composed in Awadhi by Goswami Tulsidas, who also wrote the Shri Ramcharitmanas.' },
  },
  {
    q: { hi: 'चालीसा में कितनी चौपाइयाँ हैं?', en: 'How many verses does the Chalisa have?' },
    a: { hi: '"चालीसा" का अर्थ है चालीस — इसमें 40 चौपाइयाँ हैं, आरंभ में दो दोहे और अंत में एक दोहा है।', en: '“Chalisa” means forty: it has 40 chaupais, with two dohas at the start and one at the end.' },
  },
  {
    q: { hi: 'हनुमान चालीसा का पाठ कब करें?', en: 'When should one recite the Hanuman Chalisa?' },
    a: { hi: 'किसी भी समय श्रद्धा से पाठ किया जा सकता है। परंपरा में मंगलवार और शनिवार को विशेष माना जाता है; प्रातः या संध्या को स्नान के बाद शांत मन से पाठ करना अच्छा है।', en: 'It can be recited at any time with faith. Tuesdays and Saturdays are traditionally special; morning or evening, after a bath and with a calm mind, is ideal.' },
  },
  {
    q: { hi: 'क्या मेरे राम सेवा आश्रम में सामूहिक पाठ होता है?', en: 'Is there a group recitation at Mere Ram Seva Ashram?' },
    a: { hi: 'हाँ, आश्रम में प्रत्येक मंगलवार सुन्दरकाण्ड पाठ होता है, जिसमें हनुमान चालीसा का पाठ भी किया जाता है। समय जानने के लिए संपर्क करें।', en: 'Yes — the Sundar Kand is recited at the ashram every Tuesday, along with the Hanuman Chalisa. Call us for timings.' },
  },
];
