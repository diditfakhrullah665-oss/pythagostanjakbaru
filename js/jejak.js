/* =========================================================
   PPJejak — pencatat otomatis SEMUA fitur yang dibuka siswa (✓) dan hasil kuis, game, tugas
   (jumlah soal, dijawab, benar, skor), baik selesai maupun belum selesai.
   Data disimpan di PPStore.data.jejak dan ikut terkirim ke Rekap lewat PPRapor.mine().jj.
   Sumber catatan:
     1. perpindahan layar aplikasi (otomatis, dari data-screen + hash)
     2. PPStore.tallyAnswer / recordGame (jawaban tiap soal di game dan kuis)
     3. draft kuis interaktif (kemajuan sebelum selesai)
     4. pesan dari Desa (stasiun Monopoli, Kartu Jawab, Tebak Siapa Aku, Asesmen, Video Berita)
   ========================================================= */
(function () {
  'use strict';
  const S = () => window.PPStore;
  const J = {};
  const now = () => Date.now();
  const safe = id => String(id).replace(/[.$#\[\]\/:\s]/g, '_').slice(0, 40);
  const n0 = v => Math.max(0, Math.min(99999, Math.round(+v || 0)));

  /* layar -> [nama fitur, kelompok] ; layar yang tidak ada di sini tidak dicatat */
  const SCR = {
    pendahuluan: ['Kegiatan Pendahuluan', 'Pembuka'], tujuan: ['Tujuan Pembelajaran', 'Pembuka'], absen: ['Absen Kehadiran', 'Pembuka'],
    peta: ['Peta Petualangan', 'Belajar'], materi_hub: ['Materi Pembelajaran', 'Materi'], materi: ['Materi', 'Materi'],
    buku: ['Buku Digital', 'Materi'], ebook: ['E-Book Materi', 'Materi'], video: ['Video Animasi', 'Materi'], video_animasi: ['Video Animasi', 'Materi'],
    eksplorasi: ['Eksplorasi 3D dan QR', 'Materi'], eksplorasiEdu: ['Eksplorasi Edukasi', 'Materi'], eksplorasiSlider: ['Eksplorasi Slider', 'Materi'],
    cerita: ['Cerita', 'Materi'], kartu_adegan: ['Kartu Adegan', 'Materi'], lagu_gerak: ['Lagu dan Gerak', 'Materi'], rangka3d: ['Rangka 3D', 'Materi'],
    jalur: ['Jalur Belajar', 'Belajar'], pos: ['Pos Misi', 'Belajar'], petunjuk: ['Petunjuk', 'Belajar'], misi_mandiri: ['Misi Mandiri', 'Belajar'], capaian: ['Capaian', 'Belajar'],
    games: ['Game dan Tantangan', 'Game'], game: ['Game', 'Game'], game_pesawat: ['Pesawat Pemburu', 'Game'], game_tetris: ['Game Bonus', 'Game'],
    kuis: ['Kuis Interaktif', 'Kuis'], puzzle_bab: ['Puzzle Bab', 'Game'], puzzle_stasiun: ['Puzzle Stasiun', 'Station Rotation'],
    jelajah: ['Jelajah Dunia', 'Petualangan'], desa: ['Desa Teman-Temanku', 'Petualangan'], petualangan: ['Petualangan Bab 3', 'Petualangan'],
    stasiun_hub: ['Station Rotation', 'Station Rotation'], stasiun: ['Stasiun Saya', 'Station Rotation'], rotasi: ['Station Rotation (Guru)', 'Station Rotation'],
    scan_ar: ['Scan Kamera AR', 'Teknologi'], offline: ['Mode Offline', 'Teknologi'], integrasi: ['Integrasi Platform', 'Teknologi'],
    presentasi: ['Presentasi Kelas', 'Karya'], presentasi_kelas: ['Presentasi Kelas', 'Karya'], mode_kelas: ['Mode Kelas', 'Karya'],
    lkpd_detektif: ['LKPD Detektif', 'Tugas'], buatsoal: ['Buat Soal', 'Tugas'],
    refleksi: ['Refleksi', 'Penutup'], perasaan: ['Perasaan Belajar', 'Penutup'], nilai: ['Program Penilaian', 'Penutup'], laporan: ['Sertifikat dan Rapor', 'Penutup'],
    misi: ['Misi Harian', 'Penghargaan'], toko: ['Toko Kostum', 'Penghargaan'], lencana: ['Koleksi Lencana', 'Penghargaan'], koleksi: ['Koleksi', 'Penghargaan'], papan: ['Peringkat Pemain', 'Penghargaan'],
    pengaturan: ['Pengaturan Akun', 'Pembuka'],
    planning: ['Planning Pembelajaran', 'Guru'], rekap: ['Rekap Nilai', 'Guru'], aktivitas: ['Aktivitas', 'Belajar'], ringkasan: ['Ringkasan', 'Penutup'], desa_rekap: ['Rekap Desa', 'Petualangan']
  };
  /* stasiun di dalam Desa (id desa -> id catatan) */
  const DESA = { kj: ['kj', 'Kartu Jawab Gambar (Tebak Gambar)', 'Game Desa'], mp: ['ms', 'Monopoli Sahabat', 'Game Desa'], ts: ['tb', 'Tebak Siapa Aku', 'Game Desa'], as: ['asm', 'Asesmen Sumatif', 'Asesmen'], tv: ['tv', 'Video Berita', 'Game Desa'] };
  const PAKET = { pg: 'Pilihan Ganda', cr: 'Pilihan Ganda Cerita', ur: 'Uraian', acak: '15 Soal Acak' };

  const reg = () => { try { return !!(S() && S().data && S().data.registered); } catch (e) { return false; } };
  const root = () => { const d = S().data; return d.jejak = d.jejak || {}; };
  let saveT = 0;
  const later = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { S().save(); } catch (e) { } }, 700); };
  const slot = (id, l, g) => { const r = root(), k = safe(id); let o = r[k]; if (!o) o = r[k] = { l, g, a: now(), t: now(), c: 0, s: 0, d: 0, b: 0, k: 0, bk: 0, q: 0 }; if (l) o.l = l; if (g) o.g = g; return o; };

  /* fitur dibuka -> ✓ */
  const lastOpen = {};
  J.buka = function (id, l, g) {
    try {
      if (!S() || !reg()) return;
      const t = now(), k = safe(id); if (lastOpen[k] && t - lastOpen[k] < 2500) return; lastOpen[k] = t;
      const o = slot(id, l, g); o.c++; o.t = t; later();
    } catch (e) { }
  };
  /* hasil (boleh belum selesai): {soal, dijawab, benar, skor, sel} */
  J.hasil = function (id, l, g, h) {
    try {
      if (!S() || !reg() || !h) return;
      const o = slot(id, l, g), dj = h.dijawab != null ? n0(h.dijawab) : o.d, so = h.soal != null ? n0(h.soal) : o.s;
      if (dj < o.d && !h.sel) { o.n = (o.n | 0) + 1; }                 // percobaan baru dimulai
      o.s = Math.max(so, dj); o.d = dj; o.b = Math.min(h.benar != null ? n0(h.benar) : o.b, Math.max(o.s, dj));
      o.k = Math.min(100, n0(h.skor != null ? h.skor : (o.s ? o.b / o.s * 100 : 0)));
      if (o.k > o.bk) o.bk = o.k;
      o.q = h.sel ? 1 : (o.s && dj >= o.s ? 1 : 0); o.t = now(); if (!o.c) o.c = 1;
      if (h.paket) o.p = h.paket;
      later();
    } catch (e) { }
  };
  J.all = () => { try { return root(); } catch (e) { return {}; } };

  /* ---------- 1. layar ---------- */
  const parse = () => { const h = (location.hash || '').replace(/^#/, ''), i = h.indexOf('-'); return i < 0 ? { name: h, arg: '' } : { name: h.slice(0, i), arg: h.slice(i + 1) }; };
  let cur = null;                                                       // {id, l, g}
  function labelFor(name, arg) {
    const b = SCR[name]; if (!b) return null;
    let l = b[0], id = name;
    if (arg) {
      id = name + '-' + arg;
      if (name === 'game') l = 'Game ' + arg;
      else if (name === 'pos') { const p = window.PP && PP.POS && PP.POS[(+arg || 1) - 1]; l = 'Pos ' + arg + (p && p.name ? ' · ' + p.name : ''); }
      else if (name === 'materi') l = 'Materi: ' + matLabel(arg);
      else l = b[0] + ' · ' + arg;
    }
    return { id, l, g: b[1] };
  }
  function matLabel(arg) {
    try { const L = window.PP && (PP.LESSONS || PP.MATERI); const x = L && L[arg]; const t = x && (x.title || x.judul || x.t); if (t) return String(t).slice(0, 40); } catch (e) { }
    return String(arg).replace(/[_-]+/g, ' ');
  }
  function onScreen() {
    try {
      const p = parse(), f = labelFor(p.name, p.arg);
      if (!f) { cur = null; return; }
      cur = f; att = { id: f.id, d: 0, b: 0 }; J.buka(f.id, f.l, f.g);
      /* induknya ikut tercatat bila masuk langsung ke bagian di dalamnya */
      if (p.arg && SCR[p.name] && !/^(game|materi|pos)$/.test(p.name)) J.buka(p.name, SCR[p.name][0], SCR[p.name][1]);
    } catch (e) { }
  }
  let att = { id: '', d: 0, b: 0 };
  addEventListener('hashchange', () => setTimeout(onScreen, 30));
  const wait = setInterval(() => { if (document.body) { clearInterval(wait); new MutationObserver(() => onScreen()).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] }); setTimeout(onScreen, 400); } }, 100);

  /* ---------- 2. jawaban game dan kuis ---------- */
  function hook() {
    const s = S(); if (!s || s.__jejak) return !!(s && s.__jejak); s.__jejak = 1;
    const ta = s.tallyAnswer;
    s.tallyAnswer = function (ok) {
      const r = ta.apply(this, arguments);
      try {
        if (cur && /^(game|games|game_pesawat|game_tetris|puzzle_bab|puzzle_stasiun|lkpd_detektif|jelajah|pos|petunjuk|misi_mandiri|buatsoal)/.test(cur.id)) {
          if (att.id !== cur.id) att = { id: cur.id, d: 0, b: 0 };
          att.d++; if (ok) att.b++;
          J.hasil(cur.id, cur.l, cur.g, { soal: att.d, dijawab: att.d, benar: att.b, skor: att.d ? att.b / att.d * 100 : 0 });
        }
      } catch (e) { }
      return r;
    };
    const rg = s.recordGame;
    s.recordGame = function (gid, res) {
      const r = rg.apply(this, arguments);
      try {
        const t = n0(res.correct) + n0(res.wrong), id = 'game-' + gid;
        J.hasil(id, 'Game ' + gid, 'Game', { soal: t, dijawab: t, benar: res.correct, skor: res.score, sel: 1 });
        J.buka('games', 'Game dan Tantangan', 'Game');
      } catch (e) { }
      return r;
    };
    return true;
  }
  const hk = setInterval(() => { if (hook()) clearInterval(hk); }, 200);

  /* ---------- 3. kuis interaktif (kemajuan sebelum selesai) ---------- */
  let lastAtt = null, lastSig = '';
  const tickKuis = () => {
    try {
      if (!S() || !reg() || !window.PP) return;
      const q = S().data.quiz; if (!q) return;
      const QZ = PP.QUIZ_CAMPUR || PP.QUIZ; if (!QZ || !QZ.length) return;
      if (lastAtt === null) lastAtt = q.attempts | 0;
      const N = QZ.length;
      if ((q.attempts | 0) !== lastAtt) {                               // baru selesai
        lastAtt = q.attempts | 0;
        const L = q.last; if (L) J.hasil('kuis', 'Kuis Interaktif', 'Kuis', { soal: L.total || N, dijawab: (L.correct || 0) + (L.wrong || 0), benar: L.correct, skor: L.score, sel: 1 });
        lastSig = ''; return;
      }
      const dr = q.draft;
      if (cur && cur.id === 'kuis' && dr && dr.ans) {
        const sig = dr.ans.join(',');
        if (sig === lastSig) return; lastSig = sig;
        let d = 0, b = 0; dr.ans.forEach((a, i) => { if (a != null) { d++; if (QZ[i] && a === QZ[i].a) b++; } });
        if (d) J.hasil('kuis', 'Kuis Interaktif', 'Kuis', { soal: N, dijawab: d, benar: b, skor: Math.round(b / N * 100) });
      }
    } catch (e) { }
  };
  setInterval(tickKuis, 1500);

  /* ---------- 3b. Jelajah Dunia, Desa Teman-Temanku, Petualangan Bab 3 ---------- */
  let tl = null, sigD = '', sigP = '';
  const tickLain = () => {
    try {
      if (!S() || !reg()) return;
      const d = S().data, t = d.tally || { correct: 0, wrong: 0 };
      /* Jelajah menulis ke tally langsung (tanpa tallyAnswer): hitung selisihnya selama layar Jelajah terbuka */
      if (tl && cur && cur.id === 'jelajah') {
        const dc = t.correct - tl.c, dw = t.wrong - tl.w;
        if (dc > 0 || dw > 0) {
          if (att.id !== 'jelajah') att = { id: 'jelajah', d: 0, b: 0 };
          att.d += Math.max(0, dc) + Math.max(0, dw); att.b += Math.max(0, dc);
          J.hasil('jelajah', cur.l, cur.g, { soal: att.d, dijawab: att.d, benar: att.b, skor: att.b / att.d * 100 });
        }
      }
      tl = { c: t.correct, w: t.wrong };
      const x = d.desa;
      if (x && (x.total > 0 || x.benar > 0)) {
        const sg = x.benar + '/' + x.total; if (sg !== sigD) { sigD = sg; const tt = Math.max(x.total | 0, x.benar | 0); J.hasil('desa', 'Desa Teman-Temanku', 'Petualangan', { soal: tt, dijawab: tt, benar: x.benar, skor: tt ? x.benar / tt * 100 : 0 }); }
      }
      const p = d.petualangan;
      if (p && p.selesai > 0) {
        const sg = p.selesai + '/' + p.bintang; if (sg !== sigP) { sigP = sg; J.hasil('petualangan', 'Petualangan Bab 3', 'Petualangan', { soal: 25, dijawab: p.selesai, benar: p.selesai, skor: Math.min(100, p.bintang | 0), sel: p.selesai >= 25 ? 1 : 0 }); }
      }
    } catch (e) { }
  };
  setInterval(tickLain, 2000);
  /* tarik nilai terbaru: baca ulang semua sumber sekarang juga (tanpa menunggu pemeriksaan berkala) */
  J.sinkron = function () { try { lastSig = ''; sigD = ''; sigP = ''; tickKuis(); tickLain(); try { S().save(); } catch (e) { } } catch (e) { } };

  /* ---------- 4. pesan dari Desa ---------- */
  addEventListener('message', e => {
    try {
      const m = e.data; if (!m || m.src !== 'dunia' || m.type !== 'jejak') return;
      if (location.origin !== 'null' && e.origin !== location.origin) return;
      if (m.k === 'akses' && m.id === 'ibd') { J.buka('ibd-' + safe(m.bid || 'x'), 'Tempat Ibadah: ' + String(m.nama || '').slice(0, 30), 'Desa'); return; }
      if (m.k === 'akses') { const x = DESA[m.id]; if (x) J.buka(x[0], x[1], x[2]); return; }
      if (m.k === 'hasil') {
        const x = DESA[Object.keys(DESA).find(k => DESA[k][0] === m.id)]; if (!x) return;
        const d = m.d || {};
        if (m.id === 'asm') {
          const p = PAKET[d.paket] ? d.paket : null; if (!p) return;
          J.buka('asm', x[1], x[2]);
          J.hasil('asm-' + p, 'Asesmen Sumatif · ' + PAKET[p], 'Asesmen', d);
        } else { J.buka(x[0], x[1], x[2]); J.hasil(x[0], x[1], x[2], d); }
      }
    } catch (x) { }
  });

  /* daftar rincian fitur (✓ = pernah dibuka) untuk Program Penilaian dan Rekap siswa */
  const esc = t => String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  J.rincianHtml = function () {
    const sh = (window.PPRapor && PPRapor.statusHtml) ? PPRapor.statusHtml() : '';
    const all = J.all(), ks = Object.keys(all).filter(k => all[k] && all[k].l && (all[k].c > 0 || all[k].d > 0));
    if (!ks.length) return sh + '<p class="small">Belum ada fitur yang dibuka. Buka fitur di aplikasi, lalu tekan <b>Tarik nilai terbaru</b>.</p>';
    const grp = {}; ks.forEach(k => { const o = all[k]; (grp[o.g || 'Lainnya'] = grp[o.g || 'Lainnya'] || []).push(o); });
    const tot = ks.length, sel = ks.filter(k => all[k].q).length;
    return sh + `<p class="small" style="margin:2px 0 6px"><b>${tot}</b> fitur sudah dibuka · <b>${sel}</b> sudah selesai dikerjakan</p>` +
      Object.keys(grp).sort().map(g => `<h4 class="nl-h" style="margin:8px 0 4px">${esc(g)}</h4><div class="tbl-wrap" style="overflow-x:auto"><table class="tbl" style="font-size:.85em;width:100%"><thead><tr><th>Fitur</th><th>✓</th><th>Benar / Dijawab</th><th>Skor</th></tr></thead><tbody>` +
        grp[g].sort((a, b) => String(a.l).localeCompare(String(b.l))).map(o => `<tr><td>${esc(o.l)}</td><td>✓</td><td>${o.s ? o.b + ' / ' + o.d + (o.d < o.s ? ' <small>(dari ' + o.s + ')</small>' : '') : '-'}</td><td>${o.s ? Math.round(o.bk || o.k || 0) : '-'}</td></tr>`).join('') + '</tbody></table></div>').join('');
  };
  J.tarik = async function () {
    J.sinkron();
    let ok = false; try { if (window.PPRapor && PPRapor.push) ok = await PPRapor.push(true); } catch (e) { }
    try {
      const s = (window.PPRapor && PPRapor.status) || {};
      PP.ui.toast(ok ? '✅ Nilai terbaru sudah ditarik dan dikirim ke guru.' : s.lokal ? '⚠️ Mode lokal: nilai hanya tersimpan di perangkat ini.' : '⚠️ Nilai tersimpan di perangkat tetapi belum terkirim ke guru (' + (s.err || 'koneksi gagal') + ').');
    } catch (e) { }
  };

  window.PPJejak = J;
})();
