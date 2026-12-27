// Tovush hosil bo'lishi ma'lumotlari (sxematik og'iz kesimi).
// Koordinatalar: 400x360 viewBox, yuz chapga qaragan. Til konturi: uchi, tig'i, oldi, o'rtasi, orqasi, ildizi.
(function () {
  const T = {
    dental:   { tip: [64, 170], blade: [98, 166], front: [145, 170], mid: [195, 178], back: [240, 190], root: [272, 222] },
    pharynx:  { tip: [95, 202], blade: [122, 196], front: [158, 194], mid: [205, 198], back: [250, 206], root: [286, 214] },
    uvularFr: { tip: [96, 204], blade: [122, 198], front: [160, 184], mid: [204, 150], back: [246, 114], root: [272, 172] },
    uvularSt: { tip: [96, 204], blade: [122, 198], front: [160, 186], mid: [204, 152], back: [250, 106], root: [274, 168] },
    velarNas: { tip: [96, 204], blade: [122, 198], front: [160, 184], mid: [204, 150], back: [244, 106], root: [272, 168] },
    neutral:  { tip: [92, 190], blade: [118, 178], front: [155, 168], mid: [200, 165], back: [240, 178], root: [272, 215] },
    emphFr:   { tip: [96, 138], blade: [112, 120], front: [150, 172], mid: [200, 190], back: [246, 200], root: [282, 222] },
    emphSt:   { tip: [98, 130], blade: [108, 111], front: [150, 172], mid: [200, 190], back: [246, 200], root: [282, 222] },
    emphDent: { tip: [64, 170], blade: [98, 166], front: [145, 176], mid: [195, 190], back: [244, 202], root: [282, 222] },
    trill:    { tip: [100, 117], blade: [122, 142], front: [155, 168], mid: [200, 168], back: [240, 180], root: [272, 215] }
  };

  const S = [];
  const add = (o) => S.push(Object.assign({ jaw: 0.2, lips: 'neutral', velum: 'up', glottis: null }, o));

  // ---------------- ARAB ----------------
  add({ id: 'ar-tha', lang: 'ar', sym: 'ث', ipa: 'θ', name: 'Sa', say: 'ثَ', manner: 'fricative', voiced: false, jaw: 0.25,
    tongue: T.dental, contact: [74, 156],
    where: 'Til uchi yuqori va pastki tishlar orasiga chiqadi.',
    how: 'Havo til va tish orasidagi tor oraliqdan shitirlab o\'tadi. Ovoz paychalari tebranmaydi (jarangsiz).',
    uz: 'O\'zbek tilida bunday tovush yo\'q. Inglizcha «think» dagi «th» ga o\'xshaydi.',
    mistake: 'Ko\'pincha «s» yoki «t» deb aytiladi. Tilni tishlar orasidan chiqarishni unutmang.',
    words: [{ t: 'ثَلْج', uz: 'qor', say: 'ثَلْج' }, { t: 'ثَوْب', uz: 'kiyim', say: 'ثَوْب' }] });

  add({ id: 'ar-dha', lang: 'ar', sym: 'ذ', ipa: 'ð', name: 'Zal', say: 'ذَ', manner: 'fricative', voiced: true, jaw: 0.25,
    tongue: T.dental, contact: [74, 156],
    where: 'Til uchi yuqori va pastki tishlar orasida (ث bilan bir xil joy).',
    how: 'Joyi ث bilan bir xil, lekin ovoz paychalari tebranadi (jarangli).',
    uz: 'O\'zbek tilida yo\'q. Inglizcha «this» dagi «th» ga o\'xshaydi.',
    mistake: '«z» yoki «d» deb aytish keng tarqalgan xato.',
    words: [{ t: 'ذَهَب', uz: 'oltin', say: 'ذَهَب' }, { t: 'ذَكِيّ', uz: 'aqlli', say: 'ذَكِيّ' }] });

  add({ id: 'ar-ha', lang: 'ar', sym: 'ح', ipa: 'ħ', name: 'Ha', say: 'حَ', manner: 'fricative', voiced: false, jaw: 0.35,
    tongue: T.pharynx, contact: [292, 214],
    where: 'Halqum (tomoq) devori: til ildizi orqaga tortilib, halqumni toraytiradi.',
    how: 'Havo torayib qolgan halqumdan xirillab o\'tadi. Jarangsiz.',
    uz: 'O\'zbekcha «h» ga o\'xshaydi, lekin ancha chuqur va «xirillagan». Oynaga nafas urib tuman qilayotgandek, lekin tomoq ichidan.',
    mistake: 'Oddiy «h» yoki «x» deb aytib yuborish. «x» da til orqasi yuqoriga ko\'tariladi, bunda esa til ildizi orqaga tortiladi.',
    words: [{ t: 'حَلِيب', uz: 'sut', say: 'حَلِيب' }, { t: 'حُبّ', uz: 'sevgi', say: 'حُبّ' }] });

  add({ id: 'ar-ayn', lang: 'ar', sym: 'ع', ipa: 'ʕ', name: 'Ayn', say: 'عَ', manner: 'fricative', voiced: true, jaw: 0.35,
    tongue: T.pharynx, contact: [292, 214],
    where: 'Halqum devori, ح bilan bir xil joyda.',
    how: 'Halqum toraygan, ovoz paychalari tebranadi: tovush tomoqdan siqilib chiqadi.',
    uz: 'O\'zbek tilida yo\'q. «a» ni tomog\'ingiz siqilgan holda, xuddi biroz bo\'g\'ilib aytgandek chiqaring.',
    mistake: '«a» yoki «o» deb aytib yuborish. Tomoqning siqilishini his qiling.',
    words: [{ t: 'عَيْن', uz: 'ko\'z', say: 'عَيْن' }, { t: 'عِلْم', uz: 'ilm', say: 'عِلْم' }] });

  add({ id: 'ar-kha', lang: 'ar', sym: 'خ', ipa: 'x', name: 'Xa', say: 'خَ', manner: 'fricative', voiced: false, jaw: 0.3,
    tongue: T.uvularFr, contact: [252, 108],
    where: 'Til orqasi yumshoq tanglay va tilcha (uvula) tomon ko\'tariladi.',
    how: 'Tor oraliqdan havo xirillab o\'tadi. Jarangsiz.',
    uz: 'O\'zbekcha «x» (xat, xona) bilan deyarli bir xil.',
    mistake: '«h» deb yumshatib yuborish.',
    words: [{ t: 'خُبْز', uz: 'non', say: 'خُبْز' }, { t: 'خَيْر', uz: 'yaxshilik', say: 'خَيْر' }] });

  add({ id: 'ar-ghayn', lang: 'ar', sym: 'غ', ipa: 'ɣ', name: 'G\'ayn', say: 'غَ', manner: 'fricative', voiced: true, jaw: 0.3,
    tongue: T.uvularFr, contact: [252, 108],
    where: 'خ bilan bir xil joy: til orqasi tilcha tomon ko\'tariladi.',
    how: 'خ ning jarangli varianti: ovoz paychalari tebranadi.',
    uz: 'O\'zbekcha «g\'» (g\'isht, bog\') ga yaqin.',
    mistake: 'Oddiy «g» deb portlatib aytish. Bu yerda til tanglayga tegmaydi, havo ishqalanib o\'tadi.',
    words: [{ t: 'غَيْم', uz: 'bulut', say: 'غَيْم' }, { t: 'غُرْفَة', uz: 'xona', say: 'غُرْفَة' }] });

  add({ id: 'ar-qaf', lang: 'ar', sym: 'ق', ipa: 'q', name: 'Qof', say: 'قَ', manner: 'stop', voiced: false, jaw: 0.3,
    tongue: T.uvularSt, contact: [252, 103],
    where: 'Til orqasi tilchaga (yumshoq tanglay ostiga) zich tegadi.',
    how: 'Havo to\'liq to\'siladi, so\'ng til tushib, havo portlab chiqadi. Jarangsiz.',
    uz: 'O\'zbekcha «q» (qalam, qo\'l) bilan deyarli bir xil.',
    mistake: '«k» deb aytish: «k» da til tanglayning oldiga tegadi, «q» da esa ancha orqada, halqumga yaqin.',
    words: [{ t: 'قَلَم', uz: 'qalam', say: 'قَلَم' }, { t: 'قَمَر', uz: 'oy', say: 'قَمَر' }] });

  add({ id: 'ar-hamza', lang: 'ar', sym: 'ء', ipa: 'ʔ', name: 'Hamza', say: 'أَ', manner: 'stop', voiced: false, jaw: 0.3, glottis: 'closed',
    tongue: T.neutral, contact: [290, 292],
    where: 'Tomoqdagi ovoz paychalari (ovoz bog\'lamlari).',
    how: 'Paychalar yopilib, havoni to\'sadi, so\'ng birdan ochiladi: qisqa «to\'xtash».',
    uz: 'O\'zbekcha «a\'zo», «ma\'no», «sur\'at» dagi ayirish belgisi (\') da aytiladigan qisqa to\'xtashga o\'xshaydi.',
    mistake: 'Hamzani tushirib qoldirish: «أَمَل» (umid) ni «amal» deb emas, boshida aniq to\'xtash bilan ayting.',
    words: [{ t: 'أَمَل', uz: 'umid', say: 'أَمَل' }, { t: 'سُؤَال', uz: 'savol', say: 'سُؤَال' }] });

  add({ id: 'ar-ha2', lang: 'ar', sym: 'ه', ipa: 'h', name: 'Ha (yengil)', say: 'هَ', manner: 'fricative', voiced: false, jaw: 0.4,
    tongue: T.neutral, contact: [290, 292],
    where: 'Tomoqdagi ovoz paychalari ochiq, havo ular orasidan ishqalanib o\'tadi.',
    how: 'Til neytral holatda, havo shunchaki tomoqdan chiqadi. Jarangsiz.',
    uz: 'O\'zbekcha «h» (hammom, hovli) bilan bir xil. Arabchada u so\'z oxirida ham aniq eshitilishi kerak.',
    mistake: 'ح bilan aralashtirish: ه yengil nafas, ح esa chuqur, halqumdan.',
    words: [{ t: 'هِلَال', uz: 'yarim oy', say: 'هِلَال' }, { t: 'هَاتِف', uz: 'telefon', say: 'هَاتِف' }] });

  add({ id: 'ar-sad', lang: 'ar', sym: 'ص', ipa: 'sˤ', name: 'Sod', say: 'صَ', manner: 'fricative', voiced: false, jaw: 0.15,
    tongue: T.emphFr, contact: [106, 113], contact2: [286, 214],
    where: 'Til tig\'i tish orqasidagi do\'nglikka yaqinlashadi (oddiy «s» kabi), shu bilan birga til ildizi orqaga tortiladi.',
    how: 'Oddiy «س» ning «qalin» (emfatik) varianti: til o\'rtasi pastga cho\'kadi, halqum biroz torayadi. Tovush «og\'ir» chiqadi.',
    uz: 'O\'zbekchada yo\'q. «s» ni og\'zingizni katta ochib, tilingizni orqaga tortib aytib ko\'ring.',
    mistake: 'Oddiy «s» deb aytish. Yoniga kelgan «a» ham «o»ga yaqinlashadi.',
    words: [{ t: 'صَبَاح', uz: 'ertalab', say: 'صَبَاح' }, { t: 'صَدِيق', uz: 'do\'st', say: 'صَدِيق' }] });

  add({ id: 'ar-dad', lang: 'ar', sym: 'ض', ipa: 'dˤ', name: 'Dod', say: 'ضَ', manner: 'stop', voiced: true, jaw: 0.15,
    tongue: T.emphSt, contact: [106, 113], contact2: [286, 214],
    where: 'Til tig\'i tish orqasidagi do\'nglikka zich tegadi, til ildizi orqaga tortiladi.',
    how: 'Oddiy «د» ning qalin varianti: to\'siq paydo bo\'lib, ochilganda portlaydi. Jarangli.',
    uz: 'Arab tilining eng o\'ziga xos tovushi. O\'zbekchada yo\'q.',
    mistake: '«d» deb aytish. Tilni orqaga tortishni unutmang.',
    words: [{ t: 'ضَوْء', uz: 'yorug\'lik', say: 'ضَوْء' }, { t: 'ضَيْف', uz: 'mehmon', say: 'ضَيْف' }] });

  add({ id: 'ar-ta', lang: 'ar', sym: 'ط', ipa: 'tˤ', name: 'To', say: 'طَ', manner: 'stop', voiced: false, jaw: 0.15,
    tongue: T.emphSt, contact: [106, 113], contact2: [286, 214],
    where: 'ض bilan bir xil joy va til holati.',
    how: 'ض ning jarangsiz varianti, qalin «t».',
    uz: 'O\'zbekcha «t» dan «og\'irroq», til orqaga tortilgan.',
    mistake: 'Oddiy «t» deb aytish.',
    words: [{ t: 'طَاوِلَة', uz: 'stol', say: 'طَاوِلَة' }, { t: 'طَبِيب', uz: 'shifokor', say: 'طَبِيب' }] });

  add({ id: 'ar-zha', lang: 'ar', sym: 'ظ', ipa: 'ðˤ', name: 'Zo', say: 'ظَ', manner: 'fricative', voiced: true, jaw: 0.25,
    tongue: T.emphDent, contact: [74, 156], contact2: [286, 214],
    where: 'Til uchi tishlar orasida (ذ kabi), til ildizi esa orqaga tortilgan.',
    how: 'ذ ning qalin varianti. Jarangli.',
    uz: 'O\'zbekchada yo\'q. Ingliz «this» dagi «th» ni qalin qilib aytgandek.',
    mistake: '«z» deb aytish.',
    words: [{ t: 'ظَرْف', uz: 'konvert', say: 'ظَرْف' }, { t: 'ظُهْر', uz: 'peshin', say: 'ظُهْر' }] });

  add({ id: 'ar-ra', lang: 'ar', sym: 'ر', ipa: 'r', name: 'Ra', say: 'رَ', manner: 'trill', voiced: true, jaw: 0.2,
    tongue: T.trill, contact: [102, 113],
    where: 'Til uchi tish orqasidagi do\'nglikka (alveola) tez-tez uriladi.',
    how: 'Til uchi havo oqimida titraydi. Jarangli.',
    uz: 'O\'zbekcha «r» (rahmat, bahor) bilan deyarli bir xil.',
    mistake: 'Inglizcha «r» kabi yumshatmang: arabchada til aniq titraydi.',
    words: [{ t: 'رَجُل', uz: 'erkak', say: 'رَجُل' }, { t: 'رَقَم', uz: 'raqam', say: 'رَقَم' }] });

  // ---------------- INGLIZ ----------------
  add({ id: 'en-th', lang: 'en', sym: 'θ', ipa: 'θ', name: 'th (think)', say: 'think', manner: 'fricative', voiced: false, jaw: 0.25,
    tongue: T.dental, contact: [74, 156],
    where: 'Til uchi yuqori va pastki tishlar orasida.',
    how: 'Havo til bilan tishlar orasidagi tor oraliqdan o\'tadi. Jarangsiz.',
    uz: 'O\'zbekchada yo\'q. Arabcha ث bilan bir xil.',
    mistake: '«s», «t» yoki «f» deb aytish. Tilni tishlar orasidan chiqaring.',
    words: [{ t: 'think', uz: 'o\'ylamoq', say: 'think' }, { t: 'three', uz: 'uch', say: 'three' }, { t: 'bath', uz: 'vanna', say: 'bath' }] });

  add({ id: 'en-dh', lang: 'en', sym: 'ð', ipa: 'ð', name: 'th (this)', say: 'this', manner: 'fricative', voiced: true, jaw: 0.25,
    tongue: T.dental, contact: [74, 156],
    where: 'θ bilan bir xil joy.',
    how: 'θ ning jarangli varianti: ovoz paychalari tebranadi.',
    uz: 'O\'zbekchada yo\'q. Arabcha ذ bilan bir xil.',
    mistake: '«z» yoki «d» deb aytish.',
    words: [{ t: 'this', uz: 'bu', say: 'this' }, { t: 'mother', uz: 'ona', say: 'mother' }, { t: 'the', uz: 'artikl', say: 'the' }] });

  add({ id: 'en-r', lang: 'en', sym: 'r', ipa: 'ɹ', name: 'r (red)', say: 'red', manner: 'approximant', voiced: true, jaw: 0.3, lips: 'round', lipAmt: 0.5,
    tongue: { tip: [122, 142], blade: [148, 152], front: [176, 162], mid: [206, 170], back: [242, 150], root: [272, 196] },
    contact: null,
    where: 'Til uchi yuqoriga ko\'tarilgan, lekin tanglayga TEGMAYDI. Lablar biroz dumaloq.',
    how: 'Havo erkin o\'tadi, til titramaydi. Jarangli.',
    uz: 'O\'zbekcha «r» kabi titramaydi! Ko\'proq «ur» yoki «ir» ga o\'xshash yumshoq tovush.',
    mistake: 'Tilni tanglayga urib titratish (o\'zbekcha «r»).',
    words: [{ t: 'red', uz: 'qizil', say: 'red' }, { t: 'right', uz: 'to\'g\'ri', say: 'right' }, { t: 'car', uz: 'mashina', say: 'car' }] });

  add({ id: 'en-w', lang: 'en', sym: 'w', ipa: 'w', name: 'w (water)', say: 'water', manner: 'approximant', voiced: true, jaw: 0.25, lips: 'round', lipAmt: 1,
    tongue: { tip: [92, 204], blade: [118, 196], front: [155, 186], mid: [200, 158], back: [240, 118], root: [270, 178] },
    contact: null,
    where: 'Lablar dumaloq va oldinga cho\'ziladi, til orqasi yumshoq tanglay tomon ko\'tariladi.',
    how: 'Lablar tishlarga tegmaydi, havo erkin o\'tadi. Jarangli.',
    uz: 'O\'zbekcha «u» ni qisqa va tez aytib, darhol keyingi unliga o\'tgandek.',
    mistake: '«v» deb aytish: «v» da pastki lab yuqori tishga tegadi, «w» da esa tegmaydi.',
    words: [{ t: 'water', uz: 'suv', say: 'water' }, { t: 'we', uz: 'biz', say: 'we' }, { t: 'wind', uz: 'shamol', say: 'wind' }] });

  add({ id: 'en-v', lang: 'en', sym: 'v', ipa: 'v', name: 'v (very)', say: 'very', manner: 'fricative', voiced: true, jaw: 0.05, lips: 'labiodental',
    tongue: T.neutral, contact: [78, 153],
    where: 'Pastki lab yuqori tishlarning chetiga tegadi.',
    how: 'Havo lab va tish orasidan ishqalanib o\'tadi. Jarangli.',
    uz: 'O\'zbekcha «v» (vazn, varaq) ga yaqin, lekin ingliz tilida aniq lab-tish tovushi.',
    mistake: '«w» bilan aralashtirish (lablarni dumaloq qilish).',
    words: [{ t: 'very', uz: 'juda', say: 'very' }, { t: 'voice', uz: 'ovoz', say: 'voice' }, { t: 'love', uz: 'sevgi', say: 'love' }] });

  add({ id: 'en-ng', lang: 'en', sym: 'ŋ', ipa: 'ŋ', name: 'ng (sing)', say: 'sing', manner: 'nasal', voiced: true, jaw: 0.25, velum: 'down',
    tongue: T.velarNas, contact: [246, 102],
    where: 'Til orqasi yumshoq tanglayga tegadi.',
    how: 'Og\'iz yo\'li yopiq, havo burun orqali chiqadi. Jarangli.',
    uz: 'O\'zbekcha «ng» (tong, qo\'ng\'iroq) dagi tovush bilan bir xil.',
    mistake: 'Oxirida alohida «g» ni qo\'shib aytish: «sing» da «g» eshitilmaydi.',
    words: [{ t: 'sing', uz: 'qo\'shiq aytmoq', say: 'sing' }, { t: 'long', uz: 'uzun', say: 'long' }, { t: 'morning', uz: 'tong', say: 'morning' }] });

  add({ id: 'en-ae', lang: 'en', sym: 'æ', ipa: 'æ', name: 'a (cat)', say: 'cat', manner: 'vowel', voiced: true, jaw: 0.9, lips: 'spread',
    tongue: { tip: [92, 208], blade: [120, 204], front: [158, 198], mid: [205, 200], back: [242, 214], root: [274, 236] },
    contact: null,
    where: 'Og\'iz keng ochiladi, til pastda va oldinda yotadi.',
    how: 'Havo erkin o\'tadi, lablar yoyiq. Jarangli unli.',
    uz: 'O\'zbekcha «a» va «e» oralig\'ida.',
    mistake: '«e» (bed) yoki oddiy «a» deb aytish.',
    words: [{ t: 'cat', uz: 'mushuk', say: 'cat' }, { t: 'man', uz: 'erkak', say: 'man' }, { t: 'black', uz: 'qora', say: 'black' }] });

  // ---------------- RUS ----------------
  add({ id: 'ru-y', lang: 'ru', sym: 'ы', ipa: 'ɨ', name: 'Ы', say: 'ы', manner: 'vowel', voiced: true, jaw: 0.2, lips: 'spread',
    tongue: { tip: [98, 206], blade: [124, 198], front: [160, 172], mid: [200, 128], back: [238, 128], root: [268, 182] },
    contact: null,
    where: 'Til orqaga tortiladi, o\'rtasi tanglay tomon ko\'tariladi. Til uchi pastki tishlar orqasida.',
    how: 'Lablar cho\'zilmaydi va dumaloq emas. Havo erkin o\'tadi. Jarangli unli.',
    uz: 'O\'zbek adabiy tilida yo\'q. «i» ni aytib turib, tilni orqaga tortib ko\'ring.',
    mistake: '«i» deb aytish. «ы» da til orqaga tortilgan.',
    words: [{ t: 'мы', uz: 'biz', say: 'мы' }, { t: 'сын', uz: 'o\'g\'il', say: 'сын' }, { t: 'быть', uz: 'bo\'lmoq', say: 'быть' }] });

  add({ id: 'ru-sh', lang: 'ru', sym: 'ш', ipa: 'ʂ', name: 'Ш', say: 'ш', manner: 'fricative', voiced: false, jaw: 0.2, lips: 'round', lipAmt: 0.5,
    tongue: { tip: [126, 114], blade: [146, 150], front: [172, 176], mid: [205, 186], back: [242, 172], root: [272, 210] },
    contact: [128, 104],
    where: 'Til uchi tanglayning oldingi qismiga ko\'tariladi, til o\'rtasi qoshiqdek cho\'kadi.',
    how: 'Havo tor oraliqdan o\'tadi. Jarangsiz. Lablar biroz oldinga.',
    uz: 'O\'zbekcha «sh» ga yaqin, lekin «qalinroq»: til biroz orqaga tortilgan.',
    mistake: 'Juda yumshoq «sh» (щ ga yaqin) deb aytish.',
    words: [{ t: 'шапка', uz: 'qalpoq', say: 'шапка' }, { t: 'школа', uz: 'maktab', say: 'школа' }, { t: 'хорошо', uz: 'yaxshi', say: 'хорошо' }] });

  add({ id: 'ru-zh', lang: 'ru', sym: 'ж', ipa: 'ʐ', name: 'Ж', say: 'ж', manner: 'fricative', voiced: true, jaw: 0.2, lips: 'round', lipAmt: 0.5,
    tongue: { tip: [126, 114], blade: [146, 150], front: [172, 176], mid: [205, 186], back: [242, 172], root: [272, 210] },
    contact: [128, 104],
    where: 'ш bilan bir xil joy va til holati.',
    how: 'ш ning jarangli varianti: ovoz paychalari tebranadi.',
    uz: 'O\'zbekcha «j» (jon) kabi portlab emas, davomiy «zh» (ingliz «measure» dagi tovush).',
    mistake: 'O\'zbekcha «j» (dj) kabi portlatib aytish.',
    words: [{ t: 'жена', uz: 'xotin', say: 'жена' }, { t: 'жизнь', uz: 'hayot', say: 'жизнь' }, { t: 'журнал', uz: 'jurnal', say: 'журнал' }] });

  add({ id: 'ru-shch', lang: 'ru', sym: 'щ', ipa: 'ɕː', name: 'Щ', say: 'щ', manner: 'fricative', voiced: false, jaw: 0.2, lips: 'round', lipAmt: 0.2,
    tongue: { tip: [100, 194], blade: [126, 126], front: [152, 108], mid: [196, 142], back: [240, 174], root: [272, 212] },
    contact: [150, 98],
    where: 'Til o\'rtasi qattiq tanglay tomon ko\'tariladi, til uchi pastda.',
    how: 'Uzun, yumshoq shitirlash. Jarangsiz.',
    uz: '«sh» + «ch» ning yumshoq, cho\'zilgan aralashmasi: «shsh».',
    mistake: 'Qattiq «sh» (ш) deb aytish.',
    words: [{ t: 'щётка', uz: 'cho\'tka', say: 'щётка' }, { t: 'ещё', uz: 'yana', say: 'ещё' }, { t: 'борщ', uz: 'borsh', say: 'борщ' }] });

  add({ id: 'ru-ts', lang: 'ru', sym: 'ц', ipa: 'ts', name: 'Ц', say: 'ц', manner: 'affricate', voiced: false, jaw: 0.15,
    tongue: { tip: [98, 128], blade: [116, 124], front: [152, 168], mid: [200, 174], back: [240, 182], root: [272, 216] },
    tongue2: { tip: [100, 136], blade: [118, 132], front: [152, 168], mid: [200, 174], back: [240, 182], root: [272, 216] },
    contact: [100, 114],
    where: 'Til uchi va tig\'i tish orqasidagi do\'nglikka tegadi.',
    how: 'Avval «t» kabi to\'siq, darhol «s» ga o\'tib ishqalanish. Jarangsiz.',
    uz: '«t» + «s» ni bir tovushday tez qo\'shib aytish. O\'zbek yozuvida alohida harfi yo\'q (sirk, sement kabi so\'zlarda «s» yoziladi), rus tilida esa «ts» deb aytiladi.',
    mistake: '«s» yoki «ch» deb aytish.',
    words: [{ t: 'цветок', uz: 'gul', say: 'цветок' }, { t: 'улица', uz: 'ko\'cha', say: 'улица' }, { t: 'отец', uz: 'ota', say: 'отец' }] });

  add({ id: 'ru-r', lang: 'ru', sym: 'р', ipa: 'r', name: 'Р', say: 'р', manner: 'trill', voiced: true, jaw: 0.2,
    tongue: T.trill, contact: [102, 113],
    where: 'Til uchi tish orqasidagi do\'nglikka tez-tez uriladi.',
    how: 'Til uchi havo oqimida titraydi. Jarangli.',
    uz: 'O\'zbekcha «r» bilan bir xil.',
    mistake: 'Titratmasdan, yumshoq «r» aytish.',
    words: [{ t: 'рыба', uz: 'baliq', say: 'рыба' }, { t: 'рука', uz: 'qo\'l', say: 'рука' }, { t: 'работа', uz: 'ish', say: 'работа' }] });

  add({ id: 'ru-l', lang: 'ru', sym: 'л', ipa: 'ɫ', name: 'Л (qattiq)', say: 'л', manner: 'lateral', voiced: true, jaw: 0.2,
    tongue: { tip: [102, 120], blade: [126, 152], front: [156, 180], mid: [196, 184], back: [236, 128], root: [268, 188] },
    contact: [104, 113], contact2: [240, 104],
    where: 'Til uchi tish orqasidagi do\'nglikka tegadi, shu bilan birga til orqasi ko\'tariladi.',
    how: 'Havo til yon tomonlaridan o\'tadi. Jarangli. Til orqasi ko\'tarilgani uchun tovush «qalin».',
    uz: 'O\'zbekcha «l» (lola, bola) ga yaqin, «a», «o», «u», «ы» dan oldin.',
    mistake: 'Yumshoq «l» aytish.',
    words: [{ t: 'лампа', uz: 'chiroq', say: 'лампа' }, { t: 'стол', uz: 'stol', say: 'стол' }, { t: 'мало', uz: 'oz', say: 'мало' }] });

  add({ id: 'ru-lsoft', lang: 'ru', sym: 'ль', ipa: 'lʲ', name: 'ЛЬ (yumshoq)', say: 'ль', manner: 'lateral', voiced: true, jaw: 0.2, lips: 'spread',
    tongue: { tip: [102, 120], blade: [124, 118], front: [150, 112], mid: [194, 132], back: [238, 176], root: [270, 214] },
    contact: [104, 113], contact2: [150, 100],
    where: 'Til uchi do\'nglikka tegadi va til o\'rtasi qattiq tanglay tomon ko\'tariladi.',
    how: 'Havo yon tomonlardan o\'tadi. Jarangli. Til o\'rtasining ko\'tarilishi «yumshoqlik» beradi.',
    uz: '«l» ga «y» ni qo\'shgandek: «lye», «lyu» dagi kabi.',
    mistake: 'Qattiq «л» aytish: «лето» (yoz) ni «лато» demang.',
    words: [{ t: 'лето', uz: 'yoz', say: 'лето' }, { t: 'любовь', uz: 'sevgi', say: 'любовь' }, { t: 'лёд', uz: 'muz', say: 'лёд' }] });

  window.ARTIC = S;
})();
