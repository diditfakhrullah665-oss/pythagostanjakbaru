/* =========================================================
   MATERI KARTU — Bab 3 "Aku dan Teman-Temanku" (SD Kelas II)
   Setiap materi (A1–C4) berupa kartu-kartu beranimasi: karakter anak, ikon, dan soal PILIHAN
   (siswa tidak perlu menulis, cukup menekan pilihan yang tepat).
   Menggantikan layar PP.screens.materi. Dimuat setelah sd_app.js dan materi_avatar.js.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP || !PP.screens || !window.PPAvatar) return;
  const A = PPAvatar, S = window.PPStore, CAST = A.CAST, IK = 'assets/ikon/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sfx = n => { try { window.PPAudio && PPAudio.sfx(n); } catch (e) { } };
  const ic = (n, c) => `<img class="mkc-ic ${c || ''}" src="${IK}${n}.svg" alt="" draggable="false">`;
  const av = (k, x) => A.svg(Object.assign({}, typeof k === 'string' ? CAST[k] : k, x || {}), { alt: typeof k === 'string' ? CAST[k].n : 'Anak' });
  const hd = (k, x) => A.head(Object.assign({}, typeof k === 'string' ? CAST[k] : k, x || {}));
  const K = (t, c) => `<mark class="k${c || 1}">${t}</mark>`;
  const person = (k, o) => { o = o || {}; return `<div class="mkc-pp ${o.cls || ''}" style="--d:${o.d || 0}s">${o.ic ? ic(o.ic, 'mkc-fl') : ''}${o.ic2 ? ic(o.ic2, 'mkc-fl mkc-fl2') : ''}${av(k, { aksi: o.aksi, mood: o.mood })}${o.tag === false ? '' : `<i>${esc(o.tag || CAST[k].n)}</i>`}</div>`; };
  const scene = (list, cls) => `<div class="mkc-sc ${cls || ''}"><div class="mkc-gr"></div>${list.map((p, i) => person(p[0], Object.assign({ d: i * .35 }, p[1]))).join('')}</div>`;
  const pts = arr => `<ul class="mkc-pts">${arr.map((p, i) => `<li style="--i:${i}"><span class="mkc-pi">${ic(p[0])}</span><span class="mkc-pt">${p[1]}</span></li>`).join('')}</ul>`;
  const story = (t, h) => `<div class="mkc-story">${h ? `<h4>${h}</h4>` : ''}<p>${t}</p></div>`;
  const buku = t => `<div class="mkc-buku">${ic('buku')}<span>${t}</span></div>`;
    const T = (h, t) => ({ h, t });
  const num = n => `<b class="mkc-num">${n}</b>`;
  const two = (a, b) => `<span class="mkc-two">${ic(a)}${ic(b)}</span>`;
  const A_ = window.PP && PP.SD_AGAMA || [];
  const AG = [
    { n: 'Islam', k: 'quran', t: 'masjid', h: 'ketupat' }, { n: 'Kristen', k: 'alkitab', t: 'gereja', h: 'natal' }, { n: 'Katolik', k: 'alkitab', t: 'gereja', h: 'natal' },
    { n: 'Hindu', k: 'weda', t: 'pura', h: 'diya' }, { n: 'Buddha', k: 'tripitaka', t: 'vihara', h: 'teratai' }, { n: 'Khonghucu', k: 'sishu', t: 'kelenteng', h: 'lampion' }
  ].map((x, i) => Object.assign({}, A_[i] || {}, x));
  const agIc = (n, kind) => (AG.find(a => a.n === n) || {})[kind];

  /* ---------- mesin soal pilihan ---------- */
  function confetti(host) {
    const c = document.createElement('div'); c.className = 'mkc-conf'; c.setAttribute('aria-hidden', 'true');
    const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'];
    for (let i = 0; i < 28; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * .5}s;--r:${Math.random() * 360}deg;--x:${(Math.random() - .5) * 120}px`; c.appendChild(s); }
    host.appendChild(c); setTimeout(() => c.remove(), 2600);
  }
  function quiz(el, qs, o) {
    o = o || {}; let i = 0, benar = 0, salah = false; const gk = o.guide || 'bela';
    const render = () => {
      const q = qs[i]; salah = false;
      el.innerHTML = `<div class="mkc-q"><div class="mkc-qh"><span class="mkc-qn">Soal ${i + 1} dari ${qs.length}</span><span class="mkc-stars" aria-label="${benar} bintang">${qs.map((_, k) => `<i class="${k < benar ? 'on' : ''}">★</i>`).join('')}</span></div>
        <div class="mkc-qm"><div class="mkc-guide" data-g>${av(gk, { aksi: 'lambai' })}</div><div class="mkc-bub" data-b>${q.p}</div></div>
        ${q.vis ? `<div class="mkc-qv">${q.vis}</div>` : ''}
        <div class="mkc-opts" style="--n:${q.o.length}">${q.o.map((x, k) => `<button type="button" class="mkc-op" data-k="${k}"><span class="mkc-oh">${x.h}</span>${x.t ? `<span class="mkc-ot">${x.t}</span>` : ''}<b class="mkc-ck" aria-hidden="true"></b></button>`).join('')}</div>
        <div class="mkc-fb" data-f></div></div>`;
      const g = el.querySelector('[data-g]'), b = el.querySelector('[data-b]'), f = el.querySelector('[data-f]'), opts = el.querySelector('.mkc-opts');
      opts.addEventListener('click', e => {
        const bt = e.target.closest('.mkc-op'); if (!bt || bt.disabled || bt.classList.contains('ok')) return; const k = +bt.dataset.k;
        if (k === q.a) {
          bt.classList.add('ok'); opts.querySelectorAll('.mkc-op').forEach(x => { if (x !== bt) x.disabled = true; });
          if (!salah) benar++; sfx('correct'); confetti(el);
          g.innerHTML = av(gk, { aksi: 'sorak', mood: 'girang' }); b.innerHTML = `<b>Benar!</b> ${q.fb || 'Hebat sekali!'}`; b.classList.add('good');
          el.querySelectorAll('.mkc-stars i').forEach((s, n) => s.classList.toggle('on', n < benar));
          const last = i === qs.length - 1;
          f.innerHTML = `<button type="button" class="btn green mkc-go">${last ? 'Lihat hasilnya' : 'Soal berikutnya'} ▶</button>`;
          f.querySelector('button').onclick = () => { if (last) fin(); else { i++; render(); } };
        } else {
          salah = true; bt.classList.add('no'); bt.disabled = true; sfx('wrong'); try { if (window.PPK2 && !q._r) PPK2.salah(location.hash.replace('#', '').toUpperCase() + ': ' + String(q.p).replace(/<[^>]+>/g, '').slice(0, 80)); q._r = 1; } catch (x) { }
          g.innerHTML = av(gk, { mood: 'sedih' }); b.innerHTML = `<b>Belum tepat.</b> ${q.hint || 'Coba pilih yang lain ya!'}`; b.classList.remove('good');
          setTimeout(() => bt.classList.remove('no'), 600);
        }
      });
    };
    const fin = () => {
      const bt = benar >= qs.length ? 3 : benar >= Math.ceil(qs.length / 2) ? 2 : 1;
      el.innerHTML = `<div class="mkc-win"><div class="mkc-wc">${av(gk, { aksi: 'sorak', mood: 'girang' })}</div><div class="mkc-wt"><h3>${bt === 3 ? 'Luar biasa!' : bt === 2 ? 'Hebat!' : 'Ayo semangat!'}</h3>
        <div class="mkc-big">${[1, 2, 3].map(n => `<i class="${n <= bt ? 'on' : ''}" style="--i:${n}">★</i>`).join('')}</div>
        <p>Kamu menjawab benar pada percobaan pertama: <b>${benar} dari ${qs.length}</b> soal.</p><button type="button" class="btn mkc-again">↻ Main lagi</button></div></div>`;
      confetti(el); sfx('correct'); el.querySelector('.mkc-again').onclick = () => { i = 0; benar = 0; qs.forEach(z => { z._r = 0; }); render(); };
      try { window.PPK2 && PPK2.kuis(location.hash.replace('#', ''), benar, qs.length); } catch (x) { }
      o.done && o.done(benar, qs.length);
    };
    render();
  }
  /* soal "sikap baik / tidak baik" */
  const sikap = (items, guide) => ({
    run: el => quiz(el, items.map(it => ({ p: it[0], vis: it[2] || '', o: [T(hd('ujang', { mood: 'girang' }), 'Sikap baik'), T(hd('ujang', { mood: 'marah' }), 'Tidak baik')], a: it[1] ? 0 : 1, fb: it[1] ? 'Itu sikap yang baik.' : 'Itu bukan sikap yang baik.', hint: it[1] ? 'Pikirkan lagi, sikap ini baik untuk teman.' : 'Pikirkan lagi, apakah ini membuat teman senang?' })), { guide: guide || 'bela' })
  });
  /* jelajah: tab ikon + panel */
  function explore(el, tabs, o) {
    o = o || {};
    el.innerHTML = `<div class="mkc-ex">${o.intro ? `<p class="mkc-intro">${o.intro}</p>` : ''}<div class="mkc-chips">${tabs.map((t, i) => `<button type="button" class="mkc-chip" data-i="${i}">${t.ic ? ic(t.ic) : ''}<span>${t.l}</span></button>`).join('')}</div><div class="mkc-panel" data-p></div></div>`;
    const p = el.querySelector('[data-p]'), chips = el.querySelectorAll('.mkc-chip');
    const show = i => { chips.forEach((c, k) => c.classList.toggle('on', k === i)); p.innerHTML = `<div class="mkc-pn">${tabs[i].html}</div>`; sfx('tick'); };
    el.querySelector('.mkc-chips').addEventListener('click', e => { const c = e.target.closest('.mkc-chip'); if (c) show(+c.dataset.i); });
    show(0);
  }
  /* pilih bebas (tidak ada benar/salah) */
  function pilih(el, items, o) {
    o = o || {}; const on = new Set();
    el.innerHTML = `<div class="mkc-free"><div class="mkc-qm"><div class="mkc-guide" data-g>${av(o.guide || 'bela', { aksi: 'lambai' })}</div><div class="mkc-bub" data-b>${o.p}</div></div>
      <div class="mkc-opts mkc-free-o" style="--n:${Math.min(items.length, 4)}">${items.map((x, k) => `<button type="button" class="mkc-op" data-k="${k}"><span class="mkc-oh">${x.h}</span>${x.t ? `<span class="mkc-ot">${x.t}</span>` : ''}<b class="mkc-ck"></b></button>`).join('')}</div></div>`;
    const b = el.querySelector('[data-b]'), g = el.querySelector('[data-g]');
    el.querySelector('.mkc-opts').addEventListener('click', e => {
      const bt = e.target.closest('.mkc-op'); if (!bt) return; const k = +bt.dataset.k; sfx('tick');
      if (o.single) { on.clear(); el.querySelectorAll('.mkc-op').forEach(x => x.classList.remove('ok')); on.add(k); bt.classList.add('ok'); }
      else if (on.has(k)) { on.delete(k); bt.classList.remove('ok'); } else { on.add(k); bt.classList.add('ok'); }
      const sel = [...on].map(n => items[n]);
      g.innerHTML = av(o.guide || 'bela', { aksi: sel.length ? 'sorak' : 'lambai', mood: sel.length ? 'girang' : 'senang' });
      b.innerHTML = sel.length ? o.msg(sel) : o.p; if (sel.length) confetti(el);
    });
  }
  /* rakit avatar teman */
  function rakit(el) {
    const st = { kulit: 'sawo', rambut: 'ikal', wr: 'hitam', mata: 'bulat', wm: 'cokelat', hidung: 'mancung', tinggi: 'sedang', cewek: false, baju: '#22c55e', celana: '#334155' };
    const G = [['rambut', 'Bentuk rambut', 'rambut'], ['wr', 'Warna rambut', 'wr'], ['mata', 'Bentuk mata', 'mata'], ['hidung', 'Bentuk hidung', 'hidung'], ['kulit', 'Warna kulit', 'kulit'], ['tinggi', 'Tinggi badan', 'tinggi']];
    const sw = { hitam: '#1d1410', cokelat: '#7a4a22', pirang: '#e0b24c', merah: '#b5482a', terang: '#fde3cb', kuning: '#f3cba0', sawo: '#d9a36e', gelap: '#a56a43', legam: '#70442b' };
    el.innerHTML = `<div class="mkc-rk"><div class="mkc-rv"><div class="mkc-sc one"><div class="mkc-gr"></div><div class="mkc-pp" data-av></div></div><div class="mkc-bub" data-b>Pilih ciri fisik temanmu. Lihat, karakternya ikut berubah!</div></div>
      <div class="mkc-rg">${G.map(g => `<div class="mkc-rrow" data-g="${g[0]}"><b>${g[1]}</b><div>${A.OPSI[g[2]].map(x => `<button type="button" class="mkc-sel${st[g[0]] === x[0] ? ' on' : ''}" data-v="${x[0]}">${sw[x[0]] && (g[0] === 'wr' || g[0] === 'kulit') ? `<i style="background:${sw[x[0]]}"></i>` : ''}${x[1]}</button>`).join('')}</div></div>`).join('')}
        <div class="mkc-rrow"><b>Temanmu</b><div><button type="button" class="mkc-sel on" data-s="0">Anak laki-laki</button><button type="button" class="mkc-sel" data-s="1">Anak perempuan</button></div></div></div></div>`;
    const paint = (aksi) => { el.querySelector('[data-av]').innerHTML = av(st, { aksi: aksi || 'lambai', mood: 'girang' }) + '<i>Temanku</i>'; };
    paint();
    el.querySelector('.mkc-rg').addEventListener('click', e => {
      const b = e.target.closest('.mkc-sel'); if (!b) return; sfx('tick');
      const row = b.closest('.mkc-rrow');
      if (b.dataset.s != null) { st.cewek = b.dataset.s === '1'; st.baju = st.cewek ? '#ec4899' : '#22c55e'; if (st.cewek) { st.rok = '#be185d'; } else delete st.rok; }
      else st[row.dataset.g] = b.dataset.v;
      row.querySelectorAll('.mkc-sel').forEach(x => x.classList.toggle('on', x === b)); paint('sorak');
      el.querySelector('[data-b]').innerHTML = 'Wah, temanmu unik! Setiap teman punya ciri fisik yang berbeda, dan itu <b>keren</b>.';
    });
  }

  /* ---------- isi materi ---------- */
  const headOpts = (key, vals, base) => vals.map(v => T(A.head(Object.assign({ cewek: true, rambut: 'ikal' }, base || {}, { [key]: v[0] })), v[1]));
  const LES = {};
  LES.a1 = { b: 'A', t: 'Apa Itu Hobi?', ic: 'palet', sl: [
    { t: 'Kenalan dengan Hobi', vis: scene([['ujang', { ic: 'bola', aksi: 'sorak' }], ['bela', { ic: 'buku' }], ['mario', { ic: 'palet' }], ['rizal', { ic: 'sepeda' }]]),
      tx: pts([['bintang', `${K('Hobi')} adalah kegiatan yang kita ${K('sukai', 2)} dan ${K('senang', 2)} kita lakukan.`], ['gitar', 'Hobi dilakukan pada waktu <b>senggang</b>.'], ['rumah', 'Hobi bisa dilakukan <b>di rumah</b> atau <b>di luar rumah</b>.'], ['teman', `Hobi setiap orang ${K('berbeda-beda', 3)}. Ada juga teman yang hobinya sama.`]]) },
    { t: 'Tebak Hobinya', q: [
      { p: 'Ujang sedang bermain apa? <b>Apa hobinya?</b>', vis: scene([['ujang', { ic: 'bola', aksi: 'sorak' }]], 'one'), o: [T(ic('bola'), 'Bermain bola'), T(ic('buku'), 'Membaca'), T(ic('palet'), 'Menggambar'), T(ic('sepeda'), 'Bersepeda')], a: 0, fb: 'Hobi Ujang adalah bermain bola.' },
      { p: 'Bela sedang apa? <b>Apa hobinya?</b>', vis: scene([['bela', { ic: 'buku' }]], 'one'), o: [T(ic('mic'), 'Bernyanyi'), T(ic('buku'), 'Membaca buku'), T(ic('puzzle'), 'Menyusun puzzle')], a: 1, fb: 'Bela suka membaca buku.' },
      { p: 'Marta sedang apa? <b>Apa hobinya?</b>', vis: scene([['marta', { ic: 'palet', aksi: 'lambai' }]], 'one'), o: [T(ic('bola'), 'Bermain bola'), T(ic('palet'), 'Menggambar'), T(ic('gitar'), 'Bermain gitar'), T(ic('kelereng'), 'Main kelereng')], a: 1, fb: 'Marta suka menggambar dan melukis.' }] },
    { t: 'Sikap yang Baik', q: [
      { p: 'Hobi Ujang dan Bela <b>berbeda</b>. Apa sikap yang baik?', vis: scene([['ujang', { ic: 'bola' }], ['bela', { ic: 'buku' }]], 'one two'), o: [T(hd('ujang', { mood: 'marah' }), 'Mengejek hobi teman'), T(hd('ujang', { mood: 'girang' }), 'Tidak apa-apa, berbeda itu seru!'), T(hd('bela', { mood: 'marah' }), 'Memaksa teman punya hobi sama')], a: 1, fb: 'Perbedaan hobi membuat pertemanan makin seru.' },
      { p: 'Teman mengajakmu bermain, tetapi kamu sedang tidak mau. Apa yang <b>baik</b> dilakukan?', o: [T(hd('mario', { mood: 'girang' }), 'Menolak dengan sopan'), T(hd('mario', { mood: 'marah' }), 'Marah dan berteriak'), T(hd('mario', { mood: 'sedih' }), 'Pergi tanpa bicara')], a: 0, fb: 'Kita tidak boleh memaksa, dan menolak pun dengan sopan.' }] },
    { t: 'Hobimu Apa?', free: { p: 'Ketuk <b>hobi yang kamu sukai</b>. Boleh lebih dari satu!', items: [T(ic('bola'), 'Bermain bola'), T(ic('sepeda'), 'Bersepeda'), T(ic('buku'), 'Membaca'), T(ic('palet'), 'Menggambar'), T(ic('gitar'), 'Bermain musik'), T(ic('mic'), 'Bernyanyi'), T(ic('puzzle'), 'Puzzle'), T(ic('kelereng'), 'Kelereng')],
      msg: sel => `Hobimu: <b>${sel.map(x => x.t).join(', ')}</b>. Seru! Ceritakan kepada temanmu ya.` } }
  ] };
  LES.a2 = { b: 'A', t: 'Hobi Ujang dan Hobi Bela', ic: 'buku', sl: [
    { t: 'Membaca: Hobi Ujang', vis: scene([['ujang', { ic: 'sepeda', ic2: 'kelereng', aksi: 'sorak' }]], 'one'), tx: story('Ujang bersekolah di kelas dua sekolah dasar. Di rumah, Ujang suka <b>bersepeda</b>. Ia juga suka bermain <b>kelereng</b> bersama teman-temannya. Ujang merasa <b>senang</b> dengan hobinya.', 'Hobi Ujang') },
    { t: 'Soal: Hobi Ujang', q: [
      { p: 'Ujang bersekolah di <b>kelas berapa</b>?', vis: scene([['ujang', {}]], 'one'), o: [T(num(1), 'Kelas satu'), T(num(2), 'Kelas dua'), T(num(3), 'Kelas tiga')], a: 1, fb: 'Ujang di kelas dua.' },
      { p: 'Apa saja <b>hobi Ujang</b>?', vis: scene([['ujang', { ic: 'sepeda', ic2: 'kelereng' }]], 'one'), o: [T(two('buku', 'gitar'), 'Membaca dan musik'), T(two('bola', 'palet'), 'Bola dan menggambar'), T(two('sepeda', 'kelereng'), 'Bersepeda dan kelereng')], a: 2, fb: 'Ujang suka bersepeda dan bermain kelereng.' },
      { p: 'Bagaimana <b>perasaan Ujang</b> dengan hobinya?', vis: scene([['ujang', { mood: 'girang', aksi: 'sorak' }]], 'one'), o: [T(hd('ujang', { mood: 'sedih' }), 'Sedih'), T(hd('ujang', { mood: 'girang' }), 'Senang'), T(hd('ujang', { mood: 'marah' }), 'Marah')], a: 1, fb: 'Ujang senang dengan hobinya.' }] },
    { t: 'Membaca: Hobi Bela', vis: scene([['bela', { ic: 'buku', ic2: 'mic', aksi: 'lambai' }]], 'one'), tx: story('Bela juga duduk di kelas dua. Hobi Bela di sekolah adalah <b>membaca buku</b> dan <b>bernyanyi</b>. Bela melakukan hobinya pada <b>waktu istirahat</b>, yaitu saat ia sedang tidak belajar.', 'Hobi Bela') },
    { t: 'Soal: Hobi Bela', q: [
      { p: 'Apa <b>hobi Bela</b> di sekolah?', vis: scene([['bela', { ic: 'buku', ic2: 'mic' }]], 'one'), o: [T(two('bola', 'sepeda'), 'Bola dan sepeda'), T(two('buku', 'mic'), 'Membaca dan bernyanyi'), T(two('palet', 'puzzle'), 'Menggambar dan puzzle')], a: 1, fb: 'Bela suka membaca buku dan bernyanyi.' },
      { p: '<b>Mengapa</b> Bela melakukan hobinya pada waktu istirahat?', vis: scene([['bela', {}]], 'one'), o: [T(ic('bintang'), 'Karena itu waktu tidak belajar, jadi tidak mengganggu pelajaran'), T(hd('bela', { mood: 'sedih' }), 'Karena Bela tidak suka belajar'), T(hd('bela', { mood: 'kaget' }), 'Karena dilarang bermain di rumah')], a: 0, fb: 'Hobi dilakukan pada waktu yang tepat.' }] },
    { t: 'Mari Bernyanyi', q: [
      { p: 'Kita menyanyikan lagu <b>"Berbeda itu Indah"</b> (Buku Siswa halaman 88). Apa yang harus kita lakukan?', vis: scene([['ujang', { aksi: 'sorak', ic: 'mic' }], ['bela', { aksi: 'sorak' }], ['mario', { aksi: 'sorak' }]], 'three'), o: [T(ic('hati'), 'Menghargai perbedaan'), T(hd('ujang', { mood: 'marah' }), 'Mengejek yang berbeda'), T(hd('ujang', { mood: 'sedih' }), 'Menjauhi teman yang berbeda')], a: 0, fb: 'Berbeda itu indah, jadi kita saling menghargai.' }] }
  ] };
  const HOBI_DALAM = [['buku', 'Membaca buku', 0], ['palet', 'Menggambar', 0], ['puzzle', 'Menyusun puzzle', 0]], HOBI_LUAR = [['sepeda', 'Bersepeda', 1], ['bola', 'Bermain bola', 1], ['kelereng', 'Bermain kelereng', 1]];
  const kartuTempat = (ico, nama, lst, cls) => `<div class="mkc-zone ${cls}"><div class="mkc-zh">${ic(ico, 'mkc-zi')}<b>${nama}</b></div><div class="mkc-zl">${lst.map(h => `<span>${ic(h[0])}<em>${h[1]}</em></span>`).join('')}</div></div>`;
  LES.a3 = { b: 'A', t: 'Hobi di Rumah dan di Sekolah', ic: 'bola', sl: [
    { t: 'Dalam atau Luar Ruangan?', vis: `<div class="mkc-zones">${kartuTempat('rumah', 'Di dalam ruangan', HOBI_DALAM, 'z1')}${kartuTempat('pohon', 'Di luar ruangan', HOBI_LUAR, 'z2')}</div>`,
      tx: pts([['rumah', 'Hobi di <b>rumah</b> bermacam-macam: ada di dalam dan di luar rumah.'], ['buku', 'Hobi di <b>sekolah</b> juga bermacam-macam: ada di dalam dan di luar ruangan.']]) },
    { t: 'Di Mana Hobi Ini?', q: [...HOBI_DALAM, ...HOBI_LUAR].sort((a, b) => (a[1] > b[1] ? 1 : -1)).map(h => ({ p: `Hobi <b>${h[1].toLowerCase()}</b> dilakukan di mana?`, vis: `<div class="mkc-item">${ic(h[0], 'mkc-big-ic')}<b>${h[1]}</b></div>`, o: [T(ic('rumah'), 'Di dalam ruangan'), T(ic('pohon'), 'Di luar ruangan')], a: h[2], fb: h[2] ? `${h[1]} dilakukan di luar ruangan.` : `${h[1]} dilakukan di dalam ruangan.` })) },
    { t: 'Memperkaya Ilmu', vis: scene([['bela', { ic: 'piala', aksi: 'sorak' }], ['ujang', { ic: 'mic' }]], 'two'),
      tx: pts([['hati', `Hobi harus ${K('aman dari bahaya', 2)}.`], ['buku', `Hobi dilakukan sesuai ${K('waktu')} dan ${K('tempat')}. Contoh: membaca di tempat terang, bersepeda siang hari, menari di tempat luas.`], ['piala', `Hobi menambah ${K('kecerdasan', 3)} dan keterampilan, bahkan bisa jadi ${K('prestasi', 3)}.`]]) },
    { t: 'Hobi yang Baik', q: [
      { p: '<b>Mengapa</b> bernyanyi di rumah tidak boleh terlalu malam?', vis: scene([['ujang', { ic: 'mic', mood: 'kaget' }]], 'one'), o: [T(ic('rumah'), 'Mengganggu tetangga yang sedang istirahat'), T(ic('mic'), 'Suaranya jadi jelek'), T(ic('gitar'), 'Lagunya cepat habis')], a: 0, fb: 'Hobi tidak boleh mengganggu orang lain.' },
      { p: 'Hobi mana yang <b>aman</b> dilakukan?', o: [T(ic('sepeda'), 'Bersepeda siang hari di tempat aman'), T(hd('mario', { mood: 'kaget' }), 'Bermain di jalan raya'), T(hd('mario', { mood: 'sedih' }), 'Membaca di tempat gelap')], a: 0, fb: 'Pilih waktu dan tempat yang aman.' },
      { p: 'Hobi yang rajin dilatih bisa membuat kita meraih ...', o: [T(ic('piala'), 'Prestasi, misalnya juara'), T(hd('rizal', { mood: 'sedih' }), 'Rasa malas'), T(hd('rizal', { mood: 'marah' }), 'Pertengkaran')], a: 0, fb: 'Hobi dapat menjadi prestasi.' }] },
    { t: 'Mari Berefleksi', free: { p: 'Bagaimana <b>perasaanmu</b> setelah belajar hobi hari ini? Ketuk wajah yang cocok.', single: true, items: [T(hd('bela', { mood: 'girang' }), 'Gembira'), T(hd('bela', { mood: 'senang' }), 'Senang'), T(hd('bela', { mood: 'kaget' }), 'Terkejut'), T(hd('bela', { mood: 'sedih' }), 'Sedih')], msg: sel => `Terima kasih sudah bercerita. Kamu merasa <b>${sel[0].t.toLowerCase()}</b>. Semua perasaan boleh kamu ceritakan.` } }
  ] };
  const fisikPanel = (rows) => `<div class="mkc-heads">${rows.map(r => `<figure>${r[0]}<figcaption>${r[1]}</figcaption></figure>`).join('')}</div>`;
  const hh = (o, cap) => [A.head(Object.assign({ cewek: false }, o)), cap];
  LES.b1 = { b: 'B', t: 'Ciri-Ciri Fisik', ic: 'teman', sl: [
    { t: 'Ciri Fisik Kita', explore: { intro: `${K('Fisik', 2)} artinya badan atau tubuh yang bisa kita lihat. Ketuk ciri fisik untuk melihat contohnya!`, tabs: [
      { l: 'Rambut', ic: 'teman', html: fisikPanel(['lurus', 'ikal', 'keriting', 'gelombang'].map(r => hh({ rambut: r, cewek: true }, r[0].toUpperCase() + r.slice(1))).concat([hh({ rambut: 'ikal', wr: 'cokelat', cewek: true }, 'Cokelat'), hh({ rambut: 'ikal', wr: 'pirang', cewek: true }, 'Pirang')])) },
      { l: 'Mata', ic: 'bintang', html: fisikPanel([hh({ mata: 'bulat' }, 'Bulat'), hh({ mata: 'sipit' }, 'Sipit'), hh({ mata: 'besar' }, 'Besar'), hh({ mata: 'besar', wm: 'abu' }, 'Abu-abu')]) },
      { l: 'Hidung', ic: 'hati', html: fisikPanel([hh({ hidung: 'mancung' }, 'Mancung'), hh({ hidung: 'pesek' }, 'Pesek'), hh({ hidung: 'bulat' }, 'Bulat')]) },
      { l: 'Kulit', ic: 'palet', html: fisikPanel([['terang', 'Terang'], ['kuning', 'Kuning langsat'], ['sawo', 'Sawo matang'], ['gelap', 'Gelap'], ['legam', 'Sangat gelap']].map(k => hh({ kulit: k[0], rambut: 'ikal' }, k[1]))) },
      { l: 'Tinggi', ic: 'piala', html: `<div class="mkc-heights">${[['tinggi', 'Tinggi'], ['sedang', 'Sedang'], ['pendek', 'Pendek']].map((t, i) => `<figure style="--d:${i * .3}s">${av({ kulit: 'sawo', rambut: 'lurus', baju: ['#3b82f6', '#22c55e', '#f59e0b'][i], tinggi: t[0] }, { aksi: 'lambai' })}<figcaption>${t[1]}</figcaption></figure>`).join('')}</div>` }] } },
    { t: 'Tebak Ciri Fisik', q: [
      { p: 'Ketuk anak yang <b>berambut keriting</b>.', o: headOpts('rambut', [['lurus', ''], ['ikal', ''], ['keriting', ''], ['gelombang', '']]).map(x => T(x.h, '')), a: 2, fb: 'Rambut keriting itu kecil dan melingkar rapat.' },
      { p: 'Ketuk anak yang <b>bermata sipit</b>.', o: [T(A.head({ mata: 'bulat' }), ''), T(A.head({ mata: 'sipit' }), ''), T(A.head({ mata: 'besar' }), '')], a: 1, fb: 'Mata sipit berbentuk garis yang memanjang.' },
      { p: 'Ketuk anak yang <b>paling tinggi</b>.', o: ['pendek', 'tinggi', 'sedang'].map((t, i) => T(`<span class="mkc-fig">${av({ kulit: 'sawo', baju: ['#f59e0b', '#3b82f6', '#22c55e'][i], tinggi: t })}</span>`, '')), a: 1, fb: 'Anak yang paling tinggi kepalanya paling atas.' },
      { p: 'Ketuk anak yang <b>kulitnya paling gelap</b>.', o: ['terang', 'sawo', 'legam', 'kuning'].map(k => T(A.head({ kulit: k, rambut: 'ikal' }), '')), a: 2, fb: 'Warna kulit setiap orang berbeda-beda.' }] },
    { t: 'Seperti Apa Mario?', q: [
      { p: 'Bagaimana <b>rambut Mario</b>?', vis: scene([['mario', { aksi: 'lambai' }]], 'one'), o: headOpts('rambut', [['lurus', 'Lurus'], ['ikal', 'Ikal'], ['keriting', 'Keriting'], ['gelombang', 'Bergelombang']], { cewek: false, kulit: 'gelap', hidung: 'pesek', mata: 'besar' }), a: 2, fb: 'Rambut Mario keriting.' },
      { p: 'Bagaimana <b>hidung Mario</b>?', vis: scene([['mario', {}]], 'one'), o: headOpts('hidung', [['mancung', 'Mancung'], ['pesek', 'Pesek'], ['bulat', 'Bulat']], { cewek: false, kulit: 'gelap', rambut: 'keriting', mata: 'besar' }), a: 1, fb: 'Hidung Mario pesek.' },
      { p: 'Bagaimana <b>tinggi badan Mario</b> dibanding teman-temannya?', vis: scene([['mario', {}], ['ujang', {}], ['chen', {}]], 'three'), o: [T(ic('bintang'), 'Lebih tinggi'), T(ic('hati'), 'Lebih pendek'), T(ic('teman'), 'Sama')], a: 0, fb: 'Mario paling tinggi di antara mereka.' }] },
    { t: 'Sikap Kita', q: [
      { p: 'Temanmu berambut keriting dan berkulit gelap. Apa yang kamu lakukan?', vis: scene([['mario', { aksi: 'lambai' }], ['bela', {}]], 'one two'), o: [T(hd('bela', { mood: 'girang' }), 'Berteman dan saling menghargai'), T(hd('bela', { mood: 'marah' }), 'Mengejek ciri fisiknya'), T(hd('bela', { mood: 'sedih' }), 'Tidak mau bermain dengannya')], a: 0, fb: 'Kita tidak boleh mengejek ciri fisik teman.' },
      { p: 'Ciri fisik teman yang berbeda dari kita itu ...', o: [T(ic('bintang'), 'Hal yang wajar dan patut dihargai'), T(hd('rizal', { mood: 'marah' }), 'Bahan ejekan'), T(hd('rizal', { mood: 'kaget' }), 'Hal yang aneh')], a: 0, fb: 'Perbedaan ciri fisik itu wajar dan indah.' }] }
  ] };
  LES.b2 = { b: 'B', t: 'Keluarga dan Suku', ic: 'bintang', sl: [
    { t: 'Membaca: Keluarga Mario', vis: scene([['ferdinan', { tag: 'Ayah Ferdinan' }], ['roslinda', { tag: 'Ibu Roslinda' }], ['mario', {}], ['yohana', { aksi: 'lambai' }]], 'four'), tx: story('Mario berasal dari <b>Nusa Tenggara Timur</b>. Ayahnya bernama Ferdinan, ibunya bernama Roslinda, dan adik perempuannya bernama Yohana. Ciri fisik mereka <b>berbeda-beda</b>, tetapi mereka saling <b>menghormati dan menghargai</b>. Keluarga Mario hidup bahagia.', 'Keluarga Mario') },
    { t: 'Soal: Keluarga Mario', q: [
      { p: 'Mario berasal dari <b>mana</b>?', o: [T(ic('bendera'), 'Nusa Tenggara Timur'), T(ic('bendera'), 'Aceh'), T(ic('bendera'), 'Papua')], a: 0, fb: 'Mario berasal dari Nusa Tenggara Timur.' },
      { p: 'Siapa <b>adik perempuan</b> Mario?', vis: scene([['mario', {}]], 'one'), o: [T(hd('marta'), 'Marta'), T(hd('yohana'), 'Yohana'), T(hd('bela'), 'Bela')], a: 1, fb: 'Adik perempuan Mario bernama Yohana.' },
      { p: 'Apakah <b>ciri fisik</b> keluarga Mario sama?', vis: scene([['ferdinan', {}], ['roslinda', {}], ['mario', {}], ['yohana', {}]], 'four'), o: [T(ic('bintang'), 'Berbeda-beda'), T(ic('teman'), 'Semuanya sama')], a: 0, fb: 'Ciri fisik mereka berbeda-beda.' },
      { p: 'Sikap apa yang dilakukan keluarga Mario?', o: [T(ic('hati'), 'Saling menghormati dan menghargai'), T(hd('mario', { mood: 'marah' }), 'Saling mengejek')], a: 0, fb: 'Keluarga Mario saling menghormati.' }] },
    { t: 'Suku dan Keturunan', vis: `<div class="mkc-tree"><div class="mkc-tr"><div>${av({ kulit: 'gelap', rambut: 'keriting', wr: 'abu', tinggi: 'sedang', baju: '#a855f7', mata: 'besar', hidung: 'pesek' })}<i>Nenek</i></div><div>${av({ kulit: 'sawo', rambut: 'lurus', tinggi: 'tinggi', baju: '#0ea5e9' })}<i>Kakek</i></div></div><div class="mkc-arr">⬇ diturunkan</div><div class="mkc-tr"><div>${av({ cewek: true, rok: '#be185d', kulit: 'gelap', rambut: 'keriting', tinggi: 'tinggi', baju: '#ec4899', mata: 'besar', hidung: 'pesek' }, { aksi: 'lambai' })}<i>Ibu</i></div><div>${av({ cewek: true, rok: '#be185d', kulit: 'gelap', rambut: 'keriting', tinggi: 'pendek', baju: '#f59e0b', mata: 'besar', hidung: 'pesek' }, { aksi: 'sorak', mood: 'girang' })}<i>Anak</i></div></div></div>`,
      tx: pts([['teman', 'Ciri fisik antar keluarga dan tetangga <b>pasti berbeda</b>.'], ['bendera', `Ciri fisik dipengaruhi ${K('asal suku')}: Sunda, Aceh, Minahasa, Ternate, Sumba.`], ['hati', `Ciri fisik juga ${K('diturunkan', 3)} dari keluarga, misalnya keturunan Arab, Tionghoa, atau India.`]]) },
    { t: 'Soal: Suku dan Keturunan', q: [
      { p: 'Ciri fisik seorang anak bisa <b>mirip dengan siapa</b>?', o: [T(ic('teman'), 'Orang tua dan keluarganya'), T(ic('bintang'), 'Orang yang baru dikenal')], a: 0, fb: 'Ciri fisik diturunkan dari keluarga.' },
      { p: 'Mana yang termasuk <b>suku di Indonesia</b>?', o: [T(ic('bendera'), 'Sunda'), T(ic('bola'), 'Sepak bola'), T(ic('buku'), 'Buku tulis')], a: 0, fb: 'Sunda, Aceh, Minahasa, Ternate, dan Sumba adalah suku.' },
      { p: 'Warna kulit setiap orang berbeda. Perbedaan itu adalah ...', o: [T(ic('bintang'), 'Kekayaan yang patut dihargai'), T(hd('mario', { mood: 'marah' }), 'Alasan untuk bertengkar')], a: 0, fb: 'Perbedaan adalah kekayaan bangsa.' }] },
    { t: 'Tahukah Kamu?', q: [
      { p: 'Dahulu rakyat Indonesia berbeda ciri fisik dan keturunan, tetapi mereka <b>... melawan penjajah</b> dan meraih kemerdekaan.', vis: scene([['ujang', { ic: 'bendera', aksi: 'sorak' }], ['mario', { aksi: 'sorak' }], ['bela', { aksi: 'sorak' }]], 'three'), o: [T(ic('teman'), 'Bersatu'), T(hd('ujang', { mood: 'marah' }), 'Berpisah-pisah'), T(hd('ujang', { mood: 'sedih' }), 'Saling menjauh')], a: 0, fb: 'Bersatu, dan akhirnya merdeka!' }] }
  ] };
  LES.b3 = { b: 'B', t: 'Bersyukur dan Menghargai', ic: 'hati', sl: [
    { t: 'Buat Temanmu', rakit: true },
    { t: 'Teman Sekelas SD Nusantara', vis: scene([['mario', { aksi: 'lambai' }], ['ujang', {}], ['bela', {}], ['rizal', {}], ['marta', {}]], 'five'), tx: story('Mario, Ujang, Bela, Rizal, dan Marta berteman. Mereka belajar di <b>kelas dua SD Nusantara</b>. Ciri fisik mereka ada yang berbeda, tetapi mereka tetap <b>bersama</b>. Setiap hari mereka belajar dan bermain bersama dengan aman.', 'Kelima Sahabat') },
    { t: 'Soal: Sahabat Kelas', q: [
      { p: 'Ketuk <b>Marta</b>!', vis: '', o: ['mario', 'marta', 'rizal', 'bela'].map(k => T(hd(k), CAST[k].n)), a: 1, fb: 'Marta berambut ikal.' },
      { p: 'Siapa yang berambut <b>keriting</b> dan paling tinggi?', o: ['ujang', 'mario', 'chen', 'bela'].map(k => T(hd(k), CAST[k].n)), a: 1, fb: 'Mario berambut keriting dan tinggi.' },
      { p: 'Walaupun ciri fisik mereka berbeda, mereka tetap ...', vis: scene([['mario', { aksi: 'sorak' }], ['ujang', { aksi: 'sorak' }], ['bela', { aksi: 'sorak' }]], 'three'), o: [T(ic('teman'), 'Bersama dan berteman'), T(hd('ujang', { mood: 'marah' }), 'Bertengkar')], a: 0, fb: 'Berbeda tetapi tetap bersama.' }] },
    { t: 'Bersyukur dan Menghargai', vis: scene([['bela', { aksi: 'sorak', ic: 'hati' }], ['mario', { aksi: 'lambai' }]], 'two'), tx: pts([['hati', `Tubuh kita adalah ${K('karunia Tuhan', 2)}. Kita menjaganya agar ${K('sehat dan kuat', 3)}.`], ['rumah', 'Sekolah adalah tempat yang <b>ramah, aman, dan nyaman</b> untuk belajar dan bermain.'], ['teman', `Tetap bersama walau berbeda: saling ${K('menghormati')}, ${K('menghargai')}, dan ${K('mengasihi')}.`]]) + buku('Puisi "Aku Bersyukur" (hal. 94) dan pantun (hal. 101) ada di Buku Siswa. Bacalah bersama gurumu.') },
    { t: 'Soal: Bersyukur', q: [
      { p: 'Bagaimana cara <b>bersyukur</b> atas tubuh kita?', o: [T(ic('hati'), 'Menjaganya agar sehat dan kuat'), T(hd('ujang', { mood: 'sedih' }), 'Mengeluh tentang tubuh kita'), T(hd('ujang', { mood: 'marah' }), 'Mengejek tubuh orang lain')], a: 0, fb: 'Kita menjaga tubuh agar sehat dan kuat.' },
      { p: 'Sekolah yang baik adalah tempat yang ...', o: [T(ic('rumah'), 'Ramah, aman, dan nyaman'), T(hd('bela', { mood: 'kaget' }), 'Menakutkan'), T(hd('bela', { mood: 'marah' }), 'Penuh pertengkaran')], a: 0, fb: 'Sekolah ramah, aman, dan nyaman.' }] }
  ] };
  const ag6 = () => `<div class="mkc-ag6">${AG.map((a, i) => `<div class="mkc-agt" style="--i:${i}">${ic(a.t)}<b>${a.n}</b></div>`).join('')}</div>`;
  LES.c1 = { b: 'C', t: 'Agama dan Kepercayaan', ic: 'masjid', sl: [
    { t: 'Enam Agama di Indonesia', vis: ag6(), tx: pts([['bendera', `Di Indonesia ada ${K('enam agama', 2)} yang diakui dan berbagai kepercayaan yang dilindungi negara.`], ['hati', 'Setiap orang memeluk satu agama atau kepercayaan dan menjalankan ajarannya.'], ['bintang', `Kita ${K('tidak boleh memaksakan', 3)} agama atau kepercayaan kepada orang lain.`]]) },
    { t: 'Soal: Agama', q: [
      { p: 'Ada berapa <b>agama</b> yang diakui di Indonesia?', vis: ag6(), o: [T(num(4), ''), T(num(5), ''), T(num(6), '')], a: 2, fb: 'Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.' },
      { p: 'Bolehkah kita <b>memaksakan</b> agama kepada teman?', o: [T(hd('bela', { mood: 'marah' }), 'Boleh'), T(hd('bela', { mood: 'girang' }), 'Tidak boleh')], a: 1, fb: 'Setiap orang bebas menjalankan agamanya.' },
      { p: 'Pancasila <b>sila ke-1</b> berbunyi ...', o: [T(ic('bintang'), 'Ketuhanan Yang Maha Esa'), T(ic('bendera'), 'Persatuan Indonesia'), T(ic('hati'), 'Kemanusiaan yang adil dan beradab')], a: 0, fb: 'Sila ke-1 adalah Ketuhanan Yang Maha Esa.' }] },
    { t: 'Agama Keluargamu', free: { p: 'Ketuk <b>agama atau kepercayaan keluargamu</b>.', single: true, items: AG.map(a => T(ic(a.t), a.n)), msg: sel => { const a = AG.find(x => x.n === sel[0].t); return `<b>${a.n}</b>. Kitab sucinya <b>${a.kitab}</b>, tempat ibadahnya <b>${a.ibadah}</b>. Hormati juga teman yang berbeda ya!`; } } }
  ] };
  LES.c2 = { b: 'C', t: 'Teman Berbeda Agama', ic: 'teman', sl: [
    { t: 'Membaca: Keluarga Rizal', vis: scene([['samsul', { tag: 'Ayah Samsul' }], ['cutmala', { tag: 'Ibu Cut Mala' }], ['fatia', {}], ['rizal', { aksi: 'lambai' }]], 'four'), tx: story('Rizal berasal dari <b>Aceh</b>. Ayahnya bernama Samsul, ibunya bernama Cut Mala, dan kakak perempuannya bernama Fatia. Semua anggota keluarga Rizal beragama <b>Islam</b>. Mereka punya banyak tetangga yang agamanya berbeda-beda, tetapi hidup <b>berdampingan dengan damai</b>.', 'Keluarga Rizal') },
    { t: 'Soal: Keluarga Rizal', q: [
      { p: 'Keluarga Rizal berasal dari <b>mana</b>?', o: [T(ic('bendera'), 'Aceh'), T(ic('bendera'), 'Bali'), T(ic('bendera'), 'Manado')], a: 0, fb: 'Rizal berasal dari Aceh.' },
      { p: 'Apa <b>agama</b> keluarga Rizal?', o: [T(ic('masjid'), 'Islam'), T(ic('gereja'), 'Kristen'), T(ic('pura'), 'Hindu')], a: 0, fb: 'Keluarga Rizal beragama Islam.' },
      { p: 'Bagaimana keluarga Rizal hidup dengan <b>tetangga</b> yang berbeda agama?', o: [T(ic('hati'), 'Berdampingan dengan damai'), T(hd('rizal', { mood: 'marah' }), 'Selalu bertengkar')], a: 0, fb: 'Mereka hidup berdampingan dengan damai.' }] },
    { t: 'Teman Sekelas', vis: `<div class="mkc-sc five"><div class="mkc-gr"></div>${[['marta', 'Katolik', 'gereja'], ['mario', 'Katolik', 'gereja'], ['bela', 'Kristen', 'gereja'], ['ujang', 'Islam', 'masjid'], ['rizal', 'Islam', 'masjid']].map((x, i) => person(x[0], { d: i * .3, ic: x[2], tag: `${CAST[x[0]].n} · ${x[1]}` })).join('')}</div>`, tx: story('Marta dan Mario beragama <b>Katolik</b>, Bela beragama <b>Kristen</b>, sedangkan Ujang dan Rizal beragama <b>Islam</b>. Mereka senang belajar dan bermain bersama, selalu damai dan berdampingan.', 'Teman Sekelas SD Nusantara') },
    { t: 'Soal: Teman Sekelas', q: [
      { p: 'Apa <b>agama Bela</b>?', vis: scene([['bela', {}]], 'one'), o: [T(ic('gereja'), 'Kristen'), T(ic('masjid'), 'Islam'), T(ic('pura'), 'Hindu')], a: 0, fb: 'Bela beragama Kristen.' },
      { p: 'Apa <b>agama Ujang dan Rizal</b>?', vis: scene([['ujang', {}], ['rizal', {}]], 'one two'), o: [T(ic('vihara'), 'Buddha'), T(ic('gereja'), 'Katolik'), T(ic('masjid'), 'Islam')], a: 2, fb: 'Ujang dan Rizal beragama Islam.' },
      { p: 'Apakah agama mereka semua sama? Bagaimana sikap mereka?', o: [T(ic('hati'), 'Berbeda, tetapi tetap berteman'), T(hd('ujang', { mood: 'marah' }), 'Berbeda, jadi saling menjauh')], a: 0, fb: 'Berbeda agama, tetapi tetap berteman dengan damai.' }] },
    { t: 'Sikap yang Baik', run: [['Berteman dengan semua teman', 1], ['Menghina teman yang berbeda agama', 0], ['Bermain hanya dengan teman yang sama agama', 0], ['Berbicara sopan dan berperilaku baik', 1], ['Menghormati teman yang berbeda agama', 1], ['Membeda-bedakan teman', 0]] }
  ] };
  const kartuAgama = a => `<div class="mkc-ag"><div class="mkc-agh"><span>${ic(a.t, 'mkc-agi')}</span><div><small>Agama</small><b>${a.n}</b></div></div>
    <div class="mkc-trio"><div><small>Kitab suci</small>${ic(a.k)}<b>${a.kitab}</b></div><div><small>Tempat ibadah</small>${ic(a.t)}<b>${a.ibadah}</b></div><div><small>Hari raya</small>${ic(a.h)}<b>${a.hari}</b></div></div></div>`;
  LES.c3 = { b: 'C', t: 'Kitab Suci, Tempat Ibadah, Hari Raya', ic: 'quran', sl: [
    { t: 'Simbol Setiap Agama', explore: { intro: `${K('Simbol agama', 2)} adalah ciri suatu agama: ${K('kitab suci')}, ${K('tempat ibadah')}, dan ${K('hari raya', 3)}. Ketuk nama agama!`, tabs: AG.map(a => ({ l: a.n, ic: a.t, html: kartuAgama(a) })) } },
    { t: 'Cocokkan Simbolnya', q: [
      { p: 'Apa <b>kitab suci agama Hindu</b>?', o: [T(ic('quran'), "Al-Qur'an"), T(ic('weda'), 'Weda'), T(ic('alkitab'), 'Alkitab')], a: 1, fb: 'Kitab suci agama Hindu adalah Weda.' },
      { p: 'Di mana umat <b>Buddha</b> beribadah?', o: [T(ic('masjid'), 'Masjid'), T(ic('pura'), 'Pura'), T(ic('vihara'), 'Vihara')], a: 2, fb: 'Tempat ibadah umat Buddha adalah vihara.' },
      { p: '<b>Imlek</b> adalah hari raya agama ...', o: [T(ic('kelenteng'), 'Khonghucu'), T(ic('masjid'), 'Islam'), T(ic('pura'), 'Hindu')], a: 0, fb: 'Imlek adalah hari raya agama Khonghucu.' },
      { p: 'Apa <b>kitab suci agama Islam</b>?', o: [T(ic('tripitaka'), 'Tripitaka'), T(ic('alkitab'), 'Alkitab'), T(ic('quran'), "Al-Qur'an")], a: 2, fb: "Kitab suci agama Islam adalah Al-Qur'an." },
      { p: 'Umat Kristen dan Katolik beribadah di ...', o: [T(ic('gereja'), 'Gereja'), T(ic('kelenteng'), 'Kelenteng'), T(ic('masjid'), 'Masjid')], a: 0, fb: 'Tempat ibadahnya adalah gereja.' }] }
  ] };
  LES.c4 = { b: 'C', t: 'Salam dan Saling Menghormati', ic: 'hati', sl: [
    { t: 'Salam Setiap Agama', explore: { intro: 'Setiap agama punya <b>salam</b> yang berbeda. Ketuk nama agama untuk mendengar sapaannya!', tabs: AG.map((a, i) => ({ l: a.n, ic: a.t, html: `<div class="mkc-salam"><div class="mkc-sp">${av(['ujang', 'bela', 'marta', 'mario', 'chen', 'chen'][i], { aksi: 'lambai', mood: 'girang' })}</div><div class="mkc-sb"><small>Salam ${a.n}</small><b>${a.salam}</b></div>${ic(a.t, 'mkc-sbg')}</div>` })) } },
    { t: 'Membaca: Barongsai', vis: scene([['chen', { ic: 'lampion', aksi: 'sorak' }], ['ujang', { aksi: 'lambai' }], ['bela', {}], ['marta', { ic: 'lampion' }]], 'four'), tx: story('Chen berada di jalan kota Manado bersama warga dari berbagai agama. Mereka menonton pertunjukan <b>Barongsai</b>, bagian akhir perayaan <b>Cap Go Meh</b>. Cap Go Meh adalah rangkaian tahun baru <b>Imlek</b>, simbol agama Khonghucu.', 'Barongsai di Manado') },
    { t: 'Soal: Barongsai', q: [
      { p: 'Pertunjukan apa yang ada dalam bacaan?', o: [T(ic('lampion'), 'Barongsai'), T(ic('gitar'), 'Konser musik'), T(ic('bola'), 'Pertandingan bola')], a: 0, fb: 'Pertunjukan Barongsai.' },
      { p: 'Imlek adalah simbol agama ...', o: [T(ic('kelenteng'), 'Khonghucu'), T(ic('masjid'), 'Islam'), T(ic('vihara'), 'Buddha')], a: 0, fb: 'Imlek adalah simbol agama Khonghucu.' }] },
    { t: 'Menjaga Simbol Agama Lain', run: [['Tidak mengganggu teman yang sedang beribadah', 1], ['Mengajak teman yang akan beribadah untuk bermain', 0], ['Menebar kasih sayang dan cinta damai', 1], ['Berbicara kasar saat teman merayakan hari raya', 0], ['Menghormati teman yang merayakan hari raya', 1]] },
    { t: 'Bhinneka Tunggal Ika', q: [{ vis: scene([['ujang', { aksi: 'sorak' }], ['bela', { aksi: 'sorak', ic: 'bendera' }], ['mario', { aksi: 'sorak' }], ['marta', { aksi: 'sorak' }], ['rizal', { aksi: 'sorak' }]], 'five'), p: '<b>Bhinneka Tunggal Ika</b> artinya ...', o: [T(ic('bendera'), 'Berbeda-beda tetapi tetap satu'), T(ic('bola'), 'Semua harus sama'), T(ic('buku'), 'Rajin membaca')], a: 0, fb: 'Perbedaan agama, suku, dan hobi adalah karunia dan kekuatan bangsa.' }] }
  ] };
  const ORDER = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'c4'], BCOL = { A: ['#4aa3ff', '#1d4fd8'], B: ['#35d6a0', '#0b8a63'], C: ['#b58bff', '#6a2fd0'] };
  PP.MATERI_IDS = ORDER; PP.MATERI_TITLES = ORDER.map(k => LES[k].t);
  PP.TABLAB = Object.assign(PP.TABLAB || {}, { a1: 'A1 Hobi', a2: 'A2 Bacaan', a3: 'A3 Hobi di Sekolah', b1: 'B1 Ciri Fisik', b2: 'B2 Suku', b3: 'B3 Bersyukur', c1: 'C1 Agama', c2: 'C2 Teman', c3: 'C3 Simbol', c4: 'C4 Salam' });

  /* ---------- layar materi ---------- */
  function markSeen(id) { try { if (S && S.data && S.data.materiSeen && !S.data.materiSeen[id]) { S.data.materiSeen[id] = Date.now(); S.save(); S.addXP(5, true); S.checkBadges(); } } catch (e) { } }
  PP.screens.materi = function (arg) {
    let li = Math.max(0, ORDER.indexOf(arg)), si = 0;
    const seen = id => !!(S && S.data && S.data.materiSeen && S.data.materiSeen[id]);
    const html = `<div class="wrap mkc-wrap"><div class="mkc" id="mk"><nav class="mkc-tabs" aria-label="Daftar materi">${ORDER.map((k, i) => `<button type="button" class="mkc-tab" data-i="${i}" style="--c1:${BCOL[LES[k].b][0]};--c2:${BCOL[LES[k].b][1]}" title="${esc(LES[k].t)}">${ic(LES[k].ic)}<b>${k.toUpperCase()}</b></button>`).join('')}</nav>
      <section class="mkc-card"><header class="mkc-hd"><span class="mkc-badge" id="mkBadge"></span><h2 id="mkTitle"></h2><span class="mkc-step" id="mkStep"></span></header><div class="mkc-body" id="mkBody"></div>
      <footer class="mkc-ft"><button type="button" class="btn" id="mkPrev">◀ Sebelumnya</button><div class="mkc-dots" id="mkDots"></div><button type="button" class="btn green" id="mkNext">Berikutnya ▶</button></footer></section></div></div>`;
    return {
      html, mount(root) {
        const $ = s => root.querySelector(s), body = $('#mkBody'), mk = $('#mk');
        const show = () => {
          const id = ORDER[li], L = LES[id], sl = L.sl[si], col = BCOL[L.b]; markSeen(id);
          mk.style.setProperty('--c1', col[0]); mk.style.setProperty('--c2', col[1]); mk.dataset.b = L.b;
          $('#mkBadge').innerHTML = `${ic(L.ic)}<b>${id.toUpperCase()}</b>`; $('#mkTitle').innerHTML = `<small>${esc(L.t)}</small>${esc(sl.t)}`; $('#mkStep').textContent = `Kartu ${si + 1}/${L.sl.length}`;
          root.querySelectorAll('.mkc-tab').forEach((t, i) => { t.classList.toggle('on', i === li); t.classList.toggle('seen', seen(ORDER[i])); });
          $('#mkDots').innerHTML = L.sl.map((_, k) => `<i class="${k === si ? 'on' : k < si ? 'past' : ''}"></i>`).join('');
          const last = li === ORDER.length - 1 && si === L.sl.length - 1;
          $('#mkPrev').disabled = li === 0 && si === 0; $('#mkNext').innerHTML = last ? 'Ke Peta Petualangan ▶' : si === L.sl.length - 1 ? 'Materi berikutnya ▶' : 'Berikutnya ▶';
          body.className = 'mkc-body mkc-in'; body.innerHTML = '';
          const host = document.createElement('div'); host.className = 'mkc-sl' + (sl.tx ? ' has-tx' : '') + (sl.vis && !sl.q ? ' has-vis' : ''); body.appendChild(host);
          if (sl.explore) explore(host, sl.explore.tabs, { intro: sl.explore.intro });
          else if (sl.rakit) rakit(host);
          else if (sl.free) pilih(host, sl.free.items, sl.free);
          else if (sl.run) sikap(sl.run, 'bela').run(host);
          else if (sl.q) quiz(host, sl.q, { guide: ['bela', 'ujang', 'mario', 'marta', 'rizal'][(li + si) % 5] });
          else host.innerHTML = `<div class="mkc-vs">${sl.vis || ''}</div><div class="mkc-tx">${sl.tx || ''}</div>`;
          sfx('tick');
        };
        const go = d => {
          let L = LES[ORDER[li]];
          if (d > 0) { if (si < L.sl.length - 1) si++; else if (li < ORDER.length - 1) { li++; si = 0; } else { PP.go('peta'); return; } }
          else { if (si > 0) si--; else if (li > 0) { li--; si = LES[ORDER[li]].sl.length - 1; } }
          show();
        };
        $('#mkNext').onclick = () => go(1); $('#mkPrev').onclick = () => go(-1);
        root.querySelectorAll('.mkc-tab').forEach(t => t.onclick = () => { li = +t.dataset.i; si = 0; show(); });
        show();
      }
    };
  };
  window.PPMateriKartu = { LES, ORDER };
})();
