// Asosiy ilova: holat, marshrutlash, bosh sahifa, darslar ro'yxati, lug'at, AI ustoz
(function () {
  const C = window.CURRICULUM;
  const LANGS = ['en', 'ru', 'ar'];
  const KEY = 'tutor3.v1';
  const app = document.getElementById('app');

  // ---------- holat ----------
  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    d = d || {};
    d.lang = d.lang || 'en';
    d.progress = d.progress || {};
    d.vocab = d.vocab || [];
    d.streak = d.streak || { count: 0, last: '' };
    d.chat = d.chat || { en: [], ru: [], ar: [] };
    LANGS.forEach(l => { d.chat[l] = d.chat[l] || []; });
    return d;
  }
  const S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  const today = () => new Date().toLocaleDateString('sv-SE');
  function addDays(dstr, n) { const d = new Date(dstr + 'T00:00:00'); d.setDate(d.getDate() + n); return d.toLocaleDateString('sv-SE'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

  function touchStreak() {
    const t = today();
    if (S.streak.last === t) return;
    S.streak.count = (S.streak.last === addDays(t, -1)) ? S.streak.count + 1 : 1;
    S.streak.last = t;
    save(); updateBadge();
  }
  function updateBadge() {
    // seriya uzilgan bo'lsa (kecha ham, bugun ham yo'q) ko'rsatkichni 0 qilib ko'rsatamiz
    const ok = S.streak.last === today() || S.streak.last === addDays(today(), -1);
    document.getElementById('streakBadge').textContent = '🔥 ' + (ok ? S.streak.count : 0);
  }

  let toastTimer;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  // ---------- yordamchilar ----------
  const isUnlocked = (lang, idx) => idx === 0 || !!(S.progress[C[lang].lessons[idx - 1].id] || {}).passed;
  const langKey = (speechLang) => LANGS.find(k => C[k].speechLang === speechLang) || 'en';
  function langProgress(lang) {
    const ls = C[lang].lessons;
    const passed = ls.filter(l => (S.progress[l.id] || {}).passed).length;
    return { passed, total: ls.length, pct: Math.round(passed / ls.length * 100) };
  }
  function nextLessonIdx(lang) {
    const ls = C[lang].lessons;
    const i = ls.findIndex(l => !(S.progress[l.id] || {}).passed);
    return i === -1 ? ls.length - 1 : i;
  }
  function isLetterItem(it) { return !!it.letter || /^\S\s\S$/.test(it.t); }
  function practiceText(it) {
    if (it.letter) return it.ex || it.say;
    const s = it.say || it.t;
    const m = s.match(/^[^.]{1,3}\.\s(.+)$/);
    return m ? m[1] : s;
  }
  function speakBtns(text, lang) {
    return `<button data-say="${esc(text)}" data-lang="${C[lang].speechLang}" title="Eshitish">🔊</button>` +
           `<button data-say="${esc(text)}" data-lang="${C[lang].speechLang}" data-slow="1" title="Sekin">🐢</button>`;
  }
  function addVocab(lang, it) {
    if (S.vocab.some(v => v.lang === lang && v.t === it.t)) return false;
    S.vocab.push({ lang, t: it.t, uz: it.uz, say: practiceText(it), box: 0, due: today() });
    return true;
  }
  function addLessonVocab(lang, lesson) {
    let n = 0;
    lesson.items.forEach(it => { if (!isLetterItem(it) && !it.noVocab && addVocab(lang, it)) n++; });
    save();
    return n;
  }

  // ---------- global hodisalar: ovoz va mikrofon ----------
  let warnedVoice = {};
  document.addEventListener('click', async (e) => {
    const sb = e.target.closest('[data-say]');
    if (sb) {
      const lang = sb.dataset.lang;
      if (!Audio3.hasVoice(lang) && !warnedVoice[lang]) {
        warnedVoice[lang] = true;
        toast('Qurilmangizda bu til uchun ovoz topilmadi. Tizim sozlamalaridan til ovozini o\'rnating (README ga qarang).');
      }
      const ok = await Audio3.speak(sb.dataset.say, lang, sb.dataset.slow === '1');
      if (!ok && window.speechSynthesis === undefined) toast('Brauzeringiz ovoz chiqarishni qo\'llamaydi.');
      return;
    }
    const mb = e.target.closest('[data-mic]');
    if (mb) pronounce(mb);
  });

  async function pronounce(btn) {
    const out = document.getElementById(btn.dataset.out);
    const lang = btn.dataset.lang;
    const target = btn.dataset.mic;
    if (!Audio3.canListen()) { out.innerHTML = '<div class="fb bad">Brauzeringiz mikrofon orqali tanishni qo\'llamaydi. Chrome yoki Edge dan foydalaning.</div>'; return; }
    const old = btn.innerHTML;
    btn.classList.add('rec'); btn.innerHTML = '⏺ Tinglayapman...'; btn.disabled = true;
    try {
      const heard = await Audio3.listen(lang);
      const r = Audio3.scorePronunciation(target, heard);
      touchStreak();
      const words = r.words.map(w => `<span class="w-${w.status}">${esc(w.word)}</span>`).join(' ');
      const bad = r.words.filter(w => w.status !== 'ok').map(w => w.word);
      let msg;
      if (r.score >= 85) msg = 'Ajoyib talaffuz! 👏';
      else if (r.score >= 60) msg = 'Yaxshi, lekin quyidagi so\'zlarni yana takrorlang: ' + esc(bad.join(', ')) + '. 🐢 tugmasi bilan sekin eshiting.';
      else msg = 'Hali aniq emas. Avval 🐢 bilan sekin eshiting, so\'ng aniq va balandroq ayting.';
      out.innerHTML = `<div class="fb ${r.score >= 70 ? 'ok' : 'bad'}">
        <div class="score">${r.score}/100</div>
        <div class="${C[langKey(lang)].dir === 'rtl' ? 'rtl' : ''}">${words}</div>
        <div class="muted">Eshitilgan: «${esc(heard)}»</div>
        <div>${msg}</div>
        <div class="muted">Eslatma: bu baho brauzerning nutqni tanishiga asoslangan — taxminiy.</div></div>`;
    } catch (err) {
      out.innerHTML = `<div class="fb bad">${esc(err.message)}</div>`;
    }
    btn.classList.remove('rec'); btn.innerHTML = old; btn.disabled = false;
  }

  // ---------- marshrutlash ----------
  const V = { name: 'home', idx: 0, review: null };
  function go(name, opts) {
    V.name = name; Object.assign(V, opts || {});
    document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('active', b.dataset.view === (name === 'lesson' ? 'lessons' : name)));
    render(); window.scrollTo(0, 0);
  }
  function render() {
    updateBadge();
    if (V.name === 'home') return viewHome();
    if (V.name === 'lessons') return viewLessons();
    if (V.name === 'lesson') return window.renderLesson(app, V.idx);
    if (V.name === 'vocab') return viewVocab();
    if (V.name === 'pron') return window.renderPron(app);
    if (V.name === 'tutor') return viewTutor();
  }

  // ---------- bosh sahifa ----------
  function dueCount() { return S.vocab.filter(v => v.due <= today()).length; }
  function viewHome() {
    const ai = window.__ai;
    const cards = LANGS.map(l => {
      const p = langProgress(l);
      return `<div class="card lang-card ${S.lang === l ? 'active' : ''}">
        <div class="row"><h3>${C[l].flag} ${C[l].name}</h3><span class="spacer"></span><span class="muted">${C[l].level}</span></div>
        <div class="bar"><i style="width:${p.pct}%"></i></div>
        <div class="muted">${p.passed}/${p.total} dars tugallangan (${p.pct}%)</div>
        <div class="row" style="margin-top:10px"><button data-act="continue" data-lang="${l}">${p.passed ? 'Davom etish' : 'Boshlash'}</button></div>
      </div>`;
    }).join('');
    app.innerHTML = `
      <h1>Salom! Bugun nimani o'rganamiz? 👋</h1>
      <div class="grid">${cards}</div>
      <div class="grid">
        <div class="card"><h2 style="margin-top:0">🔥 Kunlik seriya</h2>
          <div class="score">${(S.streak.last === today() || S.streak.last === addDays(today(), -1)) ? S.streak.count : 0} kun</div>
          <div class="muted">Har kuni kamida bitta mashq bajaring — seriya uzilmaydi.</div></div>
        <div class="card"><h2 style="margin-top:0">🗂️ Lug'at banki</h2>
          <div class="score">${S.vocab.length} so'z</div>
          <div class="muted">Bugun takrorlash kerak: <b>${dueCount()}</b></div>
          <div class="row" style="margin-top:8px"><button class="ghost" data-act="vocab">Takrorlash</button></div></div>
        <div class="card"><h2 style="margin-top:0">🤖 AI holati</h2>
          <div>${ai === undefined ? 'Tekshirilmoqda...' : ai ? '✅ AI ulangan — batafsil izohlar yoqilgan' : '⚠️ AI kaliti yo\'q — oddiy tekshiruv ishlaydi'}</div>
          <div class="muted">Kalitni <code>.env</code> faylida sozlang.</div></div>
      </div>`;
  }

  // ---------- darslar ro'yxati ----------
  function viewLessons() {
    const l = S.lang, ls = C[l].lessons;
    const tabs = LANGS.map(x => `<button class="${x === l ? 'active' : ''}" data-act="lang" data-lang="${x}">${C[x].flag} ${C[x].name}</button>`).join('');
    const rows = ls.map((lesson, i) => {
      const p = S.progress[lesson.id] || {};
      const open = isUnlocked(l, i);
      const head = (i === 0 || ls[i - 1].level !== lesson.level) ? `<h2>${lesson.level} daraja</h2>` : '';
      return head + `<div class="lesson-row ${open ? '' : 'locked'} ${p.passed ? 'done' : ''}">
        <div class="no">${p.passed ? '✓' : i + 1}</div>
        <div style="flex:1"><b>${esc(lesson.title)}</b>
          <div class="muted">${lesson.level} · ${lesson.items.length} ta element${p.best != null ? ' · eng yaxshi natija: ' + p.best + '%' : ''}</div></div>
        ${open ? `<button data-act="open" data-i="${i}">${p.passed ? 'Qayta ko\'rish' : 'Ochish'}</button>` : '<span title="Oldingi dars testidan 70% olish kerak">🔒</span>'}
      </div>`;
    }).join('');
    app.innerHTML = `<h1>📚 Darslar</h1><div class="tabs">${tabs}</div>${rows}
      <p class="muted">Keyingi dars ochilishi uchun oldingi dars testidan kamida 70% olish kerak.</p>`;
  }

  // ---------- lug'at ----------
  function viewVocab() {
    if (V.review) return viewReview();
    const due = dueCount();
    const rows = LANGS.map(l => {
      const list = S.vocab.filter(v => v.lang === l);
      if (!list.length) return '';
      return `<h2>${C[l].flag} ${C[l].name} (${list.length})</h2><div class="card">` + list.map(v =>
        `<div class="item"><div class="body"><div class="t ${C[l].dir === 'rtl' ? 'rtl' : ''}">${esc(v.t)}</div><div class="muted">${esc(v.uz)} · quti ${v.box + 1}/6</div></div>
        <div class="btns">${speakBtns(v.say, l)}</div></div>`).join('') + `</div>`;
    }).join('');
    app.innerHTML = `<h1>🗂️ Lug'at banki</h1>
      <div class="card row"><div><b>${S.vocab.length}</b> so'z · bugun takrorlash: <b>${due}</b></div><span class="spacer"></span>
        <button data-act="review" ${due ? '' : 'disabled'}>Takrorlashni boshlash</button></div>
      ${rows || '<div class="card muted">Hozircha so\'z yo\'q. Dars testidan o\'ting — dars so\'zlari avtomatik qo\'shiladi.</div>'}`;
  }
  function viewReview() {
    const queue = S.vocab.filter(v => v.due <= today());
    if (!queue.length) { V.review = null; toast('Bugungi takrorlash tugadi! 🎉'); return viewVocab(); }
    const v = queue[0];
    app.innerHTML = `<h1>🗂️ Takrorlash <span class="muted">(${queue.length} ta qoldi)</span></h1>
      <div class="card flash">
        <div class="big ${C[v.lang].dir === 'rtl' ? 'rtl' : ''}" style="text-align:center">${esc(v.t)}</div>
        <div class="row" style="justify-content:center;margin:10px 0">${speakBtns(v.say, v.lang)}</div>
        <div id="ans" class="muted" style="min-height:28px"></div>
        <div class="row" style="justify-content:center;margin-top:12px" id="btns"><button data-act="reveal">Javobni ko'rsatish</button></div>
      </div>
      <div class="row"><button class="ghost" data-act="exitReview">Chiqish</button></div>`;
    V.current = v;
  }
  function gradeCard(know) {
    const v = V.current; if (!v) return;
    const gaps = [1, 2, 4, 8, 16, 32];
    v.box = know ? Math.min(v.box + 1, 5) : 0;
    v.due = know ? addDays(today(), gaps[v.box]) : today();
    touchStreak(); save(); viewReview();
  }

  // ---------- AI ustoz ----------
  async function viewTutor() {
    const l = S.lang;
    const tabs = LANGS.map(x => `<button class="${x === l ? 'active' : ''}" data-act="lang" data-lang="${x}">${C[x].flag} ${C[x].name}</button>`).join('');
    const hist = S.chat[l];
    const msgs = hist.length ? hist.map(m => msgHtml(m, l)).join('') :
      `<div class="msg bot">Salom, men Ustoz Laylo! 👩‍🏫 ${esc(C[l].name)} bo'yicha istalgan savolni bering yoki shu tilda yozing/gapiring — xatolaringizni tushuntirib beraman.</div>`;
    app.innerHTML = `<h1>💬 AI ustoz</h1><div class="tabs">${tabs}</div>
      <div class="card"><div class="chat" id="chat">${msgs}</div>
        <div id="micOut"></div>
        <div class="row" style="margin-top:10px">
          <input type="text" id="chatIn" placeholder="Savol yoki ${esc(C[l].name)}da gap yozing..." style="flex:1;min-width:180px" ${C[l].dir === 'rtl' ? 'dir="rtl"' : ''}>
          <button id="micChat" class="ghost" title="Gapirish">🎤</button>
          <button id="sendChat">Yuborish</button></div>
        ${l === 'ar' ? `<div class="kbd" id="kbd">${'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء ة ى'.split(' ').map(c => `<button data-ch="${c}">${c}</button>`).join('')}<button data-ch=" ">␣</button></div>` : ''}
      </div>`;
    const box = document.getElementById('chat'); box.scrollTop = box.scrollHeight;
    const input = document.getElementById('chatIn');
    document.getElementById('sendChat').onclick = () => sendChat();
    input.onkeydown = (e) => { if (e.key === 'Enter') sendChat(); };
    document.getElementById('micChat').onclick = async () => {
      const b = document.getElementById('micChat');
      b.classList.add('rec');
      try { input.value = await Audio3.listen(C[l].speechLang); sendChat(); }
      catch (err) { toast(err.message); }
      b.classList.remove('rec');
    };
    const kbd = document.getElementById('kbd');
    if (kbd) kbd.onclick = (e) => { const b = e.target.closest('[data-ch]'); if (b) { input.value += b.dataset.ch; input.focus(); } };
  }
  function msgHtml(m, lang) {
    let extra = '';
    if (m.role === 'bot') {
      const quotes = [...m.text.matchAll(/[«"“]([^«»"“”]{2,80})[»"”]/g)].map(x => x[1]).slice(0, 3);
      extra = quotes.map(q => `<div class="row" style="margin-top:6px"><span class="muted">${esc(q)}</span>${speakBtns(q, lang)}</div>`).join('');
    }
    return `<div class="msg ${m.role}">${esc(m.text)}${extra}</div>`;
  }
  async function sendChat() {
    const l = S.lang, input = document.getElementById('chatIn');
    const text = input.value.trim(); if (!text) return;
    input.value = '';
    const hist = S.chat[l];
    const box = document.getElementById('chat');
    if (!hist.length) box.innerHTML = '';
    hist.push({ role: 'user', text });
    box.insertAdjacentHTML('beforeend', msgHtml({ role: 'user', text }, l) + '<div class="msg bot" id="typing">Ustoz yozmoqda...</div>');
    box.scrollTop = box.scrollHeight;
    touchStreak();
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: l, message: text, history: hist.slice(0, -1) }) });
      const j = await r.json();
      hist.push({ role: 'bot', text: j.reply || 'Javob olinmadi.' });
    } catch (e) { hist.push({ role: 'bot', text: 'Serverga ulanib bo\'lmadi: ' + e.message }); }
    S.chat[l] = hist.slice(-30); save();
    viewTutor();
  }

  // ---------- umumiy tugmalar ----------
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const a = b.dataset.act;
    if (a === 'continue') { S.lang = b.dataset.lang; save(); go('lesson', { idx: nextLessonIdx(S.lang) }); }
    else if (a === 'lang') { S.lang = b.dataset.lang; save(); render(); }
    else if (a === 'open') go('lesson', { idx: +b.dataset.i });
    else if (a === 'vocab') go('vocab', { review: null });
    else if (a === 'review') { V.review = true; viewReview(); }
    else if (a === 'exitReview') { V.review = null; viewVocab(); }
    else if (a === 'reveal') {
      document.getElementById('ans').innerHTML = `<b>${esc(V.current.uz)}</b>`;
      document.getElementById('btns').innerHTML = '<button data-act="know">✅ Bildim</button><button class="ghost" data-act="dont">❌ Bilmadim</button>';
    }
    else if (a === 'know') gradeCard(true);
    else if (a === 'dont') gradeCard(false);
  });

  document.getElementById('nav').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (b) go(b.dataset.view, { review: null });
  });

  // ---------- mavzu ----------
  function applyTheme() {
    const t = S.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = t;
  }
  document.getElementById('themeBtn').onclick = () => {
    S.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; save(); applyTheme();
  };
  applyTheme();

  // ---------- ishga tushirish ----------
  window.App = { S, C, LANGS, save, esc, toast, touchStreak, go, speakBtns, addLessonVocab, isLetterItem, practiceText, isUnlocked };
  fetch('/api/status').then(r => r.json()).then(j => { window.__ai = !!j.ai; if (V.name === 'home') render(); }).catch(() => { window.__ai = false; });
  window.addEventListener('DOMContentLoaded', () => go('home'));
})();
