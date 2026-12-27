window.CURRICULUM = window.CURRICULUM || {};
window.CURRICULUM.ru = {
  name: `Rus tili`, flag: `🇷🇺`, dir: `ltr`, speechLang: `ru-RU`, level: `A1`,
  lessons: [
    {
      id: `ru1`, title: `Alifbo: unli harflar`, level: `A1`,
      intro: `Rus alifbosida 33 ta harf bor, ulardan 10 tasi unli: А, Е, Ё, И, О, У, Ы, Э, Ю, Я. Ё, Ю, Я, Е harflari oldidan «y» tovushi eshitiladi (ё = yo, ю = yu, я = ya, е = ye). «Ы» — o'zbek tilida yo'q, «i» va «u» oralig'idagi qalin tovush.`,
      items: [
        { t: `А а`, uz: `автобус [avtobus] — avtobus`, say: `А. автобус` },
        { t: `Е е`, uz: `ель [yel] — archa`, say: `Е. ель` },
        { t: `Ё ё`, uz: `ёж [yosh] — tipratikan`, say: `Ё. ёж` },
        { t: `И и`, uz: `игра [igra] — o'yin`, say: `И. игра` },
        { t: `О о`, uz: `окно [akno] — deraza`, say: `О. окно` },
        { t: `У у`, uz: `утро [utra] — ertalab`, say: `У. утро` },
        { t: `Ы ы`, uz: `мы [mı] — biz`, say: `Ы. мы` },
        { t: `Э э`, uz: `эхо [exa] — aks-sado`, say: `Э. эхо` },
        { t: `Ю ю`, uz: `юг [yuk] — janub`, say: `Ю. юг` },
        { t: `Я я`, uz: `яблоко [yablaka] — olma`, say: `Я. яблоко` }
      ],
      exercises: [
        { type: `choice`, prompt: `Rus alifbosida nechta unli harf bor?`, options: [`6`, `10`, `12`], answer: `10`, why: `Unlilar: А, Е, Ё, И, О, У, Ы, Э, Ю, Я — jami 10 ta.` },
        { type: `choice`, prompt: `«Я» harfi qaysi tovushni beradi?`, options: [`ya`, `yo`, `yu`], answer: `ya`, why: `Я = [ya]. Misol: яблоко — olma.` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `окно`, answer: `окно` },
        { type: `translate`, prompt: `«Biz» ruscha qanday? (ы harfli so'z)`, answer: `мы` }
      ],
      test: [
        { q: `«Ё» qanday o'qiladi?`, options: [`yo`, `ye`, `yu`], a: 0 },
        { q: `«окно» nima degani?`, options: [`eshik`, `deraza`, `stol`], a: 1 },
        { q: `Qaysi harf unli emas?`, options: [`У`, `Э`, `Б`], a: 2 },
        { q: `«мы» nima degani?`, options: [`men`, `biz`, `siz`], a: 1 }
      ]
    },
    {
      id: `ru2`, title: `Alifbo: undosh harflar (1)`, level: `A1`,
      intro: `Endi birinchi undoshlar guruhi: Б, В, Г, Д, Ж, З, К, Л, М, Н. Ruscha «Г» — o'zbekcha «g» kabi, «Ж» — «j» (ingliz «measure»dagi kabi), «З» — «z».`,
      items: [
        { t: `Б б`, uz: `банан — banan`, say: `Б. банан` },
        { t: `В в`, uz: `вода — suv`, say: `В. вода` },
        { t: `Г г`, uz: `город — shahar`, say: `Г. город` },
        { t: `Д д`, uz: `дом — uy`, say: `Д. дом` },
        { t: `Ж ж`, uz: `жена — xotin`, say: `Ж. жена` },
        { t: `З з`, uz: `зима — qish`, say: `З. зима` },
        { t: `К к`, uz: `кот — mushuk`, say: `К. кот` },
        { t: `Л л`, uz: `лампа — chiroq`, say: `Л. лампа` },
        { t: `М м`, uz: `мама — ona`, say: `М. мама` },
        { t: `Н н`, uz: `нос — burun`, say: `Н. нос` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Suv» ruscha qanday?`, answer: `вода` },
        { type: `translate`, prompt: `«Uy» ruscha qanday?`, answer: `дом` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `мама`, answer: `мама` },
        { type: `choice`, prompt: `«зима» nima degani?`, options: [`yoz`, `qish`, `bahor`], answer: `qish`, why: `зима — qish.` }
      ],
      test: [
        { q: `«кот» nima degani?`, options: [`it`, `mushuk`, `baliq`], a: 1 },
        { q: `«город» nima degani?`, options: [`qishloq`, `shahar`, `ko'cha`], a: 1 },
        { q: `«ona» ruscha:`, options: [`мама`, `дом`, `нос`], a: 0 },
        { q: `«Ж» harfi qaysi tovushga yaqin?`, options: [`j`, `ch`, `sh`], a: 0 }
      ]
    },
    {
      id: `ru3`, title: `Alifbo: undosh harflar (2)`, level: `A1`,
      intro: `Qolgan harflar: П, Р, С, Т, Ф, Х, Ц, Ч, Ш, Щ va ikkita belgi: Ь (yumshatish belgisi) va Ъ (ajratish belgisi). Ular o'zi tovush bermaydi — oldingi undoshni yumshatadi yoki ajratadi. «Х» — o'zbekcha «x» ga yaqin, «Ц» — «ts», «Щ» — uzun «shch».`,
      items: [
        { t: `П п`, uz: `папа — ota`, say: `П. папа` },
        { t: `Р р`, uz: `рыба — baliq`, say: `Р. рыба` },
        { t: `С с`, uz: `сок — sharbat`, say: `С. сок` },
        { t: `Т т`, uz: `стол — stol`, say: `Т. стол` },
        { t: `Ф ф`, uz: `фото — surat`, say: `Ф. фото` },
        { t: `Х х`, uz: `хлеб — non`, say: `Х. хлеб` },
        { t: `Ц ц`, uz: `цветок — gul`, say: `Ц. цветок` },
        { t: `Ч ч`, uz: `чай — choy`, say: `Ч. чай` },
        { t: `Ш ш`, uz: `шапка — qalpoq`, say: `Ш. шапка` },
        { t: `Щ щ`, uz: `щётка — cho'tka`, say: `Щ. щётка` },
        { t: `Ь ь`, uz: `день — kun (yumshatish belgisi)`, say: `день` },
        { t: `Ъ ъ`, uz: `подъезд — kirish yo'lagi (ajratish belgisi)`, say: `подъезд` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Non» ruscha qanday?`, answer: `хлеб` },
        { type: `translate`, prompt: `«Choy» ruscha qanday?`, answer: `чай` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `рыба`, answer: `рыба` },
        { type: `choice`, prompt: `«Ь» belgisi nima qiladi?`, options: [`unli tovush beradi`, `undoshni yumshatadi`, `so'zni cho'zadi`], answer: `undoshni yumshatadi`, why: `Ь — yumshatish belgisi, o'zi tovush bermaydi.` }
      ],
      test: [
        { q: `«стол» nima degani?`, options: [`stul`, `stol`, `eshik`], a: 1 },
        { q: `«Ч» qaysi tovush?`, options: [`ch`, `sh`, `ts`], a: 0 },
        { q: `«papa» ruscha:`, options: [`мама`, `папа`, `сок`], a: 1 },
        { q: `«Ъ» nima?`, options: [`unli`, `ajratish belgisi`, `undosh`], a: 1 }
      ]
    },
    {
      id: `ru4`, title: `Salomlashish`, level: `A1`,
      intro: `Rus tilida norasmiy salom — «Привет», rasmiy — «Здравствуйте». Rasmiy muloqotda «вы» (siz) ishlatiladi. Diqqat: «Здравствуйте» dagi birinchi «в» deyarli o'qilmaydi: [zdrastvuyte].`,
      items: [
        { t: `Привет!`, uz: `Salom! (norasmiy)`, say: `Привет!` },
        { t: `Здравствуйте!`, uz: `Assalomu alaykum! (rasmiy)`, say: `Здравствуйте!` },
        { t: `Доброе утро.`, uz: `Xayrli tong.`, say: `Доброе утро.` },
        { t: `Добрый день.`, uz: `Xayrli kun.`, say: `Добрый день.` },
        { t: `Добрый вечер.`, uz: `Xayrli kech.`, say: `Добрый вечер.` },
        { t: `До свидания.`, uz: `Xayr.`, say: `До свидания.` },
        { t: `Спасибо.`, uz: `Rahmat.`, say: `Спасибо.` },
        { t: `Пожалуйста.`, uz: `Marhamat / Iltimos.`, say: `Пожалуйста.` },
        { t: `Как дела?`, uz: `Ishlar qalay?`, say: `Как дела?` },
        { t: `Хорошо.`, uz: `Yaxshi.`, say: `Хорошо.` },
        { t: `Меня зовут Азиза.`, uz: `Mening ismim Aziza.`, say: `Меня зовут Азиза.` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Rahmat» ruscha qanday?`, answer: `Спасибо` },
        { type: `translate`, prompt: `«Mening ismim Aziza.» ni ruschaga o'giring`, answer: `Меня зовут Азиза` },
        { type: `build`, prompt: `«Ishlar qalay?» savolini tuzing`, tiles: [`Как`, `дела`], answer: `Как дела`, join: ` ` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `Добрый вечер`, answer: `Добрый вечер` },
        { type: `choice`, prompt: `Rasmiy salomlashish qaysi?`, options: [`Привет`, `Здравствуйте`, `Пока`], answer: `Здравствуйте`, why: `«Здравствуйте» — rasmiy, «Привет» — do'stlar orasida.` }
      ],
      test: [
        { q: `«До свидания» nima degani?`, options: [`Salom`, `Xayr`, `Rahmat`], a: 1 },
        { q: `«Xayrli tong» ruscha:`, options: [`Доброе утро`, `Добрый вечер`, `Добрый день`], a: 0 },
        { q: `«Хорошо» nima degani?`, options: [`yomon`, `yaxshi`, `ertaga`], a: 1 },
        { q: `«Меня зовут» nima degani?`, options: [`mening ismim`, `mening yoshim`, `men yashayman`], a: 0 }
      ]
    },
    {
      id: `ru5`, title: `Sonlar (1–10)`, level: `A1`,
      intro: `Sonlar: один, два, три, четыре, пять, шесть, семь, восемь, девять, десять. «Один» — erkak jins (один стол), «одна» — ayol (одна книга). «Два» — erkak (два стола), «две» — ayol (две книги).`,
      items: [
        { t: `один`, uz: `bir (1)`, say: `один` },
        { t: `два`, uz: `ikki (2)`, say: `два` },
        { t: `три`, uz: `uch (3)`, say: `три` },
        { t: `четыре`, uz: `to'rt (4)`, say: `четыре` },
        { t: `пять`, uz: `besh (5)`, say: `пять` },
        { t: `шесть`, uz: `olti (6)`, say: `шесть` },
        { t: `семь`, uz: `yetti (7)`, say: `семь` },
        { t: `восемь`, uz: `sakkiz (8)`, say: `восемь` },
        { t: `девять`, uz: `to'qqiz (9)`, say: `девять` },
        { t: `десять`, uz: `o'n (10)`, say: `десять` }
      ],
      exercises: [
        { type: `translate`, prompt: `«besh» ruscha qanday?`, answer: `пять` },
        { type: `translate`, prompt: `«uch» ruscha qanday?`, answer: `три` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `восемь`, answer: `восемь` },
        { type: `choice`, prompt: `«десять» nechchi?`, options: [`9`, `10`, `7`], answer: `10`, why: `десять = 10.` }
      ],
      test: [
        { q: `«семь» nechchi?`, options: [`6`, `7`, `8`], a: 1 },
        { q: `«to'rt» ruscha:`, options: [`три`, `четыре`, `пять`], a: 1 },
        { q: `«девять» nechchi?`, options: [`9`, `10`, `8`], a: 0 },
        { q: `«два» nechchi?`, options: [`1`, `2`, `3`], a: 1 }
      ]
    },
    {
      id: `ru6`, title: `Olmoshlar va «Это»`, level: `A1`,
      intro: `Olmoshlar: я (men), ты (sen), он (u — erkak), она (u — ayol), мы (biz), вы (siz), они (ular). Muhim: rus tilida hozirgi zamonda «bo'lmoq» fe'li ishlatilmaydi! «Men talabaman» — «Я студент» (ayol: «Я студентка»). «Это» — bu: «Это мама».`,
      items: [
        { t: `я`, uz: `men`, say: `я` },
        { t: `ты`, uz: `sen`, say: `ты` },
        { t: `он`, uz: `u (erkak)`, say: `он` },
        { t: `она`, uz: `u (ayol)`, say: `она` },
        { t: `мы`, uz: `biz`, say: `мы` },
        { t: `вы`, uz: `siz / sizlar`, say: `вы` },
        { t: `они`, uz: `ular`, say: `они` },
        { t: `Это мама.`, uz: `Bu — ona.`, say: `Это мама.` },
        { t: `Я студент.`, uz: `Men talabaman (erkak).`, say: `Я студент.` },
        { t: `Я студентка.`, uz: `Men talabaman (ayol).`, say: `Я студентка.` },
        { t: `Она учитель.`, uz: `U o'qituvchi.`, say: `Она учитель.` }
      ],
      exercises: [
        { type: `translate`, prompt: `«Bu — ona.» ni ruschaga o'giring`, answer: `Это мама` },
        { type: `build`, prompt: `«Men talabaman (erkak).» gapini tuzing`, tiles: [`Я`, `студент`], answer: `Я студент`, join: ` ` },
        { type: `translate`, prompt: `«siz» ruscha qanday?`, answer: `вы` },
        { type: `dictation`, prompt: `Eshiting va yozing`, say: `Это мама`, answer: `Это мама` },
        { type: `choice`, prompt: `Rus tilida hozirgi zamonda «bo'lmoq» fe'li:`, options: [`ishlatiladi`, `odatda tushirib qoldiriladi`, `faqat savolda`], answer: `odatda tushirib qoldiriladi`, why: `«Я студент» — «am/is/are» yo'q, xuddi o'zbekchadagi «Men talabaman» kabi.` }
      ],
      test: [
        { q: `«она» nima degani?`, options: [`u (erkak)`, `u (ayol)`, `ular`], a: 1 },
        { q: `«Men talabaman (ayol)»:`, options: [`Я студент`, `Я студентка`, `Это студент`], a: 1 },
        { q: `«они» nima degani?`, options: [`biz`, `siz`, `ular`], a: 2 },
        { q: `«Это» nima degani?`, options: [`bu`, `u`, `men`], a: 0 }
      ]
    }
  ]
};
