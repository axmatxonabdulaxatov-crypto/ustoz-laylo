// Parol oynasi: server parol so'rasa (401), foydalanuvchidan so'raydi va so'rovni qayta yuboradi.
(function () {
  const KEY = 'tutor3.pw';
  const orig = window.fetch.bind(window);
  const get = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  const set = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  let pending = null;

  function ask(msg) {
    if (pending) return pending;
    pending = new Promise((resolve) => {
      const wrap = document.createElement('div');
      wrap.className = 'modal';
      wrap.innerHTML = '<form class="modal-box"><h2 style="margin-top:0">🔒 Parol</h2>' +
        '<div class="muted" id="pwMsg"></div>' +
        '<input type="password" id="pwIn" autocomplete="current-password" placeholder="Parol" style="margin:12px 0">' +
        '<div class="row"><button type="submit">Kirish</button><button type="button" class="ghost" id="pwCancel">Bekor</button></div></form>';
      document.body.appendChild(wrap);
      wrap.querySelector('#pwMsg').textContent = msg;
      const inp = wrap.querySelector('#pwIn');
      const done = (v) => { wrap.remove(); pending = null; resolve(v); };
      wrap.querySelector('form').onsubmit = (e) => { e.preventDefault(); done(inp.value); };
      wrap.querySelector('#pwCancel').onclick = () => done(null);
      inp.focus();
    });
    return pending;
  }

  window.fetch = async function (input, init) {
    const url = typeof input === 'string' ? input : (input && input.url) || '';
    if (!/^(\/api\/|https?:\/\/[^/]+\/api\/)/.test(url)) return orig(input, init);
    const run = () => {
      const h = new Headers((init && init.headers) || {});
      const p = get(); if (p) h.set('X-App-Password', p);
      return orig(input, Object.assign({}, init, { headers: h }));
    };
    let r = await run();
    for (let i = 0; i < 3 && r.status === 401; i++) {
      const pw = await ask(i ? 'Parol noto\'g\'ri. Qayta kiriting:' : 'Bu ilova parol bilan himoyalangan. Parolni kiriting:');
      if (pw == null) break;
      set(pw); r = await run();
    }
    return r;
  };
})();
