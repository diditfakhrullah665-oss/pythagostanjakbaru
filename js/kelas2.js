/* =========================================================
   KELAS 2 SD — paket ramah anak (Bab 3 "Aku dan Teman-Temanku")
   1  Tombol 🔊 pembaca di kartu materi (anak yang belum lancar membaca)
   2  Petunjuk tangan 👆 di soal pilihan
   3  Koleksi stiker + hadiah (layar "koleksi")
   5  Aktivitas seret / cocokkan / urutkan (layar "aktivitas")
   6  Lagu & gerak, lagu asli buatan sendiri (layar "lagu_gerak")
   7  Refleksi emoji (layar "perasaan")
   8  Ringkasan guru: progres, soal sering salah, perasaan; CSV & cetak (layar "ringkasan")
   9  Mode kelas untuk proyektor, bergiliran (layar "mode_kelas")
   10 Status siap offline (di layar ringkasan)
   11 Pengingat istirahat mata
   Tidak menyimpan data pribadi anak: hanya nama panggilan yang sudah ada di profil.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP, S = window.PPStore; if (!PP || !PP.screens || !S) return;
  const IK = 'assets/ikon/', A = window.PPAvatar;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sfx = n => { try { window.PPAudio && PPAudio.sfx(n); } catch (e) { } };
  const ic = (n, c) => `<img class="k2-ic ${c || ''}" src="${IK}${n}.svg" alt="" draggable="false">`;
  const hd = (k, x) => A ? A.head(Object.assign({}, A.CAST[k] || {}, x || {})) : '';
  const av = (k, x) => A ? A.svg(Object.assign({}, A.CAST[k] || {}, x || {}), { alt: '' }) : '';
  const teacher = () => { try { return !!PP.isTeacher(); } catch (e) { return false; } };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------- penyimpanan ---------- */
  const K = () => {
    const d = S.data; const k = d.k2 = d.k2 || {};
    k.st = k.st || {}; k.salah = k.salah || {}; k.kuis = k.kuis || {}; k.mood = k.mood || []; k.akt = k.akt || {};
    k.lagu = k.lagu || 0; k.rest = k.rest || { on: true, min: 15 }; k.menit = k.menit || {};
    return k;
  };

  /* =====================================================
     3. STIKER
     ===================================================== */
  const LES = { a1: ['palet', 'Pelukis Cilik'], a2: ['buku', 'Kutu Buku'], a3: ['bola', 'Pemain Hebat'], b1: ['teman', 'Detektif Ciri'], b2: ['pohon', 'Anak Nusantara'], b3: ['hati', 'Hati Bersyukur'], c1: ['masjid', 'Sahabat Agama'], c2: ['lampion', 'Teman Beragam'], c3: ['quran', 'Si Pandai Simbol'], c4: ['bendera', 'Salam Damai'] };
  const quizStars = () => Object.values(K().kuis).filter(v => v >= 3).length;
  const STIKER = Object.keys(LES).map(id => ({ id: 'm_' + id, ik: LES[id][0], n: LES[id][1], h: 'Buka kartu materi ' + id.toUpperCase(), t: () => !!(S.data.materiSeen || {})[id] })).concat([
    { id: 'k1', ik: 'piala', n: 'Juara Kuis', h: 'Dapat 3 bintang di satu kuis', t: () => quizStars() >= 1 },
    { id: 'k5', ik: 'bintang', n: 'Bintang Kelas', h: 'Dapat 3 bintang di 5 kuis', t: () => quizStars() >= 5 },
    { id: 'a1', ik: 'puzzle', n: 'Ahli Cocok', h: 'Selesaikan permainan Cocokkan', t: () => (K().akt.cocok || 0) >= 1 },
    { id: 'a2', ik: 'kelereng', n: 'Pemilah Cerdas', h: 'Selesaikan permainan Pilah', t: () => (K().akt.pilah || 0) >= 1 },
    { id: 'a3', ik: 'sepeda', n: 'Si Rajin', h: 'Selesaikan permainan Urutkan', t: () => (K().akt.urut || 0) >= 1 },
    { id: 'a4', ik: 'gereja', n: 'Penjelajah Rumah Ibadah', h: '3 bintang di Pilah ibadah', t: () => (K().akt.pilah_ibadah || 0) >= 3 },
    { id: 'l1', ik: 'mic', n: 'Penyanyi Cilik', h: 'Nyanyikan lagu sampai selesai', t: () => K().lagu >= 1 },
    { id: 'l3', ik: 'gitar', n: 'Musisi Kecil', h: 'Nyanyikan lagu 3 kali', t: () => K().lagu >= 3 },
    { id: 'p1', ik: 'teratai', n: 'Hati Tenang', h: 'Ceritakan perasaanmu hari ini', t: () => K().mood.length >= 1 },
    { id: 'p5', ik: 'rumah', n: 'Teman Setia', h: 'Cerita perasaan 5 kali', t: () => K().mood.length >= 5 },
    { id: 'all', ik: 'ketupat', n: 'Anak Hebat', h: 'Buka semua 10 kartu materi', t: () => Object.keys(LES).every(i => (S.data.materiSeen || {})[i]) }
  ]);
  let popQ = [], popBusy = false;
  function popNext() {
    if (popBusy || !popQ.length) return; popBusy = true; const s = popQ.shift();
    const d = document.createElement('div'); d.className = 'k2-pop'; d.setAttribute('role', 'status');
    d.innerHTML = `<div class="k2-pc"><div class="k2-pr"></div><span class="k2-pi">${ic(s.ik)}</span><small>Stiker baru!</small><b>${esc(s.n)}</b></div>`;
    document.body.appendChild(d); sfx('star');
    const end = () => { d.classList.add('out'); setTimeout(() => { d.remove(); popBusy = false; popNext(); }, 350); };
    d.onclick = end; setTimeout(end, 3200);
  }
  function cek() {
    const k = K(); let n = 0;
    STIKER.forEach(s => { if (!k.st[s.id]) { let ok = false; try { ok = s.t(); } catch (e) { } if (ok) { k.st[s.id] = Date.now(); popQ.push(s); n++; } } });
    if (n) { S.data.xp += 10 * n; S.save(); popNext(); }
  }
  addEventListener('hashchange', () => setTimeout(cek, 700));

  PP.screens.koleksi = function () {
    const k = K(); const got = STIKER.filter(s => k.st[s.id]).length;
    return {
      html: `<div class="wrap k2-wrap"><div class="k2-page"><header class="k2-hd"><button type="button" class="k2-back" data-go="materi_hub" aria-label="Kembali">◀</button><h2>Koleksi Stikerku</h2><span class="k2-cnt">${got}/${STIKER.length}</span></header>
        <div class="k2-sg">${STIKER.map((s, i) => { const on = !!k.st[s.id]; return `<button type="button" class="k2-sk ${on ? 'on' : ''}" style="--i:${i}" data-say="${on ? esc(s.n) : 'Stiker terkunci. ' + esc(s.h)}"><span>${ic(s.ik)}</span><b>${on ? esc(s.n) : '???'}</b><small>${on ? 'Hebat!' : esc(s.h)}</small></button>`; }).join('')}</div></div></div>`,
      mount(root) { root.querySelectorAll('.k2-sk').forEach(b => b.addEventListener('click', () => say(b.dataset.say, b))); cek(); }
    };
  };

  /* =====================================================
     1. SUARA PEMBACA (injeksi tombol 🔊)  &  2. petunjuk tangan
     ===================================================== */
  const TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let curEl = null;
  function stopSay() { try { if (TTS) speechSynthesis.cancel(); } catch (e) { } if (curEl) { curEl.classList.remove('k2-on'); curEl = null; } }
  function say(text, el, done) {
    if (!TTS) return; stopSay();
    const u = new SpeechSynthesisUtterance(String(text).replace(/\s+/g, ' ').trim()); u.lang = 'id-ID'; u.rate = .88; u.pitch = 1.1;
    try { const st = window.PPA11y && PPA11y.state && PPA11y.state(); const v = speechSynthesis.getVoices(); const p = (st && st.voice && v.find(x => x.voiceURI === st.voice)) || v.find(x => /^id/i.test(x.lang)); if (p) u.voice = p; } catch (e) { }
    if (el) { el.classList.add('k2-on'); curEl = el; }
    try { window.PPAudio && PPAudio.duck && PPAudio.duck(true); } catch (e) { }
    const fin = () => { try { window.PPAudio && PPAudio.duck && PPAudio.duck(false); } catch (e) { } if (el) el.classList.remove('k2-on'); if (curEl === el) curEl = null; done && done(); };
    u.onend = u.onerror = fin; speechSynthesis.speak(u);
  }
  const SEL = '.mkc-bub, .mkc-pts li, .mkc-intro, .mkc-story, .mkc-buku, .k2-bacaan';
  const plain = el => { const c = el.cloneNode(true); c.querySelectorAll('.k2-say, .k2-hand, img, svg, script').forEach(n => n.remove()); return c.textContent; };
  let raf = 0;
  function inject() {
    raf = 0; const b = document.body; if (!b) return;
    document.querySelectorAll(SEL).forEach(el => {
      if (el.querySelector(':scope > .k2-say')) return;
      const t = plain(el).trim(); if (t.length < 6) return;
      const bt = document.createElement('button'); bt.type = 'button'; bt.className = 'k2-say nosfx'; bt.setAttribute('aria-label', 'Bacakan'); bt.textContent = '🔊';
      bt.addEventListener('click', e => { e.stopPropagation(); if (el.classList.contains('k2-on')) stopSay(); else say(plain(el), el); });
      el.classList.add('k2-has'); el.appendChild(bt);
    });
    document.querySelectorAll('.mkc-opts:not([data-k2h])').forEach(o => {
      o.dataset.k2h = '1'; const h = document.createElement('span'); h.className = 'k2-hand'; h.textContent = '👆'; h.setAttribute('aria-hidden', 'true'); o.appendChild(h);
      o.addEventListener('pointerdown', () => h.remove(), { once: true });
    });
  }
  const sched = () => { if (!raf) raf = requestAnimationFrame(inject); };
  new MutationObserver(sched).observe(document.documentElement, { childList: true, subtree: true });
  addEventListener('hashchange', stopSay);
  /* tombol data-say di layar buatan sendiri */

  /* kait dari materi_kartu.js */
  window.PPK2 = {
    say, stop: stopSay, cek, K,
    salah(key) { const k = K(); key = String(key).slice(0, 120); k.salah[key] = (k.salah[key] || 0) + 1; S.save(); },
    kuis(id, benar, total) { const k = K(); const bt = benar >= total ? 3 : benar >= Math.ceil(total / 2) ? 2 : 1; if ((k.kuis[id] || 0) < bt) { k.kuis[id] = bt; S.save(); } cek(); }
  };

  /* =====================================================
     kerangka layar kecil
     ===================================================== */
  const page = (title, body, back, extra) => `<div class="wrap k2-wrap"><div class="k2-page"><header class="k2-hd"><button type="button" class="k2-back" data-go="${back || 'materi_hub'}" aria-label="Kembali">◀</button><h2>${title}</h2>${extra || ''}</header>${body}</div></div>`;
  const star3 = n => `<span class="k2-st">${[1, 2, 3].map(i => `<i class="${i <= n ? 'on' : ''}">★</i>`).join('')}</span>`;
  const starsFor = salah => salah === 0 ? 3 : salah <= 2 ? 2 : 1;
  const confetti = host => { const c = document.createElement('div'); c.className = 'k2-conf'; const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899']; for (let i = 0; i < 30; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;background:${cols[i % 6]};animation-delay:${Math.random() * .5}s;--x:${(Math.random() - .5) * 140}px`; c.appendChild(s); } host.appendChild(c); setTimeout(() => c.remove(), 2600); };

  /* =====================================================
     5. AKTIVITAS (seret / ketuk)
     ===================================================== */
  const COCOK = {
    ibadah: { t: 'Cocokkan agama dan tempat ibadahnya', pairs: [['masjid', 'Masjid', 'quran', 'Al-Qur\'an'], ['gereja', 'Gereja', 'alkitab', 'Alkitab'], ['pura', 'Pura', 'weda', 'Weda'], ['vihara', 'Vihara', 'tripitaka', 'Tripitaka'], ['kelenteng', 'Kelenteng', 'sishu', 'Sishu']] },
    hobi: { t: 'Cocokkan hobi dan alatnya', pairs: [['palet', 'Melukis', 'palet', 'Cat dan kuas'], ['gitar', 'Bermain musik', 'gitar', 'Gitar'], ['bola', 'Sepak bola', 'bola', 'Bola'], ['buku', 'Membaca', 'buku', 'Buku'], ['sepeda', 'Bersepeda', 'sepeda', 'Sepeda']] }
  };
  const PILAH = {
    pilah: { t: 'Hobi di rumah atau di luar rumah?', boxes: [['dalam', 'Di dalam rumah', 'rumah'], ['luar', 'Di luar rumah', 'pohon']], items: [['buku', 'Membaca', 'dalam'], ['palet', 'Melukis', 'dalam'], ['puzzle', 'Puzzle', 'dalam'], ['gitar', 'Bermusik', 'dalam'], ['sepeda', 'Bersepeda', 'luar'], ['bola', 'Sepak bola', 'luar'], ['kelereng', 'Kelereng', 'luar']] },
    pilah_ibadah: { t: 'Kitab suci atau tempat ibadah?', boxes: [['kitab', 'Kitab suci', 'buku'], ['tempat', 'Tempat ibadah', 'rumah']], items: [['quran', 'Al-Qur\'an', 'kitab'], ['alkitab', 'Alkitab', 'kitab'], ['weda', 'Weda', 'kitab'], ['tripitaka', 'Tripitaka', 'kitab'], ['masjid', 'Masjid', 'tempat'], ['gereja', 'Gereja', 'tempat'], ['pura', 'Pura', 'tempat'], ['vihara', 'Vihara', 'tempat']] }
  };
  const URUT = {
    melukis: { t: 'Susun cerita Bela yang suka melukis', steps: [['palet', 'Bela mengambil cat dan kuas.'], ['buku', 'Bela melukis di kertas.'], ['teman', 'Bela menunjukkan lukisannya ke teman.'], ['hati', 'Teman-teman memuji dan Bela senang.']] },
    teman: { t: 'Susun cerita Ujang punya teman baru', steps: [['teman', 'Ada murid baru di kelas.'], ['hati', 'Ujang menyapa dan berkenalan.'], ['bola', 'Mereka bermain bersama.'], ['bintang', 'Mereka menjadi sahabat.']] }
  };

  PP.screens.aktivitas = function () {
    let cleanup = [];
    const menu = () => { const k = K(); return `<p class="k2-sub">Pilih permainan. Cukup ketuk atau seret gambarnya!</p><div class="k2-menu">
      ${[['cocok', 'puzzle', 'Cocokkan', 'Pasangkan dua gambar yang cocok', 'ibadah'], ['cocok', 'bola', 'Cocokkan Hobi', 'Hobi dan alatnya', 'hobi'], ['pilah', 'kelereng', 'Pilah Hobi', 'Seret ke kotak yang tepat', 'pilah'], ['pilah', 'masjid', 'Pilah Ibadah', 'Kitab suci atau tempat ibadah', 'pilah_ibadah'], ['urut', 'buku', 'Urutkan Cerita', 'Ketuk sesuai urutan', 'melukis'], ['urut', 'teman', 'Cerita Teman', 'Susun urutan kejadian', 'teman']].map((m, i) => { const key = m[0] === 'cocok' ? (m[4] === 'hobi' ? 'cocok_hobi' : 'cocok') : m[0] === 'urut' ? (m[4] === 'teman' ? 'urut_teman' : 'urut') : m[4]; return `<button type="button" class="k2-mc" style="--i:${i}" data-t="${m[0]}" data-id="${m[4]}" data-key="${key}"><span>${ic(m[1])}</span><b>${m[2]}</b><small>${m[3]}</small>${star3(k.akt[key] || 0)}</button>`; }).join('')}</div>`; };
    return {
      html: page('Aktivitas Seru', '<div id="k2Body"></div>', 'materi_hub'),
      mount(root) {
        const body = root.querySelector('#k2Body');
        const showMenu = () => { cleanup.forEach(f => f()); cleanup = []; body.innerHTML = menu(); body.querySelectorAll('.k2-mc').forEach(b => b.onclick = () => start(b.dataset.t, b.dataset.id, b.dataset.key)); };
        const finish = (key, salah, alias) => {
          const k = K(), bt = starsFor(salah); if ((k.akt[key] || 0) < bt) k.akt[key] = bt;
          if (alias) { alias.forEach(a => { if ((k.akt[a] || 0) < bt) k.akt[a] = bt; }); }
          S.save(); S.addXP(5 * bt, true); sfx('correct'); confetti(body);
          const w = document.createElement('div'); w.className = 'k2-win';
          w.innerHTML = `<div class="k2-wc">${av('bela', { aksi: 'sorak', mood: 'girang' })}</div><div class="k2-wt"><h3>${bt === 3 ? 'Luar biasa!' : bt === 2 ? 'Hebat!' : 'Bagus, ayo coba lagi!'}</h3>${star3(bt)}<div class="k2-row"><button type="button" class="btn green" data-a="again">↻ Main lagi</button><button type="button" class="btn" data-a="menu">Pilih permainan</button></div></div>`;
          body.appendChild(w); setTimeout(cek, 300);
          w.querySelector('[data-a=menu]').onclick = showMenu; w.querySelector('[data-a=again]').onclick = () => start(cur.t, cur.id, cur.key);
        };
        let cur = {};
        function start(t, id, key) {
          cur = { t, id, key }; cleanup.forEach(f => f()); cleanup = [];
          if (t === 'cocok') cocok(id, key); else if (t === 'pilah') pilah(id, key); else urut(id, key);
        }
        /* --- cocokkan: ketuk kiri lalu kanan --- */
        function cocok(id, key) {
          const d = COCOK[id], L = shuffle(d.pairs.map((p, i) => ({ i, ik: p[0], n: p[1] }))), R = shuffle(d.pairs.map((p, i) => ({ i, ik: p[2], n: p[3] })));
          let sel = null, done = 0, salah = 0;
          body.innerHTML = `<p class="k2-ask k2-bacaan">${d.t}</p><div class="k2-cols"><div class="k2-col" data-s="L">${L.map(x => `<button type="button" class="k2-cd" data-i="${x.i}">${ic(x.ik)}<b>${x.n}</b></button>`).join('')}</div><div class="k2-col" data-s="R">${R.map(x => `<button type="button" class="k2-cd" data-i="${x.i}">${ic(x.ik)}<b>${x.n}</b></button>`).join('')}</div></div>`;
          body.addEventListener('click', onc);
          cleanup.push(() => body.removeEventListener('click', onc));
          function onc(e) {
            const b = e.target.closest('.k2-cd'); if (!b || b.classList.contains('ok')) return; const side = b.parentNode.dataset.s;
            if (!sel || sel.parentNode.dataset.s === side) { if (sel) sel.classList.remove('sel'); sel = b; b.classList.add('sel'); sfx('tick'); return; }
            if (sel.dataset.i === b.dataset.i) { sel.classList.remove('sel'); sel.classList.add('ok'); b.classList.add('ok'); sel = null; done++; sfx('correct'); if (done === d.pairs.length) setTimeout(() => finish(key, salah), 500); }
            else { salah++; sfx('wrong'); const s0 = sel; b.classList.add('no'); s0.classList.add('no'); setTimeout(() => { b.classList.remove('no'); s0.classList.remove('no', 'sel'); }, 520); sel = null; }
          }
        }
        /* --- pilah: seret atau ketuk lalu ketuk kotak --- */
        function pilah(id, key) {
          const d = PILAH[id], items = shuffle(d.items); let salah = 0, left = items.length, sel = null;
          body.innerHTML = `<p class="k2-ask k2-bacaan">${d.t}</p><div class="k2-pool">${items.map((x, i) => `<button type="button" class="k2-dr" data-c="${x[2]}" data-i="${i}">${ic(x[0])}<b>${x[1]}</b></button>`).join('')}</div>
            <div class="k2-boxes">${d.boxes.map(b => `<div class="k2-bx" data-b="${b[0]}"><div class="k2-bh">${ic(b[2])}<b>${b[1]}</b></div><div class="k2-bi"></div></div>`).join('')}</div>`;
          const place = (el, box) => {
            if (el.dataset.c === box.dataset.b) { el.classList.remove('sel', 'drag'); el.style.cssText = ''; el.classList.add('placed'); box.querySelector('.k2-bi').appendChild(el); el.disabled = true; sel = null; left--; sfx('correct'); if (!left) setTimeout(() => finish(key, salah, id === 'pilah' ? ['pilah'] : null), 500); }
            else { salah++; sfx('wrong'); el.classList.add('no'); box.classList.add('no'); setTimeout(() => { el.classList.remove('no', 'sel', 'drag'); el.style.cssText = ''; box.classList.remove('no'); }, 520); sel = null; }
          };
          let drag = null;
          const down = e => {
            const el = e.target.closest('.k2-dr'); if (!el || el.disabled) return;
            drag = { el, x: e.clientX, y: e.clientY, moved: false }; el.setPointerCapture && el.setPointerCapture(e.pointerId);
          };
          const move = e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 8) return; drag.moved = true; drag.el.classList.add('drag'); drag.el.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`; };
          const up = e => {
            if (!drag) return; const el = drag.el, mv = drag.moved; drag = null;
            if (mv) { el.style.pointerEvents = 'none'; const t = document.elementFromPoint(e.clientX, e.clientY); el.style.pointerEvents = ''; const box = t && t.closest('.k2-bx'); if (box) place(el, box); else { el.classList.remove('drag'); el.style.cssText = ''; } }
            else { if (sel) sel.classList.remove('sel'); sel = el; el.classList.add('sel'); sfx('tick'); }
          };
          const bxClick = e => { const box = e.target.closest('.k2-bx'); if (box && sel) place(sel, box); };
          body.addEventListener('pointerdown', down); body.addEventListener('pointermove', move); body.addEventListener('pointerup', up); body.addEventListener('click', bxClick);
          cleanup.push(() => { body.removeEventListener('pointerdown', down); body.removeEventListener('pointermove', move); body.removeEventListener('pointerup', up); body.removeEventListener('click', bxClick); });
        }
        /* --- urutkan cerita --- */
        function urut(id, key) {
          const d = URUT[id], order = shuffle(d.steps.map((s, i) => ({ i, ik: s[0], t: s[1] }))); let next = 0, salah = 0;
          body.innerHTML = `<p class="k2-ask k2-bacaan">${d.t}. Ketuk kejadian yang pertama, lalu berikutnya.</p><div class="k2-ur">${order.map(x => `<button type="button" class="k2-uc" data-i="${x.i}"><span class="k2-un"></span>${ic(x.ik)}<b class="k2-bacaan">${esc(x.t)}</b></button>`).join('')}</div>`;
          const onc = e => {
            const b = e.target.closest('.k2-uc'); if (!b || b.classList.contains('ok')) return;
            if (+b.dataset.i === next) { b.classList.add('ok'); b.querySelector('.k2-un').textContent = ++next; sfx('correct'); say(b.querySelector('b').textContent, null); if (next === d.steps.length) setTimeout(() => finish(key, salah), 900); }
            else { salah++; b.classList.add('no'); sfx('wrong'); setTimeout(() => b.classList.remove('no'), 520); }
          };
          body.addEventListener('click', onc); cleanup.push(() => body.removeEventListener('click', onc));
        }
        showMenu();
      },
      unmount() { cleanup.forEach(f => f()); cleanup = []; stopSay(); }
    };
  };

  /* =====================================================
     6. LAGU & GERAK (lagu asli, bukan dari buku)
     ===================================================== */
  const LAGU = [
    ['Aku suka melukis, kamu suka bernyanyi', 'tepuk', '👏'],
    ['Kita berbeda hobi, tapi tetap berteman', 'salam', '🤝'],
    ['Warna kulit berbeda, rambut pun tak sama', 'tangan', '🙌'],
    ['Hati kita satu, saling menyayangi', 'peluk', '🤗'],
    ['Agamaku untukku, agamamu untukmu', 'salam', '🤝'],
    ['Kita hormati dan tak saling mengganggu', 'tepuk', '👏'],
    ['Mari bermain bersama, mari belajar bersama', 'tangan', '🙌'],
    ['Berbeda itu indah, kita bersaudara!', 'peluk', '🤗']
  ];
  PP.screens.lagu_gerak = function () {
    let playing = false, idx = 0, timer = 0;
    return {
      html: page('Lagu &amp; Gerak: Kita Berteman', `<div class="k2-lagu"><div class="k2-ls"><div class="k2-lav">${av('ujang', { aksi: 'sorak', mood: 'girang' })}</div><div class="k2-lav b">${av('bela', { aksi: 'lambai', mood: 'senang' })}</div><div class="k2-lav c">${av('chen', { aksi: 'sorak', mood: 'senang' })}</div></div>
        <div class="k2-ll"><ol>${LAGU.map((l, i) => `<li data-i="${i}"><span class="k2-gk">${l[2]}</span><span class="k2-lt">${esc(l[0])}</span></li>`).join('')}</ol>
        <div class="k2-row"><button type="button" class="btn green" id="k2Play">▶ Nyanyi bareng</button><button type="button" class="btn" id="k2Stop" hidden>■ Berhenti</button></div>
        <p class="k2-note">Lagu ini buatan aplikasi. Lagu pada buku siswa dapat dinyanyikan bersama guru.</p></div></div>`),
      mount(root) {
        const lis = root.querySelectorAll('.k2-ll li'), play = root.querySelector('#k2Play'), stop = root.querySelector('#k2Stop'), sc = root.querySelector('.k2-ls');
        const mark = i => { lis.forEach((l, n) => l.classList.toggle('on', n === i)); if (lis[i]) lis[i].scrollIntoView({ block: 'nearest', behavior: 'smooth' }); sc.dataset.g = i >= 0 && LAGU[i] ? LAGU[i][1] : ''; };
        const halt = () => { playing = false; clearTimeout(timer); stopSay(); mark(-1); play.hidden = false; stop.hidden = true; };
        const line = () => {
          if (!playing) return; if (idx >= LAGU.length) { halt(); const k = K(); k.lagu++; S.save(); S.addXP(8, true); sfx('correct'); confetti(root.querySelector('.k2-page')); setTimeout(cek, 400); return; }
          mark(idx); const t = LAGU[idx][0]; idx++;
          if (TTS) say(t, null, () => { timer = setTimeout(line, 500); }); else timer = setTimeout(line, 2600);
        };
        play.onclick = () => { idx = 0; playing = true; play.hidden = true; stop.hidden = false; line(); };
        stop.onclick = halt;
        lis.forEach(l => l.addEventListener('click', () => { if (!playing) { mark(+l.dataset.i); say(LAGU[+l.dataset.i][0], null); } }));
      },
      unmount() { playing = false; clearTimeout(timer); stopSay(); }
    };
  };

  /* =====================================================
     7. REFLEKSI EMOJI
     ===================================================== */
  const MOODS = [['girang', 'Sangat senang'], ['senang', 'Senang'], ['kaget', 'Terkejut'], ['sedih', 'Sedih'], ['marah', 'Kesal']];
  const SEBAB = [['teman', 'Bermain dengan teman'], ['buku', 'Belajar hal baru'], ['rumah', 'Bersama keluarga'], ['hati', 'Dibantu orang lain']];
  PP.screens.perasaan = function () {
    return {
      html: page('Perasaanku Hari Ini', '<div id="k2Body"></div>'),
      mount(root) {
        const body = root.querySelector('#k2Body'); let mood = null;
        const s1 = () => {
          body.innerHTML = `<p class="k2-ask k2-bacaan">Bagaimana perasaanmu hari ini?</p><div class="k2-mood">${MOODS.map((m, i) => `<button type="button" class="k2-mo" style="--i:${i}" data-m="${m[0]}"><span>${hd('ujang', { mood: m[0] })}</span><b>${m[1]}</b></button>`).join('')}</div>`;
          body.querySelectorAll('.k2-mo').forEach(b => b.onclick = () => { mood = b.dataset.m; sfx('tick'); say(MOODS.find(m => m[0] === mood)[1], null); setTimeout(s2, 450); });
        };
        const s2 = () => {
          body.innerHTML = `<p class="k2-ask k2-bacaan">Kenapa kamu merasa begitu?</p><div class="k2-menu k2-sebab">${SEBAB.map((m, i) => `<button type="button" class="k2-mc" style="--i:${i}" data-s="${m[0]}"><span>${ic(m[0])}</span><b>${m[1]}</b></button>`).join('')}</div>`;
          body.querySelectorAll('.k2-mc').forEach(b => b.onclick = () => {
            const k = K(); k.mood.push({ t: Date.now(), m: mood, s: b.dataset.s }); if (k.mood.length > 200) k.mood.shift(); S.save(); S.addXP(3, true); sfx('correct');
            const ok = mood === 'sedih' || mood === 'marah';
            body.innerHTML = `<div class="k2-win"><div class="k2-wc">${av('bela', { aksi: ok ? '' : 'sorak', mood: ok ? 'senang' : 'girang' })}</div><div class="k2-wt"><h3>Terima kasih sudah bercerita!</h3><p class="k2-bacaan">${ok ? 'Tidak apa-apa merasa begitu. Ceritakan pada guru atau temanmu ya, supaya perasaanmu lebih lega.' : 'Senang mendengarnya! Ayo terus berbuat baik dan berteman.'}</p><div class="k2-row"><button type="button" class="btn" data-go="materi_hub">Selesai</button></div></div></div>`;
            confetti(body); setTimeout(cek, 300);
          });
        };
        s1();
      },
      unmount() { stopSay(); }
    };
  };

  /* =====================================================
     8. RINGKASAN GURU  &  10. status offline  &  11. pengaturan istirahat
     ===================================================== */
  const LESN = { a1: 'A1 Hobi', a2: 'A2 Bacaan', a3: 'A3 Hobi di Sekolah', b1: 'B1 Ciri Fisik', b2: 'B2 Suku', b3: 'B3 Bersyukur', c1: 'C1 Agama', c2: 'C2 Teman', c3: 'C3 Simbol', c4: 'C4 Salam' };
  PP.screens.ringkasan = function () {
    const k = K(), seen = S.data.materiSeen || {}, ids = Object.keys(LESN);
    const nSeen = ids.filter(i => seen[i]).length;
    const cnt = {}; MOODS.forEach(m => cnt[m[0]] = 0); k.mood.forEach(x => { if (cnt[x.m] != null) cnt[x.m]++; });
    const maxM = Math.max(1, ...Object.values(cnt));
    const salah = Object.entries(k.salah).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const kuisK = Object.entries(k.kuis);
    return {
      html: page('Ringkasan Belajar', `<div class="k2-rs">
        <section class="k2-card"><h3>👤 ${esc(S.data.name || 'Siswa')} ${S.data.kelas ? '· Kelas ' + esc(S.data.kelas) : ''}</h3><p>Kartu materi dibuka: <b>${nSeen}/10</b></p><div class="k2-pb"><i style="width:${nSeen * 10}%"></i></div>
          <ul class="k2-lst">${ids.map(i => `<li class="${seen[i] ? 'ok' : ''}">${seen[i] ? '✓' : '○'} ${LESN[i]}</li>`).join('')}</ul></section>
        <section class="k2-card"><h3>⭐ Hasil kuis &amp; aktivitas</h3>${kuisK.length ? `<ul class="k2-lst">${kuisK.map(([id, s]) => `<li>${esc(id.replace(/^#?materi-?/, '').toUpperCase() || id)} ${star3(s)}</li>`).join('')}</ul>` : '<p class="k2-mut">Belum ada kuis.</p>'}
          <ul class="k2-lst">${Object.entries(k.akt).map(([id, s]) => `<li>${esc(id)} ${star3(s)}</li>`).join('') || ''}</ul><p>Stiker: <b>${Object.keys(k.st).length}/${STIKER.length}</b> · Lagu dinyanyikan: <b>${k.lagu}×</b></p></section>
        <section class="k2-card"><h3>❓ Soal yang sering salah</h3>${salah.length ? `<ol class="k2-lst">${salah.map(([q, n]) => `<li>${esc(q)} <b>${n}×</b></li>`).join('')}</ol>` : '<p class="k2-mut">Belum ada data. Itu bagus!</p>'}</section>
        <section class="k2-card"><h3>😊 Perasaan siswa</h3><div class="k2-mbars">${MOODS.map(m => `<div><div class="k2-mb"><i style="height:${cnt[m[0]] / maxM * 100}%"></i></div><span>${hd('ujang', { mood: m[0] })}</span><b>${cnt[m[0]]}</b></div>`).join('')}</div></section>
        <section class="k2-card"><h3>⚙️ Pengaturan perangkat</h3>
          <label class="k2-set"><input type="checkbox" id="k2Rest" ${k.rest.on ? 'checked' : ''}> Ingatkan istirahat mata</label>
          <label class="k2-set">Setiap <select id="k2Min">${[10, 15, 20].map(m => `<option ${k.rest.min === m ? 'selected' : ''}>${m}</option>`).join('')}</select> menit belajar</label>
          <p id="k2Off" class="k2-mut">Memeriksa mode offline…</p>
          <p class="k2-mut">Data ini tersimpan di perangkat ini. Rekap seluruh kelas ada di Rekap Desa. Aplikasi tidak menyimpan foto atau data pribadi.</p></section>
        <div class="k2-row"><button type="button" class="btn green" id="k2Csv">Unduh CSV</button><button type="button" class="btn" id="k2Pr">Cetak / PDF</button></div></div>`, 'materi_hub'),
      mount(root) {
        root.querySelector('#k2Rest').onchange = e => { k.rest.on = e.target.checked; S.save(); restReset(); };
        root.querySelector('#k2Min').onchange = e => { k.rest.min = +e.target.value; S.save(); restReset(); };
        root.querySelector('#k2Pr').onclick = () => window.print();
        root.querySelector('#k2Csv').onclick = () => {
          const q = x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
          const rows = [['Nama', 'Kelas', 'Materi dibuka', 'Stiker', 'Lagu', 'Kuis/aktivitas', 'Bintang']];
          const base = [S.data.name, S.data.kelas, nSeen + '/10', Object.keys(k.st).length, k.lagu];
          Object.entries(Object.assign({}, k.kuis, k.akt)).forEach(([id, s]) => rows.push(base.concat([id, s])));
          if (rows.length === 1) rows.push(base.concat(['', '']));
          rows.push([]); rows.push(['Soal sering salah', 'Jumlah']); Object.entries(k.salah).sort((a, b) => b[1] - a[1]).forEach(([a, b]) => rows.push([a, b]));
          const csv = '\ufeff' + rows.map(r => r.map(q).join(',')).join('\r\n');
          const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'ringkasan_belajar_' + new Date().toISOString().slice(0, 10) + '.csv'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        };
        const off = root.querySelector('#k2Off');
        (async () => {
          try {
            const ctrl = !!(navigator.serviceWorker && navigator.serviceWorker.controller); let n = 0;
            if (window.caches) { const names = await caches.keys(); for (const c of names) n += (await (await caches.open(c)).keys()).length; }
            let mb = ''; if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); mb = ` (${Math.round((e.usage || 0) / 1048576)} MB tersimpan)`; }
            off.textContent = ctrl && n > 20 ? `✅ Siap offline: ${n} berkas tersimpan${mb}. Video Opening ikut tersimpan setelah pertama kali diputar.` : '⚠️ Belum siap offline. Buka aplikasi dengan internet sampai loading selesai, lalu buka lagi sekali.';
          } catch (e) { off.textContent = 'Status offline tidak dapat dibaca di peramban ini.'; }
        })();
      }
    };
  };

  /* =====================================================
     9. MODE KELAS (proyektor, bergiliran)
     ===================================================== */
  PP.screens.mode_kelas = function () {
    let st = null;
    const COL = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#f97316'];
    return {
      html: page('Mode Kelas', '<div id="k2Body"></div>', 'materi_hub'),
      mount(root) {
        const body = root.querySelector('#k2Body');
        const setup = () => {
          const T = (window.PPGen && PPGen.TOPICS) || [];
          body.innerHTML = `<div class="k2-card k2-set1"><p class="k2-sub">Tampilkan di proyektor. Anak maju bergantian memilih jawaban.</p>
            <label>Nama kelompok atau siswa (pisahkan dengan koma)<textarea id="mkN" rows="2" placeholder="Contoh: Ujang, Bela, Mario, Fatia"></textarea></label>
            <label>Topik <select id="mkT"><option value="">Semua topik</option>${T.map(t => `<option value="${t.id}">${esc(t.n)}</option>`).join('')}</select></label>
            <label>Jumlah soal <select id="mkJ"><option>5</option><option selected>10</option><option>15</option></select></label>
            <div class="k2-row"><button type="button" class="btn green" id="mkGo">▶ Mulai</button></div></div>`;
          body.querySelector('#mkGo').onclick = () => {
            const names = body.querySelector('#mkN').value.split(/[,\n]/).map(x => x.trim()).filter(Boolean).slice(0, 8);
            if (!names.length) { try { PP.ui.toast('Tulis dulu nama siswa atau kelompok.'); } catch (e) { } return; }
            const top = body.querySelector('#mkT').value, n = +body.querySelector('#mkJ').value;
            let qs = []; try { qs = PPGen.batch(n, Date.now() & 0xffffff, { topics: top ? [top] : [] }).filter(q => q && q.o && q.o.length >= 2); } catch (e) { }
            if (!qs.length) { try { PP.ui.toast('Soal belum tersedia.'); } catch (e) { } return; }
            st = { names, qs: qs.slice(0, n), i: 0, turn: 0, skor: names.map(() => 0) }; play();
          };
        };
        const play = () => {
          if (st.i >= st.qs.length) return end();
          const q = st.qs[st.i], who = st.turn % st.names.length, col = COL[who % COL.length];
          body.innerHTML = `<div class="k2-mk"><div class="k2-turn" style="--c:${col}"><span>Giliran</span><b>${esc(st.names[who])}</b><small>Soal ${st.i + 1}/${st.qs.length}</small></div>
            <div class="k2-mq k2-bacaan">${esc(q.q)}<button type="button" class="k2-say" aria-label="Bacakan">🔊</button></div>
            <div class="k2-mo4">${q.o.map((o, i) => `<button type="button" class="k2-mop" data-i="${i}"><i>${'ABCD'[i]}</i><span>${esc(o)}</span></button>`).join('')}</div><div class="k2-mf" id="mkF"></div></div>`;
          body.querySelector('.k2-mq .k2-say').onclick = e => { e.stopPropagation(); say(q.q + '. ' + q.o.map((o, i) => 'Pilihan ' + 'ABCD'[i] + '. ' + o).join('. '), null); };
          let locked = false;
          body.querySelectorAll('.k2-mop').forEach(b => b.onclick = () => {
            if (locked) return; locked = true; const i = +b.dataset.i, ok = i === q.a;
            b.classList.add(ok ? 'ok' : 'no'); body.querySelectorAll('.k2-mop')[q.a].classList.add('ok'); sfx(ok ? 'correct' : 'wrong'); if (ok) { st.skor[who]++; confetti(body); }
            const f = body.querySelector('#mkF'); f.innerHTML = `<p>${ok ? '<b>Benar!</b>' : '<b>Belum tepat.</b>'} ${esc(q.e || '')}</p><button type="button" class="btn green">${st.i + 1 >= st.qs.length ? 'Lihat hasil' : 'Giliran berikutnya'} ▶</button>`;
            f.querySelector('button').onclick = () => { st.i++; st.turn++; play(); };
          });
        };
        const end = () => {
          const order = st.names.map((n, i) => ({ n, s: st.skor[i], i })).sort((a, b) => b.s - a.s); sfx('correct');
          body.innerHTML = `<div class="k2-card"><h3 class="k2-center">Hasil Akhir 🏆</h3><ol class="k2-pod">${order.map((o, r) => `<li style="--c:${COL[o.i % COL.length]};--r:${r}"><span>${r + 1}</span><b>${esc(o.n)}</b><em>${o.s} benar</em></li>`).join('')}</ol><div class="k2-row"><button type="button" class="btn green" id="mkAg">↻ Main lagi</button></div></div>`;
          confetti(body); body.querySelector('#mkAg').onclick = setup;
        };
        setup();
      },
      unmount() { stopSay(); }
    };
  };

  /* =====================================================
     11. PENGINGAT ISTIRAHAT MATA
     ===================================================== */
  let act = Date.now(), restSec = 0, restOpen = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => { act = Date.now(); }, { passive: true }));
  function restReset() { restSec = 0; }
  function restShow() {
    if (restOpen) return; restOpen = true; stopSay();
    const d = document.createElement('div'); d.className = 'k2-rest'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-label', 'Istirahat mata');
    d.innerHTML = `<div class="k2-rc"><div class="k2-reyes">👀</div><h3>Ayo istirahat mata!</h3><p>Lihat sesuatu yang jauh, misalnya ke luar jendela, sambil tarik napas pelan-pelan.</p><div class="k2-rb"><i></i></div><button type="button" class="btn green" disabled>Tunggu <span>20</span> detik…</button></div>`;
    document.body.appendChild(d); try { say('Ayo istirahat mata. Lihat sesuatu yang jauh, dan tarik napas pelan pelan.', null); } catch (e) { }
    const bt = d.querySelector('button'), bar = d.querySelector('.k2-rb i'), sp = bt.querySelector('span'); let n = 20;
    requestAnimationFrame(() => { bar.style.width = '100%'; });
    const t = setInterval(() => { n--; sp.textContent = n; if (n <= 0) { clearInterval(t); bt.disabled = false; bt.textContent = 'Lanjut belajar ▶'; } }, 1000);
    bt.onclick = () => { if (bt.disabled) return; d.remove(); restOpen = false; restSec = 0; act = Date.now(); };
  }
  setInterval(() => {
    const k = K(); if (!k.rest.on || restOpen || document.hidden) return;
    if (document.getElementById('ppLoad') || document.body.classList.contains('dn-on')) return;
    if (Date.now() - act > 60000) return;                                  // tidak aktif: jangan dihitung
    if (Array.from(document.querySelectorAll('video')).some(v => !v.paused && !v.ended)) return;
    restSec += 10;
    if (restSec >= k.rest.min * 60) restShow();
  }, 10000);

  /* =====================================================
     jalan keluar: tombol data-say global untuk layar sendiri
     ===================================================== */
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-say]'); if (b && !b.classList.contains('k2-sk')) say(b.dataset.say, b); }, true);
  setTimeout(cek, 1500);
})();
