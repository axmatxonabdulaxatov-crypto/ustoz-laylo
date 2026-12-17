window.CURRICULUM.en.lessons.push(
  {
    id: `en21`, title: `Inversion va ta'kid`, level: `C1`,
    intro: `Ta'kid va rasmiy uslub uchun inversiya (so'z tartibini o'zgartirish) ishlatiladi: salbiy ma'noli ibora gap boshiga chiqsa, yordamchi fe'l egadan oldin keladi. «Never have I seen...», «Rarely does he complain», «Not only did she win, but she also...», «Hardly had I arrived when...», «Only after... did I realise...». Cleft gaplar: «It was John who called».`,
    items: [
      { t: `Never have I seen such a view.`, uz: `Men hech qachon bunday manzarani ko'rmaganman.`, say: `Never have I seen such a view.` },
      { t: `Rarely does he complain.`, uz: `U kamdan-kam shikoyat qiladi.`, say: `Rarely does he complain.` },
      { t: `Not only did she win, but she also broke the record.`, uz: `U nafaqat yutdi, balki rekordni ham yangiladi.`, say: `Not only did she win, but she also broke the record.` },
      { t: `Hardly had I arrived when it started to rain.`, uz: `Men yetib kelishim bilan yomg'ir boshlandi.`, say: `Hardly had I arrived when it started to rain.` },
      { t: `Only after the meeting did I understand the problem.`, uz: `Faqat yig'ilishdan keyingina muammoni tushundim.`, say: `Only after the meeting did I understand the problem.` },
      { t: `It was John who called.`, uz: `Aynan Jon qo'ng'iroq qildi. (cleft)`, say: `It was John who called.` }
    ],
    exercises: [
      { type: `fill`, prompt: `Never ____ I seen such a view.`, answer: `have` },
      { type: `fill`, prompt: `Rarely ____ he complain. (does/do)`, answer: `does` },
      { type: `build`, prompt: `«Hech qachon bunday gapni eshitmaganman.» gapini tuzing`, tiles: [`Never`, `have`, `I`, `heard`, `such`, `a`, `thing`], answer: `Never have I heard such a thing`, join: ` ` },
      { type: `choice`, prompt: `Qaysi gap to'g'ri?`, options: [`Not only she won, but...`, `Not only did she win, but...`, `Not only she did win, but...`], answer: `Not only did she win, but...`, why: `Not only dan keyin yordamchi fe'l ega oldidan: did she win.` },
      { type: `write`, prompt: `Inversiyadan kamida 3 marta foydalanib, hayotingizdagi esda qolarli voqea haqida 4–5 gap yozing (Never..., Rarely..., Not only...).`, min: 50, answer: `Never have I felt so nervous as on the day of my interview. Not only did I forget my documents, but I also arrived late. Hardly had I sat down when the manager started asking difficult questions. Only after I left did I realise that I had actually done well.` }
    ],
    test: [
      { q: `«Seldom ___ he travel abroad.»`, options: [`does`, `do`, `is`], a: 0 },
      { q: `Inversiya qaysi ibora bilan bo'ladi?`, options: [`Never`, `Always`, `Often`], a: 0 },
      { q: `«Hardly had she left ___ he called.»`, options: [`when`, `then`, `than`], a: 0 },
      { q: `Inversiya qanday uslubga xos?`, options: [`rasmiy`, `norasmiy`, `faqat og'zaki`], a: 0 }
    ]
  },
  {
    id: `en22`, title: `Wish, if only va aralash shart gaplar`, level: `C1`,
    intro: `«Wish / if only» pushaymonlik va istakni bildiradi. Hozirgi holatdan afsus: wish + Past Simple («I wish I had more time»). O'tmishdan afsus: wish + Past Perfect («I wish I had studied harder»). Kelajakdagi narsadan noroziligi: wish + would («I wish he would stop»). Mixed conditional: «If I had taken that job, I would be rich now» (o'tmish sababi → hozirgi natija).`,
    items: [
      { t: `I wish I had more time.`, uz: `Kashki vaqtim ko'p bo'lsa. (hozirgi)`, say: `I wish I had more time.` },
      { t: `I wish I had studied harder.`, uz: `Kashki qattiqroq o'qiganimda. (o'tmish)`, say: `I wish I had studied harder.` },
      { t: `I wish he would stop talking.`, uz: `Kashki u gapirishni to'xtatsa. (norozilik)`, say: `I wish he would stop talking.` },
      { t: `If only I knew the answer!`, uz: `Kashki javobni bilsam!`, say: `If only I knew the answer!` },
      { t: `If only I hadn't said that.`, uz: `Kashki buni aytmaganimda.`, say: `If only I hadn't said that.` },
      { t: `If I had taken that job, I would be rich now.`, uz: `O'sha ishni olganimda, hozir boy bo'lardim. (mixed)`, say: `If I had taken that job, I would be rich now.` }
    ],
    exercises: [
      { type: `fill`, prompt: `I wish I ____ more free time. (have — hozirgi afsus)`, answer: `had` },
      { type: `fill`, prompt: `I wish I ____ studied harder. (o'tmish afsus)`, answer: `had` },
      { type: `fill`, prompt: `I wish he ____ stop making noise. (norozilik)`, answer: `would` },
      { type: `translate`, prompt: `«Kashki javobni bilsam!» ni inglizchaga o'giring (If only)`, answer: `If only I knew the answer` },
      { type: `write`, prompt: `Hayotingiz haqida 4–5 ta afsus/istakni wish yoki if only bilan yozing, 1 ta mixed conditional ham qo'shing.`, min: 50, answer: `I wish I had started learning English earlier. I wish I had more free time to read. If only I could travel more often. I wish my neighbours would be quieter at night. If I had chosen a different university, I would be working abroad now.` }
    ],
    test: [
      { q: `Hozirgi holatdan afsus:`, options: [`wish + Past Simple`, `wish + will`, `wish + V3`], a: 0 },
      { q: `O'tmishdan afsus:`, options: [`wish + Past Perfect`, `wish + would`, `wish + Present`], a: 0 },
      { q: `«I wish it ___ stop raining.»`, options: [`will`, `would`, `did`], a: 1 },
      { q: `Mixed conditional qanday?`, options: [`o'tmish sababi → hozirgi natija`, `faqat kelajak`, `faqat umumiy haqiqat`], a: 0 }
    ]
  },
  {
    id: `en23`, title: `IELTS Writing Task 2: tuzilishi`, level: `C1`,
    intro: `Task 2 — 250+ so'zli insho, 40 daqiqa. Tuzilishi 4 qismdan: (1) Kirish — mavzuni paraphrase qilish + fikringiz (thesis). (2) 1-asosiy paragraf — birinchi fikr + izoh + misol. (3) 2-asosiy paragraf — ikkinchi fikr yoki qarama-qarshi tomon. (4) Xulosa — fikrni qisqa takrorlash. Band 7+ uchun: mavzuga to'liq javob, izchil bog'lanish, boy lug'at, murakkab grammatika va kam xato.`,
    items: [
      { t: `Some people believe that... while others argue that...`, uz: `Kirish: ikki fikrni ko'rsatish`, say: `Some people believe that, while others argue that.` },
      { t: `In my opinion, ...`, uz: `Mening fikrimcha, ...`, say: `In my opinion.` },
      { t: `This essay will discuss both views.`, uz: `Bu inshoda ikkala fikr muhokama qilinadi.`, say: `This essay will discuss both views.` },
      { t: `One of the main reasons for this is...`, uz: `Buning asosiy sabablaridan biri...`, say: `One of the main reasons for this is...` },
      { t: `For example, ...`, uz: `Masalan, ... (misol keltirish)`, say: `For example,` },
      { t: `On the other hand, ...`, uz: `Boshqa tomondan, ...`, say: `On the other hand,` },
      { t: `To sum up, I firmly believe that...`, uz: `Xulosa qilib, men qat'iy ishonamanki...`, say: `To sum up, I firmly believe that.` }
    ],
    exercises: [
      { type: `choice`, prompt: `Task 2 da minimal so'z soni:`, options: [`150`, `250`, `500`], answer: `250`, why: `Task 2 uchun kamida 250 so'z, Task 1 uchun 150.` },
      { type: `choice`, prompt: `Kirish paragrafida nima bo'ladi?`, options: [`faqat misol`, `mavzuni paraphrase + fikringiz`, `yangi fikr`], answer: `mavzuni paraphrase + fikringiz`, why: `Kirishda savolni boshqacha ifodalaysiz va pozitsiyangizni aytasiz.` },
      { type: `translate`, prompt: `«Boshqa tomondan» ni inglizchaga o'giring`, answer: `On the other hand` },
      { type: `write`, prompt: `Task 2 mavzusi: «Some people think that children should start learning a foreign language at primary school. Do you agree or disagree?» — to'liq insho yozing (kirish, 2 asosiy paragraf, xulosa).`, min: 250, answer: `It is often argued that foreign languages should be taught from primary school. I strongly agree with this view for two main reasons. Firstly, young children acquire languages more naturally. For example, children who start early often develop a better accent. Secondly, early learning builds confidence and opens future opportunities. On the other hand, a heavy workload may cause stress, but this can be avoided with playful lessons. To sum up, I firmly believe that early language education benefits children.` }
    ],
    test: [
      { q: `Insho nechta asosiy qismdan iborat?`, options: [`2`, `4`, `6`], a: 1 },
      { q: `Xulosada nima qilinadi?`, options: [`yangi fikr qo'shiladi`, `fikr qisqa takrorlanadi`, `misol keltiriladi`], a: 1 },
      { q: `Task 2 uchun vaqt:`, options: [`20 daqiqa`, `40 daqiqa`, `60 daqiqa`], a: 1 },
      { q: `«To sum up» qayerda?`, options: [`kirishda`, `xulosada`, `o'rtada`], a: 1 }
    ]
  },
  {
    id: `en24`, title: `Collocations va idiomalar`, level: `C1`,
    intro: `Collocation — birga ishlatiladigan so'zlar: make a decision (take a decision emas), do homework, heavy rain, strong tea. Ularni to'g'ri ishlatish lug'at bahosini oshiradi. Idiomalar sezgirlik bilan ishlatiladi: «a piece of cake» (juda oson), «break the ice» (muloqotni boshlash), «once in a blue moon» (juda kamdan-kam).`,
    items: [
      { t: `make a decision`, uz: `qaror qabul qilmoq`, say: `make a decision` },
      { t: `do research`, uz: `tadqiqot o'tkazmoq`, say: `do research` },
      { t: `take part in`, uz: `... da qatnashmoq`, say: `take part in` },
      { t: `heavy traffic`, uz: `og'ir tirbandlik`, say: `heavy traffic` },
      { t: `a piece of cake`, uz: `juda oson ish`, say: `a piece of cake` },
      { t: `break the ice`, uz: `muz eritmoq (suhbatni boshlamoq)`, say: `break the ice` },
      { t: `once in a blue moon`, uz: `juda kamdan-kam`, say: `once in a blue moon` },
      { t: `under pressure`, uz: `bosim ostida`, say: `under pressure` }
    ],
    exercises: [
      { type: `fill`, prompt: `She had to ____ a difficult decision.`, answer: `make` },
      { type: `fill`, prompt: `The exam was a piece of ____.`, answer: `cake` },
      { type: `choice`, prompt: `Qaysi to'g'ri collocation?`, options: [`do a decision`, `make a decision`, `take a decision of`], answer: `make a decision`, why: `Make a decision — qat'iy collocation.` },
      { type: `translate`, prompt: `«Juda kamdan-kam» (idioma) — inglizcha`, answer: `once in a blue moon` },
      { type: `write`, prompt: `Kamida 4 ta collocation yoki idioma ishlatib (make a decision, take part in, break the ice, under pressure...) o'zingizning bir kuningiz haqida yozing.`, min: 50, answer: `Last week I had to make an important decision about my studies. I took part in a conference, where I felt under pressure because I had to speak in public. I broke the ice with a joke, and the presentation turned out to be a piece of cake. I only feel that confident once in a blue moon.` }
    ],
    test: [
      { q: `«___ homework»`, options: [`make`, `do`, `take`], a: 1 },
      { q: `«break the ice» nima degani?`, options: [`muzni sindirmoq`, `suhbatni boshlamoq`, `sovuqqa chiqmoq`], a: 1 },
      { q: `«heavy» qaysi bilan collocation?`, options: [`rain`, `fast`, `tall`], a: 0 },
      { q: `«a piece of cake» nima degani?`, options: [`tort`, `juda oson`, `shirin`], a: 1 }
    ]
  },
  {
    id: `en25`, title: `Hedging va akademik uslub`, level: `C1`,
    intro: `Akademik yozuv va IELTS Speaking Part 3 da qat'iy gapirishdan qochib, ehtiyotkor ifodalar ishlatiladi (hedging): «It seems that...», «This may lead to...», «tends to», «in most cases», «arguably». Task 1 uchun grafiklar tili: rise sharply, fall gradually, remain stable, peak at, account for 20%. Rasmiy yozuvda qisqartmalar (don't, can't) ishlatilmaydi.`,
    items: [
      { t: `It seems that this approach is effective.`, uz: `Bu yondashuv samarali ko'rinadi.`, say: `It seems that this approach is effective.` },
      { t: `This may lead to serious problems.`, uz: `Bu jiddiy muammolarga olib kelishi mumkin.`, say: `This may lead to serious problems.` },
      { t: `Young people tend to spend more time online.`, uz: `Yoshlar internetda ko'proq vaqt o'tkazishga moyil.`, say: `Young people tend to spend more time online.` },
      { t: `Arguably, education is the most important factor.`, uz: `Aytish mumkinki, ta'lim eng muhim omil.`, say: `Arguably, education is the most important factor.` },
      { t: `The number rose sharply in 2020.`, uz: `Son 2020-yilda keskin oshdi.`, say: `The number rose sharply in 2020.` },
      { t: `Sales remained stable.`, uz: `Savdo barqaror qoldi.`, say: `Sales remained stable.` },
      { t: `Exports accounted for 20% of the total.`, uz: `Eksport jamining 20% ini tashkil qildi.`, say: `Exports accounted for 20% of the total.` }
    ],
    exercises: [
      { type: `fill`, prompt: `Young people ____ to spend more time online.`, answer: `tend` },
      { type: `fill`, prompt: `The number rose ____ in 2020. (keskin)`, answer: `sharply` },
      { type: `choice`, prompt: `Qaysi gap ehtiyotkorroq (hedged)?`, options: [`This will solve the problem.`, `This may help to solve the problem.`, `This solves everything.`], answer: `This may help to solve the problem.`, why: `may help — ehtiyotkor, akademik uslub.` },
      { type: `translate`, prompt: `«Savdo barqaror qoldi.» ni inglizchaga o'giring`, answer: `Sales remained stable` },
      { type: `write`, prompt: `Quyidagi ma'lumotni tasvirlang (IELTS Task 1 uslubida, 5–6 gap): «2010-yilda internet foydalanuvchilari 20% edi, 2015-yilda 45%, 2020-yilda 70%, 2023-yilda 72%.»`, min: 60, answer: `The graph shows the percentage of internet users between 2010 and 2023. In 2010, only 20% of people used the internet. This figure more than doubled to 45% in 2015 and then rose sharply to 70% by 2020. After that, the growth slowed down, and the figure remained almost stable at 72% in 2023. Overall, internet use increased significantly over the period.` }
    ],
    test: [
      { q: `Hedging nima?`, options: [`ehtiyotkor ifodalar`, `qat'iy da'volar`, `qisqartmalar`], a: 0 },
      { q: `«fall gradually» nima degani?`, options: [`sekin pasaymoq`, `keskin oshmoq`, `barqaror qolmoq`], a: 0 },
      { q: `Rasmiy yozuvda qisqartmalar:`, options: [`ishlatiladi`, `ishlatilmaydi`, `faqat savolda`], a: 1 },
      { q: `«account for 20%» nima degani?`, options: [`20% ni tashkil qilmoq`, `20% ga oshirmoq`, `20% yo'qotmoq`], a: 0 }
    ]
  }
);
