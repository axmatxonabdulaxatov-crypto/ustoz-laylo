// Talaffuz animatsiyasi: sxematik og'iz kesimi (yon ko'rinish).
// Til, lablar, jag', yumshoq tanglay, havo oqimi va ovoz paychalarini ko'rsatadi.
(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const KEYS = ['tip', 'blade', 'front', 'mid', 'back', 'root'];
  const N0 = { tip: [92, 190], blade: [118, 178], front: [155, 168], mid: [200, 165], back: [240, 178], root: [272, 215] };
  const AIR_ORAL = [[290, 322], [289, 270], [284, 226], [262, 178], [226, 146], [180, 132], [132, 138], [96, 154], [58, 166], [24, 166]];
  const AIR_NASAL = [[290, 322], [289, 270], [286, 210], [280, 150], [268, 108], [226, 80], [150, 70], [84, 80], [34, 98]];
  const T_IN = 700, T_HOLD = 1900, T_OUT = 600, T_GAP = 600;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ease = (x) => x < 0 ? 0 : x > 1 ? 1 : (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const mixPt = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
  const mixT = (A, B, t) => { const o = {}; KEYS.forEach(k => { o[k] = mixPt(A[k], B[k], t); }); return o; };

  function mkPath(pts) {
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, L, total: L[L.length - 1] };
  }
  function at(p, s) {
    const d = Math.max(0, Math.min(1, s)) * p.total; let i = 1;
    while (i < p.L.length - 1 && p.L[i] < d) i++;
    const t = (d - p.L[i - 1]) / ((p.L[i] - p.L[i - 1]) || 1);
    return [lerp(p.pts[i - 1][0], p.pts[i][0], t), lerp(p.pts[i - 1][1], p.pts[i][1], t)];
  }
  function nearestFrac(p, pt) {
    let best = 1e12, bs = 0;
    for (let k = 0; k <= 300; k++) { const s = k / 300, q = at(p, s), d = (q[0] - pt[0]) ** 2 + (q[1] - pt[1]) ** 2; if (d < best) { best = d; bs = s; } }
    return bs;
  }
  // Havo yo'li: kekirdak → halqum → og'iz → lablar. To'siq nuqtasi yo'lning aniq ustida bo'lishi uchun
  // yo'l har bir tovushning (contact) nuqtasi orqali quriladi.
  function buildAir(spec) {
    if (spec.manner === 'nasal') return mkPath(AIR_NASAL);
    const c = spec.contact;
    if (!c) return mkPath(AIR_ORAL);
    const out = [[58, 166], [24, 166]];
    let pts;
    if (c[1] > 280) pts = [[290, 332], c, [289, 270], [284, 226], [262, 178], [226, 146], [180, 132], [132, 138], [96, 154]].concat(out);
    else if (c[0] >= 230 && c[1] >= 190) pts = [[290, 322], [289, 270], [288, 240], c, [284, 186], [262, 150], [226, 122], [178, 112], [132, 118], [98, 142]].concat(out);
    else if (c[0] >= 230) pts = [[290, 322], [289, 270], [286, 236], [284, 190], [276, 140], c, [226, 114], [178, 110], [132, 118], [98, 142]].concat(out);
    else if (c[0] >= 130) pts = [[290, 322], [289, 270], [284, 226], [262, 178], [226, 140], [190, 118], c, [126, 124], [98, 144]].concat(out);
    else if (c[0] < 90) pts = [[290, 322], [289, 270], [284, 226], [262, 178], [226, 146], [180, 132], [132, 136], [98, 150], c].concat(out);
    else pts = [[290, 322], [289, 270], [284, 226], [262, 178], [226, 146], [180, 132], [140, 126], c, [82, 150]].concat(out);
    return mkPath(pts);
  }
  function smoothClosed(pts) {
    const n = pts.length; const f = (v) => v.toFixed(1);
    let d = 'M' + f(pts[0][0]) + ',' + f(pts[0][1]);
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ' C' + f(p1[0] + (p2[0] - p0[0]) / 6) + ',' + f(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        f(p2[0] - (p3[0] - p1[0]) / 6) + ',' + f(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + f(p2[0]) + ',' + f(p2[1]);
    }
    return d + 'Z';
  }
  const el = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };

  // ---------------- SVG qurish ----------------
  function buildSvg(spec) {
    const svg = el('svg', { viewBox: '0 0 400 360', class: 'ar-svg', role: 'img', 'aria-label': 'Og\'iz kesimi animatsiyasi' });
    const R = {};
    // fon
    el('rect', { x: 0, y: 0, width: 400, height: 360, rx: 16, fill: '#f8fafc' }, svg);
    // burun bo'shlig'i (nuqtali)
    el('path', { d: 'M 40 96 Q 150 58 246 74 Q 272 82 270 104', fill: 'none', stroke: '#cbd5e1', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, svg);
    // yuz profili
    el('path', { d: 'M 176 8 C 124 14 82 42 62 80 L 34 100 L 54 110', fill: 'none', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    el('path', { d: 'M 60 236 C 50 252 54 272 72 284 C 112 308 200 314 262 324', fill: 'none', stroke: '#94a3b8', 'stroke-width': 3, 'stroke-linecap': 'round' }, svg);
    // og'iz bo'shlig'i fon rangi
    el('path', { d: 'M 84 150 L 84 122 Q 104 100 132 96 Q 172 88 214 90 Q 244 92 260 104 L 296 120 L 298 300 L 266 300 L 262 250 Q 200 236 140 226 L 90 220 Z', fill: '#fff5f6', stroke: 'none' }, svg);
    // halqum va kekirdak
    el('path', { d: 'M 298 120 L 299 200 Q 302 262 296 300 L 300 360', fill: 'none', stroke: '#64748b', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
    el('path', { d: 'M 262 252 L 276 300 L 280 360', fill: 'none', stroke: '#64748b', 'stroke-width': 4, 'stroke-linecap': 'round' }, svg);
    // tanglay (yuqori kontur)
    el('path', { d: 'M 76 152 L 76 124 Q 80 114 92 112 Q 108 100 132 96 Q 172 88 214 90 Q 240 92 258 104', fill: 'none', stroke: '#64748b', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, svg);
    // yumshoq tanglay (dinamik)
    R.velum = el('path', { d: '', fill: 'none', stroke: '#e08a97', 'stroke-width': 9, 'stroke-linecap': 'round' }, svg);
    // yuqori tish
    el('rect', { x: 70, y: 116, width: 15, height: 37, rx: 6, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 2 }, svg);
    // til
    R.tongue = el('path', { d: '', fill: '#f08a9b', stroke: '#c24d63', 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, svg);
    // pastki jag' guruhi
    R.jaw = el('g', {}, svg);
    el('rect', { x: 72, y: 186, width: 14, height: 30, rx: 6, fill: '#ffffff', stroke: '#94a3b8', 'stroke-width': 2 }, R.jaw);
    R.lowLip = el('g', {}, R.jaw);
    el('path', { d: 'M 66 194 C 54 200 54 216 64 224 C 72 230 84 226 86 216 L 86 194 Z', fill: '#e9899a', stroke: '#c24d63', 'stroke-width': 2 }, R.lowLip);
    // yuqori lab
    R.upLip = el('g', {}, svg);
    el('path', { d: 'M 62 108 C 48 116 48 134 60 144 C 68 149 80 146 84 140 L 84 108 Z', fill: '#e9899a', stroke: '#c24d63', 'stroke-width': 2 }, R.upLip);
    // ovoz paychalari
    R.foldL = el('line', { x1: 282, y1: 322, x2: 290, y2: 322, stroke: '#f59e0b', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
    R.foldR = el('line', { x1: 298, y1: 322, x2: 290, y2: 322, stroke: '#f59e0b', 'stroke-width': 6, 'stroke-linecap': 'round' }, svg);
    R.waves = [0, 1, 2].map(i => el('path', { d: 'M ' + (312 + i * 9) + ' ' + (310) + ' q 6 12 0 24', fill: 'none', stroke: '#f59e0b', 'stroke-width': 2.5, 'stroke-linecap': 'round', opacity: 0 }, svg));
    // havo zarrachalari
    R.parts = [];
    for (let i = 0; i < 18; i++) R.parts.push(el('circle', { r: 2.8, fill: '#38bdf8', opacity: 0 }, svg));
    // aloqa belgilari
    R.c1 = el('circle', { r: 9, fill: 'none', stroke: '#16a34a', 'stroke-width': 3, opacity: 0 }, svg);
    R.c2 = el('circle', { r: 9, fill: 'none', stroke: '#7c3aed', 'stroke-width': 3, opacity: 0 }, svg);
    // yozuvlar
    const lab = (x, y, t, anchor) => { const e = el('text', { x, y, 'font-size': 11, fill: '#64748b', 'text-anchor': anchor || 'start', 'font-family': 'system-ui,sans-serif' }, svg); e.textContent = t; return e; };
    lab(6, 132, 'lab'); lab(48, 176, 'tish', 'middle'); lab(150, 87, 'tanglay', 'middle'); lab(304, 112, 'yumshoq tanglay');
    R.tl = lab(150, 214, 'til', 'middle'); lab(306, 214, 'halqum'); lab(306, 352, 'ovoz paychalari');
    svg._R = R;
    return svg;
  }

  // ---------------- pleyer ----------------
  function Player(spec, host) {
    const svg = buildSvg(spec); host.innerHTML = ''; host.appendChild(svg);
    const R = svg._R;
    const airPath = buildAir(spec);
    const glottal = !!(spec.contact && spec.contact[1] > 280);
    const cFrac = spec.contact ? nearestFrac(airPath, spec.contact) : 1;
    const canBlock = spec.manner === 'stop' || spec.manner === 'affricate';
    const P = { svg, spec, speed: 1, playing: true, t: 0, last: 0, raf: 0 };

    function cycle() { return (T_IN + T_HOLD + T_OUT + T_GAP) * P.speed; }

    function frame(tms) {
      const sp = P.speed;
      const tin = T_IN * sp, thold = T_HOLD * sp, tout = T_OUT * sp;
      const t = tms % cycle();
      let e = 0, hold = -1;
      if (t < tin) e = ease(t / tin);
      else if (t < tin + thold) { e = 1; hold = (t - tin) / thold; }
      else if (t < tin + thold + tout) e = 1 - ease((t - tin - thold) / tout);
      const wob = tms / 1000;

      // qo'yib yuborish bosqichi
      let rel = 0, closed = false;
      if (hold >= 0) {
        if (spec.manner === 'stop') { closed = hold < 0.65; rel = closed ? 0 : (hold - 0.65) / 0.35; }
        else if (spec.manner === 'affricate') { closed = hold < 0.5; rel = closed ? 0 : Math.min(1, (hold - 0.5) / 0.15); }
        else if (spec.manner === 'nasal') closed = true;
      }
      // til holati
      let tg = spec.tongue;
      if (spec.manner === 'affricate' && spec.tongue2) tg = mixT(spec.tongue, spec.tongue2, ease(rel));
      else if (spec.manner === 'stop' && rel > 0) tg = mixT(spec.tongue, N0, 0.35 * ease(rel));
      const tn = mixT(N0, tg, e);
      // titrash (ر / р)
      if (spec.manner === 'trill' && hold >= 0) {
        const o = (Math.sin(wob * 2 * Math.PI * 7) + 1) / 2; // 0..1
        tn.tip = [tn.tip[0], lerp(spec.tongue.tip[1], spec.tongue.tip[1] + 14, o)];
        tn.blade = [tn.blade[0], lerp(spec.tongue.blade[1], spec.tongue.blade[1] + 6, o)];
      }
      const jaw = spec.jaw * e, jy = jaw * 24;
      const rootB = [tn.root[0] + 4, 262 + jy * 0.6];
      const bot = [rootB, [236, 242 + jy * 0.7], [182, 230 + jy * 0.8], [128, 216 + jy * 0.8], [Math.max(62, tn.tip[0] + 2), Math.min(tn.tip[1] + 20, 222 + jy)]];
      const top = KEYS.map(k => tn[k]);
      R.tongue.setAttribute('d', smoothClosed(top.concat(bot)));
      // jag' va lablar
      R.jaw.setAttribute('transform', 'translate(0,' + jy.toFixed(1) + ')');
      let lift = 0, protr = 0, scl = 1;
      if (spec.lips === 'labiodental') lift = 38 * e;
      if (spec.lips === 'round') { protr = 14 * (spec.lipAmt || 1) * e; scl = 1 + 0.25 * (spec.lipAmt || 1) * e; }
      if (spec.lips === 'spread') protr = -3 * e;
      R.lowLip.setAttribute('transform', 'translate(' + (-protr).toFixed(1) + ',' + (-lift).toFixed(1) + ') ');
      R.upLip.setAttribute('transform', 'translate(' + (-protr).toFixed(1) + ',' + (0).toFixed(1) + ') scale(1,' + scl.toFixed(2) + ')');
      // yumshoq tanglay
      const vUp = [290, 124], vDn = [268, 168];
      const vd = spec.velum === 'down' ? e : 0;
      const vt = mixPt(vUp, vDn, vd);
      R.velum.setAttribute('d', 'M 250 100 Q 276 98 ' + vt[0].toFixed(1) + ' ' + vt[1].toFixed(1));
      // ovoz paychalari
      let open = 1;
      const active = hold >= 0;
      if (spec.glottis === 'closed') open = active ? (closed ? 0 : 0.6) : 1;
      else if (spec.voiced) open = active ? 0.15 + 0.25 * (Math.sin(wob * 2 * Math.PI * 9) + 1) / 2 : 1;
      const len = 11 - open * 7;
      R.foldL.setAttribute('x2', (282 + len).toFixed(1));
      R.foldR.setAttribute('x2', (298 - len).toFixed(1));
      R.foldL.setAttribute('stroke', spec.voiced && active ? '#ef4444' : '#f59e0b');
      R.foldR.setAttribute('stroke', spec.voiced && active ? '#ef4444' : '#f59e0b');
      R.waves.forEach((w, i) => w.setAttribute('opacity', spec.voiced && active ? (0.25 + 0.6 * Math.max(0, Math.sin(wob * 14 - i * 1.1))).toFixed(2) : 0));
      // aloqa belgilari
      const pulse = 0.55 + 0.45 * Math.sin(wob * 6);
      if (spec.contact && active) { R.c1.setAttribute('cx', spec.contact[0]); R.c1.setAttribute('cy', spec.contact[1]); R.c1.setAttribute('opacity', pulse.toFixed(2)); } else R.c1.setAttribute('opacity', 0);
      if (spec.contact2 && active) { R.c2.setAttribute('cx', spec.contact2[0]); R.c2.setAttribute('cy', spec.contact2[1]); R.c2.setAttribute('opacity', pulse.toFixed(2)); } else R.c2.setAttribute('opacity', 0);
      // havo zarrachalari
      let flow = 0;
      if (hold >= 0) flow = 1; else if (t < tin) flow = 0; else if (e > 0) flow = e;
      const trillOn = spec.manner === 'trill' ? (Math.sin(wob * 2 * Math.PI * 7) > -0.2 ? 1 : 0.15) : 1;
      const N = R.parts.length;
      R.parts.forEach((c, i) => {
        if (!flow || (spec.manner === 'stop' && !closed && rel > 0.6 && false)) { c.setAttribute('opacity', 0); return; }
        const speed = spec.manner === 'fricative' || spec.manner === 'affricate' ? 0.34 : 0.22;
        let s = ((i / N) + wob * speed) % 1;
        let jit = 0, op = 0.9;
        const blocked = closed && canBlock && spec.contact;
        if (blocked) { s = Math.min(s, cFrac - 0.015 - (i % 4) * 0.012); jit = 1.2; }
        else if (spec.manner === 'fricative' && s > cFrac - 0.04 && s < cFrac + 0.2) jit = 3.2;
        else if (spec.manner === 'lateral' && s > cFrac - 0.05 && s < cFrac + 0.12) jit = 6;
        if (spec.manner === 'trill') op = 0.9 * trillOn;
        if (spec.manner === 'stop' && !closed && rel > 0) { s = (cFrac + (rel * 0.9 + (i / N) * 0.35)) % 1; if (s < cFrac) s = cFrac + 0.02; op = 0.95 * (1 - Math.min(1, rel) * 0.4); }
        const q = at(airPath, s);
        const jx = Math.sin(wob * 31 + i * 7.3) * jit, jy2 = Math.cos(wob * 27 + i * 3.1) * jit;
        c.setAttribute('cx', (q[0] + jx).toFixed(1)); c.setAttribute('cy', (q[1] + jy2).toFixed(1));
        c.setAttribute('opacity', (op * flow).toFixed(2));
      });
      P.phase = hold >= 0 ? 'hold' : (t < tin ? 'in' : t < tin + thold + tout ? 'out' : 'gap');
    }

    function tick(now) {
      if (!P.last) P.last = now;
      if (P.playing) P.t += now - P.last;
      P.last = now;
      frame(P.t);
      P.raf = requestAnimationFrame(tick);
    }
    P.play = () => { P.playing = true; }; P.pause = () => { P.playing = false; };
    P.toggle = () => { P.playing = !P.playing; return P.playing; };
    P.setSpeed = (s) => { const f = P.t / cycle(); P.speed = s; P.t = f * cycle(); };
    P.seek = (ms) => { P.t = ms; frame(ms); };
    P.seekHold = (h) => { const ms = T_IN * P.speed + (T_HOLD * P.speed) * (h == null ? 0.4 : h); P.pause(); P.seek(ms); };
    P.destroy = () => { cancelAnimationFrame(P.raf); };
    frame(0); P.raf = requestAnimationFrame(tick);
    return P;
  }

  // ---------------- UI ----------------
  const MANNER = { fricative: 'ishqalanuvchi', stop: 'portlovchi', nasal: 'burun', trill: 'titroq', approximant: 'yaqinlashuvchi', vowel: 'unli', affricate: 'qorishiq', lateral: 'yon' };
  const LANGNAME = { en: 'Ingliz tili', ru: 'Rus tili', ar: 'Arab tili' };
  const speechLang = (l) => (window.CURRICULUM && window.CURRICULUM[l] && window.CURRICULUM[l].speechLang) || ({ en: 'en-US', ru: 'ru-RU', ar: 'ar-SA' })[l];
  const find = (lang, text) => {
    const tok = String(text || '').trim().split(/\s+/)[0].toLowerCase();
    const s = (window.ARTIC || []).find(x => x.lang === lang && x.sym.toLowerCase() === tok);
    return s ? s.id : null;
  };
  const byId = (id) => (window.ARTIC || []).find(x => x.id === id);

  let cur = null;
  function close() {
    if (cur) { cur.player.destroy(); cur.wrap.remove(); cur = null; document.removeEventListener('keydown', onKey); }
  }
  function onKey(e) { if (e.key === 'Escape') close(); }

  function open(id) {
    const spec = byId(id); if (!spec) return null;
    close();
    const sl = speechLang(spec.lang), rtl = spec.lang === 'ar' ? 'rtl' : '';
    const wrap = document.createElement('div'); wrap.className = 'modal ar-modal';
    wrap.innerHTML =
      '<div class="modal-box ar-box" role="dialog" aria-modal="true">' +
      '<button class="icon ar-x" aria-label="Yopish">✕</button>' +
      '<div class="ar-head"><span class="ar-sym ' + rtl + '">' + esc(spec.sym) + '</span><div><b>' + esc(spec.name) + '</b> <span class="muted">/' + esc(spec.ipa) + '/</span>' +
      '<div class="ar-chips"><span class="chip">' + esc(LANGNAME[spec.lang]) + '</span><span class="chip ' + (spec.voiced ? 'on' : '') + '">' + (spec.voiced ? '🔔 jarangli' : '🔕 jarangsiz') + '</span><span class="chip">' + esc(MANNER[spec.manner] || spec.manner) + '</span></div></div></div>' +
      '<div class="ar-stage" id="arStage"></div>' +
      '<div class="row ar-ctl"><button id="arPlay" title="Pauza / davom">⏸</button><button id="arSlow" class="ghost">🐢 Sekin</button>' +
      '<button data-say="' + esc(spec.say) + '" data-lang="' + sl + '" title="Tovushni eshitish">🔊 Tovush</button>' +
      '<button data-say="' + esc(spec.say) + '" data-lang="' + sl + '" data-slow="1" class="ghost" title="Sekin eshitish">🐢🔊</button></div>' +
      '<div class="ar-legend"><span><i style="background:#f08a9b"></i>til</span><span><i style="background:#38bdf8"></i>havo</span><span><i style="background:#16a34a"></i>to\'siq / torayish joyi</span>' +
      (spec.contact2 ? '<span><i style="background:#7c3aed"></i>qo\'shimcha harakat</span>' : '') + '<span><i style="background:#ef4444"></i>ovoz paychalari tebranadi</span></div>' +
      '<div class="ar-info">' +
      '<p><b>📍 Joyi:</b> ' + esc(spec.where) + '</p>' +
      '<p><b>💨 Usuli:</b> ' + esc(spec.how) + '</p>' +
      '<p><b>🇺🇿 O\'zbek tiliga qiyoslash:</b> ' + esc(spec.uz) + '</p>' +
      '<p><b>⚠️ Odatiy xato:</b> ' + esc(spec.mistake) + '</p></div>' +
      '<div class="ar-words"><b>Misollar:</b> ' + spec.words.map(w => '<span class="ar-word"><span class="' + rtl + '">' + esc(w.t) + '</span> <span class="muted">' + esc(w.uz) + '</span> ' +
        '<button class="icon" data-say="' + esc(w.say) + '" data-lang="' + sl + '" title="Eshitish">🔊</button></span>').join('') + '</div>' +
      '<div class="muted ar-note">Bu sxematik tasvir: tilning taxminiy holatini ko\'rsatadi. Aniq talaffuz uchun tovushni eshitib, takrorlab, 🎤 bilan tekshiring.</div>' +
      '</div>';
    document.body.appendChild(wrap);
    const player = Player(spec, wrap.querySelector('#arStage'));
    cur = { wrap, player, spec };
    wrap.addEventListener('click', (e) => { if (e.target === wrap || e.target.closest('.ar-x')) close(); });
    wrap.querySelector('#arPlay').onclick = (e) => { e.currentTarget.textContent = player.toggle() ? '⏸' : '▶'; };
    const slow = wrap.querySelector('#arSlow');
    slow.onclick = () => { const s = player.speed === 1 ? 2.4 : 1; player.setSpeed(s); slow.classList.toggle('ghost', s === 1); };
    document.addEventListener('keydown', onKey);
    return player;
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-artic]');
    if (b) { e.preventDefault(); open(b.dataset.artic); }
  });

  // «Talaffuz» bo'limi
  let pronLang = 'ar';
  function renderPron(root) {
    const list = (window.ARTIC || []).filter(s => s.lang === pronLang);
    const tabs = ['ar', 'en', 'ru'].map(l => '<button class="' + (l === pronLang ? 'active' : '') + '" data-plang="' + l + '">' + ((window.CURRICULUM && window.CURRICULUM[l] && window.CURRICULUM[l].flag) || '') + ' ' + LANGNAME[l] + '</button>').join('');
    root.innerHTML = '<h1>🗣️ Talaffuz maktabi</h1>' +
      '<p class="muted">Qiyin tovushlarni bosing: til, lab va havo qanday harakat qilishini animatsiyada ko\'rasiz.</p>' +
      '<div class="tabs">' + tabs + '</div><div class="grid ar-grid">' +
      list.map(s => '<button class="card ar-card" data-artic="' + s.id + '"><span class="ar-card-sym ' + (s.lang === 'ar' ? 'rtl' : '') + '">' + esc(s.sym) + '</span>' +
        '<span class="ar-card-n"><b>' + esc(s.name) + '</b><span class="muted">/' + esc(s.ipa) + '/ · ' + (s.voiced ? 'jarangli' : 'jarangsiz') + '</span></span></button>').join('') + '</div>';
    root.querySelectorAll('[data-plang]').forEach(b => b.onclick = () => { pronLang = b.dataset.plang; renderPron(root); });
  }

  window.Artic = { open, close, find, byId, renderPron, get current() { return cur; } };
  window.renderPron = renderPron;
})();
