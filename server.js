// Uch tilli repetitor — nol-bog'liqlik server (faqat Node 18+ kerak)
const http = require('http');
const fs = require('fs');
const path = require('path');

// ---- .env ni qo'lda o'qish (dotenv kerak emas) ----
try {
  const envFile = fs.readFileSync(path.join(__dirname, '.env'), 'utf8');
  for (const line of envFile.split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
} catch (e) { /* .env yo'q bo'lsa ham ishlayveradi */ }

const PORT = process.env.PORT || 3000;
const PROVIDER = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';
const OPENAI_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

const PUBLIC = path.join(__dirname, 'public');

// ---- Himoya: parol va so'rovlar chegarasi ----
const crypto = require('crypto');
const APP_PASSWORD = process.env.APP_PASSWORD || '';
function safeEq(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}
const hits = new Map();
function clientIp(req) {
  return (String(req.headers['x-forwarded-for'] || '').split(',')[0].trim()) || req.socket.remoteAddress || 'unknown';
}
function limited(key, max, windowMs) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || now - h.t > windowMs) { hits.set(key, { n: 1, t: now }); return false; }
  h.n++;
  return h.n > max;
}
setInterval(() => { const now = Date.now(); for (const [k, v] of hits) if (now - v.t > 3600e3) hits.delete(k); }, 600e3).unref();
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

const LANG_NAMES = { ar: 'Arabic', en: 'English', ru: 'Russian' };

function aiConfigured() {
  return PROVIDER === 'openai' ? !!OPENAI_KEY : !!GEMINI_KEY;
}

// ---- AI chaqiruv (Gemini yoki OpenAI) ----
async function callAI(system, user, wantJson) {
  if (PROVIDER === 'openai') {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + OPENAI_KEY },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        temperature: 0.2,
        messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
        ...(wantJson ? { response_format: { type: 'json_object' } } : {})
      })
    });
    if (!r.ok) throw new Error('OpenAI xatosi: ' + r.status + ' ' + (await r.text()).slice(0, 200));
    const j = await r.json();
    return j.choices[0].message.content;
  }
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + GEMINI_MODEL + ':generateContent?key=' + GEMINI_KEY;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: {
        temperature: 0.2,
        ...(wantJson ? { responseMimeType: 'application/json' } : {})
      }
    })
  });
  if (!r.ok) throw new Error('Gemini xatosi: ' + r.status + ' ' + (await r.text()).slice(0, 200));
  const j = await r.json();
  return (j.candidates && j.candidates[0] && j.candidates[0].content.parts.map(p => p.text).join('')) || '';
}

function parseJsonLoose(text) {
  try { return JSON.parse(text); } catch (e) {}
  const m = text.match(/\{[\s\S]*\}/);
  if (m) { try { return JSON.parse(m[0]); } catch (e) {} }
  return null;
}

// ---- Mahalliy (AI kalitsiz) zaxira tekshiruvchi ----
function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[ً-ٰٟ]/g, '')       // arabcha harakatlarni olib tashlash
    .replace(/[.,!?;:«»"'()\-—،؟]/g, ' ')
    .replace(/ё/g, 'е')
    .replace(/\s+/g, ' ')
    .trim();
}
function localCheck(answer, expected) {
  const a = normalize(answer), e = normalize(expected);
  if (!a) return { correct: false, errors: ['Javob bo\'sh'], corrected_text: expected, explanation_uz: 'Hech narsa yozilmadi. To\'g\'ri javob: ' + expected };
  if (a === e) return { correct: true, errors: [], corrected_text: expected, explanation_uz: 'Barakalla! Javob to\'g\'ri.' };
  const aw = a.split(' '), ew = e.split(' ');
  const wrong = ew.filter(w => !aw.includes(w));
  const extra = aw.filter(w => !ew.includes(w));
  const errors = [];
  if (wrong.length) errors.push('Yetishmayotgan yoki xato so\'zlar: ' + wrong.join(', '));
  if (extra.length) errors.push('Ortiqcha yoki noto\'g\'ri so\'zlar: ' + extra.join(', '));
  return {
    correct: false, errors, corrected_text: expected,
    explanation_uz: 'Javobingiz to\'liq mos kelmadi. To\'g\'ri variant: ' + expected +
      '. (Batafsil izoh uchun .env fayliga AI kalitini qo\'shing.)'
  };
}

// ---- Erkin yozuv (IELTS Writing uslubida) baholash ----
async function handleWrite(lang, prompt, answer, sample) {
  const words = String(answer || '').trim().split(/\s+/).filter(Boolean).length;
  if (!aiConfigured()) {
    return {
      correct: false, band: null, errors: ['AI kaliti sozlanmagan, shuning uchun yozuvingiz baholanmadi (' + words + ' so\'z yozdingiz).'],
      corrected_text: sample || '',
      explanation_uz: 'Erkin yozuvni baholash uchun AI kerak. .env fayliga kalit qo\'shing. Hozircha namunaviy javob bilan o\'zingiz solishtirib ko\'ring.',
      source: 'local'
    };
  }
  const system =
    'You are an experienced IELTS-style examiner and ' + (LANG_NAMES[lang] || 'language') + ' teacher for a native Uzbek speaker. ' +
    'Assess the student\'s text against the task. Score four criteria from 0 to 9 in 0.5 steps (task response/achievement, coherence and cohesion, lexical resource, grammatical range and accuracy) ' +
    'and give the overall band as their average rounded to the nearest 0.5. This is only an estimate for practice, not an official score; be realistic and do not inflate. ' +
    'For non-English languages use the same 0–9 scale as a rough general proficiency estimate. ' +
    'Return ONLY JSON: {"band":number,"criteria":{"task":number,"coherence":number,"lexis":number,"grammar":number},"errors":[string],"corrected_text":string,"explanation_uz":string}. ' +
    '"errors" lists the most important concrete mistakes (max 6), quoting the wrong phrase and the fix. ' +
    '"corrected_text" is a corrected and improved version of the student\'s own text in the target language. ' +
    '"errors" and "explanation_uz" must be in Uzbek (Latin script); explanation_uz gives 2–4 short tips on how to raise the band.';
  const user = JSON.stringify({ task: prompt, word_count: words, student_text: answer });
  try {
    const out = parseJsonLoose(await callAI(system, user, true));
    if (out && typeof out.band === 'number') {
      const c = out.criteria || {};
      const crit = (c.task != null) ? ' [Topshiriq: ' + c.task + ' · Izchillik: ' + c.coherence + ' · Lug\'at: ' + c.lexis + ' · Grammatika: ' + c.grammar + ']' : '';
      return {
        correct: out.band >= 6, band: out.band,
        errors: Array.isArray(out.errors) ? out.errors : [],
        corrected_text: out.corrected_text || '',
        explanation_uz: (out.explanation_uz || '') + crit,
        source: 'ai'
      };
    }
  } catch (e) { console.error(e.message); }
  return { correct: false, band: null, errors: ['AI bilan bog\'lanib bo\'lmadi. Keyinroq urinib ko\'ring.'], corrected_text: sample || '', explanation_uz: '', source: 'error' };
}

// ---- /api/check ----
async function handleCheck(body) {
  const { lang, prompt, expected, kind, spoken } = body;
  const answer = String(body.answer == null ? '' : body.answer).slice(0, 6000);
  if (kind === 'write') return handleWrite(lang, prompt, answer, expected);
  if (!aiConfigured()) return { ...localCheck(answer, expected), source: 'local' };
  const system =
    'You are a strict but kind ' + (LANG_NAMES[lang] || 'language') + ' teacher for a native Uzbek speaker (beginner). ' +
    'Check the student\'s answer for grammar, spelling, word order and meaning. ' +
    (kind === 'speaking' ? 'The answer is a speech-to-text transcript, so ignore punctuation and capitalization; judge pronunciation indirectly by which words were missed. ' : '') +
    'Accept any fully correct alternative, not only the reference answer. ' +
    (lang === 'ar' ? 'Short vowel marks (harakat) are optional for a beginner; do not count their absence as an error. ' : '') +
    'Return ONLY JSON: {"correct":boolean,"errors":[string],"corrected_text":string,"explanation_uz":string}. ' +
    'Write "errors" and "explanation_uz" in Uzbek (Latin script): say what is wrong, why, and the correct form. ' +
    'corrected_text stays in the target language.';
  const user = JSON.stringify({ exercise: prompt, reference_answer: expected, student_answer: answer || spoken || '' });
  try {
    const out = parseJsonLoose(await callAI(system, user, true));
    if (out && typeof out.correct === 'boolean') {
      return {
        correct: out.correct,
        errors: Array.isArray(out.errors) ? out.errors : [],
        corrected_text: out.corrected_text || expected,
        explanation_uz: out.explanation_uz || '',
        source: 'ai'
      };
    }
  } catch (e) { console.error(e.message); }
  return { ...localCheck(answer, expected), source: 'local-fallback' };
}

// ---- /api/chat ----
async function handleChat(body) {
  const { lang, history } = body;
  const message = String(body.message || '').slice(0, 2000);
  if (!aiConfigured()) {
    return { reply: 'AI kaliti sozlanmagan. .env fayliga GEMINI_API_KEY (yoki OPENAI_API_KEY) qo\'shing, shunda men to\'liq javob bera olaman.', source: 'none' };
  }
  const system =
    'You are "Ustoz Laylo", a friendly female tutor teaching ' + (LANG_NAMES[lang] || 'a language') +
    ' to a native Uzbek speaker who may be a complete beginner. Explain in Uzbek (Latin script). ' +
    'Give target-language examples with Uzbek translations. Keep answers short (max ~120 words). ' +
    'If the student writes in the target language, gently correct mistakes and explain in Uzbek.';
  const hist = Array.isArray(history) ? history.slice(-6).map(h => (h.role === 'user' ? 'Talaba: ' : 'Ustoz: ') + h.text).join('\n') : '';
  try {
    const reply = await callAI(system, (hist ? hist + '\n' : '') + 'Talaba: ' + message, false);
    return { reply: reply.trim(), source: 'ai' };
  } catch (e) {
    console.error(e.message);
    return { reply: 'AI bilan bog\'lanishda xato: ' + e.message, source: 'error' };
  }
}

// ---- HTTP ----
function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 1e6) { req.destroy(); reject(new Error('Katta')); } });
    req.on('end', () => { try { resolve(JSON.parse(data || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}
function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  let url;
  try {
    // '//' yoki '//host' ko'rinishidagi manzillar URL ni buzmasligi uchun bosh slashlar bittaga keltiriladi
    url = new URL(String(req.url || '/').replace(/^\/{2,}/, '/'), 'http://localhost');
  } catch (e) {
    res.writeHead(400); return res.end('Noto\'g\'ri manzil');
  }
  try {
    if (req.method === 'GET' && url.pathname === '/api/status') {
      return sendJson(res, 200, { ai: aiConfigured(), provider: PROVIDER, needsPassword: !!APP_PASSWORD });
    }
    if (url.pathname.startsWith('/api/')) {
      const ip = clientIp(req);
      if (APP_PASSWORD && !safeEq(req.headers['x-app-password'] || '', APP_PASSWORD)) {
        if (limited('fail:' + ip, 10, 10 * 60e3)) return sendJson(res, 429, { error: 'Juda ko\'p urinish. Keyinroq urinib ko\'ring.' });
        return sendJson(res, 401, { error: 'Parol kerak' });
      }
      if (url.pathname !== '/api/login' && limited('api:' + ip, 40, 60e3)) {
        return sendJson(res, 429, { error: 'So\'rovlar juda ko\'p. Bir daqiqadan keyin urinib ko\'ring.' });
      }
      if (req.method === 'POST' && url.pathname === '/api/login') return sendJson(res, 200, { ok: true });
    }
    if (req.method === 'POST' && url.pathname === '/api/check') return sendJson(res, 200, await handleCheck(await readBody(req)));
    if (req.method === 'POST' && url.pathname === '/api/chat') return sendJson(res, 200, await handleChat(await readBody(req)));

    // statik fayllar
    let p = decodeURIComponent(url.pathname);
    if (p === '/') p = '/index.html';
    const file = path.normalize(path.join(PUBLIC, p));
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); return res.end('Taqiqlangan'); }
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end('Topilmadi'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  } catch (e) {
    if (e instanceof URIError) return sendJson(res, 400, { error: 'Noto\'g\'ri manzil' });
    console.error(e);
    sendJson(res, 500, { error: 'Server xatosi' });
  }
});

server.listen(PORT, () => {
  if (!APP_PASSWORD) console.log('DIQQAT: APP_PASSWORD o\'rnatilmagan. Internetga chiqarsangiz, serveringiz himoyasiz bo\'ladi!');
  console.log('Repetitor ishga tushdi: http://localhost:' + PORT);
  console.log(aiConfigured() ? 'AI: ' + PROVIDER + ' ulangan' : 'AI kaliti yo\'q — mahalliy tekshiruv rejimi (.env ni sozlang)');
});
