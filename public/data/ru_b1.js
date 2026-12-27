window.CURRICULUM.ru.lessons.push(
  {
    id: `ru12`, title: `Roditelniy kelishik va «нет»`, level: `B1`,
    intro: `Roditelniy kelishik (kimning? nimaning? kim(ni)ng yo'qligi?). «У меня есть» — borlik: «У меня есть брат» (ega nominativ). «У меня нет» — yo'qlik: «У меня нет брата» (Roditelniy!). Shakllar: книга → книги, сестра → сестры, брат → брата, дом → дома, неделя → недели, окно → окна. Miqdor: бутылка воды, кусок хлеба.`,
    items: [
      { t: `У меня есть брат.`, uz: `Mening akam bor.`, say: `У меня есть брат.` },
      { t: `У меня нет брата.`, uz: `Mening akam yo'q.`, say: `У меня нет брата.` },
      { t: `У меня нет времени.`, uz: `Mening vaqtim yo'q.`, say: `У меня нет времени.` },
      { t: `Здесь нет воды.`, uz: `Bu yerda suv yo'q.`, say: `Здесь нет воды.` },
      { t: `У неё нет сестры.`, uz: `Uning singlisi/opasi yo'q.`, say: `У неё нет сестры.` },
      { t: `бутылка воды`, uz: `bir shisha suv`, say: `бутылка воды` },
      { t: `дом моего друга`, uz: `do'stimning uyi`, say: `дом моего друга` }
    ],
    exercises: [
      { type: `fill`, prompt: `У меня нет ____ . (сестра)`, answer: `сестры` },
      { type: `fill`, prompt: `Здесь нет ____ . (вода)`, answer: `воды` },
      { type: `fill`, prompt: `У него нет ____ . (брат)`, answer: `брата` },
      { type: `translate`, prompt: `«Mening vaqtim yo'q.» ni ruschaga o'giring`, answer: `У меня нет времени` },
      { type: `write`, prompt: `Oilangiz haqida 4–5 gap yozing: kimlaringiz bor, kimlaringiz yo'q (У меня есть..., У меня нет...).`, min: 25, answer: `У меня есть старший брат и младшая сестра. У меня нет дедушки, но есть бабушка. У брата есть машина, а у сестры нет телефона. У нас нет собаки.` }
    ],
    test: [
      { q: `«У меня нет ___» (книга)`, options: [`книга`, `книгу`, `книги`], a: 2 },
      { q: `«нет» dan keyin qaysi kelishik?`, options: [`Roditelniy`, `Vinitelniy`, `Datelniy`], a: 0 },
      { q: `«Здесь нет ___» (время)`, options: [`время`, `времени`, `временем`], a: 1 },
      { q: `«У меня есть брат» da «брат»:`, options: [`Nominativ`, `Roditelniy`, `Datelniy`], a: 0 }
    ]
  },
  {
    id: `ru13`, title: `Datelniy kelishik (kimga? nimaga?)`, level: `B1`,
    intro: `Datelniy kelishik «kimga? nimaga?» savoliga javob. Olmoshlar: мне, тебе, ему, ей, нам, вам, им. Ot: книга → книге, брат → брату, мама → маме. Ko'p iboralar Datelniy bilan: «Мне нравится чай» (menga choy yoqadi), «Мне 20 лет», «Мне холодно», «Мне нужно идти».`,
    items: [
      { t: `Мне нравится чай.`, uz: `Menga choy yoqadi.`, say: `Мне нравится чай.` },
      { t: `Ей нравится музыка.`, uz: `Unga (ayol) musiqa yoqadi.`, say: `Ей нравится музыка.` },
      { t: `Мне двадцать лет.`, uz: `Men yigirma yoshdaman.`, say: `Мне двадцать лет.` },
      { t: `Мне холодно.`, uz: `Menga sovuq (men sovqotyapman).`, say: `Мне холодно.` },
      { t: `Мне нужно идти.`, uz: `Menga ketish kerak.`, say: `Мне нужно идти.` },
      { t: `Я даю книгу брату.`, uz: `Men kitobni akamga beraman.`, say: `Я даю книгу брату.` },
      { t: `Он звонит маме.`, uz: `U onasiga qo'ng'iroq qiladi.`, say: `Он звонит маме.` }
    ],
    exercises: [
      { type: `fill`, prompt: `____ нравится чай. (я)`, answer: `Мне` },
      { type: `fill`, prompt: `____ холодно. (он)`, answer: `Ему` },
      { type: `fill`, prompt: `Я даю книгу ____ . (брат)`, answer: `брату` },
      { type: `translate`, prompt: `«Menga ketish kerak.» ni ruschaga o'giring`, answer: `Мне нужно идти` },
      { type: `dictation`, prompt: `Eshiting va yozing`, say: `Ей нравится музыка`, answer: `Ей нравится музыка` }
    ],
    test: [
      { q: `«она» → Datelniy:`, options: [`её`, `ей`, `она`], a: 1 },
      { q: `«___ двадцать лет» (я)`, options: [`Я`, `Меня`, `Мне`], a: 2 },
      { q: `«мама» → «Я звоню ___»`, options: [`маме`, `маму`, `мамой`], a: 0 },
      { q: `Datelniy savoli:`, options: [`кому? чему?`, `где?`, `кого? что?`], a: 0 }
    ]
  },
  {
    id: `ru14`, title: `Tvoritelniy kelishik (kim bilan? kim bo'lib?)`, level: `B1`,
    intro: `Tvoritelniy kelishik: «с + Tvoritelniy» — «bilan» ma'nosida (с другом, с мамой), kasb va holat bildiradi (работать врачом, стать учителем). Shakllar: брат → братом, друг → другом, мама → мамой, школа → школой, учитель → учителем. Olmoshlar: со мной, с тобой, с ним, с ней, с нами, с вами, с ними.`,
    items: [
      { t: `Я иду в кино с другом.`, uz: `Men do'stim bilan kinoga ketyapman.`, say: `Я иду в кино с другом.` },
      { t: `Она пьёт чай с лимоном.`, uz: `U limonli choy ichadi.`, say: `Она пьёт чай с лимоном.` },
      { t: `Я говорю с мамой.`, uz: `Men onam bilan gaplashyapman.`, say: `Я говорю с мамой.` },
      { t: `Мой брат работает врачом.`, uz: `Akam shifokor bo'lib ishlaydi.`, say: `Мой брат работает врачом.` },
      { t: `Он стал учителем.`, uz: `U o'qituvchi bo'ldi.`, say: `Он стал учителем.` },
      { t: `Пойдёшь со мной?`, uz: `Men bilan borasanmi?`, say: `Пойдёшь со мной?` }
    ],
    exercises: [
      { type: `fill`, prompt: `Я говорю с ____ . (мама)`, answer: `мамой` },
      { type: `fill`, prompt: `Он работает ____ . (врач)`, answer: `врачом` },
      { type: `fill`, prompt: `Я иду в кино с ____ . (друг)`, answer: `другом` },
      { type: `translate`, prompt: `«Men bilan borasanmi?» ni ruschaga o'giring`, answer: `Пойдёшь со мной` },
      { type: `write`, prompt: `Hafta oxiri rejangiz haqida 4 gap yozing, kim bilan nima qilishingizni ko'rsating (с другом, с семьёй, с сестрой...).`, min: 25, answer: `В субботу я пойду в парк с друзьями. Мы будем гулять и разговаривать. В воскресенье я буду обедать с семьёй. Вечером я позвоню сестре.` }
    ],
    test: [
      { q: `«с ___» (брат)`, options: [`братом`, `брата`, `брату`], a: 0 },
      { q: `«Он работает ___» (учитель)`, options: [`учитель`, `учителем`, `учителя`], a: 1 },
      { q: `«со мной» nima degani?`, options: [`mensiz`, `men bilan`, `mening`], a: 1 },
      { q: `«мама» → «с ___»`, options: [`мамой`, `маму`, `мамы`], a: 0 }
    ]
  },
  {
    id: `ru15`, title: `Kelasi zamon`, level: `B1`,
    intro: `Kelasi zamon 2 xil: murakkab — «быть» + nomaydon: «я буду читать» (jarayon); oddiy — tugallovchi fe'l: «я прочитаю» (natija). «Быть» tuslanishi: я буду, ты будешь, он будет, мы будем, вы будете, они будут. «Завтра будет дождь» — ertaga yomg'ir bo'ladi.`,
    items: [
      { t: `Я буду работать завтра.`, uz: `Men ertaga ishlayman.`, say: `Я буду работать завтра.` },
      { t: `Мы будем жить в Ташкенте.`, uz: `Biz Toshkentda yashaymiz.`, say: `Мы будем жить в Ташкенте.` },
      { t: `Что ты будешь делать?`, uz: `Nima qilmoqchisan?`, say: `Что ты будешь делать?` },
      { t: `Завтра будет холодно.`, uz: `Ertaga sovuq bo'ladi.`, say: `Завтра будет холодно.` },
      { t: `Они будут учиться в университете.`, uz: `Ular universitetda o'qishadi.`, say: `Они будут учиться в университете.` },
      { t: `Я прочитаю эту книгу.`, uz: `Men bu kitobni o'qib chiqaman.`, say: `Я прочитаю эту книгу.` }
    ],
    exercises: [
      { type: `fill`, prompt: `Завтра я ____ работать. (быть)`, answer: `буду` },
      { type: `fill`, prompt: `Мы ____ жить здесь. (быть)`, answer: `будем` },
      { type: `fill`, prompt: `Они ____ учиться. (быть)`, answer: `будут` },
      { type: `translate`, prompt: `«Nima qilmoqchisan?» ni ruschaga o'giring`, answer: `Что ты будешь делать` },
      { type: `write`, prompt: `Kelasi yilgi rejalaringiz haqida 4–5 gap yozing (Я буду..., Я поеду..., Я прочитаю...).`, min: 30, answer: `В следующем году я буду учить русский язык каждый день. Я поеду в Москву. Я прочитаю десять книг. Мы с другом будем работать вместе.` }
    ],
    test: [
      { q: `«Мы ___ читать» (kelasi)`, options: [`будем`, `будет`, `были`], a: 0 },
      { q: `«он ___» (быть, kelasi)`, options: [`будешь`, `будет`, `буду`], a: 1 },
      { q: `«Я прочитаю» qaysi zamon?`, options: [`kelasi (tugallovchi)`, `o'tgan`, `hozirgi`], a: 0 },
      { q: `«ты ___ делать»`, options: [`буду`, `будешь`, `будут`], a: 1 }
    ]
  },
  {
    id: `ru16`, title: `Fe'l ko'rinishi: nomaydon va tugallovchi`, level: `B1`,
    intro: `Rus fe'li ikki ko'rinishda bo'ladi. Nesovershenny (qanday jarayon? takror?): «Я читал книгу» — o'qirdim, o'qiyotgan edim. Sovershenny (natija, tugallanganlik): «Я прочитал книгу» — o'qib bo'ldim. Juftliklar: делать — сделать, писать — написать, покупать — купить, читать — прочитать, говорить — сказать.`,
    items: [
      { t: `делать — сделать`, uz: `qilmoq`, say: `делать, сделать` },
      { t: `писать — написать`, uz: `yozmoq`, say: `писать, написать` },
      { t: `покупать — купить`, uz: `sotib olmoq`, say: `покупать, купить` },
      { t: `читать — прочитать`, uz: `o'qimoq / o'qib chiqmoq`, say: `читать, прочитать` },
      { t: `Вчера я весь день читал книгу.`, uz: `Kecha kun bo'yi kitob o'qidim. (jarayon)`, say: `Вчера я весь день читал книгу.` },
      { t: `Я уже прочитал эту книгу.`, uz: `Men bu kitobni allaqachon o'qib bo'ldim. (natija)`, say: `Я уже прочитал эту книгу.` },
      { t: `Он каждый день пишет письма.`, uz: `U har kuni xat yozadi. (takror)`, say: `Он каждый день пишет письма.` }
    ],
    exercises: [
      { type: `choice`, prompt: `«Вчера я весь день ____ книгу.»`, options: [`читал`, `прочитал`], answer: `читал`, why: `«весь день» — jarayon, shuning uchun nesovershenny.` },
      { type: `choice`, prompt: `«Я уже ____ письмо.»`, options: [`писал`, `написал`], answer: `написал`, why: `«уже» natijani bildiradi — sovershenny.` },
      { type: `fill`, prompt: `Вчера я ____ хлеб. (купить / покупать — natija)`, answer: `купил` },
      { type: `translate`, prompt: `«Men xatni yozib bo'ldim.» ni ruschaga o'giring (erkak)`, answer: `Я написал письмо` },
      { type: `write`, prompt: `Kechagi kuningiz haqida 4–5 gap yozing: nima qilganingizni (jarayon) va nimani tugatganingizni (natija) ko'rsating.`, min: 35, answer: `Вчера я весь день занимался. Утром я читал статью, а потом прочитал целую главу книги. Днём я писал письмо другу и наконец написал его. Вечером мы с мамой готовили ужин.` }
    ],
    test: [
      { q: `Natijani bildiradigan ko'rinish:`, options: [`sovershenny`, `nesovershenny`, `ikkalasi`], a: 0 },
      { q: `«читать» ning sovershenny jufti:`, options: [`прочитать`, `прочесть`, `читаться`], a: 0 },
      { q: `«каждый день» bilan odatda:`, options: [`nesovershenny`, `sovershenny`, `hech qaysi`], a: 0 },
      { q: `«купить» qaysi ko'rinish?`, options: [`nesovershenny`, `sovershenny`, `o'tgan zamon`], a: 1 }
    ]
  }
);
