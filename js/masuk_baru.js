/* Tampilan awal: pilihan "Masuk sebagai", Profil Guru, Pendaftaran Siswa. Ditambah pantun.
   Tidak mengubah logika simpan/validasi: elemen asli hanya dipindah ke panel baru. Muat setelah app.js. */
(function () {
  'use strict';
  if (!window.PP || !PP.screens) return;
  const PANTUN = {
    guru: [
      ['Bunga melati harum mewangi,', 'Dipetik ibu di pagi hari.', 'Guru mengajar sepenuh hati,', 'Ilmu bermanfaat tiada henti.'],
      ['Pergi ke pasar membeli tiang,', 'Tiang dipasang di halaman rumah.', 'Rajin mengajar hati senang,', 'Murid pintar, ilmu bertambah.'],
      ['Kapal berlayar menuju pulau,', 'Angin bertiup layar terkembang.', 'Segitiga siku-siku jangan risau,', 'Sisi miringnya yang paling panjang.']
    ],
    siswa: [
      ['Buah duku dimakan bersama,', 'Manis rasanya sampai ke hati.', 'Mari belajar bersama-sama,', 'Pythagoras mudah dipahami.'],
      ['Jalan-jalan ke Pekanbaru,', 'Beli tali panjang ke atas.', 'Rajin belajar pantang malu,', 'Bertanya itu tak perlu cemas.'],
      ['Kapal berlayar menuju pulau,', 'Angin bertiup layar terkembang.', 'Segitiga siku-siku jangan risau,', 'Sisi miringnya yang paling panjang.']
    ]
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pantunHTML = (who, i) => { const p = PANTUN[who][i % PANTUN[who].length]; return p.map((l, k) => '<span class="mk-l' + (k % 2 ? ' b' : ' a') + '">' + esc(l) + '</span>').join(''); };
  function pantunBox(who, root) {
    const box = document.createElement('div'); box.className = 'mk-pantun'; let i = Math.floor(Math.random() * PANTUN[who].length);
    box.innerHTML = '<span class="mk-pic" aria-hidden="true">' + (PP.img ? PP.img(who === 'guru' ? 'teacher_0' : 'owl_0') : '') + '</span><div class="mk-ptx"><b>Pantun ' + (who === 'guru' ? 'Guru' : 'Penjelajah') + '</b><div class="mk-pl">' + pantunHTML(who, i) + '</div></div><button type="button" class="mk-next nosfx" aria-label="Pantun berikutnya">↻</button>';
    const pl = box.querySelector('.mk-pl');
    const nx = () => { i++; pl.classList.remove('in'); void pl.offsetWidth; pl.innerHTML = pantunHTML(who, i); pl.classList.add('in'); };
    box.querySelector('.mk-next').onclick = nx; pl.classList.add('in');
    const t = setInterval(() => { if (!document.body.contains(box)) clearInterval(t); else nx(); }, 9000);
    return box;
  }
  const pan = (cls, title, nodes) => { const d = document.createElement('section'); d.className = 'mk-pan ' + cls; const h = document.createElement('h3'); h.className = 'mk-pt'; h.textContent = title; d.appendChild(h); nodes.forEach(n => n && d.appendChild(n)); return d; };

  function wrapProfile(name, who, fid) {
    const orig = PP.screens[name]; if (typeof orig !== 'function') return;
    PP.screens[name] = function () {
      const sc = orig.apply(this, arguments), om = sc.mount;
      sc.mount = function (root) {
        const r = om ? om.apply(this, arguments) : undefined;
        try {
          const panel = root.querySelector('.reg'), form = root.querySelector('#' + fid); if (!panel || !form || form.dataset.mk) return r;
          form.dataset.mk = 1; panel.classList.add('mk-board'); const h2 = panel.querySelector('.h-title'); if (h2) h2.classList.add('mk-title');
          const guide = panel.querySelector('.guide'); if (guide) guide.classList.add('mk-hide');
          const grid = form.querySelector('.pf-grid'), av = form.querySelector('fieldset.avs');
          const rmLbl = [...form.children].filter(e => e.matches('label.fld')).pop(), note = form.querySelector('p.small');
          const err = form.querySelector('.err'), row = form.querySelector('.row');
          const leg = av && av.querySelector('legend'); if (leg) leg.classList.add('mk-hide');
          const L = document.createElement('div'); L.className = 'mk-col l';
          L.appendChild(pan('id', who === 'guru' ? 'Data Guru' : 'Data Diri', [grid]));
          if (rmLbl) L.appendChild(pan('rm', 'Ruang Kelas', [rmLbl, note]));
          const R = pan('ch', who === 'guru' ? 'Pilih Karakter Guru' : 'Pilih Karakter', [av]); R.style.setProperty('--mk-cols', form.querySelectorAll('.av').length > 6 ? 5 : 3);
          const wrap = document.createElement('div'); wrap.className = 'mk-form'; wrap.append(L, R);
          form.insertBefore(wrap, form.firstChild);
          if (err) { err.classList.add('mk-err'); form.appendChild(err); } if (row) form.appendChild(row);
          panel.insertBefore(pantunBox(who, root), form);
        } catch (e) { }
        return r;
      };
      return sc;
    };
  }
  wrapProfile('profil-guru', 'guru', 'pfGForm');
  wrapProfile('profil', 'siswa', 'pfForm');

  /* pilihan "Masuk sebagai..." */
  const st = PP.acts && PP.acts.start;
  if (st) PP.acts.start = function () {
    const r = st.apply(this, arguments);
    try {
      const lp = document.querySelector('.login-pilih'); if (!lp || lp.dataset.mk) return r; lp.dataset.mk = 1;
      lp.classList.add('mk-lp'); const h = lp.querySelector('.h-title'); if (h) { h.textContent = 'Masuk sebagai…'; h.classList.add('mk-lpt'); }
      const g = lp.querySelector('#lpGuru'), s = lp.querySelector('#lpSiswa');
      if (g) { const sm = g.querySelector('small'); if (sm) sm.textContent = 'Kelola kelas & materi'; g.insertAdjacentHTML('beforeend', '<span class="mk-go">Masuk ▶</span>'); }
      if (s) { const sm = s.querySelector('small'); if (sm) sm.textContent = 'Belajar & berpetualang'; s.insertAdjacentHTML('beforeend', '<span class="mk-go">Masuk ▶</span>'); }
      const d = document.createElement('p'); d.className = 'mk-lpp'; d.innerHTML = '“' + PANTUN.siswa[0].slice(2).map(esc).join(' ') + '”'; lp.appendChild(d);
    } catch (e) { }
    return r;
  };
})();
