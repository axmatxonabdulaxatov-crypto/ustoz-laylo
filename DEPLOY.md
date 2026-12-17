# Internetga joylash va telefonga o'rnatish (shaxsiy foydalanish uchun)

Natija: kompyuteringiz o'chiq bo'lsa ham, telefoningizdan ilovani ochasiz. Play Market kerak emas.

Vaqt: taxminan 20–30 daqiqa. Hammasini telefon yoki kompyuter brauzerida qilsa bo'ladi.

## 0. Tayyorlab oling
- **Gemini kaliti:** https://aistudio.google.com/apikey → «Create API key» (bepul daraja bor). Kalitni hech kimga ko'rsatmang.
- **O'zingiz o'ylab topgan parol:** ilovani faqat siz ochishingiz uchun (kamida 8 belgi).

## 1. Fayllarni GitHub ga yuklash
1. https://github.com da bepul hisob oching.
2. **New repository** → nomi: `ustoz-laylo` → **Private** (yopiq) ni tanlang → Create.
3. **uploading an existing file** havolasini bosing va zip ichidagi **barcha fayl va papkalarni** (`server.js`, `public`, `package.json`, `render.yaml`, ...) sudrab tashlang → **Commit changes**.
4. ⚠️ `.env` faylini **hech qachon** yuklamang (kalit ochilib qoladi). Sizda faqat `.env.example` bor, u xavfsiz.

## 2. Render.com da ishga tushirish
1. https://render.com → **Get Started** → **GitHub bilan kirish**.
2. **New +** → **Web Service** → `ustoz-laylo` repozitoriyasini tanlang.
3. Sozlamalar: **Runtime:** Node · **Build Command:** `npm install` · **Start Command:** `node server.js` · **Instance Type:** Free.
4. **Environment Variables** bo'limida 3 ta qiymat qo'shing:
   - `APP_PASSWORD` = siz o'ylab topgan parol
   - `GEMINI_API_KEY` = Gemini kaliti
   - `AI_PROVIDER` = `gemini`
5. **Create Web Service** → 2–5 daqiqa kuting. Tepada `https://ustoz-laylo-xxxx.onrender.com` ko'rinishidagi havola paydo bo'ladi.

## 3. Telefonga o'rnatish (Android, Chrome)
1. Havolani Chrome da oching. Parol so'raydi, kiriting (telefon eslab qoladi).
2. Menyu (⋮) → **Add to Home screen / Ilovani o'rnatish** → **Install**.
3. Bosh ekranda «Ustoz Laylo» ikonkasi paydo bo'ladi. Oddiy ilova kabi ochiladi.

## Bilib qo'ying
- **Bepul xosting «uxlaydi»:** taxminan 15 daqiqa ishlatmasangiz, server uxlaydi va keyingi ochilishda 30–60 soniya kutasiz. Keyin tez ishlaydi. (Bepul tarif shartlari o'zgarib turadi, render.com da tekshiring.)
- **Darslar oflayn ham ochiladi**, lekin AI chat va yozuvni tekshirish internet talab qiladi.
- **Progress telefoningiz brauzerida saqlanadi.** Boshqa qurilmada alohida boshlanadi. Brauzer ma'lumotini tozalasangiz yoki ilovani o'chirsangiz, o'chib ketadi.
- **Xavfsizlik:** serverda parol bor va so'rovlar chegaralangan (daqiqasiga 40 ta), shuning uchun begonalar kalitingizni ishlata olmaydi. Parol sizib chiqsa, Render da `APP_PASSWORD` ni almashtiring. Kalit sizib chiqsa, Google AI Studio da kalitni o'chirib yangisini oling.
- **Kod yangilash:** GitHub dagi faylni almashtirsangiz, Render o'zi qayta joylaydi.
- **Mikrofon** (talaffuz tekshiruvi) Chrome da, HTTPS havola orqali ishlaydi. Render havolasi HTTPS, shuning uchun muammo bo'lmaydi.
