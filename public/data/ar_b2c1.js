window.CURRICULUM.ar.lessons.push(
  {
    id: `ar17`, title: `Fe'l vaznlari (الأوزان)`, level: `B2`,
    intro: `Arab fe'llari 3 harfli ildizdan turli «vaznlar» (shakllar) orqali yangi ma'no beradi. I: دَرَسَ (o'qidi). II (فَعَّلَ): دَرَّسَ — o'qitdi (ta'sirlik, kuchaytirish). III (فَاعَلَ): كَاتَبَ — yozishdi (o'zaro). IV (أَفْعَلَ): أَخْرَجَ — chiqardi. V (تَفَعَّلَ): تَعَلَّمَ — o'rgandi. VII (اِنْفَعَلَ): اِنْكَسَرَ — sindi. VIII (اِفْتَعَلَ): اِجْتَمَعَ — yig'ildi. X (اِسْتَفْعَلَ): اِسْتَخْدَمَ — foydalandi. Vazn ma'noni oldindan taxmin qilishga yordam beradi.`,
    items: [
      { t: `دَرَسَ — دَرَّسَ`, uz: `o'qidi — o'qitdi (II vazn)`, say: `دَرَسَ، دَرَّسَ` },
      { t: `كَتَبَ — كَاتَبَ`, uz: `yozdi — yozishdi (III vazn)`, say: `كَتَبَ، كَاتَبَ` },
      { t: `خَرَجَ — أَخْرَجَ`, uz: `chiqdi — chiqardi (IV vazn)`, say: `خَرَجَ، أَخْرَجَ` },
      { t: `عَلِمَ — تَعَلَّمَ`, uz: `bildi — o'rgandi (V vazn)`, say: `عَلِمَ، تَعَلَّمَ` },
      { t: `كَسَرَ — اِنْكَسَرَ`, uz: `sindirdi — sindi (VII vazn)`, say: `كَسَرَ، اِنْكَسَرَ` },
      { t: `جَمَعَ — اِجْتَمَعَ`, uz: `yig'di — yig'ildi (VIII vazn)`, say: `جَمَعَ، اِجْتَمَعَ` },
      { t: `خَدَمَ — اِسْتَخْدَمَ`, uz: `xizmat qildi — foydalandi (X vazn)`, say: `خَدَمَ، اِسْتَخْدَمَ` },
      { t: `هُوَ يَسْتَخْدِمُ الْحَاسُوبَ.`, uz: `U kompyuterdan foydalanadi.`, say: `هُوَ يَسْتَخْدِمُ الْحَاسُوبَ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«دَرَّسَ» (II vazn) nima degani?`, options: [`o'qitdi`, `o'qidi`, `yozdi`], answer: `o'qitdi`, why: `II vazn ko'pincha ta'sirlik ma'no beradi: دَرَسَ → دَرَّسَ.` },
      { type: `choice`, prompt: `«تَعَلَّمَ» nima degani?`, options: [`o'rgandi`, `o'qitdi`, `sindi`], answer: `o'rgandi`, why: `V vazn: عَلِمَ (bildi) → تَعَلَّمَ (o'rgandi).` },
      { type: `listen`, prompt: `Eshiting: qaysi fe'l?`, say: `اِسْتَخْدَمَ`, options: [`اِسْتَخْدَمَ`, `اِجْتَمَعَ`, `اِنْكَسَرَ`], answer: `اِسْتَخْدَمَ`, why: `«Istakhdama» — foydalandi.` },
      { type: `choice`, prompt: `«X vazn» qaysi shakl?`, options: [`اِسْتَفْعَلَ`, `فَاعَلَ`, `أَفْعَلَ`], answer: `اِسْتَفْعَلَ`, why: `X vazn — اِسْتَفْعَلَ (istaf'ala).` },
      { type: `build`, prompt: `«U kompyuterdan foydalanadi.» gapini tuzing`, tiles: [`هُوَ`, `يَسْتَخْدِمُ`, `الْحَاسُوبَ`], answer: `هُوَ يَسْتَخْدِمُ الْحَاسُوبَ`, join: ` ` }
    ],
    test: [
      { q: `«أَخْرَجَ» qaysi vazn?`, options: [`IV`, `II`, `VII`], a: 0 },
      { q: `«اِنْكَسَرَ» nima degani?`, options: [`sindi`, `sindirdi`, `yig'ildi`], a: 0 },
      { q: `«اِجْتَمَعَ» nima degani?`, options: [`yig'ildi`, `chiqdi`, `o'rgandi`], a: 0 },
      { q: `«كَاتَبَ» qaysi vazn?`, options: [`III`, `V`, `X`], a: 0 }
    ]
  },
  {
    id: `ar18`, title: `كَانَ va إِنَّ va ularning singillari`, level: `B2`,
    intro: `«Kāna» va uning singillari ismiy gapga zamon yoki holat ma'nosini qo'shadi; ega nominativda (damma), xabar esa nasb (fatha/tanvin) bo'ladi: كَانَ الْجَوُّ جَمِيلًا — «Ob-havo go'zal edi». Singillari: أَصْبَحَ (bo'ldi), لَيْسَ (emas). «Inna» va singillari aksincha: ega nasb, xabar nominativ: إِنَّ الْعِلْمَ نُورٌ — «Albatta, ilm — nur». Singillari: أَنَّ (…ligi), لَكِنَّ (lekin), لَعَلَّ (ehtimol), كَأَنَّ (go'yo).`,
    items: [
      { t: `كَانَ الْجَوُّ جَمِيلًا.`, uz: `Ob-havo go'zal edi.`, say: `كَانَ الْجَوُّ جَمِيلًا.` },
      { t: `أَصْبَحَ الطَّالِبُ مُجْتَهِدًا.`, uz: `Talaba tirishqoq bo'lib qoldi.`, say: `أَصْبَحَ الطَّالِبُ مُجْتَهِدًا.` },
      { t: `لَيْسَ الْكِتَابُ كَبِيرًا.`, uz: `Kitob katta emas.`, say: `لَيْسَ الْكِتَابُ كَبِيرًا.` },
      { t: `إِنَّ الْعِلْمَ نُورٌ.`, uz: `Albatta, ilm — nur.`, say: `إِنَّ الْعِلْمَ نُورٌ.` },
      { t: `الْبَيْتُ صَغِيرٌ لَكِنَّهُ جَمِيلٌ.`, uz: `Uy kichkina, lekin go'zal.`, say: `الْبَيْتُ صَغِيرٌ لَكِنَّهُ جَمِيلٌ.` },
      { t: `لَعَلَّكَ تَنْجَحُ.`, uz: `Ehtimol, sen muvaffaqiyat qozonasan.`, say: `لَعَلَّكَ تَنْجَحُ.` },
      { t: `أَعْرِفُ أَنَّ الْمُعَلِّمَ هُنَا.`, uz: `Bilaman, o'qituvchi shu yerda.`, say: `أَعْرِفُ أَنَّ الْمُعَلِّمَ هُنَا.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«كَانَ الْجَوُّ جَمِيلًا» da «جَمِيلًا» nega tanvin-fatha bilan?`, options: [`kana xabari nasb bo'ladi`, `ega bo'lgani uchun`, `predlogdan keyin`], answer: `kana xabari nasb bo'ladi`, why: `Kana xabarini nasb qiladi: جَمِيلًا.` },
      { type: `choice`, prompt: `«إِنَّ» dan keyin ega:`, options: [`nasb (fatha)`, `damma`, `kasra`], answer: `nasb (fatha)`, why: `إِنَّ الْعِلْمَ — ega nasb bo'ladi.` },
      { type: `choice`, prompt: `«لَكِنَّ» nima degani?`, options: [`lekin`, `chunki`, `agar`], answer: `lekin`, why: `لَكِنَّ — lekin, ammo.` },
      { type: `listen`, prompt: `Eshiting: qaysi gap?`, say: `إِنَّ الْعِلْمَ نُورٌ`, options: [`إِنَّ الْعِلْمَ نُورٌ`, `كَانَ الْجَوُّ جَمِيلًا`, `لَعَلَّكَ تَنْجَحُ`], answer: `إِنَّ الْعِلْمَ نُورٌ`, why: `«Inna-l-'ilma nurun» — ilm nurdir.` },
      { type: `build`, prompt: `«Ob-havo go'zal edi.» gapini tuzing`, tiles: [`كَانَ`, `الْجَوُّ`, `جَمِيلًا`], answer: `كَانَ الْجَوُّ جَمِيلًا`, join: ` ` }
    ],
    test: [
      { q: `«أَصْبَحَ» nima degani?`, options: [`bo'ldi (holatga o'tdi)`, `bordi`, `yozdi`], a: 0 },
      { q: `«لَعَلَّ» nima degani?`, options: [`ehtimol`, `lekin`, `go'yo`], a: 0 },
      { q: `«إِنَّ الطَّالِبَ مُجْتَهِدٌ» da «الطَّالِبَ» nega fatha bilan?`, options: [`inna egasi nasb bo'ladi`, `kana xabari`, `predlogdan keyin`], a: 0 },
      { q: `«كَأَنَّ» nima degani?`, options: [`go'yo`, `lekin`, `chunki`], a: 0 }
    ]
  },
  {
    id: `ar19`, title: `Shart gaplar va bog'lovchilar`, level: `B2`,
    intro: `Real shart — إِذَا (agar, real): إِذَا دَرَسْتَ نَجَحْتَ (o'qisang, o'tasan). Xayoliy shart — لَوْ (kashki): لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ (boy bo'lsam, sayohat qilgan bo'lardim); javob oldiga لَـ qo'yiladi. Bog'lovchilar: لِأَنَّ (chunki), لِذَلِكَ (shuning uchun), لَكِنْ (lekin), حَتَّى (…gacha, shunday qilib), بَيْنَمَا (…paytida), مَعَ أَنَّ (garchi).`,
    items: [
      { t: `إِذَا دَرَسْتَ نَجَحْتَ.`, uz: `O'qisang, o'tasan.`, say: `إِذَا دَرَسْتَ نَجَحْتَ.` },
      { t: `إِذَا جَاءَ الشِّتَاءُ لَبِسْنَا الْمَعَاطِفَ.`, uz: `Qish kelsa, paltolarni kiyamiz.`, say: `إِذَا جَاءَ الشِّتَاءُ لَبِسْنَا الْمَعَاطِفَ.` },
      { t: `لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ.`, uz: `Boy bo'lsam, sayohat qilgan bo'lardim.`, say: `لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ.` },
      { t: `ذَهَبْتُ لِأَنَّنِي كُنْتُ مُشْتَاقًا.`, uz: `Men sog'inganim uchun bordim.`, say: `ذَهَبْتُ لِأَنَّنِي كُنْتُ مُشْتَاقًا.` },
      { t: `كَانَ الْجَوُّ بَارِدًا، لِذَلِكَ بَقِينَا فِي الْبَيْتِ.`, uz: `Sovuq edi, shuning uchun uyda qoldik.`, say: `كَانَ الْجَوُّ بَارِدًا، لِذَلِكَ بَقِينَا فِي الْبَيْتِ.` },
      { t: `ذَهَبْنَا إِلَى الْحَدِيقَةِ مَعَ أَنَّ الْجَوَّ كَانَ بَارِدًا.`, uz: `Havo sovuq bo'lsa ham, bog'ga bordik.`, say: `ذَهَبْنَا إِلَى الْحَدِيقَةِ مَعَ أَنَّ الْجَوَّ كَانَ بَارِدًا.` },
      { t: `أَقْرَأُ كَثِيرًا حَتَّى أَتَعَلَّمَ.`, uz: `O'rganish uchun ko'p o'qiyman.`, say: `أَقْرَأُ كَثِيرًا حَتَّى أَتَعَلَّمَ.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«لَوْ» qanday shart?`, options: [`xayoliy`, `real`, `inkor`], answer: `xayoliy`, why: `لَوْ — amalga oshmagan, xayoliy shart.` },
      { type: `choice`, prompt: `«لِأَنَّ» nima degani?`, options: [`chunki`, `lekin`, `agar`], answer: `chunki`, why: `لِأَنَّ — chunki.` },
      { type: `choice`, prompt: `«لِذَلِكَ» nima degani?`, options: [`shuning uchun`, `chunki`, `garchi`], answer: `shuning uchun`, why: `لِذَلِكَ — shuning uchun (natija).` },
      { type: `listen`, prompt: `Eshiting: qaysi gap?`, say: `إِذَا دَرَسْتَ نَجَحْتَ`, options: [`إِذَا دَرَسْتَ نَجَحْتَ`, `لَوْ كُنْتُ غَنِيًّا لَسَافَرْتُ`, `مَعَ أَنَّ الْجَوَّ بَارِدٌ`], answer: `إِذَا دَرَسْتَ نَجَحْتَ`, why: `«Idha darasta najahta» — o'qisang, o'tasan.` },
      { type: `build`, prompt: `«O'qisang, o'tasan.» gapini tuzing`, tiles: [`إِذَا`, `دَرَسْتَ`, `نَجَحْتَ`], answer: `إِذَا دَرَسْتَ نَجَحْتَ`, join: ` ` }
    ],
    test: [
      { q: `«مَعَ أَنَّ» nima degani?`, options: [`garchi`, `chunki`, `agar`], a: 0 },
      { q: `Xayoliy shart javobi oldida nima qo'yiladi?`, options: [`لَـ`, `فِي`, `مِنْ`], a: 0 },
      { q: `«إِذَا» nima degani?`, options: [`agar (real)`, `kashki`, `lekin`], a: 0 },
      { q: `«حَتَّى» ma'nolaridan biri:`, options: [`…gacha / shunday qilib`, `chunki`, `emas`], a: 0 }
    ]
  },
  {
    id: `ar20`, title: `Ism fa'il, ism maf'ul va rasmiy xat`, level: `C1`,
    intro: `Ism fa'il — ishni bajaruvchi: كَاتِبٌ (yozuvchi), طَالِبٌ (izlovchi/talaba). Ism maf'ul — ish ustida bajarilgan: مَكْتُوبٌ (yozilgan), مَفْتُوحٌ (ochiq), مَغْلُوقٌ (yopiq). Rasmiy xat qoliplari: «السَّيِّدُ الْمُحْتَرَمُ» (hurmatli janob), «تَحِيَّةً طَيِّبَةً وَبَعْدُ» (salom va so'ngra), «أَرْجُو مِنْكُمْ ...» (sizdan so'rayman), «وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ» (hurmatimni qabul qiling). Maqol: «الْعِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ».`,
    items: [
      { t: `كَاتِبٌ`, uz: `yozuvchi (ism fa'il)`, say: `كَاتِبٌ` },
      { t: `مَكْتُوبٌ`, uz: `yozilgan (ism maf'ul)`, say: `مَكْتُوبٌ` },
      { t: `مَفْتُوحٌ — مَغْلُوقٌ`, uz: `ochiq — yopiq`, say: `مَفْتُوحٌ، مَغْلُوقٌ` },
      { t: `السَّيِّدُ الْمُحْتَرَمُ`, uz: `Hurmatli janob (xat boshi)`, say: `السَّيِّدُ الْمُحْتَرَمُ` },
      { t: `تَحِيَّةً طَيِّبَةً وَبَعْدُ`, uz: `Salom va so'ngra (kirish)`, say: `تَحِيَّةً طَيِّبَةً وَبَعْدُ` },
      { t: `أَرْجُو مِنْكُمْ إِفَادَتِي`, uz: `Meni xabardor qilishingizni so'rayman`, say: `أَرْجُو مِنْكُمْ إِفَادَتِي` },
      { t: `وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ`, uz: `Eng yuksak hurmatimni qabul qiling (xat oxiri)`, say: `وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ` },
      { t: `الْعِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ`, uz: `Yoshlikdagi ilm toshga o'yilgan naqshdek`, say: `الْعِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ` }
    ],
    exercises: [
      { type: `choice`, prompt: `«مَكْتُوبٌ» qaysi shakl?`, options: [`ism maf'ul`, `ism fa'il`, `fe'l`], answer: `ism maf'ul`, why: `مَفْعُول vazni — ish ustida bajarilgan.` },
      { type: `choice`, prompt: `«كَاتِبٌ» nima degani?`, options: [`yozuvchi`, `yozilgan`, `kitob`], answer: `yozuvchi`, why: `فَاعِل vazni — ishni bajaruvchi.` },
      { type: `choice`, prompt: `Xatni qaysi ibora bilan boshlash rasmiy?`, options: [`السَّيِّدُ الْمُحْتَرَمُ`, `مَرْحَبًا يَا صَدِيقِي`, `أَهْلًا`], answer: `السَّيِّدُ الْمُحْتَرَمُ`, why: `Rasmiy xat boshi — «Hurmatli janob».` },
      { type: `listen`, prompt: `Eshiting: qaysi ibora?`, say: `وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ`, options: [`وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ`, `تَحِيَّةً طَيِّبَةً وَبَعْدُ`, `السَّيِّدُ الْمُحْتَرَمُ`], answer: `وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ`, why: `Bu xat oxirida ishlatiladigan rasmiy ibora.` },
      { type: `write`, prompt: `Arab tilida qisqa rasmiy xat yozing (4–5 gap): murojaat, o'zingizni tanishtirish, iltimos, xat oxiri. (Arab klaviaturangiz bo'lmasa, quyidagi tugmalardan foydalaning.)`, min: 25, answer: `السَّيِّدُ الْمُحْتَرَمُ، تَحِيَّةً طَيِّبَةً وَبَعْدُ. أَنَا طَالِبٌ فِي جَامِعَةِ سَمَرْقَنْدَ وَأَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ. أَرْجُو مِنْكُمْ إِفَادَتِي عَنْ مَوْعِدِ بَدْءِ الدَّوْرَةِ. شُكْرًا لَكُمْ عَلَى حُسْنِ تَعَاوُنِكُمْ. وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ.` }
    ],
    test: [
      { q: `«مَفْتُوحٌ» nima degani?`, options: [`ochiq`, `yopiq`, `yozilgan`], a: 0 },
      { q: `Xat oxiridagi rasmiy ibora:`, options: [`وَتَفَضَّلُوا بِقَبُولِ فَائِقِ الِاحْتِرَامِ`, `مَرْحَبًا`, `أَنَا بِخَيْرٍ`], a: 0 },
      { q: `Ism fa'il nimani bildiradi?`, options: [`ishni bajaruvchini`, `ish ob'ektini`, `joyni`], a: 0 },
      { q: `«الْعِلْمُ فِي الصِّغَرِ كَالنَّقْشِ عَلَى الْحَجَرِ» — nima haqida?`, options: [`yoshlikdagi ilm mustahkam`, `tosh qurilishi`, `rasm chizish`], a: 0 }
    ]
  }
);
