/* PPHindu - animasi agama Hindu (Bali), layar penuh, 60 detik, 6 adegan.
   Butuh PPOrang (orang.js). PPHindu.mulai({onSelesai,onKeluar,suara,layarPenuh}); PPHindu.gambar(ctx,t,lebar).
   0-12 sembahyang di pura (genta, dupa, sembah, tirta, bija) | 12-21 gamelan dan tari Pendet | 21-31 ogoh-ogoh (Pengerupukan)
   31-40 Hari Raya Nyepi | 40-51 Ngaben (pembakaran jenazah) | 51-60 Galungan, penjor, salam. */
(function (root) {
  'use strict';
  const W = 1600, H = 900, DUR = 60, PI = Math.PI, sn = Math.sin, cs = Math.cos;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const sg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const OL = '#2b1a12', EMO = '"Baloo 2","Trebuchet MS",sans-serif';
  const rnd = i => { const x = sn(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  const SC = [
    { a: 0, b: 12, nama: 'Sembahyang di pura' }, { a: 12, b: 21, nama: 'Gamelan dan tari Pendet' }, { a: 21, b: 31, nama: 'Pengerupukan: ogoh-ogoh' },
    { a: 31, b: 40, nama: 'Hari Raya Nyepi' }, { a: 40, b: 51, nama: 'Ngaben' }, { a: 51, b: 60, nama: 'Galungan dan salam' }
  ];
  const CAP = [
    [.4, 4.4, 'Om Swastyastu. Umat Hindu bersembahyang di pura.'], [4.6, 7.2, 'Pemangku membunyikan genta dan menyalakan dupa.'], [7.2, 9.6, 'Sembah dengan tangan dicakupkan dan bunga, memuja Sang Hyang Widhi.'],
    [9.7, 11.2, 'Tirta, air suci, dipercikkan.'], [11.2, 12, 'Bija, butir beras di dahi.'],
    [12.4, 21, 'Gamelan dan tari Pendet menyambut para dewa.'],
    [21.4, 31, 'Pengerupukan: ogoh-ogoh, patung Buta Kala, diarak malam sebelum Nyepi.'],
    [31.4, 35, 'Hari Raya Nyepi: satu hari penuh keheningan.'], [35, 40, 'Catur Brata: tanpa api, tanpa bekerja, tanpa bepergian, tanpa bersenang-senang.'],
    [40.4, 45.5, 'Ngaben: upacara mengantar roh kembali kepada Sang Pencipta.'], [45.8, 51, 'Jenazah dibakar dengan api suci. Keluarga mendoakan dengan tenang.'],
    [51.4, 57, 'Galungan: penjor dipasang, umat membawa banten ke pura.'], [57.3, 59.8, 'Om Santi, Santi, Santi, Om.']
  ];
  const TTS = [
    [.5, 'Om Swastyastu. Inilah ibadah umat Hindu di Bali. Mereka bersembahyang di pura.', 1.15, 1],
    [5.0, 'Pemangku membunyikan genta. Umat bersembahyang, menerima tirta dan bija.', 1.15, 1],
    [12.5, 'Gamelan dan tari Pendet dipersembahkan untuk menyambut para dewa.', 1.15, 1],
    [21.5, 'Malam Pengerupukan. Ogoh-ogoh diarak untuk mengusir kekuatan jahat.', 1.15, 1],
    [31.5, 'Hari Raya Nyepi. Tidak menyalakan api, tidak bekerja, tidak bepergian, dan tidak bersenang-senang.', 1.15, 1.05],
    [40.5, 'Upacara Ngaben mengantar roh orang yang meninggal kembali kepada Sang Pencipta.', 1.15, 1],
    [46.0, 'Jenazah dibakar dengan api suci. Keluarga mendoakan dengan tenang.', 1.15, 1],
    [51.5, 'Galungan. Penjor dipasang, dan umat membawa banten ke pura.', 1.15, 1],
    [57.2, 'Om Santi, Santi, Santi, Om.', .85, .9]
  ];

  /* ---------- tokoh ---------- */
  const CH = () => root.PPOrang.CHARS;
  const L = {
    made: () => CH().ag_hindu.o, wayan: () => CH().wayan.o,
    ketut: () => CH().adat_bali.o,
    pria: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', udeng: '#fafafa', top: '#fafafa', bottom: '#fafafa', sarung: '#8e1b2b', sash: '#f2b705' },
    pria2: { skin: '#e0a877', hair: '#2a1a12', hs: 'short', udeng: '#f2b705', top: '#fafafa', bottom: '#fafafa', sarung: '#1565c0', sash: '#fafafa' },
    ibu1: { skin: '#d9a066', hair: '#1b1b1b', hs: 'bun', flower: true, top: '#f2b705', bottom: '#7b1fa2', skirt: true },
    ibu2: { skin: '#e0a877', hair: '#2a1a12', hs: 'bun', flower: true, top: '#fafafa', bottom: '#c2185b', skirt: true },
    ibu3: { skin: '#e8b58a', hair: '#1b1b1b', hs: 'bun', flower: true, top: '#2e9d8f', bottom: '#f2b705', skirt: true },
    penari: { skin: '#e0a877', hair: '#1b1b1b', hs: 'bun', kos: 'bali', top: '#f2b705', bottom: '#c2185b', skirt: true },
    pemangku: { skin: '#d9a066', hair: '#cfcfcf', hs: 'short', udeng: '#fafafa', top: '#fafafa', bottom: '#fafafa', sarung: '#fafafa', sash: '#f2b705', glass: true },
    pedanda: { skin: '#d9a066', hair: '#cfcfcf', hs: 'bun', top: '#fafafa', bottom: '#fafafa', skirt: true, glass: true },
    pecalang: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', udeng: '#1b1b1b', top: '#111111', bottom: '#111111', sarung: '#222222', sash: '#c62828' },
    anak: { skin: '#e8b58a', hair: '#2a1a12', hs: 'ponytail', top: '#fafafa', bottom: '#c2185b', skirt: true, bow: '#f2b705' },
    anak2: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', udeng: '#f2b705', top: '#fafafa', bottom: '#fafafa', sarung: '#7b1fa2' },
    hitam: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', top: '#111', bottom: '#111', sarung: '#333' },
    putih: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', top: '#fafafa', bottom: '#fafafa', sarung: '#ddd', udeng: '#fafafa' },
    putih2: { skin: '#e0a877', hair: '#2a1a12', hs: 'bun', top: '#fafafa', bottom: '#fafafa', skirt: true }
  };
  const look = k => { const v = L[k]; return typeof v === 'function' ? v() : v; };

  const P = (ex, ey, hx, hy) => ({ ex, ey, hx, hy });
  const mixP = (a, b, k) => ({ ex: lerp(a.ex, b.ex, k), ey: lerp(a.ey, b.ey, k), hx: lerp(a.hx, b.hx, k), hy: lerp(a.hy, b.hy, k) });
  const mixA = (A, B, k) => [mixP(A[0], B[0], k), mixP(A[1], B[1], k)];
  const REST = [P(1, -37, 3, -27), P(0, -37, 2, -28)];
  const LAP = [P(6, -38, 14, -31), P(5, -38, 13, -32)];             // tangan di pangkuan
  const DADA = [P(8, -37, 14, -46.5), P(7, -37.5, 13.5, -46)];     // cakup di dada
  const DAHI = [P(9, -60, 15, -76), P(8, -61, 14, -77)];           // cakup di depan dahi (sembah)
  const ANGKAT = [P(10, -62, 14, -88), P(9, -62, 12, -88)];       // mengusung ke atas

  function flower(c) { c.fillStyle = '#ff6fa1'; c.beginPath(); c.arc(0, 0, 3.2, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 1.3, 0, 7); c.fill(); c.lineWidth = 1; c.strokeStyle = OL; c.beginPath(); c.arc(0, 0, 3.2, 0, 7); c.stroke(); }
  function gOrang(c, q, o, t, ex) {
    c.save(); const s = q.s, yy = q.y + (q.duduk ? 15 * s * (q.sink == null ? 1 : q.sink) : 0);
    if (q.duduk) { c.beginPath(); c.rect(0, 0, W, q.y + 1); c.clip(); }
    if (q.tilt) { c.translate(q.x, q.y); c.rotate(q.tilt); c.translate(-q.x, -q.y); }
    const oo = q.pejam ? Object.assign({}, o, { pejam: true }) : o, st = { arah: q.arah || 'kanan', jalan: q.jalan, bicara: q.bicara, nunduk: q.nunduk || 0 };
    if (q.arm) { const a = q.arm; st.armS = i => a[i ? 1 : 0]; }
    if (ex) { if (ex.hand) st.hand = ex.hand; if (ex.front) st.front = ex.front; if (ex.behind) st.behind = ex.behind; }
    root.PPOrang.draw(c, q.x, yy, s, oo, t, st); c.restore();
    if (q.duduk && (q.sink == null || q.sink > .5)) { const d = (q.arah === 'kiri' ? -1 : 1); c.save(); c.fillStyle = oo.sarung || oo.bottom || '#fafafa'; c.beginPath(); c.ellipse(q.x + d * 5 * s, q.y - 5 * s, 27 * s, 9 * s, 0, 0, 7); c.fill(); c.lineWidth = 2.4; c.strokeStyle = OL; c.stroke(); c.restore(); }
  }

  /* ---------- gambar bantu ---------- */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function lin(c, y0, y1, a, b) { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  /* ---- realisme: tekstur batu, ijuk, rumput, cahaya ---- */
  function batuTex(c, x, y, w, h, a) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.globalAlpha = a == null ? .5 : a;
    for (let i = 0, n = Math.max(6, (w * h / 260) | 0); i < n; i++) { const r1 = rnd(i * 3 + x * .01 + y * .02), r2 = rnd(i * 5 + 17 + y * .01), r3 = rnd(i * 7 + 3);
      c.fillStyle = r3 > .5 ? 'rgba(40,30,20,.35)' : 'rgba(255,250,235,.25)'; c.beginPath(); c.ellipse(x + r1 * w, y + r2 * h, 2 + r3 * 5, 1 + r3 * 2.4, 0, 0, 7); c.fill(); }
    c.strokeStyle = 'rgba(40,30,20,.35)'; c.lineWidth = 1.2; for (let yy = y + 14; yy < y + h; yy += 22) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); for (let xx = x + ((yy / 22 | 0) % 2) * 30; xx < x + w; xx += 60) { c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx, yy + 22); c.stroke(); } }
    c.restore();
  }
  function rumput(c, y0, a) {
    c.save(); c.globalAlpha = a == null ? .5 : a; for (let i = 0; i < 260; i++) { const x = rnd(i) * W, y = y0 + 6 + rnd(i + 400) * (H - y0 - 6), h = 8 + rnd(i + 90) * 18; c.strokeStyle = rnd(i + 5) > .5 ? 'rgba(70,110,40,.6)' : 'rgba(40,70,25,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 3 + sn(i) * 4, y - h * .6, x + 5 + sn(i) * 6, y - h); c.stroke(); }
    c.restore();
  }
  function sinarMatahari(c, x, y, t, k, col) {
    c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 7; i++) { const a = 1.05 + i * .13 + sn(t * .25 + i) * .02; c.fillStyle = 'rgba(' + col + ',' + (.055 * k * (.6 + .4 * sn(t * .8 + i * 2))) + ')'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cs(a - .035) * 1900, y + sn(a - .035) * 1900); c.lineTo(x + cs(a + .035) * 1900, y + sn(a + .035) * 1900); c.closePath(); c.fill(); }
    c.restore();
  }
  function kabut(c, y, t, a) { const g = c.createLinearGradient(0, y - 120, 0, y + 90); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.6, 'rgba(235,240,250,' + a + ')'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, y - 120, W, 210); }
  function glow(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function flame(c, x, y, w, h, t, seed) {
    [['#d8321a', 1], ['#ff7a1a', .78], ['#ffc83a', .55], ['#fff3a0', .3]].forEach(([col, k], j) => {
      c.fillStyle = col; c.beginPath(); c.moveTo(x - w * k / 2, y);
      const a = sn(t * 9 + seed * 3 + j) * w * .12, b = sn(t * 13 + seed + j * 2) * w * .1;
      c.quadraticCurveTo(x - w * k * .6 + a, y - h * k * .55, x + a * 1.5, y - h * k * (1 + .08 * sn(t * 11 + seed)));
      c.quadraticCurveTo(x + w * k * .6 + b, y - h * k * .5, x + w * k / 2, y); c.closePath(); c.fill();
    });
  }
  function asap(c, x, y, t, n, sz, col, tinggi) {
    for (let i = 0; i < n; i++) { const p = (t * .22 + i / n) % 1; c.globalAlpha = (1 - p) * .5 * sn(p * PI * .9 + .3); c.fillStyle = col || '#8a8a8a'; c.beginPath(); c.arc(x + sn(p * 5 + i * 2) * sz * 1.4 * p + (rnd(i) - .5) * sz, y - p * (tinggi || 260), sz * (.5 + p * 1.6), 0, 7); c.fill(); } c.globalAlpha = 1;
  }
  function bintang(c, t, n) { for (let i = 0; i < n; i++) { c.globalAlpha = .45 + .45 * sn(t * 1.7 + i * 2.3); c.fillStyle = '#fffbe0'; c.beginPath(); c.arc(rnd(i) * W, rnd(i + 99) * 360, 1.4 + rnd(i + 7) * 1.6, 0, 7); c.fill(); } c.globalAlpha = 1; }
  function gunung(c, col, y, h, seed) { c.fillStyle = col; c.beginPath(); c.moveTo(0, y); for (let x = 0; x <= W; x += 40) c.lineTo(x, y - h * (.35 + .65 * Math.pow(sn(x / W * 3 + seed) * .5 + .5, 1.5)) ); c.lineTo(W, y); c.closePath(); c.fill(); }
  function palem(c, x, y, h, lean) {
    c.strokeStyle = '#6b4a2c'; c.lineWidth = 14; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + lean * .3, y - h * .5, x + lean, y - h); c.stroke();
    c.strokeStyle = '#2f8f4e'; c.lineWidth = 9; for (let i = 0; i < 7; i++) { const a = -PI * .95 + i * PI * .15; c.beginPath(); c.moveTo(x + lean, y - h); c.quadraticCurveTo(x + lean + cs(a) * 60, y - h + sn(a) * 60 - 30, x + lean + cs(a) * 120, y - h + sn(a) * 80 + 20); c.stroke(); }
  }
  function canang(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#7bbf5a'; c.beginPath(); c.ellipse(0, 0, 18, 6, 0, 0, 7); c.fill(); c.lineWidth = 1.8; c.strokeStyle = OL; c.stroke();
    [['#ff6fa1', -8, -4], ['#fff', 0, -6], ['#ffd23d', 8, -4], ['#ff7a3d', 0, -2]].forEach(([col, dx, dy]) => { c.fillStyle = col; c.beginPath(); c.arc(dx, dy, 4.2, 0, 7); c.fill(); }); c.restore();
  }
  function meru(c, x, y, t) {
    c.fillStyle = '#9a9186'; c.fillRect(x - 130, y - 110, 260, 110); batuTex(c, x - 130, y - 110, 260, 110, .55); c.fillStyle = '#b3aa9c'; c.fillRect(x - 142, y - 122, 284, 16); c.lineWidth = 2.4; c.strokeStyle = OL; c.strokeRect(x - 130, y - 110, 260, 110);
    c.fillStyle = '#4a3a2c'; for (let i = 0; i < 3; i++) c.fillRect(x - 100 + i * 70, y - 90, 50, 80);
    for (let i = 0; i < 5; i++) { const w = 250 - i * 42, yy = y - 130 - i * 62; c.fillStyle = '#2d2620'; c.beginPath(); c.moveTo(x - w / 2 - 22, yy); c.lineTo(x - w / 2 + 12, yy - 54); c.lineTo(x + w / 2 - 12, yy - 54); c.lineTo(x + w / 2 + 22, yy); c.closePath(); c.fill(); c.lineWidth = 2.2; c.strokeStyle = OL; c.stroke();
      c.save(); c.clip(); c.strokeStyle = 'rgba(190,170,130,.22)'; c.lineWidth = 1.3; for (let q = -w / 2 - 20; q < w / 2 + 22; q += 7) { c.beginPath(); c.moveTo(x + q * .55, yy - 52); c.lineTo(x + q, yy); c.stroke(); } c.restore(); c.fillStyle = '#c9a227'; c.fillRect(x - w / 2 - 22, yy - 4, w + 44, 6); c.fillStyle = '#6b4426'; c.fillRect(x - w / 2 + 10, yy - 4, 8, 4); }
    c.fillStyle = '#c9a227'; c.beginPath(); c.moveTo(x - 8, y - 130 - 5 * 62 + 8); c.lineTo(x, y - 130 - 5 * 62 - 30); c.lineTo(x + 8, y - 130 - 5 * 62 + 8); c.fill();
  }
  function padmasana(c, x, y) {
    c.fillStyle = '#a69d90'; c.fillRect(x - 80, y - 60, 160, 60); c.fillRect(x - 60, y - 140, 120, 80); c.fillStyle = '#b8af9f'; c.fillRect(x - 100, y - 16, 200, 16); c.fillRect(x - 74, y - 150, 148, 16);
    c.lineWidth = 2.2; c.strokeStyle = OL; c.strokeRect(x - 80, y - 60, 160, 60); c.strokeRect(x - 60, y - 140, 120, 80); c.strokeRect(x - 74, y - 150, 148, 16);
    batuTex(c, x - 100, y - 150, 200, 150, .5); batuTex(c, x - 60, y - 140, 120, 80, .4); c.fillStyle = '#fafafa'; c.fillRect(x - 44, y - 230, 88, 80); c.fillStyle = '#f2b705'; c.fillRect(x - 44, y - 190, 88, 10); c.fillRect(x - 4, y - 230, 8, 80);
    c.strokeStyle = '#6b4a2c'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y - 230); c.lineTo(x, y - 330); c.stroke(); c.fillStyle = '#f2b705'; c.beginPath(); c.moveTo(x - 70, y - 300); c.quadraticCurveTo(x, y - 380, x + 70, y - 300); c.lineTo(x + 70, y - 292); c.lineTo(x - 70, y - 292); c.closePath(); c.fill(); c.lineWidth = 2; c.strokeStyle = OL; c.stroke();
  }
  function penjor(c, x, y, h, t, geser) {
    c.strokeStyle = '#8a6a2c'; c.lineWidth = 12; c.lineCap = 'round'; const tx = x + geser, ty = y - h;
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x, y - h * .6, x + geser * .2, y - h * .96, tx, ty); c.stroke();
    c.strokeStyle = '#f2e6a0'; c.lineWidth = 4; for (let i = 0; i < 9; i++) { const p = i / 8, ax = lerp(tx - 8, tx + geser * .4, p), ay = ty + sn(p * 3 + t * 1.5) * 4 + p * 20; c.beginPath(); c.moveTo(tx, ty + 2); c.quadraticCurveTo(lerp(tx, ax, .6), ty + 40 + p * 40, ax, ay + 160 + sn(t * 1.6 + i) * 6); c.stroke(); }
    c.fillStyle = '#f2b705'; c.beginPath(); c.arc(tx, ty, 11, 0, 7); c.fill(); c.lineWidth = 2; c.strokeStyle = OL; c.stroke();
    [['#c62828', .62], ['#2e9d4a', .5], ['#ffd23d', .4]].forEach(([col, k], i) => { c.fillStyle = col; c.beginPath(); c.arc(x + 4 + i * 4, y - h * k, 8, 0, 7); c.fill(); });
    c.fillStyle = '#fafafa'; c.fillRect(x - 12, y - h * .3, 24, 30); c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(x - 12, y - h * .3, 24, 30);
  }
  function candi(c, x, y, mir) {
    c.save(); c.translate(x, y); c.scale(mir ? -1 : 1, 1);
    c.fillStyle = '#8f867a'; const st = [[0, 300, 40], [10, 270, 42], [20, 240, 46], [32, 210, 48], [46, 180, 50], [60, 140, 50], [78, 100, 46]];
    let yy = 0; st.forEach(([ins, hh, h]) => { c.fillStyle = (yy / 40) % 2 ? '#8f867a' : '#a39a8c'; c.fillRect(ins, -yy - h, 210 - ins, h); c.lineWidth = 2; c.strokeStyle = OL; c.strokeRect(ins, -yy - h, 210 - ins, h); yy += h; });
    batuTex(c, 0, -yy, 210, yy, .55);
    c.restore();
  }
  function bangunTanah(c, y, a, b) { c.fillStyle = lin(c, y, H, a, b); c.fillRect(0, y, W, H - y); for (let i = 0; i < 520; i++) { const px = rnd(i * 2) * W, py = y + 4 + rnd(i * 2 + 1) * (H - y - 4), r = 1 + rnd(i + 9) * 3.2; c.fillStyle = rnd(i + 3) > .5 ? 'rgba(60,40,20,.16)' : 'rgba(255,245,220,.14)'; c.beginPath(); c.ellipse(px, py, r * 1.8, r, 0, 0, 7); c.fill(); } const gs = c.createLinearGradient(0, y, 0, y + 34); gs.addColorStop(0, 'rgba(30,20,10,.35)'); gs.addColorStop(1, 'rgba(30,20,10,0)'); c.fillStyle = gs; c.fillRect(0, y, W, 34); c.strokeStyle = 'rgba(0,0,0,.12)'; c.lineWidth = 2; for (let x = -60; x < W + 100; x += 120) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + (x - 800) * .3, H); c.stroke(); } }

  /* ============ ADEGAN 1: sembahyang di pura ============ */
  const J1 = [{ x: 400, k: 'pria' }, { x: 540, k: 'ibu1' }, { x: 680, k: 'ibu2' }, { x: 820, k: 'pria2' }, { x: 960, k: 'ibu3' }];
  function adegan1(c, u, t) {
    c.fillStyle = lin(c, 0, 700, '#8fd0ff', '#fff1c7'); c.fillRect(0, 0, W, 760);
    gunung(c, '#9fb7cf', 560, 300, 1); gunung(c, '#7ea08a', 640, 140, 4);
    palem(c, 1480, 700, 380, 40); palem(c, 700, 700, 330, -30);
    candi(c, 60, 740, false); candi(c, 340, 740, true);
    meru(c, 1170, 740, t); padmasana(c, 1450, 740); penjor(c, 560, 740, 560, t, 90); penjor(c, 1040, 740, 520, t, -70);
    bangunTanah(c, 740, '#bfae8d', '#8f8062');
    const gy = 800;
    // canang
    J1.forEach(j => canang(c, j.x + 56, gy - 4, 1.3)); canang(c, 1130, gy - 4, 1.5);
    // orang
    const sit = ez(sg(u, 1.8, 2.5));
    J1.forEach((j, i) => {
      const q = { x: j.x, y: gy, s: 3.2, arah: 'kanan', duduk: true, sink: sit, arm: REST };
      const st = u < 2.4 ? lerp(j.x - 360 - i * 60, j.x, ez(sg(u, 0, 2.2 + i * .04))) : j.x;
      q.x = st; q.jalan = u < 2.2 + i * .04; if (q.jalan) { q.duduk = false; }
      if (!q.jalan) q.duduk = true;
      let A = mixA(REST, LAP, sit), ex = null;
      const s1 = ez(sg(u, 4.6, 5.3)) * (1 - ez(sg(u, 6.6, 7.2))), s2 = ez(sg(u, 7.2, 7.9)) * (1 - ez(sg(u, 9.2, 9.7)));
      const bj = ez(sg(u, 11.1, 11.5));
      A = mixA(A, DAHI, Math.max(s1, s2));
      if (bj > 0 && u < 12) A = mixA(LAP, DAHI, bj * .8);
      q.pejam = Math.max(s1, s2) > .6; q.nunduk = .08 * Math.max(s1, s2);
      if (u > 9.6) { q.nunduk = .1 * ez(sg(u, 9.7, 10.2)); A = mixA(LAP, [P(7, -42, 16, -52), P(7, -42, 15, -53)], ez(sg(u, 9.9, 10.4)) * (1 - ez(sg(u, 10.9, 11.1)))); if (u > 11.1) A = mixA(LAP, DAHI, ez(sg(u, 11.1, 11.5)) * .85); }
      q.arm = A;
      const wb = s2 > .3;
      ex = { hand: c2 => { if (wb) { c2.save(); c2.translate(A[0].hx, A[0].hy - 5); flower(c2); c2.restore(); } }, front: c2 => { if (u > 11.4) { c2.fillStyle = '#fff'; [[-3, 0], [0, -2], [3, 0], [0, 2]].forEach(([dx, dy]) => { c2.beginPath(); c2.arc(14 + dx * .8, -73 + dy, 1.1, 0, 7); c2.fill(); }); } } };
      gOrang(c, q, look(j.k), t, ex);
    });
    // pemangku
    const pq = { x: 1060, y: gy, s: 3.4, arah: 'kanan', duduk: true, sink: 1, arm: LAP };
    const ring = u > 2.6 && u < 7.4, sp = u > 9.6 && u < 11;
    if (ring) pq.arm = [P(12, -54, 18 + sn(u * 14) * 2, -64 + sn(u * 14) * 4), P(10, -42, 17, -49)];
    if (sp) pq.arm = [P(12, -50, 20 + sn(u * 6) * 4, -58 + sn(u * 6) * 6), P(10, -42, 16, -48)];
    pq.bicara = u > 2.6 && u < 4.4; pq.pejam = u > 5.2 && u < 9;
    gOrang(c, pq, look('pemangku'), t, { hand: c2 => { if (ring) { c2.save(); c2.translate(pq.arm[0].hx + 1, pq.arm[0].hy - 7); c2.rotate(sn(u * 14) * .3); c2.fillStyle = '#e8c547'; c2.beginPath(); c2.moveTo(-4, 4); c2.lineTo(4, 4); c2.lineTo(3, -3); c2.lineTo(-3, -3); c2.closePath(); c2.fill(); c2.lineWidth = 1.4; c2.strokeStyle = OL; c2.stroke(); c2.restore(); } } });
    // dupa dan asap
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 3; c.beginPath(); c.moveTo(1136, gy - 10); c.lineTo(1136, gy - 70); c.stroke(); c.fillStyle = '#ff5a2a'; c.beginPath(); c.arc(1136, gy - 70, 3, 0, 7); c.fill();
    if (u > 1.5) asap(c, 1136, gy - 70, t, 9, 7, '#d8d8d8', 280);
    // percik tirta
    if (sp) for (let i = 0; i < 14; i++) { const p = ((u - 9.6) * 1.2 + i * .13) % 1, tx = 400 + (i % 5) * 140, x = lerp(1160, tx + 50, p), y = gy - 150 - sn(p * PI) * 90 + p * 60; c.fillStyle = 'rgba(150,215,255,' + (1 - p * .5) + ')'; c.beginPath(); c.ellipse(x, y, 3, 4.5, 0, 0, 7); c.fill(); }
  }

  /* ============ ADEGAN 2: gamelan dan tari Pendet ============ */
  function gong(c, x, y, ayun) {
    c.strokeStyle = '#5a2e12'; c.lineWidth = 16; c.beginPath(); c.moveTo(x - 150, y + 270); c.lineTo(x - 150, y - 20); c.lineTo(x + 150, y - 20); c.lineTo(x + 150, y + 270); c.stroke();
    c.strokeStyle = '#c9a227'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 150, y - 8); c.lineTo(x + 150, y - 8); c.stroke(); c.strokeStyle = '#6b4a2c'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 40, y - 12); c.lineTo(x - 30, y + 28); c.moveTo(x + 40, y - 12); c.lineTo(x + 30, y + 28); c.stroke();
    c.save(); c.translate(x, y + 150); c.rotate(ayun * .03); const g = c.createRadialGradient(-20, -20, 10, 0, 0, 120); g.addColorStop(0, '#f6d56a'); g.addColorStop(.6, '#c9a227'); g.addColorStop(1, '#8a6a10'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.lineWidth = 4; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#e8b93a'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.lineWidth = 3; c.stroke(); c.restore();
  }
  function gangsa(c, x, y, ayun) {
    c.fillStyle = '#7a1f14'; rr(c, x - 150, y - 34, 300, 34, 6); c.fill(); c.lineWidth = 2.4; c.strokeStyle = OL; c.stroke(); c.fillStyle = '#c9a227'; c.fillRect(x - 150, y - 38, 300, 6);
    for (let i = 0; i < 7; i++) { c.fillStyle = '#d9a73a'; c.fillRect(x - 130 + i * 38, y - 56, 30, 14); c.strokeStyle = OL; c.lineWidth = 1.6; c.strokeRect(x - 130 + i * 38, y - 56, 30, 14); }
    c.fillStyle = '#5a2e12'; c.fillRect(x - 140, y, 14, 80); c.fillRect(x + 126, y, 14, 80);
  }
  const PEND = [{ x: 420, ph: 0 }, { x: 640, ph: 1.2 }, { x: 860, ph: 2.4 }];
  function adegan2(c, u, t) {
    c.fillStyle = lin(c, 0, 700, '#ff9a4a', '#ffe3a0'); c.fillRect(0, 0, W, 760); glow(c, 400, 280, 300, 'rgba(255,230,150,.7)');
    gunung(c, '#c97a5a', 560, 200, 2);
    // kori agung (gerbang)
    candi(c, 120, 700, false); candi(c, 480, 700, true); c.fillStyle = '#c9a227'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(150 + i * 60, 400); c.lineTo(180 + i * 60, 360); c.lineTo(210 + i * 60, 400); c.fill(); }
    penjor(c, 1050, 740, 600, t, -90);
    bangunTanah(c, 720, '#d1b88a', '#8f7a52');
    const gy = 790, k = u * 1.0;
    // penari
    PEND.forEach((d, i) => {
      const ph = u * 3.2 + d.ph, ar = kk => P(kk * (20 + 6 * sn(ph + kk)), -50 + 4 * sn(ph * 2), kk * (34 + 8 * sn(ph + kk * 1.3)), -58 + 12 * sn(ph + kk * .8));
      const q = { arm: kk => { const a = ar(kk); return { ex: a.ex, ey: a.ey, hx: a.hx, hy: a.hy }; } };
      c.save(); c.translate(d.x, gy + sn(ph * 2) * -5); c.translate(0, 0);
      c.translate(sn(ph) * 6, 0);
      root.PPOrang.draw(c, 0, 0, 3.1, look('penari'), t + i, {
        arah: 'bawah', bicara: 0, arm: kk => ar(kk),
        front: c2 => { [-1, 1].forEach(kk => { const a = ar(kk); c2.save(); c2.translate(a.hx, a.hy); c2.fillStyle = '#d9d9e2'; c2.beginPath(); c2.ellipse(0, 0, 8, 4, 0, 0, 7); c2.fill(); c2.lineWidth = 1.5; c2.strokeStyle = OL; c2.stroke(); c2.translate(0, -3); [['#ff6fa1', -3], ['#fff', 0], ['#ffd23d', 3]].forEach(([col, dx]) => { c2.fillStyle = col; c2.beginPath(); c2.arc(dx, -2, 2.6, 0, 7); c2.fill(); }); c2.restore(); }); }
      });
      c.restore();
    });
    // gamelan
    const pemain = [{ x: 1100, hit: 0 }, { x: 1330, hit: 1 }];
    pemain.forEach((p, i) => {
      gangsa(c, p.x, 820, 0);
      const phs = u * 7 + i * PI, q = { x: p.x + 30, y: 806, s: 2.7, arah: 'kiri', duduk: true, sink: 1, bicara: 0, arm: [P(12, -48 + sn(phs) * 5, 22, -40 + Math.max(0, sn(phs)) * -18 + 8), P(10, -46, 18, -32)] };
      gOrang(c, q, look(i ? 'pria2' : 'pria'), t, { hand: c2 => { c2.save(); c2.translate(q.arm[0].hx, q.arm[0].hy); c2.rotate(.8 + sn(phs) * .3); c2.fillStyle = '#6b4a2c'; c2.fillRect(-1, -14, 3, 16); c2.beginPath(); c2.arc(0.5, -15, 4, 0, 7); c2.fillStyle = '#c9a227'; c2.fill(); c2.restore(); } });
    });
    const hit = (u % 3) < .35 ? 1 - (u % 3) / .35 : 0;
    gong(c, 1500, 330, sn(u * 40) * hit);
    for (let i = 0; i < 12; i++) { const p = (t * .4 + i / 12) % 1; c.globalAlpha = sn(p * PI) * .8; c.fillStyle = i % 2 ? '#fff' : '#ffd23d'; c.beginPath(); c.arc(300 + i * 90 + sn(p * 4 + i) * 30, 120 + p * 520, 6, 0, 7); c.fill(); } c.globalAlpha = 1;
  }

  /* ============ ADEGAN 3: ogoh-ogoh ============ */
  function ogoh(c, x, y, t, ph) {
    c.save(); c.translate(x, y); c.rotate(sn(ph) * .03); c.lineJoin = c.lineCap = 'round';
    const S = (col, f) => { c.fillStyle = col; f(); c.fill(); c.lineWidth = 3.4; c.strokeStyle = OL; c.stroke(); };
    c.fillStyle = '#9b7330'; c.fillRect(-190, -40, 380, 40); c.strokeStyle = OL; c.lineWidth = 3; c.strokeRect(-190, -40, 380, 40); c.fillStyle = '#c9a227'; for (let i = 0; i < 8; i++) c.fillRect(-180 + i * 48, -40, 6, 40);
    S('#4c2a7a', () => { c.beginPath(); c.moveTo(-120, -40); c.lineTo(-90, -200); c.lineTo(-40, -200); c.lineTo(-30, -40); c.closePath(); }); S('#4c2a7a', () => { c.beginPath(); c.moveTo(120, -40); c.lineTo(90, -200); c.lineTo(40, -200); c.lineTo(30, -40); c.closePath(); });
    S('#b23a2a', () => { c.beginPath(); c.ellipse(0, -300, 135, 120, 0, 0, 7); });
    c.fillStyle = '#e0723a'; c.beginPath(); c.ellipse(0, -270, 80, 70, 0, 0, 7); c.fill();
    S('#b23a2a', () => { c.beginPath(); c.moveTo(-120, -340); c.quadraticCurveTo(-230, -350, -250, -460); c.lineTo(-200, -470); c.quadraticCurveTo(-190, -400, -90, -380); c.closePath(); });
    S('#b23a2a', () => { c.beginPath(); c.moveTo(120, -340); c.quadraticCurveTo(230, -350, 250, -460); c.lineTo(200, -470); c.quadraticCurveTo(190, -400, 90, -380); c.closePath(); });
    [-1, 1].forEach(k => { for (let i = 0; i < 3; i++) { c.fillStyle = '#fafafa'; c.beginPath(); c.moveTo(k * (235 + i * 8) - 10, -468 - i * 7); c.lineTo(k * (235 + i * 8) + 10, -468 - i * 7); c.lineTo(k * (240 + i * 8), -500 - i * 7); c.closePath(); c.fill(); c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); } });
    // kepala
    S('#d8452e', () => { c.beginPath(); c.ellipse(0, -430, 100, 88, 0, 0, 7); });
    for (let i = 0; i < 11; i++) { const a = PI * (1.05 + i * .09), bx = cs(a) * 96, by = -430 + sn(a) * 84, tx = cs(a) * (160 + (i % 2) * 40) + sn(t * 4 + i) * 6, ty = -430 + sn(a) * (150 + (i % 2) * 40); c.fillStyle = '#1b1b1b'; c.beginPath(); c.moveTo(bx - 14, by); c.lineTo(tx, ty); c.lineTo(bx + 14, by); c.closePath(); c.fill(); }
    [-1, 1].forEach(k => { c.fillStyle = '#fafafa'; c.beginPath(); c.arc(k * 44, -448, 27, 0, 7); c.fill(); c.lineWidth = 3.2; c.strokeStyle = OL; c.stroke(); c.fillStyle = '#c62828'; c.beginPath(); c.arc(k * 44 + sn(t * 2) * 3, -446, 13, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(k * 44 + sn(t * 2) * 3, -446, 6, 0, 7); c.fill(); c.strokeStyle = OL; c.lineWidth = 7; c.beginPath(); c.moveTo(k * 78, -485); c.lineTo(k * 14, -468); c.stroke(); });
    c.fillStyle = '#7a1a10'; c.beginPath(); c.ellipse(0, -378, 62, 34, 0, 0, PI); c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#fafafa'; for (let i = 0; i < 5; i++) { const fx = -44 + i * 22; c.beginPath(); c.moveTo(fx - 7, -378); c.lineTo(fx + 7, -378); c.lineTo(fx, -378 + (i % 2 ? 22 : 34)); c.closePath(); c.fill(); c.lineWidth = 2; c.stroke(); }
    c.fillStyle = '#e8416a'; c.beginPath(); c.moveTo(-16, -360); c.quadraticCurveTo(0, -300 + sn(t * 5) * 10, 16, -360); c.closePath(); c.fill(); c.lineWidth = 2.4; c.stroke();
    c.fillStyle = '#c9a227'; [-1, 1].forEach(k => { c.beginPath(); c.arc(k * 125, -330, 16, 0, 7); c.fill(); c.stroke(); });
    c.restore();
  }
  function obor(c, x, y, t, s) { c.strokeStyle = '#5a3a1a'; c.lineWidth = 6 * s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 4 * s, y - 70 * s); c.stroke(); glow(c, x - 4 * s, y - 90 * s, 90 * s, 'rgba(255,170,60,.5)'); flame(c, x - 4 * s, y - 66 * s, 24 * s, 50 * s, t, x); }
  function adegan3(c, u, t) {
    c.fillStyle = lin(c, 0, 700, '#0b1033', '#3a2a5a'); c.fillRect(0, 0, W, 800); bintang(c, t, 60);
    c.fillStyle = '#f6f0c8'; c.beginPath(); c.arc(1300, 150, 54, 0, 7); c.fill(); glow(c, 1300, 150, 220, 'rgba(255,245,190,.35)');
    gunung(c, '#1d2447', 600, 220, 3); candi(c, 80, 720, false); candi(c, 1390, 720, true);
    bangunTanah(c, 720, '#5b4a3a', '#2f261e');
    // rumah/kori bayangan
    c.fillStyle = '#1a1424'; for (let i = 0; i < 5; i++) { c.fillRect(300 + i * 270, 560, 130, 160); c.beginPath(); c.moveTo(285 + i * 270, 560); c.lineTo(365 + i * 270, 500); c.lineTo(445 + i * 270, 560); c.fill(); }
    const gy = 830, ox = lerp(470, 1010, ez(sg(u, 0, 10))), ph = u * 2.6;
    glow(c, ox, 520, 480, 'rgba(255,120,40,.28)');
    ogoh(c, ox, 790 + sn(ph * 2) * 5, t, ph);
    // pengusung dan pengiring (berjalan)
    const B = [{ dx: -150, k: 'hitam' }, { dx: -60, k: 'pria' }, { dx: 50, k: 'hitam' }, { dx: 140, k: 'pria2' }];
    B.forEach((b, i) => { const q = { x: ox + b.dx, y: 800, s: 2.6, arah: 'kanan', jalan: true, arm: [P(10, -66, 14, -84), P(9, -66, 12, -86)] }; gOrang(c, q, look(b.k), t + i * .4); });
    [[-420, 'ibu2', 0], [-340, 'anak2', 1], [-250, 'pria', 0], [300, 'ibu1', 1], [390, 'anak', 1], [480, 'pria2', 0]].forEach(([dx, k, ob], i) => { const x = ox + dx, q = { x, y: gy, s: 3.0, arah: 'kanan', jalan: true, arm: ob ? [P(12, -56, 18, -74), P(0, -37, 2, -27)] : REST };
      if (x > -100 && x < 1750) gOrang(c, q, look(k), t + i * .3, { hand: c2 => { if (ob) { c2.save(); c2.translate(18, -76); c2.strokeStyle = '#5a3a1a'; c2.lineWidth = 2.4; c2.beginPath(); c2.moveTo(0, 6); c2.lineTo(-2, -24); c2.stroke(); c2.restore(); } } }); if (ob && x > -100 && x < 1750) { glow(c, x + 18 * 3 - 6, gy - 76 * 3 - 70, 70, 'rgba(255,170,60,.5)'); flame(c, x + 18 * 3 - 6, gy - 76 * 3 - 50, 22, 40, t, i); } });
    [150, 1300, 1480].forEach((x, i) => obor(c, x + sn(i) * 10, 790, t, 1.3));
    for (let i = 0; i < 20; i++) { const p = (t * .5 + i / 20) % 1; c.globalAlpha = 1 - p; c.fillStyle = '#ffb84a'; c.beginPath(); c.arc(ox - 200 + rnd(i) * 400 + sn(p * 6 + i) * 20, 700 - p * 400, 2.4, 0, 7); c.fill(); } c.globalAlpha = 1;
  }

  /* ============ ADEGAN 4: Nyepi ============ */
  function adegan4(c, u, t) {
    const sub = ez(sg(u, 0, 7)); c.fillStyle = lin(c, 0, 740, lerp(0x10, 0x9f, sub) | 0 ? 'rgb(' + (16 + 140 * sub | 0) + ',' + (22 + 150 * sub | 0) + ',' + (60 + 140 * sub | 0) + ')' : '#101840', 'rgb(' + (58 + 190 * sub | 0) + ',' + (50 + 150 * sub | 0) + ',' + (90 + 90 * sub | 0) + ')'); c.fillRect(0, 0, W, 760);
    c.globalAlpha = 1 - sub; bintang(c, t, 50); c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,240,180,' + (.9 - sub * .4) + ')'; c.beginPath(); c.arc(lerp(1250, 1400, sub), lerp(160, 90, sub), 46, 0, 7); c.fill();
    gunung(c, '#6a6f9a', 600, 260, 1); gunung(c, '#44627a', 660, 130, 5); palem(c, 100, 760, 400, 50); palem(c, 1500, 760, 420, -40);
    bangunTanah(c, 740, '#8a7a5c', '#5a4c36');
    // rumah Bali: gerbang tertutup + bale
    c.fillStyle = '#9a9186'; c.fillRect(150, 520, 260, 220); c.fillStyle = '#6b4426'; c.fillRect(200, 560, 160, 180); c.strokeStyle = OL; c.lineWidth = 3; c.strokeRect(200, 560, 160, 180); c.beginPath(); c.moveTo(280, 560); c.lineTo(280, 740); c.stroke();
    c.fillStyle = '#2d2620'; c.beginPath(); c.moveTo(120, 520); c.lineTo(250, 440); c.lineTo(310, 440); c.lineTo(440, 520); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#6b4426'; c.fillRect(560, 560, 14, 200); c.fillRect(1160, 560, 14, 200); c.fillStyle = '#c9a227'; c.fillRect(540, 540, 650, 20);
    c.fillStyle = '#2d2620'; c.beginPath(); c.moveTo(520, 545); c.lineTo(640, 440); c.lineTo(1090, 440); c.lineTo(1210, 545); c.closePath(); c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#c9a56a'; c.fillRect(560, 750, 614, 16); c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(574, 560, 586, 190);
    // lampu mati
    c.fillStyle = '#555'; c.beginPath(); c.arc(870, 580, 11, 0, 7); c.fill(); c.strokeStyle = '#333'; c.lineWidth = 2; c.beginPath(); c.moveTo(870, 540); c.lineTo(870, 570); c.stroke();
    // keluarga bermeditasi
    [[640, 'pria', 'kanan'], [760, 'ibu1', 'kanan'], [880, 'putih2', 'kanan'], [1010, 'anak', 'kanan'], [1100, 'pria2', 'kiri']].forEach(([x, k, ar], i) => {
      const q = { x, y: 790, s: 2.9, arah: ar, duduk: true, sink: 1, pejam: true, nunduk: .05 + .015 * sn(t * .8 + i), arm: [P(6, -38, 15, -30), P(5, -38, 14, -31)] }; gOrang(c, q, look(k), t);
    });
    // pecalang berpatroli
    const px = lerp(1650, -160, sg(u, 1, 9)), q = { x: px, y: 870, s: 3.5, arah: 'kiri', jalan: true, arm: REST }; gOrang(c, q, look('pecalang'), t);
    c.save(); c.translate(px, 870); c.scale(-3.5, 3.5); c.fillStyle = '#fafafa'; c.fillRect(-18, -36, 14, 7); c.fillStyle = '#111'; for (let i = 0; i < 3; i++) c.fillRect(-18 + i * 5, -36, 2.5, 7); c.restore();
    // ikon Catur Brata
    const ik = [['🔥', 'Amati geni', 35.0], ['🛠️', 'Amati karya', 36.3], ['🚶', 'Amati lelungan', 37.6], ['🎶', 'Amati lelanguan', 38.9]];
    ik.forEach(([e, n, a], i) => { const k = ez(sg(t, a, a + .5)), x = 200 + i * 330; if (k <= 0) return; c.save(); c.globalAlpha = k; c.translate(x + 230, 220); c.fillStyle = 'rgba(15,10,30,.62)'; rr(c, -150, -60, 300, 120, 18); c.fill(); c.font = '50px "Noto Color Emoji","Apple Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, -90, 0); c.font = 'bold 30px ' + EMO; c.fillStyle = '#ffe9b0'; c.fillText(n, 36, -2); if (e) { c.strokeStyle = '#ff5a5a'; c.lineWidth = 6; c.beginPath(); c.arc(-90, 0, 40, 0, 7); c.moveTo(-118, -28); c.lineTo(-62, 28); c.stroke(); } c.restore(); });
  }

  /* ============ ADEGAN 5: Ngaben ============ */
  function bade(c, x, y, t, goy) {
    c.save(); c.translate(x, y + goy); c.lineJoin = 'round';
    c.strokeStyle = '#8a6a2c'; c.lineWidth = 14; c.lineCap = 'round'; [-170, -60, 60, 170].forEach(px => { c.beginPath(); c.moveTo(px, 0); c.lineTo(px, -40); c.stroke(); }); c.beginPath(); c.moveTo(-220, -2); c.lineTo(220, -2); c.stroke();
    c.fillStyle = '#b71c1c'; c.fillRect(-190, -150, 380, 110); c.lineWidth = 3; c.strokeStyle = OL; c.strokeRect(-190, -150, 380, 110); c.fillStyle = '#f2c230'; c.fillRect(-190, -150, 380, 12); c.fillRect(-190, -52, 380, 12);
    [-120, -40, 40, 120].forEach(px => { c.fillStyle = '#f2c230'; c.beginPath(); c.arc(px, -96, 22, 0, 7); c.fill(); c.stroke(); });
    for (let i = 0; i < 7; i++) { const w = 330 - i * 42, yy = -150 - i * 54; c.fillStyle = i % 2 ? '#fafafa' : '#e8b93a'; c.beginPath(); c.moveTo(-w / 2 - 14, yy); c.lineTo(-w / 2 + 14, yy - 48); c.lineTo(w / 2 - 14, yy - 48); c.lineTo(w / 2 + 14, yy); c.closePath(); c.fill(); c.lineWidth = 2.6; c.strokeStyle = OL; c.stroke(); c.fillStyle = '#c62828'; c.fillRect(-w / 2 - 14, yy - 6, w + 28, 7); }
    c.fillStyle = '#f2c230'; c.beginPath(); c.moveTo(-10, -150 - 7 * 54); c.lineTo(0, -150 - 7 * 54 - 50); c.lineTo(10, -150 - 7 * 54); c.fill(); c.stroke();
    c.strokeStyle = '#fafafa'; c.lineWidth = 6; for (let i = 0; i < 2; i++) { c.beginPath(); c.moveTo(-190 + i * 380, -150); c.quadraticCurveTo(-190 + i * 380 + (i ? 30 : -30) + sn(t * 3 + i) * 6, -80, -190 + i * 380 + (i ? 50 : -50), 20); c.stroke(); }
    c.restore();
  }
  function lembu(c, x, y, t, api) {
    c.save(); c.translate(x, y); c.lineJoin = c.lineCap = 'round';
    c.fillStyle = '#9b7330'; c.fillRect(-190, -14, 380, 14); c.strokeStyle = OL; c.lineWidth = 3; c.strokeRect(-190, -14, 380, 14);
    c.fillStyle = '#1c1c22'; [-110, -70, 70, 110].forEach(lx => c.fillRect(lx - 11, -90, 22, 78));
    c.beginPath(); c.ellipse(0, -140, 150, 78, 0, 0, 7); c.fill(); c.lineWidth = 3.4; c.stroke();
    c.beginPath(); c.ellipse(170, -178, 55, 46, -.2, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#fafafa'; c.beginPath(); c.moveTo(190, -212); c.quadraticCurveTo(230, -250, 205, -270); c.quadraticCurveTo(206, -240, 180, -214); c.fill(); c.lineWidth = 2; c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(190, -184, 6, 0, 7); c.fill(); c.fillStyle = '#000'; c.beginPath(); c.arc(191, -184, 3, 0, 7); c.fill();
    c.fillStyle = '#c62828'; c.fillRect(-90, -214, 180, 60); c.lineWidth = 3; c.strokeStyle = OL; c.strokeRect(-90, -214, 180, 60); c.fillStyle = '#f2c230'; c.fillRect(-90, -214, 180, 10); c.fillRect(-90, -164, 180, 10); c.beginPath(); c.arc(0, -184, 14, 0, 7); c.fill(); c.stroke();
    c.restore(); if (api > 0) { glow(c, x, y - 200, 340 * api, 'rgba(255,120,30,' + .45 * api + ')'); [-110, -50, 10, 70, 120].forEach((dx, i) => flame(c, x + dx, y - 160 - i % 2 * 20, 70 * api, (180 + 60 * sn(i)) * api, t, i)); flame(c, x, y - 190, 130 * api, 330 * api, t, 9); asap(c, x, y - 300 * api, t, 12, 22, '#5a5a5a', 380); }
  }
  function adegan5(c, u, t) {
    const proc = u < 5;
    c.fillStyle = lin(c, 0, 700, '#7fc4f2', '#fff0c8'); c.fillRect(0, 0, W, 760); glow(c, 1300, 140, 300, 'rgba(255,235,160,.7)');
    gunung(c, '#9fb7cf', 580, 280, 2); gunung(c, '#6f9a78', 650, 120, 6); palem(c, 80, 740, 380, 40); palem(c, 1520, 740, 400, -30);
    bangunTanah(c, 740, '#c9b58a', '#8d7a54');
    if (proc) {
      const bx = lerp(400, 1000, ez(sg(u, 0, 5))), goy = sn(u * 7) * -6;
      bade(c, bx, 780, t, goy);
      [-190, -120, 120, 190].forEach((dx, i) => gOrang(c, { x: bx + dx, y: 810, s: 2.5, arah: 'kanan', jalan: true, arm: [P(8, -56, 8, -72), P(8, -57, 6, -72)] }, look(i % 2 ? 'putih' : 'pria2'), t + i * .3));
      [[-420, 'putih2'], [-350, 'putih'], [-480, 'putih2'], [330, 'putih'], [400, 'putih2'], [470, 'putih']].forEach(([dx, k], i) => gOrang(c, { x: bx + dx, y: 840, s: 3.0, arah: 'kanan', jalan: true, arm: REST }, look(k), t + i * .5));
    } else {
      const a = ez(sg(u, 5, 7.5)), ly = 800;
      lembu(c, 800, ly, t, a);
      // pedanda menaburkan tirta, keluarga mendoakan
      const pq = { x: 430, y: 830, s: 3.1, arah: 'kanan', arm: [P(12, -52, 20 + sn(u * 5) * 3, -58 + sn(u * 5) * 4), P(10, -40, 16, -46)], bicara: u > 5.6 && u < 9, pejam: false };
      gOrang(c, pq, look('pedanda'), t, { hand: c2 => { c2.save(); c2.translate(pq.arm[0].hx, pq.arm[0].hy - 4); c2.fillStyle = '#e8c547'; c2.beginPath(); c2.moveTo(-4, 4); c2.lineTo(4, 4); c2.lineTo(3, -3); c2.lineTo(-3, -3); c2.closePath(); c2.fill(); c2.lineWidth = 1.4; c2.strokeStyle = OL; c2.stroke(); c2.restore(); } });
      for (let i = 0; i < 10; i++) { const p = ((u - 5.5) * 1.1 + i * .1) % 1; if (u > 5.5) { c.fillStyle = 'rgba(160,215,255,' + (1 - p) + ')'; c.beginPath(); c.ellipse(lerp(500, 740, p), 740 - sn(p * PI) * 60 + p * 60, 3, 4.5, 0, 0, 7); c.fill(); } }
      [[1130, 'putih2', 'kiri'], [1230, 'putih', 'kiri'], [1330, 'putih2', 'kiri'], [1420, 'anak', 'kiri']].forEach(([x, k, ar], i) => {
        const q = { x, y: 830, s: 3.0, arah: ar, arm: mixA(REST, DADA, ez(sg(u, 4, 6))), nunduk: .1 * ez(sg(u, 4, 6)), pejam: u > 6, duduk: false }; gOrang(c, q, look(k), t + i);
      });
      [1180, 1290].forEach(x => { });
    }
  }

  /* ============ ADEGAN 6: Galungan dan salam ============ */
  function banten(c2, s) {
    c2.save(); c2.translate(0, -96); c2.fillStyle = '#d9b44a'; c2.beginPath(); c2.ellipse(0, 4, 18, 6, 0, 0, 7); c2.fill(); c2.lineWidth = 1.8; c2.strokeStyle = OL; c2.stroke();
    [[0, -14, 11, '#e53935'], [-9, -6, 8, '#ff9800'], [9, -6, 8, '#fdd835'], [0, -28, 8, '#43a047'], [-5, -22, 6, '#e91e63'], [5, -22, 6, '#fff']].forEach(([x, y, r, col]) => { c2.fillStyle = col; c2.beginPath(); c2.arc(x, y, r, 0, 7); c2.fill(); c2.stroke(); });
    c2.strokeStyle = '#f2e6a0'; c2.lineWidth = 2; c2.beginPath(); c2.moveTo(0, -36); c2.lineTo(0, -52); c2.stroke(); c2.restore();
  }
  function adegan6(c, u, t) {
    c.fillStyle = lin(c, 0, 700, '#68b9f0', '#fff6d0'); c.fillRect(0, 0, W, 760); glow(c, 800, 120, 380, 'rgba(255,240,170,.6)');
    gunung(c, '#9fb7cf', 560, 260, 2); gunung(c, '#6f9a78', 640, 130, 5); candi(c, 1200, 740, true); candi(c, 1460, 740, false);
    bangunTanah(c, 740, '#c9b58a', '#8d7a54');
    [150, 480, 810, 1140, 1470].forEach((x, i) => penjor(c, x, 740, 640, t, 120 - (i % 2) * 20));
    const f = sg(u, 0, 4.5), gy = 830;
    [[-500, 'ibu1', 1], [-340, 'ibu2', 1], [-190, 'ibu3', 1], [-30, 'pria', 0], [120, 'anak', 0]].forEach(([dx, k, bt], i) => {
      const x = lerp(dx, 450 + (dx + 500) * .58, ez(f)), q = { x, y: gy, s: 3.1, arah: 'kanan', jalan: f < 1, arm: bt ? ANGKAT : REST };
      if (f >= 1) { if (bt) { q.arm = ANGKAT; } }
      if (u > 4.6 && !bt) { q.arm = mixA(REST, DADA, ez(sg(u, 4.6, 5.4))); q.arah = i === 3 ? 'kanan' : 'kiri'; q.arah = i === 3 ? 'kanan' : 'kanan'; }
      gOrang(c, q, look(k), t + i * .4, { front: c2 => { if (bt) banten(c2); } });
    });
    // salam Om Swastyastu antar dua orang
    const sa = ez(sg(u, 4.8, 5.8));
    const q1 = { x: 1010, y: gy, s: 3.2, arah: 'kanan', arm: mixA(REST, DADA, sa), bicara: u > 5 && u < 7 }, q2 = { x: 1150, y: gy, s: 3.2, arah: 'kiri', arm: mixA(REST, DADA, sa), bicara: u > 5.6 && u < 7.4 };
    gOrang(c, q1, look('ibu2'), t); gOrang(c, q2, look('putih'), t);
    if (u > 5.2 && u < 7.6) { c.save(); c.globalAlpha = Math.min(1, (u - 5.2) / .3, (7.6 - u) / .4); c.font = 'bold 34px ' + EMO; const tx = 'Om Swastyastu', w = c.measureText(tx).width + 36, x = 1080, y = 520; c.fillStyle = '#fff'; rr(c, x - w / 2, y - 25, w, 50, 20); c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke(); c.fillStyle = OL; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(tx, x, y + 1); c.restore(); }
    // penutup: Om Santi
    const fin = ez(sg(u, 6.3, 8)); if (fin > 0) { glow(c, 800, 400, 700 * fin, 'rgba(255,230,150,' + .35 * fin + ')'); c.save(); c.globalAlpha = fin; c.fillStyle = '#c9a227'; c.font = 'bold 150px serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 5; c.strokeStyle = 'rgba(60,30,0,.65)'; c.strokeText('ॐ', 800, 250); c.fillText('ॐ', 800, 250); c.restore(); }
  }

  const ADG = [adegan1, adegan2, adegan3, adegan4, adegan5, adegan6];
  /* pencahayaan sinematik per adegan: sinar, kabut, warna, butiran halus */
  function suasana(c, i, u, t) {
    if (i === 0) { sinarMatahari(c, 1250, -40, t, 1, '255,240,190'); kabut(c, 600, t, .22); }
    else if (i === 1) { sinarMatahari(c, 400, -40, t, 1.1, '255,200,120'); kabut(c, 640, t, .16); }
    else if (i === 2) { c.fillStyle = 'rgba(10,6,40,.18)'; c.fillRect(0, 0, W, H); }
    else if (i === 3) { kabut(c, 700, t, .3 * (1 - sg(u, 0, 7)) + .1); }
    else if (i === 4) { sinarMatahari(c, 1300, -40, t, .8, '255,235,170'); kabut(c, 640, t, .18); }
    else { sinarMatahari(c, 800, -60, t, 1.2, '255,235,170'); kabut(c, 640, t, .14); }
    /* gradasi hangat pada bagian bawah (kedalaman) */
    const g = c.createLinearGradient(0, H * .62, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(25,12,0,.22)'); c.fillStyle = g; c.fillRect(0, H * .62, W, H * .38);
    /* butiran film halus */
    c.save(); c.globalAlpha = .05; for (let k = 0; k < 70; k++) { c.fillStyle = k % 2 ? '#fff' : '#000'; c.fillRect(rnd(k + (t * 30 | 0) * 7) * W, rnd(k + 300 + (t * 30 | 0) * 3) * H, 2, 2); } c.restore();
  }
  function gambar(c, t, w) {
    const sc = w / W; c.setTransform(sc, 0, 0, sc, 0, 0); c.lineJoin = c.lineCap = 'round'; c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    let i = 0; SC.forEach((s, k) => { if (t >= s.a) i = k; }); const s = SC[i], u = t - s.a;
    c.save(); const z = 1 + .03 * u / (s.b - s.a); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-W / 2, -H / 2);
    c.beginPath(); c.rect(0, 0, W, H); c.clip(); ADG[i](c, u, t); suasana(c, i, u, t); c.restore();
    const vg = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,8,0,.32)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
    const f = Math.max(1 - sg(u, 0, .6), sg(u, s.b - s.a - .5, s.b - s.a)); if (f > 0 && !(i === 5 && u > 8.5)) { c.fillStyle = 'rgba(0,0,0,' + f + ')'; c.fillRect(0, 0, W, H); }
    const fe = sg(t, DUR - .6, DUR); if (fe > 0) { c.fillStyle = 'rgba(0,0,0,' + fe + ')'; c.fillRect(0, 0, W, H); }
  }

  /* ---------- suara ---------- */
  function Suara() {
    let ac = null, master = null, rev = null, base = 0, ada = true;
    function init() {
      const AC = root.AudioContext || root.webkitAudioContext; if (!AC) { ada = false; return; }
      ac = new AC(); master = ac.createGain(); master.gain.value = 1; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
      const len = ac.sampleRate * 2, buf = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.8); }
      rev = ac.createConvolver(); rev.buffer = buf; const rg = ac.createGain(); rg.gain.value = .3; rev.connect(rg); rg.connect(master); base = ac.currentTime + .15;
    }
    const out = (n, wet) => { n.connect(master); if (wet) { const g = ac.createGain(); g.gain.value = wet; n.connect(g); g.connect(rev); } };
    const SL = k => 293.66 * Math.pow(2, k / 5);              // tangga nada mirip slendro (5 nada per oktaf)
    function logam(f, t0, d, v) {
      [-1, 1].forEach(sd => { [[1, 1], [2.02, .5], [3.1, .28], [4.6, .14]].forEach(([r, a], j) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * r * (1 + sd * .006); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v * a, t0 + .005); g.gain.exponentialRampToValueAtTime(.0005, t0 + d / (1 + j * .5)); o.connect(g); o.start(t0); o.stop(t0 + d + .1); out(g, .25); }); });
    }
    function gongB(t0, f, v) { [[1, 1, 6], [1.5, .5, 4], [2.1, .4, 3], [2.9, .25, 2]].forEach(([r, a, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f * r; g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(v * a, t0 + .02); g.gain.exponentialRampToValueAtTime(.0005, t0 + d); o.connect(g); o.start(t0); o.stop(t0 + d + .1); out(g, .4); }); }
    function kendang(t0, v, tinggi) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(tinggi ? 240 : 150, t0); o.frequency.exponentialRampToValueAtTime(tinggi ? 120 : 62, t0 + .12); g.gain.setValueAtTime(v, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + .22); o.connect(g); o.start(t0); o.stop(t0 + .3); out(g, .15); noise(t0, .05, v * .7, 1800); }
    function noise(t0, d, v, hp) { const len = Math.max(1, ac.sampleRate * d | 0), buf = ac.createBuffer(1, len, ac.sampleRate), x = buf.getChannelData(0); for (let i = 0; i < len; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / len); const s = ac.createBufferSource(); s.buffer = buf; const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = ac.createGain(); g.gain.value = v; s.connect(f); f.connect(g); out(g, .1); s.start(t0); }
    function genta(t0, n) { for (let k = 0; k < n; k++) { const tt = t0 + k * .17; [[1, 1], [2.7, .6], [5.4, .3]].forEach(([r, a]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = 1760 * r; g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(.09 * a, tt + .004); g.gain.exponentialRampToValueAtTime(.0004, tt + .9); o.connect(g); o.start(tt); o.stop(tt + 1); out(g, .35); }); } }
    function seruling(t0, notes, v) { let tt = t0; notes.forEach(([k, d]) => { const f = SL(k) * 2, o = ac.createOscillator(), lf = ac.createOscillator(), lg = ac.createGain(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; lf.frequency.value = 5; lg.gain.value = 6; lf.connect(lg); lg.connect(o.detune); lf.start(tt); lf.stop(tt + d + .3); g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(v, tt + .25); g.gain.linearRampToValueAtTime(v * .7, tt + d); g.gain.linearRampToValueAtTime(0, tt + d + .3); o.connect(g); o.start(tt); o.stop(tt + d + .4); out(g, .6); noise(tt, d * .5, v * .06, 3000); tt += d; }); }
    function jangkrik(t0, d, v) { for (let k = 0; k < d * 3; k++) { const tt = t0 + k * .33 + (k % 3) * .04; const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = 4300 + (k % 4) * 90; g.gain.setValueAtTime(0, tt); for (let j = 0; j < 4; j++) { g.gain.linearRampToValueAtTime(v, tt + j * .05 + .02); g.gain.linearRampToValueAtTime(0, tt + j * .05 + .045); } o.connect(g); o.start(tt); o.stop(tt + .3); out(g, .05); } }
    function api(t0, d, v) { for (let k = 0; k < d * 9; k++) noise(t0 + k * .11 + Math.random() * .08, .03 + Math.random() * .05, v * Math.random(), 1500 + Math.random() * 3000); }
    function jadwal() {
      if (!ada) return; const b = base;
      // 1: pura, gamelan pelan dan genta
      genta(b + 2.7, 14); genta(b + 8.6, 6); gongB(b + .2, 65, .5); gongB(b + 6, 65, .35);
      [0, 2, 4, 2, 3, 1, 2, 0].forEach((k, i) => logam(SL(k), b + 1 + i * 1.3, 2.4, .1));
      // 2: gamelan dan Pendet
      for (let i = 0; i < 72; i++) { const tt = b + 12 + i * .125, pat = [0, 2, 4, 2, 3, 2, 1, 2]; logam(SL(pat[i % 8] + 5), tt, .6, .06); logam(SL(pat[(i + 3) % 8] + 5), tt + .0625, .6, .045); if (i % 4 === 0) logam(SL(pat[(i / 4 | 0) % 8]), tt, 1.2, .09); if (i % 8 === 0) kendang(tt, .22, 0); if (i % 8 === 4) kendang(tt, .18, 1); }
      [12, 15, 18, 21].forEach(x => gongB(b + x - .05, 65, .55));
      // 3: baleganjur ogoh-ogoh
      for (let i = 0; i < 40; i++) { const tt = b + 21 + i * .25; kendang(tt, i % 2 ? .16 : .26, i % 4 === 3); if (i % 2 === 0) noise(tt + .125, .06, .22, 5000); if (i % 8 === 0) gongB(tt, 62, .4); if (i % 2) logam(SL([4, 3, 4, 2][(i >> 1) % 4] + 5), tt, .5, .06); }
      // 4: Nyepi sunyi
      jangkrik(b + 31, 9, .012); gongB(b + 31, 60, .22); seruling(b + 32.5, [[2, 2.2], [3, 1.6], [4, 2.4], [2, 2.6]], .028);
      // 5: Ngaben
      for (let i = 0; i < 20; i++) { const tt = b + 40 + i * .5; kendang(tt, .22, i % 4 === 2); if (i % 2) noise(tt, .05, .16, 5000); if (i % 8 === 0) gongB(tt, 62, .45); } [0, 3, 6, 9, 11].forEach(x => logam(SL(x % 5), b + 41 + x * .9, 2.2, .07));
      api(b + 45.2, 6, .24); api(b + 46.5, 4.2, .26);
      // 6: Galungan
      for (let i = 0; i < 40; i++) { const tt = b + 51 + i * .125, pat = [4, 2, 3, 1, 2, 4, 3, 2]; logam(SL(pat[i % 8] + 5), tt, .5, .06); logam(SL(pat[(i + 3) % 8] + 5), tt + .0625, .5, .045); if (i % 8 === 0) kendang(tt, .2, 0); }
      gongB(b + 51, 65, .5); gongB(b + 56.5, 65, .55); gongB(b + 58.6, 58, .5);
    }
    return {
      mulai() { if (!ac) init(); if (!ada) return; if (ac.state === 'suspended') ac.resume(); jadwal(); },
      senyap(x) { if (master) master.gain.setTargetAtTime(x ? 0 : 1, ac.currentTime, .05); if (x && root.speechSynthesis) root.speechSynthesis.cancel(); },
      henti() { try { if (master) master.gain.setTargetAtTime(0, ac.currentTime, .05); const a = ac; setTimeout(() => { try { a && a.close(); } catch (e) { } }, 400); } catch (e) { } ac = null; master = null; if (root.speechSynthesis) root.speechSynthesis.cancel(); },
      ada: () => ada, state: () => ac ? ac.state : 'none'
    };
  }

  const CSS = `
.ph-ov{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;font-family:"Baloo 2","Trebuchet MS",system-ui,sans-serif;color:#fff;-webkit-user-select:none;user-select:none}
.ph-ov canvas{display:block;width:min(100vw,calc(100vh*16/9));height:min(100vh,calc(100vw*9/16));background:#000}
.ph-ov *{box-sizing:border-box}
.ph-cap{position:absolute;left:0;right:0;bottom:3.2vh;display:flex;justify-content:center;pointer-events:none;padding:0 4vw}
.ph-cap div{max-width:min(92vw,calc(100vh*16/9*.86));background:rgba(20,10,4,.74);border:2px solid rgba(255,225,150,.35);border-radius:14px;padding:.45em .9em;font-size:clamp(15px,2.5vmax,40px);line-height:1.25;text-align:center;text-wrap:balance;font-weight:700;color:#fff8e6;text-shadow:0 2px 4px rgba(0,0,0,.6)}
.ph-cap div:empty{display:none}
.ph-chip{position:absolute;left:2vw;top:2vh;background:rgba(20,10,4,.74);border:2px solid rgba(255,225,150,.35);border-radius:999px;padding:.2em .9em;font-size:clamp(14px,1.9vmax,30px);font-weight:700;color:#ffe9b0}
.ph-bar{position:absolute;right:2vw;top:2vh;display:flex;gap:.6vw}
.ph-bar button{font:inherit;font-weight:700;font-size:clamp(14px,1.8vmax,28px);min-width:2.4em;height:2.2em;border-radius:999px;border:2px solid rgba(255,225,150,.45);background:rgba(20,10,4,.74);color:#fff8e6;cursor:pointer;padding:0 .8em}
.ph-prog{position:absolute;left:0;right:0;bottom:0;height:.7vh;background:rgba(255,255,255,.15)}
.ph-prog i{display:block;height:100%;width:0;background:#ffd96b}
.ph-tap{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(20,10,4,.88);border:3px solid #ffd96b;border-radius:18px;padding:.6em 1.2em;font-size:clamp(18px,3vmax,44px);font-weight:700;color:#ffe9b0;cursor:pointer;display:none;text-align:center}
.ph-end{position:absolute;inset:0;background:rgba(10,5,0,.82);display:none;align-items:center;justify-content:center;flex-direction:column;gap:2vh;text-align:center;padding:4vw}
.ph-end h2{margin:0;font-size:clamp(24px,4.2vmax,64px);color:#ffe9b0}
.ph-end p{margin:0;font-size:clamp(15px,2vmax,30px);color:#f1dfc0}
.ph-end .r{display:flex;gap:1.4vw;flex-wrap:wrap;justify-content:center}
.ph-end button{font:inherit;font-weight:700;font-size:clamp(16px,2.2vmax,34px);padding:.5em 1.3em;border-radius:999px;border:0;cursor:pointer;background:#ffd96b;color:#3a2410}
.ph-end button.s{background:rgba(255,255,255,.14);color:#fff8e6;border:2px solid rgba(255,225,150,.45)}
`;
  let cssOK = false;
  function pasangCss() { if (cssOK) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOK = true; }

  function mulai(opt) {
    opt = opt || {}; pasangCss();
    const host = opt.host || document.body, ov = document.createElement('div'); ov.className = 'ph-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Animasi ibadah dan upacara Hindu');
    ov.innerHTML = '<canvas></canvas><div class="ph-chip"></div><div class="ph-bar"><button data-a="suara" title="Suara (M)">🔊</button><button data-a="layar" title="Layar penuh">⛶</button><button data-a="keluar" title="Keluar (Esc)">✕ Keluar</button></div><div class="ph-cap"><div></div></div><div class="ph-prog"><i></i></div><div class="ph-tap">🔊 Ketuk layar untuk menyalakan suara</div><div class="ph-end"><h2>Om Santi, Santi, Santi, Om</h2><p>Semoga damai di hati, di dunia, dan di alam semesta.</p><div class="r"><button data-a="ulang">↻ Putar lagi</button><button class="s" data-a="keluar">Keluar</button></div></div>';
    host.appendChild(ov);
    const cv = ov.querySelector('canvas'), ctx = cv.getContext('2d'), chip = ov.querySelector('.ph-chip'), cap = ov.querySelector('.ph-cap div'), prog = ov.querySelector('.ph-prog i'), end = ov.querySelector('.ph-end'), bS = ov.querySelector('[data-a=suara]'), tapEl = ov.querySelector('.ph-tap');
    let on = opt.suara !== false, hidup = true, t0 = 0, raf = 0, selesai = false, tsel = null, fired = {}, suara = null, ujiT = null, cekS = 0;
    try { if (localStorage.getItem('ph_suara') === '0') on = false; } catch (e) { }
    function ukur() { const r = cv.getBoundingClientRect(), d = Math.min(root.devicePixelRatio || 1, 2), w = Math.max(320, Math.min(1920, Math.round(r.width * d))); if (cv.width !== w) { cv.width = w; cv.height = Math.round(w * 9 / 16); } }
    function layar() { try { if (document.fullscreenElement) { document.exitFullscreen(); return; } const f = ov.requestFullscreen || ov.webkitRequestFullscreen; if (f) { const p = f.call(ov); p && p.catch && p.catch(() => { }); } } catch (e) { } }
    function bukaTTS() { try { const ss = root.speechSynthesis; if (!ss) return; ss.getVoices(); ss.resume(); const u = new SpeechSynthesisUtterance(' '); u.volume = 0; ss.speak(u); } catch (e) { } }
    function tts(a) { if (!on || !root.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(a[1]); u.lang = 'id-ID'; u.pitch = a[2]; u.rate = a[3]; const v = (root.speechSynthesis.getVoices() || []).filter(x => /^id/i.test(x.lang)); if (v.length) u.voice = v[0]; root.speechSynthesis.speak(u); } catch (e) { } }
    function mulaiSuara() { try { suara = suara || Suara(); suara.mulai(); suara.senyap(!on); } catch (e) { } }
    function setSuara(b) { on = b; bS.textContent = b ? '🔊' : '🔇'; try { localStorage.setItem('ph_suara', b ? '1' : '0'); } catch (e) { } if (suara) suara.senyap(!b); }
    const waktu = () => ujiT != null ? ujiT : (performance.now() - t0) / 1000;
    function bingkai() {
      if (!hidup) return; ukur(); const t = Math.min(DUR, waktu()); gambar(ctx, t, cv.width);
      TTS.forEach((a, i) => { if (!fired[i] && t >= a[0] && ujiT == null) { fired[i] = 1; tts(a); } });
      let nm = SC[0].nama; SC.forEach(s => { if (t >= s.a) nm = s.nama; }); if (chip.textContent !== nm) chip.textContent = nm;
      let h = ''; for (const c of CAP) if (t >= c[0] && t < c[1]) h = c[2]; if (h !== tsel) { cap.textContent = h; tsel = h; }
      if (suara && on && ujiT == null) { const ok = suara.state() === 'running'; if (!ok && t > .6 && !cekS) cekS = performance.now(); if (ok) { cekS = 0; tapEl.style.display = 'none'; } else if (cekS && performance.now() - cekS > 700) tapEl.style.display = 'block'; }
      prog.style.width = (t / DUR * 100) + '%';
      if (t >= DUR && !selesai && ujiT == null) { selesai = true; end.style.display = 'flex'; opt.onSelesai && opt.onSelesai(); }
      raf = requestAnimationFrame(bingkai);
    }
    function ulang() { selesai = false; end.style.display = 'none'; fired = {}; tsel = null; if (suara) { suara.henti(); suara = null; } t0 = performance.now(); if (on) { bukaTTS(); mulaiSuara(); } }
    function berhenti(tombol) { if (!hidup) return; hidup = false; cancelAnimationFrame(raf); if (suara) suara.henti(); if (root.speechSynthesis) root.speechSynthesis.cancel(); try { if (document.fullscreenElement === ov) document.exitFullscreen(); } catch (e) { } ov.remove(); document.removeEventListener('keydown', kb); root.removeEventListener('resize', ukur); if (tombol) opt.onKeluar && opt.onKeluar(); }
    function kb(e) { if (e.key === 'Escape') berhenti(true); else if (e.key === 'm' || e.key === 'M') setSuara(!on); }
    ov.addEventListener('click', e => { if (tapEl.style.display === 'block') { tapEl.style.display = 'none'; cekS = 0; if (!selesai) ulang(); return; } const a = e.target.closest && e.target.closest('[data-a]'); if (!a) return; const k = a.getAttribute('data-a'); if (k === 'keluar') berhenti(true); else if (k === 'suara') { setSuara(!on); if (on && !suara) { bukaTTS(); mulaiSuara(); } } else if (k === 'layar') layar(); else if (k === 'ulang') ulang(); });
    document.addEventListener('keydown', kb); root.addEventListener('resize', ukur);
    setSuara(on);
    if (opt.layarPenuh !== false && !opt.uji) layar();
    ujiT = opt.uji ? (opt.mulaiDi || 0) : null; t0 = performance.now();
    if (!opt.uji && on) { bukaTTS(); mulaiSuara(); }
    raf = requestAnimationFrame(bingkai);
    return { berhenti: () => berhenti(false), waktu, ke(x) { ujiT = x; }, ov, hidup: () => hidup };
  }

  root.PPHindu = { mulai, gambar, DURASI: DUR, ADEGAN: SC };
})(typeof window !== 'undefined' ? window : this);
