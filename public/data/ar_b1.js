window.CURRICULUM.ar.lessons.push(
  {
    id: `ar12`, title: `Hozirgi zamon fe'li (المضارع)`, level: `B1`,
    intro: `Hozirgi-kelasi zamon fe'li boshiga qo'shiladigan old qo'shimchalar bilan shaxsni ko'rsatadi: أ — men, ت — sen / u (ayol), ي — u (erkak) / ular, ن — biz. «Yozmoq» (ك-ت-ب): أَكْتُبُ (men yozaman), تَكْتُبُ (sen yozasan / u ayol yozadi), يَكْتُبُ (u yozadi), نَكْتُبُ (biz yozamiz). Ildiz harflari bir xil qoladi.`,
    items: [
      { t: `أَنَا أَكْتُبُ.`, uz: `Men yozaman.`, say: `أَنَا أَكْتُبُ.` },
      { t: `أَنْتَ تَكْتُبُ.`, uz: `Sen (erkak) yozasan.`, say: `أَنْتَ تَكْتُبُ.` },
      { t: `هُوَ يَدْرُسُ.`, uz: `U (erkak) o'qiydi (dars qiladi).`, say: `هُوَ يَدْرُسُ.` },
      { t: `هِيَ تَقْرَأُ.`, uz: `U (ayol) o'qiydi.`, say: `هِيَ تَقْرَأُ.` },
      { t: `نَحْنُ نَذْهَبُ إِلَى الْمَدْرَسَةِ.`, uz: `Biz maktabga boramiz.`, say: `نَحْنُ نَذْهَبُ إِلَى الْمَدْرَسَةِ.` },
      { t: `هُمْ يَلْعَبُونَ.`, uz: `Ular o'ynashadi.`, say: `هُمْ يَلْعَبُونَ.` },
      { t: `أَشْرَبُ الْقَهْوَةَ كُلَّ صَبَاحٍ.`, uz: `Men har tong qahva ichaman.`, say: `أَشْرَبُ الْقَهْوَةَ كُلَّ صَبَاحٍ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«أَكْتُبُ» da «أ» nimani bildiradi?`, options: [`men`, `sen`, `biz`], answer: `men`, why: `أ — birinchi shaxs, birlik (men).` },
      { type: `choice`, prompt: `«u (erkak) yozadi» qaysi?`, options: [`أَكْتُبُ`, `يَكْتُبُ`, `نَكْتُبُ`], answer: `يَكْتُبُ`, why: `ي — «u (erkak)» old qo'shimchasi.` },
      { type: `listen`, prompt: `Eshiting: qaysi fe'l?`, say: `نَذْهَبُ`, options: [`أَذْهَبُ`, `نَذْهَبُ`, `يَذْهَبُ`], answer: `نَذْهَبُ`, why: `«Nadhhabu» — biz boramiz.` },
      { type: `build`, prompt: `«Biz maktabga boramiz.» gapini tuzing`, tiles: [`نَحْنُ`, `نَذْهَبُ`, `إِلَى`, `الْمَدْرَسَةِ`], answer: `نَحْنُ نَذْهَبُ إِلَى الْمَدْرَسَةِ`, join: ` ` },
      { type: `choice`, prompt: `«تَقْرَأُ» kimga tegishli bo'lishi mumkin?`, options: [`sen (erkak) yoki u (ayol)`, `faqat men`, `faqat ular`], answer: `sen (erkak) yoki u (ayol)`, why: `ت — «sen» va «u (ayol)» uchun umumiy old qo'shimcha.` }
    ],
    test: [
      { q: `«ن» old qo'shimchasi:`, options: [`biz`, `men`, `u`], a: 0 },
      { q: `«يَدْرُسُ» nima degani?`, options: [`u o'qiydi`, `men o'qiyman`, `biz o'qiymiz`], a: 0 },
      { q: `«أَشْرَبُ» nima degani?`, options: [`men ichaman`, `u ichadi`, `ular ichadi`], a: 0 },
      { q: `Mudori fe'lda ildiz harflari:`, options: [`bir xil qoladi`, `o'zgaradi`, `tushib qoladi`], a: 0 }
    ]
  },
  {
    id: `ar13`, title: `Idofa va qo'shimcha egalik olmoshlari`, level: `B1`,
    intro: `Idofa — ikki otning birikishi (egalik): birinchi ot aniqlik artiklisiz, ikkinchi ot aniq va kasra bilan: كِتَابُ الطَّالِبِ — «talabaning kitobi». Egalik olmoshlari otga qo'shiladi: كِتَابِي (mening kitobim), كِتَابُكَ (sening — erkak), كِتَابُكِ (sening — ayol), كِتَابُهُ (uning — erkak), كِتَابُهَا (uning — ayol), كِتَابُنَا (bizning).`,
    items: [
      { t: `كِتَابُ الطَّالِبِ`, uz: `talabaning kitobi`, say: `كِتَابُ الطَّالِبِ` },
      { t: `بَيْتُ الْمُعَلِّمِ`, uz: `o'qituvchining uyi`, say: `بَيْتُ الْمُعَلِّمِ` },
      { t: `مَدْرَسَةُ الْبِنْتِ`, uz: `qizning maktabi`, say: `مَدْرَسَةُ الْبِنْتِ` },
      { t: `كِتَابِي`, uz: `mening kitobim`, say: `كِتَابِي` },
      { t: `كِتَابُكَ`, uz: `sening kitobing (erkak)`, say: `كِتَابُكَ` },
      { t: `كِتَابُهُ`, uz: `uning kitobi (erkak)`, say: `كِتَابُهُ` },
      { t: `كِتَابُهَا`, uz: `uning kitobi (ayol)`, say: `كِتَابُهَا` },
      { t: `كِتَابُنَا`, uz: `bizning kitobimiz`, say: `كِتَابُنَا` },
      { t: `هَذَا بَيْتُ أَبِي.`, uz: `Bu otamning uyi.`, say: `هَذَا بَيْتُ أَبِي.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«كِتَابُهَا» nima degani?`, options: [`uning (ayol) kitobi`, `uning (erkak) kitobi`, `mening kitobim`], answer: `uning (ayol) kitobi`, why: `ـهَا — «uning (ayol)».` },
      { type: `choice`, prompt: `«Bizning kitobimiz» qaysi?`, options: [`كِتَابُنَا`, `كِتَابِي`, `كِتَابُهُ`], answer: `كِتَابُنَا`, why: `ـنَا — «bizning».` },
      { type: `listen`, prompt: `Eshiting: qaysi ibora?`, say: `بَيْتُ الْمُعَلِّمِ`, options: [`بَيْتُ الْمُعَلِّمِ`, `كِتَابُ الطَّالِبِ`, `مَدْرَسَةُ الْبِنْتِ`], answer: `بَيْتُ الْمُعَلِّمِ`, why: `«Baytu-l-mu'allim» — o'qituvchining uyi.` },
      { type: `choice`, prompt: `Idofada birinchi ot:`, options: [`artiklsiz`, `ال bilan`, `ikkala holat ham`], answer: `artiklsiz`, why: `Birinchi ot (mudof) hech qachon ال olmaydi.` },
      { type: `build`, prompt: `«Bu otamning uyi.» gapini tuzing`, tiles: [`هَذَا`, `بَيْتُ`, `أَبِي`], answer: `هَذَا بَيْتُ أَبِي`, join: ` ` }
    ],
    test: [
      { q: `«كِتَابِي» nima degani?`, options: [`mening kitobim`, `sening kitobing`, `uning kitobi`], a: 0 },
      { q: `Ikkinchi ot idofada qaysi holatda?`, options: [`aniq, kasra bilan`, `noaniq`, `ko'plik`], a: 0 },
      { q: `«كِتَابُكِ» kimga aytiladi?`, options: [`ayolga`, `erkakka`, `ko'pchilikka`], a: 0 },
      { q: `«ـهُ» qo'shimchasi:`, options: [`uning (erkak)`, `bizning`, `mening`], a: 0 }
    ]
  },
  {
    id: `ar14`, title: `Predloglar (حروف الجر)`, level: `B1`,
    intro: `Predloglar: فِي (…da), عَلَى (…ustida), مِنْ (…dan), إِلَى (…ga), مَعَ (…bilan), عَنْ (…haqida), بِ (…bilan, orqali), لِ (…uchun, …ga tegishli). Predlogdan keyingi ot kasra (ـِ) oladi: فِي الْبَيْتِ, عَلَى الطَّاوِلَةِ, مِنَ الْمَدْرَسَةِ. «ل» olmosh bilan: لِي (menga), لَكَ (senga).`,
    items: [
      { t: `فِي الْبَيْتِ`, uz: `uyda`, say: `فِي الْبَيْتِ` },
      { t: `عَلَى الطَّاوِلَةِ`, uz: `stol ustida`, say: `عَلَى الطَّاوِلَةِ` },
      { t: `مِنَ الْمَدْرَسَةِ`, uz: `maktabdan`, say: `مِنَ الْمَدْرَسَةِ` },
      { t: `إِلَى السُّوقِ`, uz: `bozorga`, say: `إِلَى السُّوقِ` },
      { t: `مَعَ صَدِيقِي`, uz: `do'stim bilan`, say: `مَعَ صَدِيقِي` },
      { t: `الْكِتَابُ عَلَى الطَّاوِلَةِ.`, uz: `Kitob stol ustida.`, say: `الْكِتَابُ عَلَى الطَّاوِلَةِ.` },
      { t: `أَنَا مِنْ أُوزْبِكِسْتَانَ.`, uz: `Men O'zbekistondanman.`, say: `أَنَا مِنْ أُوزْبِكِسْتَانَ.` },
      { t: `ذَهَبْتُ إِلَى السُّوقِ مَعَ أُمِّي.`, uz: `Men onam bilan bozorga bordim.`, say: `ذَهَبْتُ إِلَى السُّوقِ مَعَ أُمِّي.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«عَلَى» nima degani?`, options: [`ustida`, `ichida`, `dan`], answer: `ustida`, why: `عَلَى — ustida.` },
      { type: `choice`, prompt: `«…ga (yo'nalish)» qaysi predlog?`, options: [`مِنْ`, `إِلَى`, `فِي`], answer: `إِلَى`, why: `إِلَى — …ga, yo'nalish.` },
      { type: `listen`, prompt: `Eshiting: qaysi ibora?`, say: `مَعَ صَدِيقِي`, options: [`مَعَ صَدِيقِي`, `مِنْ صَدِيقِي`, `فِي صَدِيقِي`], answer: `مَعَ صَدِيقِي`, why: `«Ma'a sadiqi» — do'stim bilan.` },
      { type: `build`, prompt: `«Kitob stol ustida.» gapini tuzing`, tiles: [`الْكِتَابُ`, `عَلَى`, `الطَّاوِلَةِ`], answer: `الْكِتَابُ عَلَى الطَّاوِلَةِ`, join: ` ` },
      { type: `choice`, prompt: `Predlogdan keyin ot qaysi harakat oladi?`, options: [`kasra`, `damma`, `fatha`], answer: `kasra`, why: `Predloglardan keyin ot kasra (majrur) holatida bo'ladi.` }
    ],
    test: [
      { q: `«مِنْ» nima degani?`, options: [`…dan`, `…ga`, `…da`], a: 0 },
      { q: `«فِي الْبَيْتِ» nima degani?`, options: [`uyda`, `uyga`, `uydan`], a: 0 },
      { q: `«لِي» nima degani?`, options: [`menga`, `senga`, `unga`], a: 0 },
      { q: `«مَعَ» nima degani?`, options: [`…bilan`, `…siz`, `…uchun`], a: 0 }
    ]
  },
  {
    id: `ar15`, title: `Inkor: لا، ما، لم، لن، ليس`, level: `B1`,
    intro: `Arab tilida inkor zamonga qarab farqlanadi. لَيْسَ — ismiy gapni inkor qiladi: لَيْسَ الْكِتَابُ كَبِيرًا. لَا + hozirgi zamon: لَا أَعْرِفُ (bilmayman). لَمْ + qisqargan (majzum) fe'l — o'tgan zamon: لَمْ أَذْهَبْ (bormadim). لَنْ + nasb fe'li — kelasi zamon: لَنْ أَذْهَبَ (bormayman, aniq inkor). مَا + o'tgan zamon: مَا ذَهَبْتُ.`,
    items: [
      { t: `لَيْسَ الْكِتَابُ كَبِيرًا.`, uz: `Kitob katta emas.`, say: `لَيْسَ الْكِتَابُ كَبِيرًا.` },
      { t: `لَا أَعْرِفُ.`, uz: `Men bilmayman.`, say: `لَا أَعْرِفُ.` },
      { t: `لَا أَشْرَبُ الْقَهْوَةَ.`, uz: `Men qahva ichmayman.`, say: `لَا أَشْرَبُ الْقَهْوَةَ.` },
      { t: `لَمْ أَذْهَبْ إِلَى الْمَدْرَسَةِ.`, uz: `Men maktabga bormadim.`, say: `لَمْ أَذْهَبْ إِلَى الْمَدْرَسَةِ.` },
      { t: `لَنْ أَذْهَبَ غَدًا.`, uz: `Men ertaga bormayman.`, say: `لَنْ أَذْهَبَ غَدًا.` },
      { t: `مَا ذَهَبْتُ.`, uz: `Men bormadim. (ما + o'tgan)`, say: `مَا ذَهَبْتُ.` },
      { t: `لَيْسَ عِنْدِي وَقْتٌ.`, uz: `Mening vaqtim yo'q.`, say: `لَيْسَ عِنْدِي وَقْتٌ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `O'tgan zamonni inkor qilish uchun:`, options: [`لَمْ`, `لَنْ`, `لَا`], answer: `لَمْ`, why: `لَمْ + majzum fe'l — o'tgan zamon inkori.` },
      { type: `choice`, prompt: `Kelasi zamonni qat'iy inkor qiluvchi:`, options: [`لَمْ`, `لَنْ`, `لَيْسَ`], answer: `لَنْ`, why: `لَنْ + nasb fe'li — kelasi zamon inkori.` },
      { type: `choice`, prompt: `Ismiy gapni inkor qiluvchi:`, options: [`لَيْسَ`, `لَمْ`, `لَنْ`], answer: `لَيْسَ`, why: `لَيْسَ — «emas», ismiy gapni inkor qiladi.` },
      { type: `listen`, prompt: `Eshiting: qaysi gap?`, say: `لَنْ أَذْهَبَ غَدًا`, options: [`لَنْ أَذْهَبَ غَدًا`, `لَمْ أَذْهَبْ أَمْسِ`, `لَا أَذْهَبُ`], answer: `لَنْ أَذْهَبَ غَدًا`, why: `«Lan adhhaba ghadan» — ertaga bormayman.` },
      { type: `build`, prompt: `«Men bilmayman.» gapini tuzing`, tiles: [`لَا`, `أَعْرِفُ`], answer: `لَا أَعْرِفُ`, join: ` ` }
    ],
    test: [
      { q: `«لَمْ أَذْهَبْ» nima degani?`, options: [`bormadim`, `bormayman`, `bormayapman`], a: 0 },
      { q: `«لَنْ» qaysi zamonni inkor qiladi?`, options: [`kelasi`, `o'tgan`, `hozirgi`], a: 0 },
      { q: `«لَيْسَ» nima degani?`, options: [`emas`, `bor`, `edi`], a: 0 },
      { q: `«لَا أَعْرِفُ» nima degani?`, options: [`bilmayman`, `bilaman`, `bilardim`], a: 0 }
    ]
  },
  {
    id: `ar16`, title: `Kelasi zamon va buyruq mayli`, level: `B1`,
    intro: `Kelasi zamon: mudori fe'l oldiga سَـ (yaqin kelajak) yoki سَوْفَ (uzoqroq kelajak) qo'yiladi: سَأَذْهَبُ غَدًا (ertaga boraman), سَوْفَ يَكْتُبُ (u yozadi). Buyruq mayli (الأمر) mudoridan yasaladi: تَكْتُبُ → اُكْتُبْ (yoz!), تَقْرَأُ → اِقْرَأْ (o'qi!), تَذْهَبُ → اِذْهَبْ (bor!). Ayolga: اُكْتُبِي. Inkor buyruq: لَا + majzum: لَا تَذْهَبْ (bormang).`,
    items: [
      { t: `سَأَذْهَبُ غَدًا.`, uz: `Men ertaga boraman.`, say: `سَأَذْهَبُ غَدًا.` },
      { t: `سَوْفَ يَكْتُبُ الرِّسَالَةَ.`, uz: `U xatni yozadi.`, say: `سَوْفَ يَكْتُبُ الرِّسَالَةَ.` },
      { t: `سَنَدْرُسُ الْعَرَبِيَّةَ.`, uz: `Biz arab tilini o'rganamiz.`, say: `سَنَدْرُسُ الْعَرَبِيَّةَ.` },
      { t: `اُكْتُبْ!`, uz: `Yoz! (erkakka)`, say: `اُكْتُبْ!` },
      { t: `اِقْرَأْ!`, uz: `O'qi! (erkakka)`, say: `اِقْرَأْ!` },
      { t: `اِذْهَبْ!`, uz: `Bor! (erkakka)`, say: `اِذْهَبْ!` },
      { t: `اُكْتُبِي!`, uz: `Yoz! (ayolga)`, say: `اُكْتُبِي!` },
      { t: `لَا تَذْهَبْ!`, uz: `Bormang! (erkakka)`, say: `لَا تَذْهَبْ!` }
    ],
    exercises: [
      { type: `choice`, prompt: `«سَأَذْهَبُ» da «سَـ» nimani bildiradi?`, options: [`kelasi zamon`, `o'tgan zamon`, `inkor`], answer: `kelasi zamon`, why: `سَـ — yaqin kelajak qo'shimchasi.` },
      { type: `choice`, prompt: `«اِقْرَأْ» nima degani?`, options: [`o'qi!`, `yoz!`, `bor!`], answer: `o'qi!`, why: `اِقْرَأْ — o'qi (buyruq).` },
      { type: `listen`, prompt: `Eshiting: qaysi buyruq?`, say: `اِذْهَبْ`, options: [`اِذْهَبْ`, `اُكْتُبْ`, `اِقْرَأْ`], answer: `اِذْهَبْ`, why: `«Idhhab» — bor!` },
      { type: `choice`, prompt: `Ayolga «yoz!» deyish uchun:`, options: [`اُكْتُبْ`, `اُكْتُبِي`, `اُكْتُبُوا`], answer: `اُكْتُبِي`, why: `Ayolga murojaatda ـِي qo'shiladi.` },
      { type: `build`, prompt: `«Men ertaga boraman.» gapini tuzing`, tiles: [`سَأَذْهَبُ`, `غَدًا`], answer: `سَأَذْهَبُ غَدًا`, join: ` ` }
    ],
    test: [
      { q: `«سَوْفَ» nimani bildiradi?`, options: [`kelasi zamon`, `inkor`, `savol`], a: 0 },
      { q: `«لَا تَذْهَبْ» nima degani?`, options: [`bormang`, `boring`, `bordim`], a: 0 },
      { q: `Buyruq mayli qaysi zamon fe'lidan yasaladi?`, options: [`mudoridan`, `o'tgandan`, `masdardan`], a: 0 },
      { q: `«اُكْتُبْ» nima degani?`, options: [`yoz!`, `o'qi!`, `bor!`], a: 0 }
    ]
  }
);
