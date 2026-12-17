window.CURRICULUM.ar.lessons.push(
  {
    id: `ar7`, title: `Olmoshlar va «bu»`, level: `A2`,
    intro: `Arab tilida hozirgi zamonda «bo'lmoq» fe'li ishlatilmaydi: «أَنَا طَالِبٌ» — «Men talabaman» (so'zma-so'z: men talaba). Olmoshlar jins va songa qarab farqlanadi: «sen» erkakka — أَنْتَ, ayolga — أَنْتِ. «Bu»: erkak uchun هَذَا, ayol uchun هَذِهِ.`,
    items: [
      { t: `أَنَا`, uz: `men`, say: `أَنَا` },
      { t: `أَنْتَ`, uz: `sen (erkak)`, say: `أَنْتَ` },
      { t: `أَنْتِ`, uz: `sen (ayol)`, say: `أَنْتِ` },
      { t: `هُوَ`, uz: `u (erkak)`, say: `هُوَ` },
      { t: `هِيَ`, uz: `u (ayol)`, say: `هِيَ` },
      { t: `نَحْنُ`, uz: `biz`, say: `نَحْنُ` },
      { t: `أَنْتُمْ`, uz: `sizlar (erkaklar)`, say: `أَنْتُمْ` },
      { t: `هُمْ`, uz: `ular (erkaklar)`, say: `هُمْ` },
      { t: `أَنَا طَالِبٌ.`, uz: `Men talabaman (erkak).`, say: `أَنَا طَالِبٌ.` },
      { t: `أَنَا طَالِبَةٌ.`, uz: `Men talabaman (ayol).`, say: `أَنَا طَالِبَةٌ.` },
      { t: `هَذَا كِتَابٌ.`, uz: `Bu kitob.`, say: `هَذَا كِتَابٌ.` },
      { t: `هَذِهِ مَدْرَسَةٌ.`, uz: `Bu maktab.`, say: `هَذِهِ مَدْرَسَةٌ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«هِيَ» nima degani?`, options: [`u (ayol)`, `u (erkak)`, `biz`], answer: `u (ayol)`, why: `هِيَ — u (ayol), هُوَ — u (erkak).` },
      { type: `choice`, prompt: `«Bu kitob» qaysi?`, options: [`هَذَا كِتَابٌ`, `هَذِهِ كِتَابٌ`, `أَنَا كِتَابٌ`], answer: `هَذَا كِتَابٌ`, why: `Kitob (كِتَاب) erkak jinsda, shuning uchun هَذَا.` },
      { type: `listen`, prompt: `Eshiting: qaysi olmosh?`, say: `نَحْنُ`, options: [`أَنَا`, `نَحْنُ`, `هُمْ`], answer: `نَحْنُ`, why: `«Nahnu» — biz.` },
      { type: `build`, prompt: `«Men talabaman (erkak).» gapini tuzing`, tiles: [`أَنَا`, `طَالِبٌ`], answer: `أَنَا طَالِبٌ`, join: ` ` },
      { type: `choice`, prompt: `Arab tilida «Men talabaman» da «bo'lmoq» fe'li:`, options: [`ishlatiladi`, `ishlatilmaydi`, `faqat savolda`], answer: `ishlatilmaydi`, why: `أَنَا طَالِبٌ — fe'lsiz, xuddi o'zbekchadagi kabi.` }
    ],
    test: [
      { q: `«أَنْتِ» kimga aytiladi?`, options: [`erkakka`, `ayolga`, `ko'pchilikka`], a: 1 },
      { q: `«نَحْنُ» nima degani?`, options: [`men`, `biz`, `ular`], a: 1 },
      { q: `«هَذِهِ» nimaga ishlatiladi?`, options: [`erkak jinsdagi narsaga`, `ayol jinsdagi narsaga`, `fe'lga`], a: 1 },
      { q: `«أَنَا» nima degani?`, options: [`men`, `sen`, `u`], a: 0 }
    ]
  },
  {
    id: `ar8`, title: `Jins, ko'plik va aniqlik artikli`, level: `A2`,
    intro: `Ayol jinsi ko'pincha ة (ta marbuta) bilan tugaydi: طَالِبٌ → طَالِبَةٌ. Ko'plik uch xil: erkaklar ـُونَ (مُعَلِّمُونَ), ayollar ـَاتٌ (مُعَلِّمَاتٌ) va «singan» ko'plik — ichki shakli o'zgaradi: كِتَابٌ → كُتُبٌ, بَيْتٌ → بُيُوتٌ, وَلَدٌ → أَوْلَادٌ (yodlash kerak). Aniqlik artikli الـ: كِتَابٌ → الْكِتَابُ. «Quyosh» harflari oldida «l» o'qilmaydi: الشَّمْسُ — «ash-shams».`,
    items: [
      { t: `طَالِبٌ — طَالِبَةٌ`, uz: `talaba (erkak) — talaba (ayol)`, say: `طَالِبٌ، طَالِبَةٌ` },
      { t: `مُعَلِّمٌ — مُعَلِّمُونَ`, uz: `o'qituvchi — o'qituvchilar (erkak)`, say: `مُعَلِّمٌ، مُعَلِّمُونَ` },
      { t: `مُعَلِّمَةٌ — مُعَلِّمَاتٌ`, uz: `o'qituvchi (ayol) — o'qituvchilar (ayol)`, say: `مُعَلِّمَةٌ، مُعَلِّمَاتٌ` },
      { t: `كِتَابٌ — كُتُبٌ`, uz: `kitob — kitoblar`, say: `كِتَابٌ، كُتُبٌ` },
      { t: `بَيْتٌ — بُيُوتٌ`, uz: `uy — uylar`, say: `بَيْتٌ، بُيُوتٌ` },
      { t: `وَلَدٌ — أَوْلَادٌ`, uz: `o'g'il bola — bolalar`, say: `وَلَدٌ، أَوْلَادٌ` },
      { t: `الْكِتَابُ`, uz: `(shu) kitob — aniq shakl`, say: `الْكِتَابُ` },
      { t: `الشَّمْسُ`, uz: `quyosh (ش — «quyosh harfi», l o'qilmaydi)`, say: `الشَّمْسُ` },
      { t: `الْقَمَرُ`, uz: `oy (ق — «oy harfi», l o'qiladi)`, say: `الْقَمَرُ` }
    ],
    exercises: [
      { type: `choice`, prompt: `«كُتُبٌ» — bu nimaning ko'pligi?`, options: [`kitob`, `uy`, `bola`], answer: `kitob`, why: `كِتَابٌ → كُتُبٌ (singan ko'plik).` },
      { type: `choice`, prompt: `Ayol jinsini ko'rsatadigan belgi:`, options: [`ة`, `ل`, `ن`], answer: `ة`, why: `Ta marbuta (ة) odatda ayol jinsini bildiradi.` },
      { type: `listen`, prompt: `Eshiting: qaysi so'z?`, say: `بُيُوتٌ`, options: [`بَيْتٌ`, `بُيُوتٌ`, `بَابٌ`], answer: `بُيُوتٌ`, why: `«Buyut» — uylar.` },
      { type: `choice`, prompt: `«الشَّمْسُ» da «ل» (l):`, options: [`o'qiladi`, `o'qilmaydi, ش ikkilanadi`, `o'qilmaydi, ا ikkilanadi`], answer: `o'qilmaydi, ش ikkilanadi`, why: `«ash-shams» — quyosh harfi oldida «l» assimilyatsiya bo'ladi.` },
      { type: `build`, prompt: `«Aniq kitob» (الكتاب) so'zini yig'ing`, tiles: [`ال`, `كتاب`], answer: `الكتاب`, join: `` }
    ],
    test: [
      { q: `«مُعَلِّمَةٌ» nima degani?`, options: [`o'qituvchi (ayol)`, `talaba (erkak)`, `kitoblar`], a: 0 },
      { q: `«بُيُوتٌ» ning birligi:`, options: [`بَيْتٌ`, `كِتَابٌ`, `وَلَدٌ`], a: 0 },
      { q: `Aniqlik artikli qaysi?`, options: [`ال`, `في`, `من`], a: 0 },
      { q: `Erkak sog'lom ko'plik qo'shimchasi:`, options: [`ـُونَ`, `ـَاتٌ`, `ـَةٌ`], a: 0 }
    ]
  },
  {
    id: `ar9`, title: `Ismiy gap va sifat moslashuvi`, level: `A2`,
    intro: `Ismiy gap ot bilan boshlanadi: الْبَيْتُ كَبِيرٌ — «Uy katta». Sifat otdan keyin keladi va jinsi hamda aniqligi bo'yicha moslashadi: بَيْتٌ كَبِيرٌ (katta uy — noaniq), الْبَيْتُ الْكَبِيرُ (o'sha katta uy — aniq); ayol jinsi: مَدِينَةٌ جَمِيلَةٌ (go'zal shahar). «Menda bor» — عِنْدِي: عِنْدِي كِتَابٌ.`,
    items: [
      { t: `الْبَيْتُ كَبِيرٌ.`, uz: `Uy katta.`, say: `الْبَيْتُ كَبِيرٌ.` },
      { t: `الْمَدِينَةُ جَمِيلَةٌ.`, uz: `Shahar go'zal.`, say: `الْمَدِينَةُ جَمِيلَةٌ.` },
      { t: `بَيْتٌ كَبِيرٌ`, uz: `katta uy (noaniq)`, say: `بَيْتٌ كَبِيرٌ` },
      { t: `الْبَيْتُ الْكَبِيرُ`, uz: `o'sha katta uy (aniq)`, say: `الْبَيْتُ الْكَبِيرُ` },
      { t: `مَدِينَةٌ جَمِيلَةٌ`, uz: `go'zal shahar`, say: `مَدِينَةٌ جَمِيلَةٌ` },
      { t: `الطَّالِبُ جَدِيدٌ.`, uz: `Talaba yangi.`, say: `الطَّالِبُ جَدِيدٌ.` },
      { t: `عِنْدِي كِتَابٌ.`, uz: `Menda kitob bor.`, say: `عِنْدِي كِتَابٌ.` },
      { t: `عِنْدَكَ سَيَّارَةٌ.`, uz: `Senda (erkak) mashina bor.`, say: `عِنْدَكَ سَيَّارَةٌ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«Uy katta.» qaysi?`, options: [`الْبَيْتُ كَبِيرٌ`, `كَبِيرٌ الْبَيْتُ هُوَ`, `بَيْتٌ كَبِيرَةٌ`], answer: `الْبَيْتُ كَبِيرٌ`, why: `Ismiy gap: ot + xabar, fe'l kerak emas.` },
      { type: `choice`, prompt: `Sifat otdan:`, options: [`oldin keladi`, `keyin keladi`, `ikkalasi ham`], answer: `keyin keladi`, why: `Arab tilida sifat otdan keyin keladi va unga moslashadi.` },
      { type: `listen`, prompt: `Eshiting: qaysi ibora?`, say: `مَدِينَةٌ جَمِيلَةٌ`, options: [`مَدِينَةٌ جَمِيلَةٌ`, `بَيْتٌ كَبِيرٌ`, `كِتَابٌ جَدِيدٌ`], answer: `مَدِينَةٌ جَمِيلَةٌ`, why: `«Madinatun jamilatun» — go'zal shahar.` },
      { type: `build`, prompt: `«Menda kitob bor.» gapini tuzing`, tiles: [`عِنْدِي`, `كِتَابٌ`], answer: `عِنْدِي كِتَابٌ`, join: ` ` },
      { type: `choice`, prompt: `«مَدِينَةٌ» ayol jinsida, shuning uchun sifat:`, options: [`جَمِيلٌ`, `جَمِيلَةٌ`, `جَمِيلُونَ`], answer: `جَمِيلَةٌ`, why: `Sifat ayol jinsiga moslashadi: ـَةٌ qo'shiladi.` }
    ],
    test: [
      { q: `«عِنْدِي» nima degani?`, options: [`menda bor`, `men bordim`, `men yaxshiman`], a: 0 },
      { q: `«الْبَيْتُ الْكَبِيرُ» — bu:`, options: [`aniq ibora`, `noaniq ibora`, `gap`], a: 0 },
      { q: `«جَمِيلَةٌ» qanday jins?`, options: [`erkak`, `ayol`, `ko'plik`], a: 1 },
      { q: `Ismiy gap nima bilan boshlanadi?`, options: [`fe'l`, `ot`, `predlog`], a: 1 }
    ]
  },
  {
    id: `ar10`, title: `Sonlar 1–10 va yosh`, level: `A2`,
    intro: `Sonlar 1–10: وَاحِد، اِثْنَان، ثَلَاثَة، أَرْبَعَة، خَمْسَة، سِتَّة، سَبْعَة، ثَمَانِيَة، تِسْعَة، عَشَرَة. Arab raqamlari: ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠. Muhim qoida: 3 dan 10 gacha son sanalayotgan otning jinsiga teskari bo'ladi va ot ko'plikda keladi: ثَلَاثَةُ كُتُبٍ (3 ta kitob).`,
    items: [
      { t: `١ — وَاحِدٌ`, uz: `bir`, say: `وَاحِدٌ` },
      { t: `٢ — اِثْنَانِ`, uz: `ikki`, say: `اِثْنَانِ` },
      { t: `٣ — ثَلَاثَةٌ`, uz: `uch`, say: `ثَلَاثَةٌ` },
      { t: `٤ — أَرْبَعَةٌ`, uz: `to'rt`, say: `أَرْبَعَةٌ` },
      { t: `٥ — خَمْسَةٌ`, uz: `besh`, say: `خَمْسَةٌ` },
      { t: `٦ — سِتَّةٌ`, uz: `olti`, say: `سِتَّةٌ` },
      { t: `٧ — سَبْعَةٌ`, uz: `yetti`, say: `سَبْعَةٌ` },
      { t: `٨ — ثَمَانِيَةٌ`, uz: `sakkiz`, say: `ثَمَانِيَةٌ` },
      { t: `٩ — تِسْعَةٌ`, uz: `to'qqiz`, say: `تِسْعَةٌ` },
      { t: `١٠ — عَشَرَةٌ`, uz: `o'n`, say: `عَشَرَةٌ` },
      { t: `عِنْدِي خَمْسَةُ كُتُبٍ.`, uz: `Menda beshta kitob bor.`, say: `عِنْدِي خَمْسَةُ كُتُبٍ.` },
      { t: `كَمْ عُمْرُكَ؟`, uz: `Yoshingiz nechada? (erkakka)`, say: `كَمْ عُمْرُكَ؟` }
    ],
    exercises: [
      { type: `choice`, prompt: `«خَمْسَةٌ» nechchi?`, options: [`٣`, `٥`, `٧`], answer: `٥`, why: `خَمْسَةٌ = 5 = ٥.` },
      { type: `listen`, prompt: `Eshiting: qaysi son?`, say: `سَبْعَةٌ`, options: [`سِتَّةٌ`, `سَبْعَةٌ`, `ثَمَانِيَةٌ`], answer: `سَبْعَةٌ`, why: `«Sab'a» — yetti.` },
      { type: `choice`, prompt: `«عَشَرَةٌ» nechchi?`, options: [`٨`, `٩`, `١٠`], answer: `١٠`, why: `عَشَرَةٌ = 10.` },
      { type: `choice`, prompt: `«ثَلَاثَةٌ» qaysi raqam?`, options: [`٣`, `٤`, `٢`], answer: `٣`, why: `ثَلَاثَةٌ = 3 = ٣.` },
      { type: `choice`, prompt: `«كَمْ عُمْرُكَ؟» nimani so'raydi?`, options: [`ismni`, `yoshni`, `manzilni`], answer: `yoshni`, why: `Kam 'umruka? — yoshingiz nechada?` }
    ],
    test: [
      { q: `«أَرْبَعَةٌ» nechchi?`, options: [`٤`, `٥`, `٦`], a: 0 },
      { q: `«تِسْعَةٌ» nechchi?`, options: [`٧`, `٨`, `٩`], a: 2 },
      { q: `٢ qanday o'qiladi?`, options: [`وَاحِدٌ`, `اِثْنَانِ`, `ثَلَاثَةٌ`], a: 1 },
      { q: `3–10 sonlari sanalayotgan otning jinsiga:`, options: [`mos`, `teskari`, `bog'liq emas`], a: 1 }
    ]
  },
  {
    id: `ar11`, title: `O'tgan zamon (الماضي)`, level: `A2`,
    intro: `O'tgan zamon fe'li oxiridagi qo'shimchalar bilan shaxsni bildiradi. «Yozmoq» — كَتَبَ: كَتَبْتُ (men yozdim), كَتَبْتَ (sen — erkak), كَتَبْتِ (sen — ayol), كَتَبَ (u — erkak), كَتَبَتْ (u — ayol), كَتَبْنَا (biz), كَتَبُوا (ular — erkak). Fe'l odatda egadan oldin keladi: ذَهَبَ الطَّالِبُ — «Talaba ketdi».`,
    items: [
      { t: `كَتَبْتُ`, uz: `men yozdim`, say: `كَتَبْتُ` },
      { t: `كَتَبْتَ`, uz: `sen (erkak) yozding`, say: `كَتَبْتَ` },
      { t: `كَتَبْتِ`, uz: `sen (ayol) yozding`, say: `كَتَبْتِ` },
      { t: `كَتَبَ`, uz: `u (erkak) yozdi`, say: `كَتَبَ` },
      { t: `كَتَبَتْ`, uz: `u (ayol) yozdi`, say: `كَتَبَتْ` },
      { t: `كَتَبْنَا`, uz: `biz yozdik`, say: `كَتَبْنَا` },
      { t: `كَتَبُوا`, uz: `ular (erkaklar) yozdi`, say: `كَتَبُوا` },
      { t: `ذَهَبْتُ إِلَى الْمَدْرَسَةِ.`, uz: `Men maktabga bordim.`, say: `ذَهَبْتُ إِلَى الْمَدْرَسَةِ.` },
      { t: `ذَهَبَ الطَّالِبُ.`, uz: `Talaba ketdi.`, say: `ذَهَبَ الطَّالِبُ.` },
      { t: `أَكَلْنَا الْخُبْزَ.`, uz: `Biz non yedik.`, say: `أَكَلْنَا الْخُبْزَ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«كَتَبْتُ» nima degani?`, options: [`men yozdim`, `sen yozding`, `u yozdi`], answer: `men yozdim`, why: `ـْتُ — «men» qo'shimchasi.` },
      { type: `choice`, prompt: `«u (ayol) yozdi» qaysi?`, options: [`كَتَبَ`, `كَتَبَتْ`, `كَتَبْنَا`], answer: `كَتَبَتْ`, why: `Ayol jinsida ـَتْ qo'shiladi.` },
      { type: `listen`, prompt: `Eshiting: qaysi shakl?`, say: `كَتَبْنَا`, options: [`كَتَبْتُ`, `كَتَبْنَا`, `كَتَبُوا`], answer: `كَتَبْنَا`, why: `«Katabna» — biz yozdik.` },
      { type: `build`, prompt: `«Men maktabga bordim.» gapini tuzing`, tiles: [`ذَهَبْتُ`, `إِلَى`, `الْمَدْرَسَةِ`], answer: `ذَهَبْتُ إِلَى الْمَدْرَسَةِ`, join: ` ` },
      { type: `choice`, prompt: `«أَكَلْنَا الْخُبْزَ» nima degani?`, options: [`Biz non yedik`, `Men non yedim`, `Ular non yedi`], answer: `Biz non yedik`, why: `ـْنَا — «biz» qo'shimchasi; الْخُبْزَ — non.` }
    ],
    test: [
      { q: `«ـُوا» qo'shimchasi kimni bildiradi?`, options: [`ular (erkak)`, `men`, `biz`], a: 0 },
      { q: `«ذَهَبَ» nima degani?`, options: [`u ketdi`, `u keldi`, `u yozdi`], a: 0 },
      { q: `«كَتَبْتِ» kimga aytiladi?`, options: [`erkakka`, `ayolga`, `ko'pchilikka`], a: 1 },
      { q: `Fe'l odatda egadan:`, options: [`oldin keladi`, `keyin keladi`, `ikkalasi ham`], a: 0 }
    ]
  }
);
