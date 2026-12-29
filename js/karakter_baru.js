/* =========================================================
   KARAKTER BARU — pilihan karakter beragam (seragam sekolah, pakaian adat, pakaian agama) untuk
   siswa DAN guru, laki-laki dan perempuan. Digambar oleh PPOrang (vektor, 4 arah, bisa berjalan).
   Terdaftar ke PP.AV / PP.AV_GURU sehingga seluruh fitur lama (papan, profil, laporan) tetap jalan.
   Kunci: ox_<id>_<L|P> (siswa), oxg_<id>_<L|P> (guru).  PP.imgSrc('ox_…') menghasilkan gambar otomatis.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP, O = window.PPOrang; if (!PP || !O) return;

  /* ---------- hiasan badan (dipanggil PPOrang setelah badan digambar) ---------- */
  const B = {
    kain: (tipe, c1, c2) => (c, v, F, K) => {
      const hw = v === 's' ? 10 : 14, bw = v === 's' ? 12 : 17;
      c.save(); c.beginPath(); c.moveTo(-hw, -30); c.lineTo(hw, -30); c.lineTo(bw, -4); c.lineTo(-bw, -4); c.closePath(); c.clip();
      if (tipe === 'wajik') { c.fillStyle = c1; for (let y = -26; y < -2; y += 7) for (let x = -18 + ((y / 7) & 1) * 3.5; x < 18; x += 7) { c.beginPath(); c.moveTo(x, y - 3); c.lineTo(x + 3, y); c.lineTo(x, y + 3); c.lineTo(x - 3, y); c.closePath(); c.fill(); } }
      else if (tipe === 'poleng') { for (let y = -30, r = 0; y < -2; y += 7, r++) for (let x = -18, q = 0; x < 18; x += 7, q++) { c.fillStyle = (r + q) & 1 ? c1 : c2; c.fillRect(x, y, 7, 7); } }
      else if (tipe === 'garis') { c.fillStyle = c1; for (let x = -18; x < 18; x += 6) c.fillRect(x, -30, 2.4, 30); c.fillStyle = c2; c.fillRect(-18, -12, 36, 2.4); }
      else if (tipe === 'songket') { c.fillStyle = c1; for (let y = -26; y < -2; y += 6) for (let x = -17; x < 18; x += 5) c.fillRect(x + (y & 1), y, 2.2, 2.2); c.fillStyle = c2; c.fillRect(-18, -30, 36, 3); }
      else if (tipe === 'kotak') { c.strokeStyle = c1; c.lineWidth = 1.5; for (let x = -18; x < 18; x += 6) { c.beginPath(); c.moveTo(x, -30); c.lineTo(x, -4); c.stroke(); } for (let y = -28; y < -2; y += 6) { c.beginPath(); c.moveTo(-18, y); c.lineTo(18, y); c.stroke(); } }
      else if (tipe === 'rumbai') { c.fillStyle = c1; c.fillRect(-18, -30, 36, 30); c.strokeStyle = c2; c.lineWidth = 1.6; for (let x = -17; x < 18; x += 3.4) { c.beginPath(); c.moveTo(x, -22); c.lineTo(x + .8, -4); c.stroke(); } c.fillStyle = c2; c.fillRect(-18, -24, 36, 3); }
      c.restore();
    },
    ulos: (c1, c2) => (c, v) => {
      c.save(); c.beginPath(); if (v === 's') { c.rect(-10, -50, 20, 9); } else { c.moveTo(-14, -52); c.lineTo(-3, -52); c.lineTo(14, -33); c.lineTo(14, -22); c.closePath(); } c.clip();
      c.fillStyle = c1; c.fillRect(-16, -54, 32, 34); c.fillStyle = c2;
      for (let i = -20; i < 40; i += 6) { c.beginPath(); c.moveTo(i, -54); c.lineTo(i + 3, -54); c.lineTo(i + 25, -20); c.lineTo(i + 22, -20); c.closePath(); c.fill(); }
      c.restore();
    },
    kancing: col => (c, v) => { if (v !== 'f') return; c.fillStyle = col; for (let y = -48; y < -30; y += 6) { c.beginPath(); c.arc(0, y, 1.7, 0, 7); c.fill(); } },
    salib: col => (c, v) => { if (v === 'b') return; const x = v === 's' ? 5 : 0; c.fillStyle = col; c.strokeStyle = '#2b1a12'; c.lineWidth = 1; c.fillRect(x - 1.5, -49, 3, 12); c.fillRect(x - 4.5, -46, 9, 3); c.strokeRect(x - 1.5, -49, 3, 12); },
    cape: col => (c, v, F, K) => {
      c.beginPath(); if (v === 's') { c.moveTo(-10, -53); c.lineTo(10, -53); c.lineTo(12, -12); c.lineTo(-12, -12); } else { c.moveTo(-16, -52); c.quadraticCurveTo(0, -57, 16, -52); c.lineTo(20, -12); c.quadraticCurveTo(0, -7, -20, -12); }
      c.closePath(); F(col); K(2.4); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -52); c.lineTo(0, -12); c.stroke();
    },
    jubah: (c1, c2) => (c, v, F, K) => {
      c.beginPath(); c.moveTo(-14, -52); c.lineTo(-2, -52); c.lineTo(14, -26); c.lineTo(14, -4); c.lineTo(-17, -4); c.lineTo(-14, -30); c.closePath(); F(c1); K(2.2);
      c.strokeStyle = c2; c.lineWidth = 1.6; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-10 + i * 4, -30 + i * 2); c.lineTo(-12 + i * 5, -6); c.stroke(); }
    },
    qipao: (trim) => (c, v, F, K) => {
      c.strokeStyle = trim; c.lineWidth = 2; c.beginPath(); c.moveTo(-14, -48); c.lineTo(14, -48); c.stroke();
      if (v === 'f') { c.fillStyle = trim; for (let y = -44; y < -28; y += 5) { c.beginPath(); c.arc(-4 + (y & 1), y, 1.6, 0, 7); c.fill(); } c.beginPath(); c.moveTo(0, -52); c.lineTo(8, -34); c.strokeStyle = trim; c.lineWidth = 1.8; c.stroke(); }
    },
    gabung: (...f) => (c, v, F, K) => f.forEach(g => g(c, v, F, K))
  };

  /* ---------- hiasan kepala ---------- */
  const H = {
    kipas: (warna, n, panjang, band, titik) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0;
      for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * (2.5 / Math.max(1, n - 1)); const L = panjang * (1 - Math.abs(i - (n - 1) / 2) / n * .5);
        c.save(); c.translate(cx, hy - 12); c.rotate(a + Math.PI / 2); c.beginPath(); c.ellipse(0, -L / 2 - 2, 4.6, L / 2, 0, 0, 7); F(warna[i % warna.length]); K(1.6); c.restore(); }
      c.beginPath(); if (c.roundRect) c.roundRect(cx - 16, hy - 17, 32, 7, 3); else c.rect(cx - 16, hy - 17, 32, 7); F(band); K(2);
      if (titik) { c.fillStyle = titik; for (let x = -12; x <= 12; x += 6) { c.beginPath(); c.arc(cx + x, hy - 13.5, 1.7, 0, 7); c.fill(); } }
    },
    tanduk: (col, emas) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0;
      for (const k of [-1, 1]) { c.beginPath(); c.moveTo(cx + k * 3, hy - 14); c.quadraticCurveTo(cx + k * 20, hy - 14, cx + k * 20, hy - 33); c.quadraticCurveTo(cx + k * 15, hy - 22, cx + k * 11, hy - 20); c.quadraticCurveTo(cx + k * 8, hy - 18, cx + k * 3, hy - 9); c.closePath(); F(col); K(2); }
      c.beginPath(); if (c.roundRect) c.roundRect(cx - 16, hy - 15, 32, 7, 3); else c.rect(cx - 16, hy - 15, 32, 7); F(col); K(2); c.fillStyle = emas; for (let x = -11; x <= 11; x += 5.5) { c.beginPath(); c.arc(cx + x, hy - 11.5, 1.6, 0, 7); c.fill(); }
    },
    ikat: (c1, c2, ekor) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0;
      c.beginPath(); c.moveTo(cx - 17, hy - 12); c.quadraticCurveTo(cx, hy - 22, cx + 17, hy - 12); c.lineTo(cx + 17, hy - 5); c.quadraticCurveTo(cx, hy - 14, cx - 17, hy - 5); c.closePath(); F(c1); K(2);
      c.save(); c.clip(); c.fillStyle = c2; for (let x = -16; x < 18; x += 6) c.fillRect(cx + x, hy - 24, 2.6, 22); c.restore();
      if (ekor) { c.beginPath(); c.moveTo(cx - 16, hy - 8); c.lineTo(cx - 22, hy + 4); c.lineTo(cx - 15, hy + 2); c.closePath(); F(c1); K(1.8); }
    },
    kain: (c1, c2, tinggi, knot) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0, t = tinggi || 22;
      c.beginPath(); c.moveTo(cx - 16, hy - 6); c.quadraticCurveTo(cx - 1, hy - t - 8, cx + 16, hy - 6); c.lineTo(cx + 16, hy - 1); c.lineTo(cx - 16, hy - 1); c.closePath(); F(c1); K(2);
      c.fillStyle = c2; for (let i = -9; i <= 9; i += 6) { c.beginPath(); c.moveTo(cx + i, hy - 13 - (9 - Math.abs(i)) * .3); c.lineTo(cx + i + 2.5, hy - 10); c.lineTo(cx + i, hy - 7); c.lineTo(cx + i - 2.5, hy - 10); c.closePath(); c.fill(); }
      if (knot) { c.beginPath(); c.moveTo(cx, hy - 20); c.lineTo(cx - 5, hy - 29); c.lineTo(cx + 5, hy - 29); c.closePath(); F(c1); K(1.8); }
      if (v === 's') { c.beginPath(); c.arc(cx - 14, hy - 8, 5, 0, 7); F(c1); K(1.8); }
    },
    gelung: (c1, bunga) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx - 5 : 0;
      c.beginPath(); c.arc(cx, hy - 21, 9, 0, 7); F(c1); K(2);
      if (bunga) { c.fillStyle = bunga; for (const [dx, dy] of [[-7, -3], [0, -9], [7, -3]]) { c.beginPath(); c.arc(cx + dx, hy - 21 + dy, 2.5, 0, 7); c.fill(); } }
    },
    cepol: (c1, pita) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx - 3 : 0, xs = v === 's' ? [-6, 8] : [-13, 13];
      for (const x of xs) { c.beginPath(); c.arc(cx + x, hy - 17, 7.5, 0, 7); F(c1); K(2); c.beginPath(); c.arc(cx + x, hy - 11, 2.2, 0, 7); F(pita); K(1.2); }
    },
    bungaPutih: () => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0;
      for (const [dx, dy] of [[-12, -10], [-8, -15], [-15, -4]]) { const x = cx + dx, y = hy + dy; c.fillStyle = '#fff'; c.strokeStyle = '#2b1a12'; c.lineWidth = 1.2; for (let i = 0; i < 5; i++) { const a = i * 1.2566; c.beginPath(); c.ellipse(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2.6, 1.8, a, 0, 7); c.fill(); c.stroke(); } c.fillStyle = '#ffc928'; c.beginPath(); c.arc(x, y, 1.7, 0, 7); c.fill(); }
    },
    topi: (c1, knop) => (c, v, hy, hx, F, K) => {
      const cx = v === 's' ? hx : 0;
      c.beginPath(); c.moveTo(cx - 15, hy - 8); c.quadraticCurveTo(cx, hy - 28, cx + 15, hy - 8); c.lineTo(cx + 15, hy - 4); c.lineTo(cx - 15, hy - 4); c.closePath(); F(c1); K(2);
      if (knop) { c.beginPath(); c.arc(cx, hy - 21, 2.8, 0, 7); F(knop); K(1.5); }
    },
    mutiara: () => (c, v, hy, hx, F, K) => { const cx = v === 's' ? hx : 0; c.fillStyle = '#fff'; c.strokeStyle = '#9fa8c4'; c.lineWidth = 1; for (let a = 1.12; a < 2.0; a += .13) { c.beginPath(); c.arc(cx + Math.cos(a * Math.PI) * 16, hy + 2 + Math.sin(a * Math.PI) * 18, 1.6, 0, 7); c.fill(); c.stroke(); } },
    bindi: col => (c, v, hy, hx) => { if (v !== 'f') return; c.fillStyle = col; c.beginPath(); c.arc(0, hy - 6, 1.8, 0, 7); c.fill(); },
    gabung: (...f) => (c, v, hy, hx, F, K) => f.forEach(g => g(c, v, hy, hx, F, K))
  };

  /* ---------- fabrik pakaian ---------- */
  const S = { terang: '#f1c9a0', kuning: '#e8b98d', sawo: '#c98b57', gelap: '#a8663a', legam: '#7a4524' };
  const base = (L, ov) => Object.assign({ skin: S.kuning, hair: '#2a1a12', hs: L ? 'short' : 'long', top: '#ffffff', bottom: '#2b4f9e', bag: null, shoe: '#3b2a22' }, L ? {} : { skirt: true }, ov);
  const L = (ov) => base(true, ov), P = (ov) => base(false, ov);

  /* id, nama, kategori, info (untuk panel kanan) */
  const DEF = [
    /* ===== seragam sekolah (siswa) ===== */
    { id: 'sd', nama: 'Seragam SD', kat: 'seragam', siswa: 1, g: 'LP', ket: 'Seragam merah putih. Rapi, semangat belajar, siap berteman.', asal: 'Sekolah Dasar', salam: 'Selamat pagi, Bu Guru!',
      L: () => L({ top: '#fff', bottom: '#c62828', tie: '#c62828', skin: S.kuning, bag: '#2b6cb0' }), P: () => P({ top: '#fff', bottom: '#c62828', tie: '#c62828', skin: S.terang, hs: 'ponytail', bow: '#ffd54f', bag: '#d6336c' }) },
    { id: 'sdpeci', nama: 'Seragam + Peci', kat: 'seragam', siswa: 1, g: 'L', ket: 'Seragam merah putih dengan peci hitam, rapi untuk hari Jumat.', asal: 'Sekolah Dasar', salam: 'Assalamu\u2019alaikum!',
      L: () => L({ top: '#fff', bottom: '#c62828', tie: '#c62828', peci: '#1b1b1b', skin: S.sawo, bag: '#2e7d32' }) },
    { id: 'sdjilbab', nama: 'Seragam + Jilbab', kat: 'seragam', siswa: 1, g: 'P', ket: 'Seragam merah putih dengan jilbab panjang yang menutup dada.', asal: 'Sekolah Dasar', salam: 'Assalamu\u2019alaikum!',
      P: () => P({ top: '#fff', bottom: '#c62828', hs: 'hijab', hc: '#ffffff', tie: null, skin: S.terang, bag: '#2e7d32', deckBody: B.cape('#ffffff') }) },
    { id: 'sdkacamata', nama: 'Seragam Pintar', kat: 'seragam', siswa: 1, g: 'LP', ket: 'Si rajin membaca yang suka bertanya.', asal: 'Sekolah Dasar', salam: 'Aku suka membaca!',
      L: () => L({ top: '#fff', bottom: '#c62828', tie: '#c62828', glass: true, skin: S.gelap, hs: 'curly', bag: '#7b1fa2' }), P: () => P({ top: '#fff', bottom: '#c62828', tie: '#c62828', glass: true, skin: S.sawo, hs: 'braids', bow: '#e8710a', bag: '#00838f' }) },
    /* ===== guru ===== */
    { id: 'gbatik', nama: 'Guru Berbatik', kat: 'guru', guru: 1, g: 'LP', ket: 'Batik kebanggaan guru Indonesia.', asal: 'Ruang Guru', salam: 'Ayo belajar bersama!',
      L: () => L({ top: '#8d5a2b', bottom: '#2a2a2a', skin: S.sawo, glass: true, deckBody: B.kancing('#ffd54f') }), P: () => P({ top: '#a23b72', bottom: '#2a2a2a', hs: 'bun', skin: S.kuning, deckBody: B.kancing('#ffd54f') }) },
    { id: 'gpns', nama: 'Guru Seragam', kat: 'guru', guru: 1, g: 'LP', ket: 'Seragam dinas cokelat muda yang gagah.', asal: 'Ruang Guru', salam: 'Selamat pagi, anak-anak!',
      L: () => L({ top: '#c9a66b', bottom: '#4b3a2a', skin: S.kuning, tie: null, collar: '#fff', deckBody: B.kancing('#fff') }), P: () => P({ top: '#c9a66b', bottom: '#4b3a2a', hs: 'ponytail', skin: S.terang, collar: '#fff', deckBody: B.kancing('#fff') }) },
    { id: 'gpeci', nama: 'Guru Berpeci', kat: 'guru', guru: 1, g: 'L', ket: 'Berpeci hitam, ramah dan sabar.', asal: 'Ruang Guru', salam: 'Assalamu\u2019alaikum!',
      L: () => L({ top: '#2e6f8e', bottom: '#2a2a2a', peci: '#1b1b1b', skin: S.sawo, glass: true, deckBody: B.kancing('#fff') }) },
    { id: 'gjilbab', nama: 'Guru Berjilbab', kat: 'guru', guru: 1, g: 'P', ket: 'Jilbab panjang menutup dada, lembut dan penyayang.', asal: 'Ruang Guru', salam: 'Assalamu\u2019alaikum!',
      P: () => P({ top: '#2e7d6b', bottom: '#2a2a2a', hs: 'hijab', hc: '#2e7d6b', skin: S.kuning, glass: true, deckBody: B.cape('#2e7d6b') }) },
    /* ===== pakaian adat ===== */
    { id: 'jawa', nama: 'Adat Jawa', kat: 'adat', g: 'LP', ket: 'Laki-laki memakai blangkon, beskap, dan kain batik. Perempuan memakai kebaya, kain batik, dan sanggul.', asal: 'Jawa Tengah \u00b7 Jawa Timur \u00b7 Yogyakarta', salam: 'Sugeng enjang!',
      L: () => L({ top: '#1d2f6b', bottom: '#6b4423', sarung: '#b07a3a', skin: S.sawo, deckBody: B.kain('wajik', '#ffd27a'), deckHead: H.kain('#6b3d1b', '#ffd27a', 22, true) }),
      P: () => P({ top: '#1f8a70', bottom: '#b07a3a', hs: 'bun', hair: '#1a110c', skin: S.kuning, sash: '#ffd54f', deckBody: B.kain('wajik', '#ffd27a'), deckHead: H.gelung('#1a110c', '#ffd54f') }) },
    { id: 'sunda', nama: 'Adat Sunda', kat: 'adat', g: 'LP', ket: 'Laki-laki memakai iket kepala dan baju pangsi. Perempuan memakai kebaya dan sanggul berbunga.', asal: 'Jawa Barat \u00b7 Banten', salam: 'Wilujeng enjing!',
      L: () => L({ top: '#2b2b2b', bottom: '#2b2b2b', skin: S.kuning, sash: '#c62828', deckHead: H.kain('#3a2a6a', '#ffd27a', 18, true) }),
      P: () => P({ top: '#2aa198', bottom: '#b07a3a', hs: 'bun', skin: S.terang, sash: '#ffd54f', deckBody: B.kain('wajik', '#ffd27a'), deckHead: H.gabung(H.gelung('#1a110c', null), H.bungaPutih()) }) },
    { id: 'bali', nama: 'Adat Bali', kat: 'adat', g: 'LP', ket: 'Laki-laki memakai udeng dan kain poleng. Perempuan memakai mahkota bunga emas dan kamen.', asal: 'Bali', salam: 'Om Swastyastu!',
      L: () => L({ top: '#f9a825', bottom: '#222', sarung: '#fff', skin: S.sawo, sash: '#c62828', deckBody: B.kain('poleng', '#222', '#fff'), deckHead: H.kain('#f9a825', '#c62828', 20, true) }),
      P: () => P({ top: '#f4c20d', bottom: '#8e24aa', hs: 'bun', skin: S.sawo, sash: '#ec407a', deckBody: B.kain('songket', '#ffd54f', '#ec407a'), deckHead: H.gabung(H.kipas(['#ffcf33', '#ffb300', '#ffd54f'], 7, 20, '#ffd54f', '#fff'), H.bungaPutih()) }) },
    { id: 'minang', nama: 'Adat Minang', kat: 'adat', g: 'LP', ket: 'Penutup kepala berbentuk tanduk kerbau, baju merah dengan hiasan emas.', asal: 'Sumatera Barat', salam: 'Salamaik pagi!',
      L: () => L({ top: '#b71c1c', bottom: '#1b1b1b', sarung: '#1b1b1b', skin: S.sawo, sash: '#ffc928', deckBody: B.kain('songket', '#ffd54f'), deckHead: H.tanduk('#c62828', '#ffd54f') }),
      P: () => P({ top: '#b71c1c', bottom: '#1b1b1b', hs: 'bun', skin: S.kuning, sash: '#ffc928', deckBody: B.kain('songket', '#ffd54f'), deckHead: H.tanduk('#c62828', '#ffd54f') }) },
    { id: 'batak', nama: 'Adat Batak', kat: 'adat', g: 'LP', ket: 'Kain ulos bergaris merah, hitam, dan putih disampirkan di bahu.', asal: 'Sumatera Utara', salam: 'Horas!',
      L: () => L({ top: '#1b1b1b', bottom: '#8e1b1b', sarung: '#8e1b1b', skin: S.sawo, deckBody: B.gabung(B.kain('kotak', '#1b1b1b'), B.ulos('#c62828', '#fff')), deckHead: H.ikat('#c62828', '#fff', true) }),
      P: () => P({ top: '#1b1b1b', bottom: '#8e1b1b', hs: 'long', skin: S.kuning, deckBody: B.gabung(B.kain('kotak', '#1b1b1b'), B.ulos('#c62828', '#fff')), deckHead: H.ikat('#c62828', '#fff', false) }) },
    { id: 'papua', nama: 'Adat Papua', kat: 'adat', g: 'LP', ket: 'Mahkota bulu burung cenderawasih berwarna-warni dan rok rumbai.', asal: 'Papua', salam: 'Salam dari Papua!',
      L: () => L({ top: '#fff', bottom: '#b8a23c', sarung: '#b8a23c', skin: S.legam, hs: 'curly', sash: '#c62828', deckBody: B.kain('rumbai', '#b8a23c', '#c62828'), deckHead: H.kipas(['#e53935', '#1e88e5', '#fdd835', '#43a047', '#fb8c00'], 9, 24, '#fff', '#c62828') }),
      P: () => P({ top: '#fff', bottom: '#b8a23c', hs: 'curly', skin: S.legam, sash: '#c62828', deckBody: B.kain('rumbai', '#b8a23c', '#c62828'), deckHead: H.kipas(['#e53935', '#1e88e5', '#fdd835', '#43a047', '#fb8c00'], 9, 24, '#fff', '#c62828') }) },
    { id: 'dayak', nama: 'Adat Dayak', kat: 'adat', g: 'LP', ket: 'Mahkota bulu burung enggang hitam-putih dan rompi bermotif segitiga.', asal: 'Kalimantan', salam: 'Salam dari Kalimantan!',
      L: () => L({ top: '#1b1b1b', bottom: '#d4891c', sarung: '#d4891c', skin: S.sawo, sash: '#c62828', deckBody: B.kain('wajik', '#c62828'), deckHead: H.kipas(['#1b1b1b', '#fff'], 9, 30, '#c62828', '#fff') }),
      P: () => P({ top: '#1b1b1b', bottom: '#d4891c', hs: 'long', skin: S.kuning, sash: '#c62828', deckBody: B.kain('wajik', '#c62828'), deckHead: H.kipas(['#1b1b1b', '#fff'], 9, 30, '#c62828', '#fff') }) },
    { id: 'bugis', nama: 'Adat Bugis', kat: 'adat', g: 'LP', ket: 'Baju hitam berkancing emas dan sarung kotak-kotak khas Sulawesi Selatan.', asal: 'Sulawesi Selatan', salam: 'Salama\u2019 ki!',
      L: () => L({ top: '#1b1b1b', bottom: '#2e7d32', sarung: '#2e7d32', skin: S.sawo, deckBody: B.gabung(B.kain('kotak', '#c62828'), B.kancing('#ffd54f')), deckHead: H.ikat('#1b1b1b', '#ffd54f', false) }),
      P: () => P({ top: '#d84a7a', bottom: '#2e7d32', hs: 'bun', skin: S.kuning, deckBody: B.kain('kotak', '#c62828'), deckHead: H.gabung(H.gelung('#1a110c', '#ffd54f')) }) },
    /* ===== pakaian agama ===== */
    { id: 'islam', nama: 'Islam', kat: 'agama', g: 'LP', ket: 'Laki-laki memakai peci dan sarung. Perempuan memakai jilbab panjang. Beribadah di masjid dan membaca Al-Qur\u2019an.', asal: 'Tempat ibadah: Masjid', salam: 'Assalamu\u2019alaikum!',
      L: () => L({ top: '#fff', bottom: '#2f6fd0', sarung: '#2f6fd0', peci: '#1b1b1b', skin: S.sawo, deckBody: B.kain('kotak', '#fff'), collar: '#cfd8dc' }),
      P: () => P({ top: '#fff', bottom: '#fff', hs: 'hijab', hc: '#fff', skin: S.kuning, deckBody: B.cape('#fff'), deckHead: null }) },
    { id: 'kristen', nama: 'Kristen', kat: 'agama', g: 'LP', ket: 'Beribadah di gereja, membaca Alkitab, dan berdoa. Hari rayanya Natal dan Paskah.', asal: 'Tempat ibadah: Gereja', salam: 'Salam damai!',
      L: () => L({ top: '#fff', bottom: '#33444f', skin: S.kuning, deckBody: B.salib('#ffd54f') }),
      P: () => P({ top: '#fff', bottom: '#33444f', hs: 'long', hair: '#3b2416', skin: S.terang, deckBody: B.salib('#ffd54f') }) },
    { id: 'katolik', nama: 'Katolik', kat: 'agama', g: 'LP', ket: 'Perempuan memakai kerudung putih berhias mutiara ke gereja. Berdoa dengan rosario.', asal: 'Tempat ibadah: Gereja Katolik', salam: 'Salam damai Kristus!',
      L: () => L({ top: '#fff', bottom: '#33444f', skin: S.terang, hair: '#3b2416', deckBody: B.salib('#ffd54f') }),
      P: () => P({ top: '#fff', bottom: '#fff', hs: 'hijab', hc: '#fdfdff', skin: S.terang, deckBody: B.gabung(B.cape('#fdfdff'), B.salib('#ffd54f')), deckHead: H.mutiara() }) },
    { id: 'hindu', nama: 'Hindu', kat: 'agama', g: 'LP', ket: 'Udeng putih dan kain poleng hitam-putih. Beribadah di pura dengan sesajen.', asal: 'Tempat ibadah: Pura', salam: 'Om Swastyastu!',
      L: () => L({ top: '#fff', bottom: '#fff', sarung: '#fff', skin: S.sawo, sash: '#f9a825', deckBody: B.kain('poleng', '#222', '#fff'), deckHead: H.gabung(H.kain('#fff', '#f9a825', 20, true), H.bindi('#c62828')) }),
      P: () => P({ top: '#fff', bottom: '#fff', hs: 'bun', skin: S.sawo, sash: '#f9a825', deckBody: B.kain('poleng', '#222', '#fff'), deckHead: H.gabung(H.gelung('#1a110c', '#fff'), H.bindi('#c62828')) }) },
    { id: 'buddha', nama: 'Buddha', kat: 'agama', g: 'LP', ket: 'Jubah jingga bhikkhu dan bhikkhuni. Beribadah di vihara dengan tenang.', asal: 'Tempat ibadah: Vihara', salam: 'Namo Buddhaya!',
      L: () => L({ top: '#f08a0a', bottom: '#f08a0a', hs: 'none', skin: S.kuning, deckBody: B.jubah('#f08a0a', '#c76a00') }),
      P: () => P({ top: '#f08a0a', bottom: '#f08a0a', hs: 'none', skin: S.kuning, deckBody: B.jubah('#f08a0a', '#c76a00') }) },
    { id: 'konghucu', nama: 'Konghucu', kat: 'agama', g: 'LP', ket: 'Baju merah dengan kancing emas. Beribadah di kelenteng, hari rayanya Imlek.', asal: 'Tempat ibadah: Kelenteng', salam: 'Wei De Dong Tian!',
      L: () => L({ top: '#c62828', bottom: '#1b1b1b', skin: S.terang, eye: 'sipit', deckBody: B.qipao('#ffc928'), deckHead: H.topi('#1b1b1b', '#c62828') }),
      P: () => P({ top: '#c62828', bottom: '#c62828', hs: 'none', hair: '#1a110c', skin: S.terang, eye: 'sipit', deckBody: B.qipao('#ffc928'), deckHead: H.gabung(H.cepol('#1a110c', '#ffc928')) }) }
  ];
  const KAT = [['semua', 'Semua'], ['seragam', 'Seragam'], ['guru', 'Guru'], ['adat', 'Adat'], ['agama', 'Agama']];

  /* rambut: kembangkan 'none' = tanpa rambut (hs tidak dikenal oleh PPOrang) */
  function opts(def, g) { const f = def[g]; if (!f) return null; const o = f(); o.eye = o.eye || 'bulat'; return o; }

  /* ---------- daftar kunci ---------- */
  const reg = { siswa: [], guru: [], info: {} };
  DEF.forEach(def => {
    ['L', 'P'].forEach(g => {
      if (!def[g]) return;
      [['ox_', !def.guru, 'siswa'], ['oxg_', !def.siswa, 'guru']].forEach(([pre, ok, who]) => {
        if (!ok) return;
        const key = pre + def.id + '_' + g, nama = def.nama + (g === 'L' ? ' (L)' : ' (P)');
        reg.info[key] = { key, def, g, who, nama: def.nama, jk: g === 'L' ? 'Laki-laki' : 'Perempuan' };
        reg[who].push(key);
      });
    });
  });

  /* ---------- gambar (data URL) ---------- */
  const cache = {};
  function url(key, opt) {
    opt = opt || {}; const ck = key + (opt.w || '') + (opt.arah || '');
    if (cache[ck]) return cache[ck];
    const it = reg.info[key]; if (!it) return PP.imgSrc ? '' : '';
    const o = opts(it.def, it.g), W = opt.w || 120, Hh = Math.round(W * 1.72), s = W / 120 * 1.9;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; const c = cv.getContext('2d');
    try { O.draw(c, W / 2, Hh - 5 * (W / 120), s, o, 0, { arah: opt.arah || 'bawah' }); } catch (e) { }
    return (cache[ck] = cv.toDataURL('image/png'));
  }

  /* ---------- daftarkan ke PP ---------- */
  PP.AV = PP.AV || {}; PP.AV_GURU = PP.AV_GURU || {};
  reg.siswa.forEach(k => { const i = reg.info[k]; PP.AV[k] = { name: i.nama + (i.g === 'L' ? ' L' : ' P'), idle: k, walk: [k], ox: 1 }; });
  reg.guru.forEach(k => { const i = reg.info[k]; PP.AV_GURU[k] = { name: i.nama + (i.g === 'L' ? ' L' : ' P'), idle: k, walk: [k], ox: 1 }; });
  PP.AVORDER = reg.siswa.slice(); PP.GURU_ORDER = reg.guru.slice();
  const oldSrc = PP.imgSrc;
  PP.imgSrc = n => (typeof n === 'string' && /^oxg?_/.test(n)) ? url(n) : oldSrc(n);

  /* migrasi: akun lama yang masih menyimpan karakter sprite lama (boy/girl/hijab/guru0..) dialihkan ke karakter baru */
  const migrasi = () => {
    try {
      const S = window.PPStore, d = S && S.data; if (!d) return;
      const a = d.avatar; if (/^oxg?_/.test(a || '') && (PP.AV[a] || PP.AV_GURU[a])) return;
      const G = reg.guru.slice(), L = G.filter(k => reg.info[k].g === 'L'), Pg = G.filter(k => reg.info[k].g === 'P');
      let n = null;
      if (/^guru[0-5]$|^guru_/.test(a || '') || d.role === 'guru') n = (/^guru[2359]$|perempuan|wanita/.test(a || '') ? Pg : L)[0] || G[0];
      else if (/^hijab/.test(a || '')) n = reg.siswa.find(k => reg.info[k].def.id === 'sdjilbab') || reg.siswa.find(k => reg.info[k].g === 'P');
      else if (/^girl/.test(a || '')) n = reg.siswa.find(k => reg.info[k].g === 'P' && reg.info[k].def.id === 'sd') || reg.siswa.find(k => reg.info[k].g === 'P');
      else n = reg.siswa.find(k => reg.info[k].g === 'L' && reg.info[k].def.id === 'sd') || reg.siswa[0];
      if (n) { d.avatar = n; S.save && S.save(); }
    } catch (e) { }
  };
  PP.migrasiAvatar = migrasi; migrasi(); try { window.PPStore.onChange(migrasi); } catch (e) { }
  window.PPOX = {
    KAT, DEF, reg, info: k => reg.info[k], url, opts: k => { const i = reg.info[k]; return i ? opts(i.def, i.g) : null; },
    keyOf: (id, g, guru) => (guru ? 'oxg_' : 'ox_') + id + '_' + g,
    list: (guru, kat, g) => (guru ? reg.guru : reg.siswa).filter(k => { const i = reg.info[k]; return (kat === 'semua' || !kat || i.def.kat === kat) && (!g || i.g === g); }),
    draw: (c, key, x, y, s, t, st) => { const o = PPOX.opts(key); if (o) O.draw(c, x, y, s, o, t || 0, st || {}); },
    is: k => /^oxg?_/.test(k || '')
  };
})();
