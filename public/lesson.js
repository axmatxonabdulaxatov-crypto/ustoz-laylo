// Dars ko'rinishi: darslik, mashqlar (tekshiruv bilan), test va qulf ochish mantiqi
(function () {
  const PASS = 70;
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function forms(ch) {
    const J = '‍';
    return [['Yakka', ch], ['Boshida', ch + J], ['O\'rtada', J + ch + J], ['Oxirida', J + ch]];
  }

  window.renderLesson = function (root, idx) {
    const { S, C, esc, save, toast, touchStreak, go, speakBtns, addLessonVocab, practiceText, isUnlocked } = window.App;
    const lang = S.lang, L = C[lang], lesson = L.lessons[idx];
    const rtl = L.dir === 'rtl' ? 'rtl' : '';
    if (!lesson || !isUnlocked(lang, idx)) { toast('Bu dars hali qulflangan 🔒'); return go('lessons'); }
    let tab = 'learn';
    const E = { i: 0, ok: 0, order: shuffle(lesson.exercises.map((_, k) => k)) };

    function shell(body) {
      const tabs = [['learn', '1 · 📖 Darslik'], ['practice', '2 · ✍️ Mashqlar'], ['test', '3 · 🏁 Test']]
        .map(([k, n]) => `<button class="${tab === k ? 'active' : ''}" data-tab="${k}">${n}</button>`).join('');
      root.innerHTML = `<div class="row"><button class="ghost" id="back">← Darslar</button><span class="spacer"></span><span class="muted">${L.flag} ${esc(L.name)} · ${lesson.level}</span></div>
        <h1>${idx + 1}. ${esc(lesson.title)}</h1>
        <div class="muted">Dars ${idx + 1} / ${L.lessons.length}${(S.progress[lesson.id] || {}).passed ? ' · ✅ tugallangan' : ''}</div><div class="bar"><i style="width:${(idx + 1) / L.lessons.length * 100}%"></i></div>
        <div class="tabs">${tabs}</div><div id="body">${body}</div>`;
      root.querySelector('#back').onclick = () => go('lessons');
      root.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    }
    function draw() { window.scrollTo(0, 0); if (tab === 'learn') drawLearn(); else if (tab === 'practice') drawPractice(); else drawTest(); }

    // ---------- darslik ----------
    function drawLearn() {
      const noVoice = !Audio3.hasVoice(L.speechLang) ? `<div class="fb bad">⚠️ Qurilmangizda ${esc(L.name)} uchun ovoz topilmadi. Tizim sozlamalaridan shu til ovozini o'rnating (README dagi «Ovoz» bo'limiga qarang).</div>` : '';
      const artBtn = (it) => { const id = window.Artic && window.Artic.find(lang, it.t); return id ? `<button data-artic="${id}" title="Og'iz animatsiyasi">🎬 Og'iz</button>` : ''; };
      const items = lesson.items.map((it, i) => {
        const target = practiceText(it);
        const mic = `<button data-mic="${esc(target)}" data-lang="${L.speechLang}" data-out="out-${i}" title="Talaffuzni tekshirish">🎤 Gapiring</button>`;
        if (it.letter) {
          return `<div class="item" style="flex-wrap:wrap"><div class="body">
            <div class="forms">${forms(it.t).map(([n, g]) => `<div><small>${n}</small><b>${g}</b></div>`).join('')}</div>
            <div style="margin-top:6px"><b>${esc(it.uz)}</b></div>
            <div class="${rtl}" style="font-size:22px">${esc(it.ex)} <span class="muted" style="font-size:14px">— ${esc(it.exUz)}</span></div></div>
            <div class="btns">${speakBtns(it.say, lang)}${artBtn(it)}<span class="muted">harf</span></div>
            <div class="btns">${speakBtns(it.ex, lang)}<span class="muted">so'z</span>${mic}</div>
            <div id="out-${i}" style="width:100%"></div></div>`;
        }
        return `<div class="item" style="flex-wrap:wrap"><div class="body"><div class="t ${rtl}">${esc(it.t)}</div><div class="muted">${esc(it.uz)}</div></div>
          <div class="btns">${speakBtns(it.say, lang)}${artBtn(it)}${mic}</div><div id="out-${i}" style="width:100%"></div></div>`;
      }).join('');
      shell(`<div class="card">${esc(lesson.intro)}</div>${noVoice}<div class="card">${items}</div>
        <div class="row">${idx > 0 ? '<button class="ghost" id="prevL">← Oldingi dars</button>' : ''}<span class="spacer"></span><button id="toPractice">Mashqlarga o'tish →</button></div>`);
      const pv = root.querySelector('#prevL'); if (pv) pv.onclick = () => go('lesson', { idx: idx - 1 });
      root.querySelector('#toPractice').onclick = () => { tab = 'practice'; draw(); };
    }

    // ---------- mashqlar ----------
    function drawPractice() {
      if (E.i >= lesson.exercises.length) {
        shell(`<div class="card"><h2 style="margin-top:0">Mashqlar tugadi! 🎉</h2>
          <div class="score">${E.ok}/${lesson.exercises.length}</div>
          <div class="muted">To'g'ri javoblar soni. Endi testga tayyormisiz?</div>
          <div class="row" style="margin-top:12px"><button id="again" class="ghost">Qayta bajarish</button><button id="toTest">Testga o'tish →</button></div></div>`);
        root.querySelector('#again').onclick = () => { E.i = 0; E.ok = 0; E.order = shuffle(E.order); draw(); };
        root.querySelector('#toTest').onclick = () => { tab = 'test'; draw(); };
        return;
      }
      const ex = lesson.exercises[E.order[E.i]];
      const head = `<div class="muted">${E.i + 1}/${lesson.exercises.length}</div><div class="bar"><i style="width:${E.i / lesson.exercises.length * 100}%"></i></div>`;
      let inner = '', getAnswer = () => '', locallyChecked = false;
      const play = (txt) => `<div class="row" style="margin-bottom:10px">${speakBtns(txt, lang)}</div>`;

      if (ex.type === 'choice' || ex.type === 'listen') {
        const opts = shuffle(ex.options);
        inner = `<div class="ex-prompt">${esc(ex.prompt)}</div>${ex.type === 'listen' ? play(ex.say) : ''}
          <div class="opts">${opts.map(o => `<button data-o="${esc(o)}" class="${/[؀-ۿ]/.test(o) ? 'rtl' : ''}">${esc(o)}</button>`).join('')}</div>`;
        locallyChecked = true;
      } else if (ex.type === 'build') {
        const tiles = shuffle(ex.tiles.map((t, k) => ({ t, k })));
        inner = `<div class="ex-prompt">${esc(ex.prompt)}</div><div class="answer-zone ${rtl}" id="zone"></div>
          <div class="tiles ${rtl}" id="tiles">${tiles.map(o => `<button class="tile" data-k="${o.k}">${esc(o.t)}</button>`).join('')}</div>`;
        locallyChecked = true;
      } else if (ex.type === 'write') {
        inner = `<div class="ex-prompt">${esc(ex.prompt)}</div>
          <textarea id="typed" rows="9" spellcheck="false" ${rtl ? 'dir="rtl"' : ''} placeholder="Matnni shu yerga yozing..."></textarea>
          <div class="muted" id="wc" style="margin-top:6px">0 so'z${ex.min ? ' · tavsiya: kamida ' + ex.min : ''}</div>`;
      } else {
        inner = `<div class="ex-prompt">${esc(ex.prompt)}</div>${ex.type === 'dictation' ? play(ex.say) : ''}
          <input type="text" id="typed" autocomplete="off" autocapitalize="off" spellcheck="false" ${rtl ? 'dir="rtl"' : ''} placeholder="Javobingizni yozing...">
          ${ex.hint ? `<div class="muted" style="margin-top:6px">💡 ${esc(ex.hint)}</div>` : ''}`;
      }
      shell(`<div class="card">${head}${inner}<div id="fb"></div>
        <div class="row" style="margin-top:12px"><button id="check">Tekshirish</button></div></div>`);

      let chosen = null, built = [];
      const fb = root.querySelector('#fb'), checkBtn = root.querySelector('#check');

      if (ex.type === 'choice' || ex.type === 'listen') {
        root.querySelectorAll('.opts button').forEach(b => b.onclick = () => {
          root.querySelectorAll('.opts button').forEach(x => x.classList.remove('sel'));
          b.classList.add('sel'); chosen = b.dataset.o;
        });
        getAnswer = () => chosen;
      }
      if (ex.type === 'build') {
        const zone = root.querySelector('#zone'), tilesEl = root.querySelector('#tiles');
        const sync = () => { zone.innerHTML = built.map((k, p) => `<button class="tile" data-p="${p}">${esc(ex.tiles[k])}</button>`).join(''); };
        tilesEl.onclick = (e) => { const b = e.target.closest('.tile'); if (!b || b.classList.contains('used')) return; built.push(+b.dataset.k); b.classList.add('used'); sync(); };
        zone.onclick = (e) => { const b = e.target.closest('.tile'); if (!b) return; const k = built.splice(+b.dataset.p, 1)[0]; tilesEl.querySelector(`[data-k="${k}"]`).classList.remove('used'); sync(); };
        getAnswer = () => built.length ? built.map(k => ex.tiles[k]).join(ex.join) : null;
      }
      if (ex.type === 'translate' || ex.type === 'fill' || ex.type === 'dictation') {
        const inp = root.querySelector('#typed');
        getAnswer = () => inp.value.trim() || null;
        inp.onkeydown = (e) => { if (e.key === 'Enter') checkBtn.click(); };
        inp.focus();
      }

      if (ex.type === 'write') {
        const ta = root.querySelector('#typed'), wc = root.querySelector('#wc');
        ta.oninput = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; wc.textContent = n + ' so\'z' + (ex.min ? ' · tavsiya: kamida ' + ex.min : ''); };
        getAnswer = () => ta.value.trim() || null;
        ta.focus();
      }

      if (lang === 'ar' && root.querySelector('#typed')) {
        const inp = root.querySelector('#typed');
        const kb = document.createElement('div'); kb.className = 'kbd';
        kb.innerHTML = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء ة ى أ إ آ ؤ ئ ، ؟'.split(' ')
          .map(c => `<button type="button" data-ch="${c}">${c}</button>`).join('') +
          '<button type="button" data-ch=" ">␣</button><button type="button" data-ch="⌫">⌫</button>';
        inp.after(kb);
        kb.onclick = (e) => {
          const b = e.target.closest('[data-ch]'); if (!b) return;
          inp.value = b.dataset.ch === '⌫' ? inp.value.slice(0, -1) : inp.value + b.dataset.ch;
          inp.dispatchEvent(new Event('input')); inp.focus();
        };
      }

      function showResult(r) {
        touchStreak();
        if (r.correct) E.ok++;
        const errs = (r.errors || []).length ? `<ul>${r.errors.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
        const isW = ex.type === 'write';
        const bandHtml = (r.band != null) ? `<div class="score">Band ${esc(r.band)}</div><div class="muted">Taxminiy baho (rasmiy IELTS bali emas)</div>` : '';
        const title = isW ? (r.band != null ? (r.correct ? '✅ Yaxshi yozuv' : '📝 Yaxshilash kerak') : '📝 Baholanmadi') : (r.correct ? '✅ To\'g\'ri!' : '❌ Xato');
        const fixed = isW ? (r.corrected_text ? `<div style="margin-top:6px"><b>Tuzatilgan variant:</b><div class="${rtl}" style="white-space:pre-wrap">${esc(r.corrected_text)}</div></div>` : '')
                          : (!r.correct ? `<div style="margin-top:6px">To'g'ri javob: <b class="${rtl}">${esc(r.corrected_text || ex.answer)}</b></div>` : '');
        fb.innerHTML = `<div class="fb ${r.correct ? 'ok' : 'bad'}">${bandHtml}<b>${title}</b>${errs}
          ${fixed}
          ${r.explanation_uz ? `<div style="margin-top:6px">${esc(r.explanation_uz)}</div>` : ''}</div>`;
        checkBtn.textContent = 'Keyingisi →'; checkBtn.disabled = false;
        checkBtn.onclick = () => { E.i++; draw(); };
        root.querySelectorAll('.opts button, .tile, #typed').forEach(x => { x.disabled = true; });
      }

      checkBtn.onclick = async () => {
        const ans = getAnswer();
        if (ans == null) { toast('Avval javob bering'); return; }
        const same = ex.type !== 'write' && Audio3.norm(ans) === Audio3.norm(ex.answer);
        if (locallyChecked || same) {
          return showResult({ correct: same, errors: [], corrected_text: ex.answer, explanation_uz: same ? (ex.why || 'Barakalla!') : (ex.why || '') });
        }
        checkBtn.disabled = true; checkBtn.textContent = 'AI tekshirmoqda...';
        try {
          const r = await fetch('/api/check', { method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lang, prompt: ex.prompt, answer: ans, expected: ex.answer, kind: ex.type }) });
          showResult(await r.json());
        } catch (e) {
          showResult({ correct: false, errors: ['Serverga ulanib bo\'lmadi'], corrected_text: ex.answer, explanation_uz: '' });
        }
      };
    }

    // ---------- test ----------
    function drawTest() {
      const p = S.progress[lesson.id] || {};
      const qs = lesson.test.map((q, i) => `<div class="test-q card"><b>${i + 1}. ${esc(q.q)}</b>` +
        q.options.map((o, k) => `<label class="${/[؀-ۿ]/.test(o) ? 'rtl' : ''}"><input type="radio" name="q${i}" value="${k}"> ${esc(o)}</label>`).join('') + `</div>`).join('');
      shell(`<div class="card">Testdan kamida <b>${PASS}%</b> olsangiz, keyingi dars ochiladi.${p.best != null ? ` Eng yaxshi natijangiz: <b>${p.best}%</b>.` : ''}</div>${qs}
        <div id="res"></div><div class="row"><button id="submit">Natijani ko'rish</button></div>`);
      root.querySelector('#submit').onclick = () => {
        const answers = lesson.test.map((q, i) => { const c = root.querySelector(`input[name="q${i}"]:checked`); return c ? +c.value : null; });
        if (answers.some(a => a === null)) { toast('Barcha savollarga javob bering'); return; }
        const right = answers.filter((a, i) => a === lesson.test[i].a).length;
        const pct = Math.round(right / lesson.test.length * 100), ok = pct >= PASS;
        const prev = S.progress[lesson.id] || {};
        const firstPass = ok && !prev.passed;
        S.progress[lesson.id] = { passed: prev.passed || ok, best: Math.max(prev.best || 0, pct) };
        touchStreak();
        let added = 0; if (firstPass) added = addLessonVocab(lang, lesson);
        save();
        const wrong = lesson.test.map((q, i) => answers[i] === q.a ? '' : `<li>${i + 1}-savol: to'g'ri javob — <b>${esc(q.options[q.a])}</b></li>`).join('');
        const hasNext = idx + 1 < L.lessons.length;
        root.querySelector('#res').innerHTML = `<div class="fb ${ok ? 'ok' : 'bad'}"><div class="score">${pct}%</div>
          <b>${ok ? '🎉 Testdan o\'tdingiz!' : 'Hali yetarli emas — ' + PASS + '% kerak.'}</b>
          ${wrong ? `<div style="margin-top:6px">Xatolar:</div><ul>${wrong}</ul>` : '<div>Hammasi to\'g\'ri!</div>'}
          ${firstPass ? `<div>🔓 ${hasNext ? 'Keyingi dars ochildi.' : 'Bu tilning mavjud darslari tugadi!'} ${added ? added + ' ta so\'z lug\'at bankiga qo\'shildi.' : ''}</div>` : ''}
          <div class="row" style="margin-top:10px"><button class="ghost" id="retry">Qayta urinish</button>${ok && hasNext ? '<button id="next">Keyingi dars →</button>' : ''}</div></div>`;
        root.querySelector('#retry').onclick = () => drawTest();
        const nx = root.querySelector('#next'); if (nx) nx.onclick = () => go('lesson', { idx: idx + 1 });
        root.querySelector('#submit').hidden = true;
        window.scrollTo(0, document.body.scrollHeight);
      };
    }

    draw();
  };
})();
