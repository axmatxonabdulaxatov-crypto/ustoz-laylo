// Ovoz moduli: TTS (ayol ovozi) + STT (mikrofon) + talaffuz baholash
(function () {
  const FEMALE_HINT = /female|woman|zira|samantha|karen|susan|hazel|aria|jenny|libby|sonia|serena|victoria|google uk english female|svetlana|irina|milena|tatyana|katya|anna|laila|zariyah|hoda|salma|mariam|amira|maged?/i;
  const MALE_HINT = /\bmale\b|david|mark|george|james|pavel|maxim|naayf|hamed|ravi/i;
  let voices = [];

  function loadVoices() { voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(lang) {
    const base = lang.split('-')[0];
    const list = voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(base));
    if (!list.length) return null;
    return list.find(v => FEMALE_HINT.test(v.name) && !MALE_HINT.test(v.name))
        || list.find(v => !MALE_HINT.test(v.name))
        || list[0];
  }

  function hasVoice(lang) { return !!pickVoice(lang); }

  // speak(text, lang, slow)
  function speak(text, lang, slow) {
    return new Promise((resolve) => {
      if (!window.speechSynthesis) { resolve(false); return; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang;
      const v = pickVoice(lang);
      if (v) u.voice = v;
      u.rate = slow ? 0.55 : 0.95;
      u.pitch = 1.1; // ayol ovoziga yaqinroq
      u.onend = () => resolve(true);
      u.onerror = () => resolve(false);
      speechSynthesis.speak(u);
    });
  }

  // ---- STT ----
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function canListen() { return !!SR; }

  function listen(lang) {
    return new Promise((resolve, reject) => {
      if (!SR) { reject(new Error('Brauzer mikrofon orqali tanishni qo\'llamaydi. Chrome yoki Edge ishlating.')); return; }
      const rec = new SR();
      rec.lang = lang;
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      let done = false;
      rec.onresult = (e) => { done = true; resolve(e.results[0][0].transcript); };
      rec.onerror = (e) => {
        const map = { 'not-allowed': 'Mikrofonga ruxsat berilmadi.', 'no-speech': 'Ovoz eshitilmadi. Yana urinib ko\'ring.', 'audio-capture': 'Mikrofon topilmadi.' };
        reject(new Error(map[e.error] || ('Xato: ' + e.error)));
      };
      rec.onend = () => { if (!done) reject(new Error('Ovoz eshitilmadi. Yana urinib ko\'ring.')); };
      try { rec.start(); } catch (e) { reject(e); }
    });
  }

  // ---- Talaffuz baholash ----
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[ً-ٰٟ]/g, '')
      .replace(/ё/g, 'е')
      .replace(/[.,!?;:«»"()\-—،؟]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function sim(a, b) { const L = Math.max(a.length, b.length); return L ? 1 - lev(a, b) / L : 1; }

  // Maqsad so'zlarni eshitilgan so'zlar bilan solishtiradi
  function scorePronunciation(target, heard) {
    const tw = norm(target).split(' ').filter(Boolean);
    const hw = norm(heard).split(' ').filter(Boolean);
    const used = new Array(hw.length).fill(false);
    const words = tw.map(w => {
      let best = 0, bi = -1;
      hw.forEach((h, i) => { if (!used[i]) { const s = sim(w, h); if (s > best) { best = s; bi = i; } } });
      if (bi >= 0 && best >= 0.5) used[bi] = true;
      const status = best >= 0.85 ? 'ok' : best >= 0.5 ? 'mid' : 'bad';
      return { word: w, status, sim: best, heard: bi >= 0 ? hw[bi] : '' };
    });
    const total = words.reduce((s, w) => s + (w.sim >= 0.5 ? w.sim : 0), 0);
    const score = tw.length ? Math.round((total / tw.length) * 100) : 0;
    return { score, words };
  }

  window.Audio3 = { speak, hasVoice, listen, canListen, scorePronunciation, norm };
})();
