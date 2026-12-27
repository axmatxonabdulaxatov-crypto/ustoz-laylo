# 🎓 Ustoz Laylo — 3 tilli repetitor (Arab · Ingliz · Rus)

O'zbek tilida so'zlashuvchilar uchun: alifbodan boshlab o'rganish, ayol ovozida talaffuz, mikrofon orqali talaffuz tekshiruvi, AI bilan uy vazifasi tekshiruvi.

**Hech qanday paket o'rnatish shart emas** — faqat Node.js (18 yoki yangiroq) kerak.

## Ishga tushirish

1. Node.js o'rnating: https://nodejs.org (LTS versiya)
2. Papkada terminal oching va:

```
node server.js
```

3. Brauzerda oching: **http://localhost:3000**

> Eng yaxshi ishlashi uchun **Google Chrome** yoki **Microsoft Edge** ishlating (mikrofon/talaffuz funksiyasi shu brauzerlarda bor).

## Internetga joylash (telefonda ishlatish uchun)

Kompyuteringiz o'chiq bo'lsa ham ishlashi uchun serverni internetga joylang va telefonga ilova sifatida o'rnating. Bosqichma-bosqich qo'llanma: **DEPLOY.md**. Joylashda `APP_PASSWORD` o'rnatish shart (kalitingiz himoyasi uchun).

## AI ni yoqish (ixtiyoriy, lekin tavsiya etiladi)

AI kalitisiz dastur ishlaydi, lekin xato javoblarga faqat oddiy izoh beradi. AI bilan batafsil o'zbekcha tushuntirish va «Ustoz» chati ishlaydi.

1. `.env.example` faylini `.env` deb nusxalang
2. Kalit oling (Gemini bepul darajasi bor): https://aistudio.google.com/apikey
3. `.env` ichida `GEMINI_API_KEY=` ga kalitni yozing
4. Serverni qayta ishga tushiring

OpenAI ishlatmoqchi bo'lsangiz: `AI_PROVIDER=openai` va `OPENAI_API_KEY=...`. Kalit faqat serverda saqlanadi, brauzerga chiqmaydi.

## Ovoz (ayol ovozi) haqida

Dastur qurilmangizdagi (brauzer/tizim) ovozlardan foydalanadi va ayol ovozini avtomatik tanlaydi. Ovoz sifati qurilmangizga bog'liq:

- **Windows:** Sozlamalar → Vaqt va til → Nutq → ovoz qo'shish (Arabcha, Ruscha). Edge brauzeri eng sifatli «Natural» ovozlarga ega.
- **Android/Chrome:** Sozlamalar → Matndan nutqqa (Google TTS) → tillarni yuklab oling.
- **iPhone/Mac:** Sozlamalar → Maxsus imkoniyatlar → Aytib berish → Ovozlar → til qo'shing.

Agar tilingiz uchun ovoz topilmasa, dastur sizni darsda ogohlantiradi.

## Imkoniyatlar

- 3 til, **65 ta dars**: ingliz 25 (A1→C1, IELTS yo'nalishi), rus 20 (A1→C1), arab 20 (A1→C1). Alifbo → salomlashish → sonlar → grammatika → akademik/rasmiy uslub
- ✍️ Erkin yozuv mashqlari (B1 dan boshlab): AI matningizni 0–9 «band» shkalasida taxminan baholaydi, xatolarni o'zbekcha tushuntiradi va tuzatilgan variantni ko'rsatadi (ingliz tilida IELTS Task 1/Task 2 uslubi)
- Arab tilida yozish mashqlari uchun ekrandagi arab klaviaturasi
- Arab harflari: yakka / boshida / o'rtada / oxirida shakllari, harakatlar (fatha, kasra, damma, sukun, shadda, tanvin), RTL yozuv
- Har bir harf, so'z, gap uchun 🔊 oddiy va 🐢 sekin tezlikda eshitish
- 🎤 Mikrofon: gapiring → 0–100 ball, noto'g'ri so'zlar rangli ko'rsatiladi
- Mashqlar: tarjima, gap tuzish (tugmalarni bosib), diktant, bo'sh joyni to'ldirish, tanlov, tinglab topish
- Test: 70% dan kam bo'lsa keyingi dars qulflangan qoladi
- Lug'at banki + oraliq takrorlash (6 bosqichli quti tizimi)
- Kunlik seriya, har til uchun progress, qorong'i/yorug' mavzu
- 💬 AI ustoz chati (matn yoki ovoz bilan)

Progress brauzeringizda (localStorage) saqlanadi.

## Yangi dars qo'shish

`public/data/en.js`, `ru.js` yoki `ar.js` faylining `lessons` massiviga shu shaklda qo'shing:

```js
{
  id: `en6`, title: `Dars nomi`, level: `A2`,
  intro: `Qisqa tushuntirish (o'zbekcha)`,
  items: [ { t: `Hello`, uz: `Salom`, say: `Hello` } ],
  exercises: [
    { type: `translate`, prompt: `...`, answer: `...` },            // yozma tarjima (AI tekshiradi)
    { type: `fill`, prompt: `She ____ a teacher.`, answer: `is` },
    { type: `dictation`, prompt: `Eshiting va yozing`, say: `...`, answer: `...` },
    { type: `write`, prompt: `Mavzu va topshiriq`, min: 50, answer: `Namunaviy javob` },   // erkin yozuv (AI baholaydi)
    { type: `build`, prompt: `...`, tiles: [`I`,`am`], answer: `I am`, join: ` ` },
    { type: `choice`, prompt: `...`, options: [`a`,`b`], answer: `a`, why: `izoh` },
    { type: `listen`, prompt: `...`, say: `...`, options: [`a`,`b`], answer: `a` }
  ],
  test: [ { q: `savol`, options: [`a`,`b`,`c`], a: 0 } ]   // a = to'g'ri variant indeksi
}
```

## Cheklovlar (halol eslatma)

- **Talaffuz bahosi taxminiy.** U brauzerning nutqni matnga aylantirishiga asoslangan: brauzer sizni tushungan so'zni «to'g'ri» deb hisoblaydi. Tovush darajasidagi (masalan, arabcha ع, ح, ق) nozik xatolarni aniq ushlay olmaydi. Professional baholash uchun Azure Pronunciation Assessment kabi xizmat kerak.
- **Mikrofon tanish** brauzer orqali Google/Microsoft serverlariga yuboriladi va internet talab qiladi. Firefox qo'llab-quvvatlamaydi.
- **Ovoz sifati** qurilmangizdagi ovozlarga bog'liq (yuqoridagi bo'limga qarang). Arab tili ovozi ba'zi qurilmalarda yo'q.
- **Gap tuzish mashqi** tugmalarni bosib bajariladi (sudrash emas) — telefonda qulayroq.
- **IELTS 8 haqida halol eslatma:** dastur grammatika, lug'at va yozuvni C1 gacha olib boradi va IELTS Writing uchun mashq beradi, lekin **IELTS 8 uchun bu yetarli emas**. Tinglash (Listening), o'qish (Reading) va jonli suhbat (Speaking) uchun alohida mashq kerak: Cambridge IELTS kitoblari, haqiqiy audio, ona tilida so'zlashuvchi bilan gaplashish. «Band» bahosi AI taxmini — rasmiy imtihon bali emas, real balldan ±1 farq qilishi mumkin.
- **C2 darajasi** hali kiritilmagan. Mavjud darslar C1 gacha.
- **Matn sifati:** darslar sinchkovlik bilan yozilgan, lekin arab va rus tilidagi tushuntirishlarni o'zbek tilini yaxshi biladigan o'qituvchiga bir ko'rsatib chiqish tavsiya etiladi. Xato topsangiz, `public/data/` ichidagi fayllarni tahrirlang.
- **AI xarajati:** Gemini bepul darajasida cheklov bor; OpenAI pullik. Har bir noto'g'ri yozma javob 1 ta so'rov sarflaydi (to'g'ri javoblar AI siz tekshiriladi).
- Ma'lumotlar faqat shu brauzerda saqlanadi — brauzer ma'lumotlarini tozalasangiz progress o'chadi.

## Muammolar

| Muammo | Yechim |
|---|---|
| `node: command not found` | Node.js o'rnating |
| Port band (`EADDRINUSE`) | `.env` da `PORT=3001` qiling |
| Ovoz chiqmayapti | Tizimda til ovozi o'rnatilmagan (yuqoriga qarang) |
| 🎤 ishlamayapti | Chrome/Edge ishlating, mikrofon ruxsatini bering. `localhost` yoki https bo'lishi kerak |
| AI javob bermayapti | `.env` dagi kalitni va internetni tekshiring, serverni qayta ishga tushiring |

## 🗣️ Talaffuz animatsiyalari
"Talaffuz" bo'limida 29 ta qiyin tovush (arab, ingliz, rus) uchun og'iz kesimi animatsiyasi bor: til, lab, yumshoq tanglay, havo oqimi va ovoz paychalari. Darslarda tegishli harf yonida 🎬 tugmasi chiqadi.
Bu sxematik tasvir (haqiqiy video emas) va fonetik mutaxassis tomonidan tekshirilmagan — 🔊 tovush va o'qituvchi bilan solishtiring.

## 🔤 1 harf = 1 dars
Alifbo endi har bir harf uchun alohida dars: arab 28, rus 33, ingliz 26 harf (`public/data/letters.js`). Har darsda harf haqida tushuntirish, 3 ta so'z, (arabchada) harf+harakat bo'g'inlari, mashqlar va test bor. Dars tepasida umumiy progress va qadamlar (1 Darslik · 2 Mashqlar · 3 Test) ko'rinadi. Eslatma: eski «Harflar (1–4)» darslari almashtirildi, shuning uchun ularning progressi yangi darslarga ko'chmaydi.
