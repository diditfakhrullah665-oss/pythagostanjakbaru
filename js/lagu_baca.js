/* =========================================================
   LAGU & BACAAN — memperindah halaman materi Bab 3:
   1) Bacaan (.sd-read) menjadi kartu beranimasi dengan pemandu cerita (tokoh), tombol "Dengarkan" (suara perangkat),
      tombol "Baca bersama" (kalimat menyala satu per satu) dan kalimat yang bisa diketuk.
   2) Bagian "Mari Bernyanyi" memuat video lagu "Berbeda itu Indah" dengan tombol Perbesar / Perkecil.
   Dimuat setelah materi_kartu.js. Tidak mengubah isi soal.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP) return;
  const VID = 'assets/video/bab3/lagu_berbeda_itu_indah.mp4', POS = 'assets/video/bab3/lagu_berbeda_itu_indah.jpg';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NAMA = { ujang: 'Ujang', bela: 'Bela', mario: 'Mario', marta: 'Marta', rizal: 'Rizal' };
  const SAY = ['Ayo baca bersamaku!', 'Aku siap mendengarkan!', 'Baca pelan-pelan ya!'];
  /* tokoh memakai sprite NPC dari Desa (sama seperti yang berjalan di desa) */
  const SPR = { ujang: 'kak_main', bela: 'dina_gambar', mario: 'mas_karya', marta: 'bu_baca', rizal: 'kak_cerita' };
  const avatar = (k, o) => { const bicara = o && /sorak|baca|bicara|lambai/.test(o.aksi || '') && o.aksi !== 'lambai0'; return `<span class="npc-sp sm ${bicara ? 'bicara' : ''}" role="img" aria-label="${NAMA[k] || 'Tokoh'}" style="background-image:url(dunia/assets/npc_${SPR[k] || 'bu_baca'}_${bicara ? 'bicara' : 'diam'}.png)"></span>`; };
  const duck = on => { try { const A = window.PPAudio; if (A && 'duck' in A) { A.duck = on ? .08 : 1; A.applyVolumes && A.applyVolumes(); } } catch (e) { } };

  /* ---------- video lagu ---------- */
  const lagu = () => `<div class="lg" data-lg>
    <div class="lg-top"><span class="lg-n">🎵</span><b>Lagu: Berbeda itu Indah</b><span class="lg-n">🎶</span><button type="button" class="lg-x" data-lg-big aria-label="Perbesar layar video">⛶ Perbesar</button></div>
    <div class="lg-st"><video playsinline preload="metadata" controls controlsList="nodownload" poster="${POS}" src="${VID}"></video><button type="button" class="lg-play" data-lg-play aria-label="Putar lagu">▶</button></div>
    <div class="lg-tip">Tekan ▶ lalu nyanyikan bersama gurumu dan teman-teman! 🎤</div></div><div class="lg-ph"></div>`;
  const setBig = (box, on) => {
    box.classList.toggle('big', on); document.body.classList.toggle('lg-open', on);
    const b = box.querySelector('[data-lg-big]'); b.textContent = on ? '⤡ Perkecil' : '⛶ Perbesar'; b.setAttribute('aria-label', on ? 'Perkecil layar video' : 'Perbesar layar video');
  };
  document.addEventListener('click', e => {
    const big = e.target.closest('[data-lg-big]'), pl = e.target.closest('[data-lg-play]');
    if (big) { const box = big.closest('[data-lg]'); setBig(box, !box.classList.contains('big')); }
    if (pl) { const v = pl.closest('[data-lg]').querySelector('video'); v.play().catch(() => { v.muted = true; v.play().catch(() => { }); }); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { const b = document.querySelector('.lg.big'); if (b) setBig(b, false); } });
  /* video tidak punya event bubbling untuk play/pause, gunakan capture */
  const vid = (e, fn) => { const v = e.target; if (v && v.tagName === 'VIDEO' && v.closest && v.closest('[data-lg]')) fn(v, v.closest('[data-lg]')); };
  document.addEventListener('play', e => vid(e, (v, b) => { b.querySelector('[data-lg-play]').hidden = true; duck(true); }), true);
  document.addEventListener('pause', e => vid(e, (v, b) => { b.querySelector('[data-lg-play]').hidden = false; duck(false); }), true);
  document.addEventListener('ended', e => vid(e, (v, b) => { b.querySelector('[data-lg-play]').hidden = false; duck(false); try { PPStore.data.k2 = PPStore.data.k2 || {}; PPStore.data.k2.lagu = true; PPStore.save(); } catch (x) { } }), true);
  /* bersihkan saat layar berganti */
  new MutationObserver(() => { if (document.body.classList.contains('lg-open') && !document.querySelector('.lg.big')) { document.body.classList.remove('lg-open'); duck(false); } }).observe(document.body, { childList: true, subtree: true });

  /* ---------- kartu bacaan ---------- */
  let speaking = 0;
  const stopSpeak = () => { speaking++; try { speechSynthesis.cancel(); } catch (e) { } };
  const kal = t => (t.match(/[^.!?]+[.!?]*/g) || [t]).map(s => s.trim()).filter(Boolean);
  function enhanceRead(r, n) {
    if (r.dataset.lb) return; r.dataset.lb = 1;
    const h = r.querySelector('h5'), p = r.querySelector('p'); if (!p) return;
    const txt = p.textContent, who = Object.keys(NAMA).find(k => txt.includes(NAMA[k])) || 'bela';
    const st = document.createElement('div'); st.className = 'lb-story'; st.style.animationDelay = (n * .08) + 's'; st.dataset.who = who;
    st.innerHTML = `<div class="lb-who"><div class="lb-av">${avatar(who, { aksi: 'diam' })}</div><div class="lb-bub">${SAY[n % SAY.length]}</div></div>
      <div class="lb-card">${h ? `<h5 class="lb-t">${esc(h.textContent)}</h5>` : ''}<p class="lb-p">${kal(txt).map(s => `<span class="lb-s">${esc(s)}</span> `).join('')}</p>
      <div class="lb-prog"><i></i></div>
      <div class="lb-bar">${'speechSynthesis' in window ? '<button type="button" class="lb-btn" data-lb="play">🔊 Dengarkan</button>' : ''}<button type="button" class="lb-btn alt" data-lb="step">👆 Baca bersama</button></div></div>`;
    r.replaceWith(st);
  }
  const setAv = (st, o, msg) => { st.querySelector('.lb-av').innerHTML = avatar(st.dataset.who, o); if (msg) st.querySelector('.lb-bub').textContent = msg; };
  const light = (st, i) => { const ss = st.querySelectorAll('.lb-s'); ss.forEach((s, k) => { s.classList.toggle('on', k === i); s.classList.toggle('done', k < i); }); st.querySelector('.lb-prog i').style.width = (i < 0 ? 0 : (i + 1) / ss.length * 100) + '%'; };
  const finish = st => { st.querySelectorAll('.lb-s').forEach(s => { s.classList.remove('on'); s.classList.add('done'); }); st.querySelector('.lb-prog i').style.width = '100%'; setAv(st, { aksi: 'sorak', mood: 'girang' }, 'Hebat! Kamu sudah membaca! 🎉'); st.querySelector('.lb-who').classList.remove('say'); };
  document.addEventListener('click', e => {
    const s = e.target.closest('.lb-s');
    if (s) { const st = s.closest('.lb-story'), ss = [...st.querySelectorAll('.lb-s')]; stopSpeak(); light(st, ss.indexOf(s)); st._i = ss.indexOf(s); speakOne(s.textContent, st); return; }
    const b = e.target.closest('[data-lb]'); if (!b) return; const st = b.closest('.lb-story'), ss = [...st.querySelectorAll('.lb-s')];
    if (b.dataset.lb === 'step') {
      stopSpeak(); st._i = st._i == null || st._i >= ss.length - 1 ? 0 : st._i + 1; light(st, st._i); setAv(st, { aksi: 'lambai', mood: 'senang' }, st._i === ss.length - 1 ? 'Kalimat terakhir! Ketuk lagi.' : 'Bagus! Ketuk lagi untuk lanjut.');
      if (st._i === ss.length - 1) setTimeout(() => { if (st._i === ss.length - 1) finish(st); }, 1800);
    } else if (b.dataset.lb === 'play') {
      stopSpeak(); const my = speaking; st.querySelector('.lb-who').classList.add('say'); setAv(st, { aksi: 'lambai', mood: 'senang' }, 'Dengarkan ya…');
      let i = 0; const next = () => {
        if (my !== speaking) return; if (i >= ss.length) return finish(st);
        light(st, i); const u = new SpeechSynthesisUtterance(ss[i].textContent); u.lang = 'id-ID'; u.rate = .85; u.pitch = 1.1;
        u.onend = () => { i++; setTimeout(next, 150); }; u.onerror = () => { i++; setTimeout(next, 900); };
        try { speechSynthesis.speak(u); } catch (x) { i++; setTimeout(next, 900); }
      }; next();
    }
  });
  function speakOne(t, st) { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'id-ID'; u.rate = .85; speechSynthesis.speak(u); } catch (e) { } }

  /* ---------- sambungkan ke halaman materi ---------- */
  function enhance(host) {
    if (!host) return;
    host.querySelectorAll('.sd-read').forEach((r, i) => enhanceRead(r, i));
    /* bagian "Mari Bernyanyi": ganti paragraf + tautan buku dengan video */
    host.querySelectorAll('h4').forEach(h => {
      if (!/Bernyanyi/i.test(h.textContent) || h.dataset.lg) return; h.dataset.lg = 1;
      const p = h.nextElementSibling; if (!p || !/Berbeda itu Indah/.test(p.textContent)) return;
      const tmp = document.createElement('div'); tmp.innerHTML = lagu();
      const q = p.nextElementSibling && p.nextElementSibling.classList.contains('sd-book') ? p.nextElementSibling : null;
      p.after(...tmp.childNodes); if (q) { q.querySelector('span:last-child') && (q.style.marginTop = '10px'); }
    });
  }
  const o = PP.materiParts;
  if (typeof o === 'function') PP.materiParts = function (id) {
    const p = o.apply(this, arguments); if (!p || (id !== 'a2' && !/^[abc]\d$/.test(String(id)))) return p;
    return Object.assign({}, p, { mount(root) { if (p.mount) p.mount(root); enhance(root.matches && root.matches('.lesson-body') ? root : root.querySelector('.lesson-body[data-mid="' + id + '"]')); } });
  };
  /* layar materi bergaya kartu (materi_kartu.js): sisipkan slide video sebelum soal lagu */
  try {
    const L = window.PPMateriKartu && PPMateriKartu.LES && PPMateriKartu.LES.a2;
    if (L && !L.sl.some(s => s.t === 'Menonton Lagu')) { const i = L.sl.findIndex(s => s.t === 'Mari Bernyanyi'); L.sl.splice(i < 0 ? L.sl.length : i, 0, { t: 'Menonton Lagu', vis: lagu(), tx: '' }); }
  } catch (e) { }
  PP.laguBaca = { enhance, lagu };
})();
