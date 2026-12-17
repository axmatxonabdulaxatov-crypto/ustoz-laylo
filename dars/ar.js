window.CURRICULUM = window.CURRICULUM || {};
// letter: true => harf shakllari (yakka / boshida / o'rtada / oxirida) avtomatik ko'rsatiladi
window.CURRICULUM.ar = {
  name: `Arab tili`, flag: `🇸🇦`, dir: `rtl`, speechLang: `ar-SA`, level: `A1`,
  lessons: [
    {
      id: `ar1`, title: `Harflar (1): ا ب ت ث ج ح خ`, level: `A1`,
      intro: `Arab yozuvi o'ngdan chapga yoziladi va 28 ta harfdan iborat. Har bir harf so'zdagi o'rniga qarab 4 xil shaklda bo'lishi mumkin: yakka, boshida, o'rtada, oxirida. Quyida har bir harfning shakllari va misol so'z berilgan. Harfni eshitish uchun tugmani bosing.`,
      items: [
        { t: `ا`, letter: true, uz: `Alif — cho'ziq «aa» tovushi`, say: `آ`, ex: `أَب`, exUz: `ab — ota` },
        { t: `ب`, letter: true, uz: `Ba — «b»`, say: `بَ`, ex: `بَاب`, exUz: `bab — eshik` },
        { t: `ت`, letter: true, uz: `Ta — «t»`, say: `تَ`, ex: `تَمْر`, exUz: `tamr — xurmo` },
        { t: `ث`, letter: true, uz: `Sa — ingliz «think» dagi «th»`, say: `ثَ`, ex: `ثَوْب`, exUz: `sawb — kiyim` },
        { t: `ج`, letter: true, uz: `Jim — «j»`, say: `جَ`, ex: `جَمَل`, exUz: `jamal — tuya` },
        { t: `ح`, letter: true, uz: `Ha — chuqur, bo'g'izdan «h»`, say: `حَ`, ex: `حَلِيب`, exUz: `halib — sut` },
        { t: `خ`, letter: true, uz: `Xa — «x»`, say: `خَ`, ex: `خُبْز`, exUz: `xubz — non` }
      ],
      exercises: [
        { type: `choice`, prompt: `ب — qaysi tovush?`, options: [`b`, `t`, `j`], answer: `b`, why: `ب = «ba», tagida bitta nuqta bor.` },
        { type: `choice`, prompt: `ج — qaysi tovush?`, options: [`h`, `j`, `x`], answer: `j`, why: `ج = «jim». Nuqta tagida, o'rtasida.` },
        { type: `listen`, prompt: `Eshiting: qaysi harf?`, say: `تَ`, options: [`ب`, `ت`, `ج`], answer: `ت`, why: `Eshitilgan tovush «ta» — ت harfi (tepasida ikkita nuqta).` },
        { type: `build`, prompt: `«باب» (eshik) so'zini harflardan yig'ing`, tiles: [`ب`, `ا`, `ب`], answer: `باب`, join: `` },
        { type: `choice`, prompt: `خ harfini ح dan nima ajratadi?`, options: [`tepasidagi nuqta`, `tagidagi nuqta`, `hech narsa`], answer: `tepasidagi nuqta`, why: `خ = «x» (tepasida nuqta bor), ح = «h» (nuqtasiz).` }
      ],
      test: [
        { q: `«ا» harfi qanday ataladi?`, options: [`Alif`, `Ba`, `Jim`], a: 0 },
        { q: `Qaysi harfning tagida bitta nuqta bor?`, options: [`ت`, `ب`, `ث`], a: 1 },
        { q: `«خ» qaysi tovush?`, options: [`h`, `x`, `j`], a: 1 },
        { q: `Arab yozuvi qaysi yo'nalishda yoziladi?`, options: [`chapdan o'ngga`, `o'ngdan chapga`, `yuqoridan pastga`], a: 1 },
        { q: `«بَاب» nima degani?`, options: [`kitob`, `eshik`, `non`], a: 1 }
      ]
    },
    {
      id: `ar2`, title: `Harflar (2): د ذ ر ز س ش ص ض`, level: `A1`,
      intro: `Bu guruhdagi د ذ ر ز harflari keyingi harfga ulanmaydi — ularning faqat yakka va oxirgi shakli bor. ص va ض — «qalin» (emfatik) harflar: tilning orqasini ko'tarib, qalin aytiladi.`,
      items: [
        { t: `د`, letter: true, uz: `Dal — «d»`, say: `دَ`, ex: `دَار`, exUz: `dar — uy` },
        { t: `ذ`, letter: true, uz: `Zal — ingliz «this» dagi «th»`, say: `ذَ`, ex: `ذَهَب`, exUz: `zahab — oltin` },
        { t: `ر`, letter: true, uz: `Ra — «r»`, say: `رَ`, ex: `رَجُل`, exUz: `rajul — erkak` },
        { t: `ز`, letter: true, uz: `Zay — «z»`, say: `زَ`, ex: `زَهْرَة`, exUz: `zahra — gul` },
        { t: `س`, letter: true, uz: `Sin — «s»`, say: `سَ`, ex: `سَمَك`, exUz: `samak — baliq` },
        { t: `ش`, letter: true, uz: `Shin — «sh»`, say: `شَ`, ex: `شَمْس`, exUz: `shams — quyosh` },
        { t: `ص`, letter: true, uz: `Sod — qalin «s»`, say: `صَ`, ex: `صَبَاح`, exUz: `sabah — ertalab` },
        { t: `ض`, letter: true, uz: `Dod — qalin «d»`, say: `ضَ`, ex: `ضَوْء`, exUz: `daw' — yorug'lik` }
      ],
      exercises: [
        { type: `choice`, prompt: `ش — qaysi tovush?`, options: [`s`, `sh`, `z`], answer: `sh`, why: `ش = «shin», tepasida uchta nuqta bor.` },
        { type: `choice`, prompt: `Qaysi harf keyingi harfga ulanmaydi?`, options: [`س`, `ر`, `ش`], answer: `ر`, why: `د ذ ر ز — keyingi harfga ulanmaydi.` },
        { type: `listen`, prompt: `Eshiting: qaysi harf?`, say: `شَ`, options: [`س`, `ش`, `ص`], answer: `ش`, why: `Eshitilgan tovush «sha» — ش.` },
        { type: `build`, prompt: `«شمس» (quyosh) so'zini harflardan yig'ing`, tiles: [`ش`, `م`, `س`], answer: `شمس`, join: `` }
      ],
      test: [
        { q: `«ر» qaysi tovush?`, options: [`r`, `z`, `d`], a: 0 },
        { q: `Qaysi harfning tepasida uchta nuqta bor?`, options: [`س`, `ش`, `ص`], a: 1 },
        { q: `«شَمْس» nima degani?`, options: [`oy`, `quyosh`, `yulduz`], a: 1 },
        { q: `«ز» qaysi tovush?`, options: [`z`, `r`, `s`], a: 0 }
      ]
    },
    {
      id: `ar3`, title: `Harflar (3): ط ظ ع غ ف ق ك`, level: `A1`,
      intro: `Bu yerda arab tiliga xos tovushlar bor: «ع» (ayn) — bo'g'izdan chiqadigan maxsus tovush, «غ» (g'ayn) — o'zbekcha «g'» ga o'xshash, «ق» (qof) — o'zbekcha «q» kabi, chuqur.`,
      items: [
        { t: `ط`, letter: true, uz: `To — qalin «t»`, say: `طَ`, ex: `طَاوِلَة`, exUz: `tavila — stol` },
        { t: `ظ`, letter: true, uz: `Zo — qalin «z»`, say: `ظَ`, ex: `ظَرْف`, exUz: `zarf — konvert` },
        { t: `ع`, letter: true, uz: `Ayn — bo'g'izdan maxsus tovush`, say: `عَ`, ex: `عَيْن`, exUz: `ayn — ko'z` },
        { t: `غ`, letter: true, uz: `G'ayn — «g'»`, say: `غَ`, ex: `غَيْم`, exUz: `g'aym — bulut` },
        { t: `ف`, letter: true, uz: `Fa — «f»`, say: `فَ`, ex: `فِيل`, exUz: `fil — fil` },
        { t: `ق`, letter: true, uz: `Qof — chuqur «q»`, say: `قَ`, ex: `قَلَم`, exUz: `qalam — qalam` },
        { t: `ك`, letter: true, uz: `Kof — «k»`, say: `كَ`, ex: `كِتَاب`, exUz: `kitab — kitob` }
      ],
      exercises: [
        { type: `choice`, prompt: `ق — qaysi tovush?`, options: [`k`, `q`, `g'`], answer: `q`, why: `ق = «qof», tepasida ikkita nuqta, chuqur «q».` },
        { type: `choice`, prompt: `غ — qaysi tovush?`, options: [`g'`, `ayn`, `f`], answer: `g'`, why: `غ = «g'ayn», ع ning tepasiga nuqta qo'yilgan shakli.` },
        { type: `listen`, prompt: `Eshiting: qaysi harf?`, say: `فَ`, options: [`ف`, `ق`, `ك`], answer: `ف`, why: `Eshitilgan tovush «fa» — ف (tepasida bitta nuqta).` },
        { type: `build`, prompt: `«كتاب» (kitob) so'zini harflardan yig'ing`, tiles: [`ك`, `ت`, `ا`, `ب`], answer: `كتاب`, join: `` }
      ],
      test: [
        { q: `«ك» qaysi tovush?`, options: [`q`, `k`, `g'`], a: 1 },
        { q: `«عَيْن» nima degani?`, options: [`ko'z`, `qo'l`, `quloq`], a: 0 },
        { q: `«ف» qaysi tovush?`, options: [`f`, `q`, `v`], a: 0 },
        { q: `«كِتَاب» nima degani?`, options: [`qalam`, `kitob`, `stol`], a: 1 }
      ]
    },
    {
      id: `ar4`, title: `Harflar (4): ل م ن ه و ي`, level: `A1`,
      intro: `Alifboning oxirgi harflari. «و» va «ي» ham undosh (w, y), ham cho'ziq unli (uu, ii) sifatida ishlatiladi. «ه» — yengil «h», «ح» dan farqli o'laroq, bo'g'izdan emas, oddiy nafasdek.`,
      items: [
        { t: `ل`, letter: true, uz: `Lam — «l»`, say: `لَ`, ex: `لَيْمُون`, exUz: `laymun — limon` },
        { t: `م`, letter: true, uz: `Mim — «m»`, say: `مَ`, ex: `مَاء`, exUz: `maa' — suv` },
        { t: `ن`, letter: true, uz: `Nun — «n»`, say: `نَ`, ex: `نُور`, exUz: `nur — nur` },
        { t: `ه`, letter: true, uz: `Ha — yengil «h»`, say: `هَ`, ex: `هِلَال`, exUz: `hilal — yarim oy` },
        { t: `و`, letter: true, uz: `Vov — «w» yoki cho'ziq «uu»`, say: `وَ`, ex: `وَرْدَة`, exUz: `warda — atirgul` },
        { t: `ي`, letter: true, uz: `Ya — «y» yoki cho'ziq «ii»`, say: `يَ`, ex: `يَد`, exUz: `yad — qo'l` }
      ],
      exercises: [
        { type: `choice`, prompt: `م — qaysi tovush?`, options: [`m`, `n`, `l`], answer: `m`, why: `م = «mim».` },
        { type: `listen`, prompt: `Eshiting: qaysi harf?`, say: `نَ`, options: [`ن`, `م`, `ل`], answer: `ن`, why: `Eshitilgan tovush «na» — ن (tepasida bitta nuqta).` },
        { type: `build`, prompt: `«ماء» (suv) so'zini harflardan yig'ing`, tiles: [`م`, `ا`, `ء`], answer: `ماء`, join: `` },
        { type: `choice`, prompt: `ي harfi qanday tovushlarni beradi?`, options: [`faqat «y»`, `«y» yoki cho'ziq «ii»`, `faqat «a»`], answer: `«y» yoki cho'ziq «ii»`, why: `ي ham undosh (y), ham cho'ziq unli (ii) bo'la oladi.` }
      ],
      test: [
        { q: `«ل» qaysi tovush?`, options: [`l`, `m`, `n`], a: 0 },
        { q: `«مَاء» nima degani?`, options: [`sut`, `suv`, `non`], a: 1 },
        { q: `«ن» qaysi tovush?`, options: [`m`, `n`, `l`], a: 1 },
        { q: `«وَرْدَة» nima degani?`, options: [`atirgul`, `uy`, `kitob`], a: 0 }
      ]
    },
    {
      id: `ar5`, title: `Harakatlar (unli belgilar)`, level: `A1`,
      intro: `Arab yozuvida qisqa unlilar harf sifatida yozilmaydi — ular harf ustiga yoki tagiga qo'yiladigan belgilar (harakat) bilan ko'rsatiladi. Fatha (َ) = «a», Kasra (ِ) = «i», Damma (ُ) = «u», Sukun (ْ) = unlisiz, Shadda (ّ) = undosh ikkilanadi, Tanvin (ً ٍ ٌ) = oxirida qo'shimcha «-n».`,
      items: [
        { t: `بَ`, uz: `Fatha — «ba»`, say: `بَ` },
        { t: `بِ`, uz: `Kasra — «bi»`, say: `بِ` },
        { t: `بُ`, uz: `Damma — «bu»`, say: `بُ` },
        { t: `أَبْ`, uz: `Sukun — «ab» (b unlisiz)`, say: `أَبْ` },
        { t: `رَبَّ`, uz: `Shadda — «rabba» (b ikkilanadi)`, say: `رَبَّ` },
        { t: `كِتَابٌ`, uz: `Tanvin damma — «kitabun» (bir kitob)`, say: `كِتَابٌ` },
        { t: `كِتَابًا`, uz: `Tanvin fatha — «kitaban»`, say: `كِتَابًا` },
        { t: `كِتَابٍ`, uz: `Tanvin kasra — «kitabin»`, say: `كِتَابٍ` }
      ],
      exercises: [
        { type: `choice`, prompt: `Kasra (ِ) qaysi tovushni beradi?`, options: [`a`, `i`, `u`], answer: `i`, why: `Kasra — harf tagidagi kichik chiziq, «i» tovushi.` },
        { type: `choice`, prompt: `Damma (ُ) qaysi tovushni beradi?`, options: [`a`, `i`, `u`], answer: `u`, why: `Damma — harf tepasidagi kichik «vov» ko'rinishi, «u» tovushi.` },
        { type: `listen`, prompt: `Eshiting: qaysi hece?`, say: `بُ`, options: [`بَ`, `بِ`, `بُ`], answer: `بُ`, why: `Eshitilgan tovush «bu» — damma.` },
        { type: `choice`, prompt: `Shadda (ّ) nima qiladi?`, options: [`unlini cho'zadi`, `undoshni ikkilantiradi`, `harfni jim qiladi`], answer: `undoshni ikkilantiradi`, why: `Shadda undoshni ikki marta aytishni bildiradi: رَبَّ = rabba.` }
      ],
      test: [
        { q: `Fatha qaysi tovush?`, options: [`a`, `i`, `u`], a: 0 },
        { q: `Sukun (ْ) nimani bildiradi?`, options: [`unlisiz undosh`, `cho'ziq unli`, `ikkilangan undosh`], a: 0 },
        { q: `«بِ» qanday o'qiladi?`, options: [`ba`, `bi`, `bu`], a: 1 },
        { q: `Tanvin so'z oxirida nimani qo'shadi?`, options: [`-m`, `-n`, `-l`], a: 1 },
        { q: `Shadda qaysi harfga ta'sir qiladi?`, options: [`unliga`, `undoshga`, `ikkalasiga`], a: 1 }
      ]
    },
    {
      id: `ar6`, title: `Salomlashish`, level: `A1`,
      intro: `«As-salamu alaykum» — musulmonlar dunyosida eng keng tarqalgan salom. Javob: «Va alaykum as-salam». Quyida kundalik iboralar harakatlar bilan berilgan — avval eshiting, so'ng takrorlang.`,
      items: [
        { t: `السَّلَامُ عَلَيْكُمْ`, uz: `Assalomu alaykum`, say: `السَّلَامُ عَلَيْكُمْ` },
        { t: `وَعَلَيْكُمُ السَّلَامُ`, uz: `Va alaykum assalom`, say: `وَعَلَيْكُمُ السَّلَامُ` },
        { t: `مَرْحَبًا`, uz: `Salom (marhaban)`, say: `مَرْحَبًا` },
        { t: `صَبَاحُ الْخَيْرِ`, uz: `Xayrli tong`, say: `صَبَاحُ الْخَيْرِ` },
        { t: `مَسَاءُ الْخَيْرِ`, uz: `Xayrli kech`, say: `مَسَاءُ الْخَيْرِ` },
        { t: `شُكْرًا`, uz: `Rahmat`, say: `شُكْرًا` },
        { t: `كَيْفَ حَالُكَ؟`, uz: `Ahvolingiz qalay? (erkakka)`, say: `كَيْفَ حَالُكَ؟` },
        { t: `أَنَا بِخَيْرٍ`, uz: `Men yaxshiman`, say: `أَنَا بِخَيْرٍ` },
        { t: `مَعَ السَّلَامَةِ`, uz: `Xayr (salomat bo'ling)`, say: `مَعَ السَّلَامَةِ` }
      ],
      exercises: [
        { type: `listen`, prompt: `Eshiting: bu qaysi ibora?`, say: `شُكْرًا`, options: [`شُكْرًا`, `مَرْحَبًا`, `مَعَ السَّلَامَةِ`], answer: `شُكْرًا`, why: `«Shukran» — rahmat.` },
        { type: `choice`, prompt: `«السَّلَامُ عَلَيْكُمْ» ga javob qaysi?`, options: [`وَعَلَيْكُمُ السَّلَامُ`, `شُكْرًا`, `صَبَاحُ الْخَيْرِ`], answer: `وَعَلَيْكُمُ السَّلَامُ`, why: `Javob: «Va alaykum as-salam».` },
        { type: `choice`, prompt: `«شُكْرًا» nima degani?`, options: [`Rahmat`, `Xayr`, `Salom`], answer: `Rahmat`, why: `Shukran — rahmat.` },
        { type: `choice`, prompt: `«أَنَا بِخَيْرٍ» nima degani?`, options: [`Men yaxshiman`, `Ismim Aziza`, `Xayrli tong`], answer: `Men yaxshiman`, why: `«Ana bixayr» — men yaxshiman.` }
      ],
      test: [
        { q: `«مَرْحَبًا» nima degani?`, options: [`Salom`, `Rahmat`, `Xayr`], a: 0 },
        { q: `«صَبَاحُ الْخَيْرِ» qachon aytiladi?`, options: [`ertalab`, `kechqurun`, `tunda`], a: 0 },
        { q: `«مَعَ السَّلَامَةِ» nima degani?`, options: [`Salom`, `Xayr`, `Rahmat`], a: 1 },
        { q: `«كَيْفَ حَالُكَ؟» nima so'raydi?`, options: [`ism`, `ahvol`, `yosh`], a: 1 }
      ]
    }
  ]
};
