window.CURRICULUM.en.lessons.push(
  {
    id: `en11`, title: `Present Perfect`, level: `B1`,
    intro: `Present Perfect = have/has + fe'lning 3-shakli (V3). Natijasi hozirga aloqador yoki hayotdagi tajriba haqida: «I have visited Dubai». Vaqt aniq aytilmaydi. Belgilari: ever, never, already, yet, just, for, since. «For» — davomiylik (for two years), «since» — boshlanish nuqtasi (since 2020). Aniq o'tgan vaqt bilan (yesterday) ishlatilmaydi — u yerda Past Simple.`,
    items: [
      { t: `I have visited Dubai.`, uz: `Men Dubayga borganman. (tajriba)`, say: `I have visited Dubai.` },
      { t: `She has just finished.`, uz: `U hozirgina tugatdi.`, say: `She has just finished.` },
      { t: `Have you ever eaten sushi?`, uz: `Hech suši yeganmisiz?`, say: `Have you ever eaten sushi?` },
      { t: `I have never seen snow.`, uz: `Men hech qachon qor ko'rmaganman.`, say: `I have never seen snow.` },
      { t: `I haven't done it yet.`, uz: `Men buni hali qilmadim.`, say: `I haven't done it yet.` },
      { t: `I have lived here for five years.`, uz: `Men bu yerda besh yildan beri yashayman.`, say: `I have lived here for five years.` },
      { t: `He has worked here since 2020.`, uz: `U 2020-yildan beri shu yerda ishlaydi.`, say: `He has worked here since 2020.` }
    ],
    exercises: [
      { type: `fill`, prompt: `I have ____ to London. (go — V3: been)`, answer: `been`, hint: `have been to = borib kelganman` },
      { type: `fill`, prompt: `She has lived here ____ 2018.`, answer: `since` },
      { type: `translate`, prompt: `«Men hech qachon qor ko'rmaganman.» ni inglizchaga o'giring`, answer: `I have never seen snow` },
      { type: `build`, prompt: `«Siz hech suši yeganmisiz?» savolini tuzing`, tiles: [`Have`, `you`, `ever`, `eaten`, `sushi`], answer: `Have you ever eaten sushi`, join: ` ` },
      { type: `write`, prompt: `Hayotingizdagi 3 ta tajriba haqida Present Perfect da 3–4 gap yozing (masalan: I have visited... I have never eaten...).`, min: 25, answer: `I have visited Samarkand twice. I have never eaten sushi, but I have tried Chinese food. I have studied English for three years.` }
    ],
    test: [
      { q: `Present Perfect shakli:`, options: [`have + V3`, `did + V1`, `will + V1`], a: 0 },
      { q: `«She has lived here ___ ten years.»`, options: [`since`, `for`, `ago`], a: 1 },
      { q: `Qaysi gap to'g'ri?`, options: [`I have seen him yesterday.`, `I saw him yesterday.`, `I have saw him yesterday.`], a: 1 },
      { q: `«I haven't finished ___.»`, options: [`yet`, `already`, `ago`], a: 0 }
    ]
  },
  {
    id: `en12`, title: `Shart gaplar: zero va first conditional`, level: `B1`,
    intro: `Zero conditional — umumiy haqiqat: If + Present Simple, Present Simple. «If you heat ice, it melts». First conditional — real kelajak imkoniyati: If + Present Simple, will + fe'l. «If it rains, I will stay at home». Muhim: if qismida will ishlatilmaydi!`,
    items: [
      { t: `If you heat ice, it melts.`, uz: `Muzni isitsangiz, eriydi. (haqiqat)`, say: `If you heat ice, it melts.` },
      { t: `If it rains, I will stay at home.`, uz: `Yomg'ir yog'sa, uyda qolaman.`, say: `If it rains, I will stay at home.` },
      { t: `If you study hard, you will pass the exam.`, uz: `Qattiq o'qisangiz, imtihondan o'tasiz.`, say: `If you study hard, you will pass the exam.` },
      { t: `If I have time, I'll call you.`, uz: `Vaqtim bo'lsa, sizga qo'ng'iroq qilaman.`, say: `If I have time, I'll call you.` },
      { t: `Unless you hurry, you'll be late.`, uz: `Shoshilmasangiz, kechikasiz. (unless = if not)`, say: `Unless you hurry, you'll be late.` },
      { t: `What will you do if you miss the bus?`, uz: `Avtobusga ulgurmasangiz nima qilasiz?`, say: `What will you do if you miss the bus?` }
    ],
    exercises: [
      { type: `fill`, prompt: `If it rains, I ____ stay at home.`, answer: `will` },
      { type: `fill`, prompt: `If you ____ hard, you will pass. (study)`, answer: `study`, hint: `if qismida will yo'q` },
      { type: `choice`, prompt: `Qaysi gap to'g'ri?`, options: [`If it will rain, I stay.`, `If it rains, I will stay.`, `If it rained, I will stay.`], answer: `If it rains, I will stay.`, why: `If + Present Simple, will + fe'l.` },
      { type: `translate`, prompt: `«Vaqtim bo'lsa, sizga qo'ng'iroq qilaman.» ni inglizchaga o'giring`, answer: `If I have time, I will call you` },
      { type: `write`, prompt: `«If I pass the exam, ...» va «If I don't pass, ...» bilan boshlanuvchi 4 ta first conditional gap yozing.`, min: 30, answer: `If I pass the exam, I will celebrate with my family. If I pass, I will apply to a university. If I don't pass, I will try again next year. If I don't pass, I will study harder.` }
    ],
    test: [
      { q: `First conditional shakli:`, options: [`If + Present, will + V1`, `If + Past, would + V1`, `If + will, will + V1`], a: 0 },
      { q: `«Unless» nimani anglatadi?`, options: [`if not`, `if only`, `because`], a: 0 },
      { q: `«If you ___ ice, it melts.»`, options: [`will heat`, `heat`, `heated`], a: 1 },
      { q: `Haqiqat (suv 100° da qaynaydi) uchun:`, options: [`zero conditional`, `third conditional`, `first conditional`], a: 0 }
    ]
  },
  {
    id: `en13`, title: `Passive voice (majhul nisbat)`, level: `B1`,
    intro: `Passive — ish-harakat bajaruvchisi muhim bo'lmaganda yoki noma'lum bo'lganda. Shakl: be + V3. Present: «English is spoken here». Past: «The book was written in 1990». Present Perfect: «The work has been done». Bajaruvchi kerak bo'lsa, by bilan: «by a famous author».`,
    items: [
      { t: `English is spoken here.`, uz: `Bu yerda inglizcha gapiriladi.`, say: `English is spoken here.` },
      { t: `The book was written in 1990.`, uz: `Kitob 1990-yilda yozilgan.`, say: `The book was written in 1990.` },
      { t: `The windows were cleaned yesterday.`, uz: `Derazalar kecha tozalandi.`, say: `The windows were cleaned yesterday.` },
      { t: `The work has been done.`, uz: `Ish bajarildi.`, say: `The work has been done.` },
      { t: `The letter will be sent tomorrow.`, uz: `Xat ertaga yuboriladi.`, say: `The letter will be sent tomorrow.` },
      { t: `The song was written by a famous singer.`, uz: `Qo'shiqni mashhur xonanda yozgan.`, say: `The song was written by a famous singer.` }
    ],
    exercises: [
      { type: `fill`, prompt: `The book ____ written in 1990. (be, past)`, answer: `was` },
      { type: `fill`, prompt: `English is ____ here. (speak)`, answer: `spoken` },
      { type: `translate`, prompt: `«Xat ertaga yuboriladi.» ni inglizchaga o'giring`, answer: `The letter will be sent tomorrow` },
      { type: `build`, prompt: `«Derazalar kecha tozalandi.» gapini tuzing`, tiles: [`The`, `windows`, `were`, `cleaned`, `yesterday`], answer: `The windows were cleaned yesterday`, join: ` ` },
      { type: `write`, prompt: `Passive yordamida o'zingiz yashayotgan shahar/mamlakat haqida 4 ta gap yozing (masalan: Cotton is grown..., The city was founded...).`, min: 30, answer: `Cotton is grown in Uzbekistan. Many tourists are attracted by the old architecture. The city was founded more than two thousand years ago. New roads are being built.` }
    ],
    test: [
      { q: `Passive shakli:`, options: [`be + V3`, `have + V1`, `will + V2`], a: 0 },
      { q: `«The window ___ broken yesterday.»`, options: [`is`, `was`, `has`], a: 1 },
      { q: `Bajaruvchini ko'rsatish uchun:`, options: [`by`, `for`, `with`], a: 0 },
      { q: `«Cars ___ in this factory.» (make, hozirgi)`, options: [`make`, `are made`, `were make`], a: 1 }
    ]
  },
  {
    id: `en14`, title: `Reported speech (ko'chirma gap)`, level: `B1`,
    intro: `Birovning so'zini ko'chirma gapga o'tkazganda zamon bir qadam «orqaga» suriladi: Present Simple → Past Simple, will → would, can → could, am/is → was/were. Olmoshlar va vaqt so'zlari ham o'zgaradi: today → that day, tomorrow → the next day. «said that» yoki «told me that».`,
    items: [
      { t: `"I am tired." → She said she was tired.`, uz: `«Men charchadim» → U charchaganini aytdi.`, say: `She said she was tired.` },
      { t: `"I work here." → He said he worked there.`, uz: `Present Simple → Past Simple`, say: `He said he worked there.` },
      { t: `"I will help." → She said she would help.`, uz: `will → would`, say: `She said she would help.` },
      { t: `"I can swim." → He said he could swim.`, uz: `can → could`, say: `He said he could swim.` },
      { t: `He told me that he was busy.`, uz: `U menga band ekanini aytdi. (told + kimga)`, say: `He told me that he was busy.` },
      { t: `tomorrow → the next day`, uz: `vaqt so'zlari o'zgaradi`, say: `tomorrow becomes the next day` }
    ],
    exercises: [
      { type: `fill`, prompt: `"I am happy." → She said she ____ happy.`, answer: `was` },
      { type: `fill`, prompt: `"I will call you." → He said he ____ call me.`, answer: `would` },
      { type: `translate`, prompt: `"I can swim." — ko'chirma gapga aylantiring: He said he ...`, answer: `He said he could swim` },
      { type: `choice`, prompt: `Qaysi to'g'ri?`, options: [`He said me that he was busy.`, `He told me that he was busy.`, `He told that he was busy me.`], answer: `He told me that he was busy.`, why: `told dan keyin kimga aytilgani darhol keladi (told me).` },
      { type: `write`, prompt: `Do'stingiz sizga nima deganini ko'chirma gapda 4 ta gapda yozing (He said that..., She told me that...).`, min: 30, answer: `My friend said that he was moving to Tashkent. He told me that he had found a new job. He said that he would visit me every month. She told me that she couldn't come to the party.` }
    ],
    test: [
      { q: `«will» ko'chirma gapda:`, options: [`would`, `will`, `was`], a: 0 },
      { q: `«He said, "I work."» →`, options: [`He said he works.`, `He said he worked.`, `He said he will work.`], a: 1 },
      { q: `«tomorrow» →`, options: [`the next day`, `the day before`, `today`], a: 0 },
      { q: `«can» →`, options: [`could`, `can`, `would`], a: 0 }
    ]
  },
  {
    id: `en15`, title: `Gerund va Infinitive`, level: `B1`,
    intro: `Ba'zi fe'llardan keyin -ing (gerund), ba'zilaridan keyin to + fe'l (infinitive) keladi. Gerund: enjoy, finish, avoid, mind, suggest — «I enjoy reading». Infinitive: want, decide, hope, plan, need — «I want to learn». Ikkalasi ham mumkin, ma'no bir xil: like, love, start. Ma'no o'zgaradi: stop doing (to'xtatmoq) / stop to do (to'xtab ... qilmoq).`,
    items: [
      { t: `I enjoy reading.`, uz: `Men o'qishni yoqtiraman.`, say: `I enjoy reading.` },
      { t: `She finished doing homework.`, uz: `U uy vazifasini tugatdi.`, say: `She finished doing homework.` },
      { t: `I want to learn Arabic.`, uz: `Men arab tilini o'rganmoqchiman.`, say: `I want to learn Arabic.` },
      { t: `We decided to go home.`, uz: `Biz uyga ketishga qaror qildik.`, say: `We decided to go home.` },
      { t: `He avoids eating sweets.`, uz: `U shirinlik yeyishdan o'zini tiyadi.`, say: `He avoids eating sweets.` },
      { t: `She stopped smoking.`, uz: `U chekishni tashladi.`, say: `She stopped smoking.` },
      { t: `He stopped to buy water.`, uz: `U suv olish uchun to'xtadi.`, say: `He stopped to buy water.` }
    ],
    exercises: [
      { type: `fill`, prompt: `I enjoy ____ music. (listen)`, answer: `listening` },
      { type: `fill`, prompt: `We decided ____ home. (go)`, answer: `to go` },
      { type: `choice`, prompt: `«She stopped smoking.» nima degani?`, options: [`U chekishni tashladi`, `U chekish uchun to'xtadi`, `U chekmoqchi`], answer: `U chekishni tashladi`, why: `stop + -ing = to'xtatmoq; stop + to = ... qilish uchun to'xtamoq.` },
      { type: `translate`, prompt: `«Men arab tilini o'rganmoqchiman.» ni inglizchaga o'giring`, answer: `I want to learn Arabic` },
      { type: `write`, prompt: `Qiziqishlaringiz va rejalaringiz haqida 4–5 gap yozing (I enjoy..., I want to..., I plan to..., I avoid...).`, min: 35, answer: `I enjoy reading books and listening to music. I want to learn three languages. I plan to study abroad next year. I avoid eating fast food because I'm trying to stay healthy.` }
    ],
    test: [
      { q: `«I enjoy ___.»`, options: [`to swim`, `swimming`, `swim`], a: 1 },
      { q: `«She wants ___ a doctor.»`, options: [`being`, `to be`, `be`], a: 1 },
      { q: `«He finished ___ the report.»`, options: [`write`, `to write`, `writing`], a: 2 },
      { q: `«hope» dan keyin:`, options: [`-ing`, `to + fe'l`, `V3`], a: 1 }
    ]
  }
);
