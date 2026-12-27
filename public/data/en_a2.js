window.CURRICULUM.en.lessons.push(
  {
    id: `en6`, title: `Past Simple: muntazam fe'llar`, level: `A2`,
    intro: `O'tgan zamon (Past Simple) muntazam fe'llarga -ed qo'shib hosil qilinadi: work → worked, play → played. Inkor: didn't + asosiy fe'l (I didn't work). Savol: Did + ega + asosiy fe'l? (Did you work?). Did bilan fe'l o'zgarmaydi.`,
    items: [
      { t: `I worked yesterday.`, uz: `Men kecha ishladim.`, say: `I worked yesterday.` },
      { t: `She played tennis.`, uz: `U (ayol) tennis o'ynadi.`, say: `She played tennis.` },
      { t: `We watched a film.`, uz: `Biz film ko'rdik.`, say: `We watched a film.` },
      { t: `They visited Samarkand last year.`, uz: `Ular o'tgan yili Samarqandga borishdi.`, say: `They visited Samarkand last year.` },
      { t: `I didn't study last night.`, uz: `Men kecha kechqurun o'qimadim.`, say: `I didn't study last night.` },
      { t: `Did you call him?`, uz: `Unga qo'ng'iroq qildingizmi?`, say: `Did you call him?` },
      { t: `yesterday / last week / ago`, uz: `kecha / o'tgan hafta / ... oldin`, say: `yesterday, last week, two days ago` }
    ],
    exercises: [
      { type: `fill`, prompt: `She ____ tennis yesterday. (play)`, answer: `played`, hint: `muntazam fe'l: -ed` },
      { type: `translate`, prompt: `«Biz film ko'rdik.» ni inglizchaga o'giring`, answer: `We watched a film` },
      { type: `build`, prompt: `«Men kecha o'qimadim» — inkor gap tuzing`, tiles: [`I`, `didn't`, `study`, `yesterday`], answer: `I didn't study yesterday`, join: ` ` },
      { type: `fill`, prompt: `Did he ____ you? (call)`, answer: `call`, hint: `did bilan fe'l asl holatda` },
      { type: `dictation`, prompt: `Eshiting va yozing`, say: `They visited Samarkand last year`, answer: `They visited Samarkand last year` }
    ],
    test: [
      { q: `«He ___ football yesterday.»`, options: [`play`, `played`, `plays`], a: 1 },
      { q: `«Did you ___ English?»`, options: [`studied`, `study`, `studying`], a: 1 },
      { q: `«I didn't ___ the film.»`, options: [`watched`, `watch`, `watching`], a: 1 },
      { q: `«ago» nima degani?`, options: [`... oldin`, `... dan keyin`, `hozir`], a: 0 }
    ]
  },
  {
    id: `en7`, title: `Past Simple: noto'g'ri fe'llar`, level: `A2`,
    intro: `Ko'p muhim fe'llar -ed qabul qilmaydi, ularning o'tgan zamon shakli alohida: go → went, have → had, see → saw, buy → bought, eat → ate, take → took, come → came, make → made. Bularni yodlash kerak. Inkor va savolda baribir did/didn't + asosiy fe'l: Did you go? — I didn't go.`,
    items: [
      { t: `go — went`, uz: `bormoq`, say: `go, went` },
      { t: `have — had`, uz: `ega bo'lmoq`, say: `have, had` },
      { t: `see — saw`, uz: `ko'rmoq`, say: `see, saw` },
      { t: `buy — bought`, uz: `sotib olmoq`, say: `buy, bought` },
      { t: `eat — ate`, uz: `yemoq`, say: `eat, ate` },
      { t: `take — took`, uz: `olmoq`, say: `take, took` },
      { t: `I went to Tashkent.`, uz: `Men Toshkentga bordim.`, say: `I went to Tashkent.` },
      { t: `She bought a new phone.`, uz: `U yangi telefon sotib oldi.`, say: `She bought a new phone.` },
      { t: `Did you see him? — No, I didn't.`, uz: `Uni ko'rdingizmi? — Yo'q.`, say: `Did you see him? No, I didn't.` }
    ],
    exercises: [
      { type: `translate`, prompt: `«go» ning o'tgan zamon shakli`, answer: `went` },
      { type: `fill`, prompt: `We ____ pizza last night. (eat)`, answer: `ate` },
      { type: `translate`, prompt: `«Men Toshkentga bordim.» ni inglizchaga o'giring`, answer: `I went to Tashkent` },
      { type: `build`, prompt: `«U yangi telefon sotib oldi.» gapini tuzing`, tiles: [`She`, `bought`, `a`, `new`, `phone`], answer: `She bought a new phone`, join: ` ` },
      { type: `choice`, prompt: `Qaysi gap to'g'ri?`, options: [`Did you went there?`, `Did you go there?`, `Do you went there?`], answer: `Did you go there?`, why: `Did bilan fe'l asl shaklda: go (went emas).` }
    ],
    test: [
      { q: `«see» → o'tgan zamon:`, options: [`seed`, `saw`, `seen`], a: 1 },
      { q: `«She ___ a book yesterday.» (buy)`, options: [`buyed`, `bought`, `buy`], a: 1 },
      { q: `«Did he ___ home?»`, options: [`went`, `go`, `goes`], a: 1 },
      { q: `«have» → o'tgan zamon:`, options: [`haved`, `has`, `had`], a: 2 }
    ]
  },
  {
    id: `en8`, title: `Kelasi zamon: will va going to`, level: `A2`,
    intro: `«Will» — shu zahoti qilingan qaror, va'da, bashorat: «I'll help you». «Be going to» — oldindan rejalashtirilgan ish yoki dalilga asoslangan bashorat: «I'm going to study medicine». Inkor: won't (will not). Savol: Will you ...?`,
    items: [
      { t: `I'll help you.`, uz: `Men sizga yordam beraman. (shu zahoti qaror)`, say: `I'll help you.` },
      { t: `I'm going to study medicine.`, uz: `Men tibbiyotda o'qimoqchiman. (reja)`, say: `I'm going to study medicine.` },
      { t: `It will rain tomorrow.`, uz: `Ertaga yomg'ir yog'adi.`, say: `It will rain tomorrow.` },
      { t: `Look at the clouds! It's going to rain.`, uz: `Bulutlarga qarang! Yomg'ir yog'adigan.`, say: `Look at the clouds! It's going to rain.` },
      { t: `I won't tell anyone.`, uz: `Men hech kimga aytmayman. (va'da)`, say: `I won't tell anyone.` },
      { t: `Will you come to the party?`, uz: `Kechaga kelasizmi?`, say: `Will you come to the party?` },
      { t: `What are you going to do?`, uz: `Nima qilmoqchisiz?`, say: `What are you going to do?` }
    ],
    exercises: [
      { type: `translate`, prompt: `«Men sizga yordam beraman.» ni inglizchaga o'giring (will)`, answer: `I will help you` },
      { type: `fill`, prompt: `I ____ tell anyone. (va'da, inkor)`, answer: `won't` },
      { type: `choice`, prompt: `Oldindan rejalashtirilgan ish uchun qaysi shakl?`, options: [`will`, `be going to`, `did`], answer: `be going to`, why: `Reja uchun «be going to» ishlatiladi.` },
      { type: `build`, prompt: `«Ertaga yomg'ir yog'adi.» gapini tuzing`, tiles: [`It`, `will`, `rain`, `tomorrow`], answer: `It will rain tomorrow`, join: ` ` },
      { type: `dictation`, prompt: `Eshiting va yozing`, say: `What are you going to do`, answer: `What are you going to do` }
    ],
    test: [
      { q: `«I ___ study medicine.» (reja)`, options: [`will`, `am going to`, `did`], a: 1 },
      { q: `«Will» dan keyin fe'l qanday bo'ladi?`, options: [`asl shaklda`, `-ing bilan`, `-ed bilan`], a: 0 },
      { q: `«won't» nima?`, options: [`will not`, `was not`, `want not`], a: 0 },
      { q: `Bulutlarga qarab: «It ___ rain.»`, options: [`will to`, `is going to`, `does`], a: 1 }
    ]
  },
  {
    id: `en9`, title: `Qiyoslash: comparative va superlative`, level: `A2`,
    intro: `Qisqa sifatlar: tall → taller → the tallest. Uzun sifatlar: more/most: beautiful → more beautiful → the most beautiful. Noto'g'ri: good → better → the best, bad → worse → the worst. Taqqoslashda «than» ishlatiladi: «Tom is taller than Ali».`,
    items: [
      { t: `tall — taller — the tallest`, uz: `baland`, say: `tall, taller, the tallest` },
      { t: `big — bigger — the biggest`, uz: `katta (undosh ikkilanadi)`, say: `big, bigger, the biggest` },
      { t: `beautiful — more beautiful — the most beautiful`, uz: `go'zal`, say: `beautiful, more beautiful, the most beautiful` },
      { t: `good — better — the best`, uz: `yaxshi`, say: `good, better, the best` },
      { t: `bad — worse — the worst`, uz: `yomon`, say: `bad, worse, the worst` },
      { t: `Tom is taller than Ali.`, uz: `Tom Alidan baland.`, say: `Tom is taller than Ali.` },
      { t: `This is the best book I've read.`, uz: `Bu men o'qigan eng yaxshi kitob.`, say: `This is the best book I've read.` },
      { t: `as ... as`, uz: `... kabi (teng)`, say: `She is as tall as me.` }
    ],
    exercises: [
      { type: `fill`, prompt: `Tom is ____ than Ali. (tall)`, answer: `taller` },
      { type: `fill`, prompt: `This is the ____ film ever. (good)`, answer: `best` },
      { type: `translate`, prompt: `«Bu kitob u kitobdan qiziqroq.» (interesting)`, answer: `This book is more interesting than that book` },
      { type: `build`, prompt: `«Samarqand Toshkentdan eski.» gapini tuzing`, tiles: [`Samarkand`, `is`, `older`, `than`, `Tashkent`], answer: `Samarkand is older than Tashkent`, join: ` ` },
      { type: `choice`, prompt: `«bad» ning superlative shakli:`, options: [`the baddest`, `the worst`, `the most bad`], answer: `the worst`, why: `bad — worse — the worst (noto'g'ri sifat).` }
    ],
    test: [
      { q: `«big» comparative:`, options: [`biger`, `bigger`, `more big`], a: 1 },
      { q: `«expensive» comparative:`, options: [`expensiver`, `more expensive`, `most expensive`], a: 1 },
      { q: `«She is ___ than me.»`, options: [`taller`, `tallest`, `more tall`], a: 0 },
      { q: `«good» superlative:`, options: [`the goodest`, `the most good`, `the best`], a: 2 }
    ]
  },
  {
    id: `en10`, title: `Modal fe'llar: can, must, should`, level: `A2`,
    intro: `Modal fe'llardan keyin fe'l asl shaklda keladi va -s qo'shilmaydi: «She can swim». Can — qila olish; must — majburiyat; should — maslahat; mustn't — taqiq; don't have to — shart emas. Farqiga e'tibor bering: «You mustn't smoke» (mumkin emas) va «You don't have to come» (kelish shart emas).`,
    items: [
      { t: `I can swim.`, uz: `Men suza olaman.`, say: `I can swim.` },
      { t: `Can I open the window?`, uz: `Derazani ochsam bo'ladimi?`, say: `Can I open the window?` },
      { t: `You must wear a seat belt.`, uz: `Xavfsizlik kamarini taqishingiz shart.`, say: `You must wear a seat belt.` },
      { t: `You should see a doctor.`, uz: `Shifokorga borganingiz yaxshi.`, say: `You should see a doctor.` },
      { t: `You mustn't smoke here.`, uz: `Bu yerda chekish mumkin emas.`, say: `You mustn't smoke here.` },
      { t: `You don't have to come.`, uz: `Kelishingiz shart emas.`, say: `You don't have to come.` },
      { t: `She can't speak French.`, uz: `U (ayol) frantsuzcha gapira olmaydi.`, say: `She can't speak French.` }
    ],
    exercises: [
      { type: `translate`, prompt: `«Men suza olaman.» ni inglizchaga o'giring`, answer: `I can swim` },
      { type: `fill`, prompt: `You ____ see a doctor. (maslahat)`, answer: `should` },
      { type: `choice`, prompt: `«Bu yerda chekish taqiqlangan» qaysi?`, options: [`You don't have to smoke here.`, `You mustn't smoke here.`, `You can smoke here.`], answer: `You mustn't smoke here.`, why: `mustn't — taqiq; don't have to — shart emas, farqi bor.` },
      { type: `build`, prompt: `«Derazani ochsam bo'ladimi?» savolini tuzing`, tiles: [`Can`, `I`, `open`, `the`, `window`], answer: `Can I open the window`, join: ` ` },
      { type: `dictation`, prompt: `Eshiting va yozing`, say: `You should see a doctor`, answer: `You should see a doctor` }
    ],
    test: [
      { q: `«She ___ speak French.» (qila olmaydi)`, options: [`can't`, `don't`, `isn't`], a: 0 },
      { q: `Modaldan keyin fe'l:`, options: [`asl shaklda`, `-s bilan`, `-ing bilan`], a: 0 },
      { q: `«You ___ come.» (shart emas)`, options: [`mustn't`, `don't have to`, `can't`], a: 1 },
      { q: `Maslahat berish uchun:`, options: [`must`, `should`, `can`], a: 1 }
    ]
  }
);
