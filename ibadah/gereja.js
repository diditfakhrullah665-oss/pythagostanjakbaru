/* PPGereja - animasi ibadah gereja otomatis, layar penuh, 60 detik.
   Butuh PPOrang (orang.js). Cara pakai:
     const g = PPGereja.mulai({ onSelesai(){}, onKeluar(){} });   // panggil dari klik tombol "Masuk Gereja"
     g.berhenti();
   Isi: jemaat datang, nyanyian pujian (organ + paduan suara), doa (kepala tunduk, tangan dilipat,
   tanda salib bagi jemaat Katolik), khotbah pendeta, baptisan, percakapan jemaat, salam damai. */
(function (root) {
  'use strict';
  const W = 1600, H = 900, DUR = 60, PI = Math.PI, sn = Math.sin, cs = Math.cos;
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ez = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
  const sg = (t, a, b) => cl((t - a) / (b - a));
  const lerp = (a, b, k) => a + (b - a) * k;
  const OL = '#2b1a12';
  const EMO = '"Baloo 2","Trebuchet MS",sans-serif';

  const T = { datang: 0, lagu: 5.5, doa: 18.5, khotbah: 39, baptis: 46, damai: 55 };
  const ADEGAN = [[0, 'Jemaat tiba'], [T.lagu, 'Nyanyian pujian'], [T.doa, 'Doa'], [T.khotbah, 'Khotbah'], [T.baptis, 'Baptisan'], [T.damai, 'Salam damai']];
  const BEAT = .54;
  const LIRIK = ['Haleluya, puji Bapa di sorga', 'Kasih-Mu besar, tak pernah berakhir', 'Kami datang dengan hati yang tulus', 'Terpujilah nama-Mu selamanya. Amin'];
  const LINE = BEAT * 6;
  const CAP = [
    [.3, 5.2, 'Minggu pagi. Lonceng gereja berbunyi, jemaat berdatangan memakai pakaian ibadah.'],
    [18.8, 20.3, 'Marilah kita berdoa.'],
    [20.5, 26, 'Bapa kami yang di sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di bumi seperti di sorga.'],
    [26.2, 33, 'Berilah kami pada hari ini makanan kami yang secukupnya, dan ampunilah kesalahan kami, seperti kami pun mengampuni orang yang bersalah kepada kami;'],
    [33.2, 38.8, 'dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari pada yang jahat. Amin.'],
    [39.4, 43.5, 'Saudara-saudara yang dikasihi Tuhan, kasihilah sesamamu manusia seperti dirimu sendiri.'],
    [43.6, 45.8, 'Tuhan Yesus mengasihi kita semua.'],
    [48.2, 53.6, 'Aku membaptis engkau dalam nama Bapa, dan Anak, dan Roh Kudus. Amin.'],
    [55.4, 59.6, 'Damai sejahtera bagi kita semua. Tuhan memberkati.']
  ];
  const TTS = [
    [18.8, 'Marilah kita berdoa.', .72, 1],
    [20.4, 'Bapa kami yang di sorga, dikuduskanlah nama-Mu, datanglah kerajaan-Mu, jadilah kehendak-Mu di bumi seperti di sorga.', .72, 1.2],
    [26.1, 'Berilah kami pada hari ini makanan kami yang secukupnya, dan ampunilah kesalahan kami, seperti kami pun mengampuni orang yang bersalah kepada kami.', .72, 1.25],
    [33.1, 'Dan janganlah membawa kami ke dalam pencobaan, tetapi lepaskanlah kami dari pada yang jahat. Amin.', .72, 1.2],
    [39.4, 'Saudara-saudara yang dikasihi Tuhan, kasihilah sesamamu manusia seperti dirimu sendiri. Tuhan Yesus mengasihi kita semua.', .78, 1.05],
    [48.2, 'Aku membaptis engkau dalam nama Bapa, dan Anak, dan Roh Kudus. Amin.', .72, .95],
    [55.4, 'Damai sejahtera bagi kita semua. Tuhan memberkati.', .78, 1]
  ];
  const BUB = [
    [1.0, 3.0, 'b1', 'Selamat pagi, Bu!'], [2.9, 5.0, 'b2', 'Selamat pagi, Pak. Damai sejahtera!', 64],
    [3.6, 5.4, 'f2', 'Hari ini ada baptisan, ya?'], [4.6, 5.5, 'f1', 'Iya, Pak. Puji Tuhan!', 64],
    [43.9, 45.6, 'f1', 'Amin!'], [44.2, 45.6, 'b3', 'Amin!', 64],
    [48.4, 51.2, 'f3', 'Anak yang manis, ya.'], [50.0, 52.6, 'b3', 'Puji Tuhan.', 64],
    [56.5, 58.8, 'f1', 'Damai sejahtera!'], [56.7, 59.0, 'f2', 'Tuhan memberkati.', 62],
    [57.0, 59.2, 'b1', 'Damai sejahtera!'], [57.2, 59.4, 'b2', 'Tuhan memberkati.', 62],
    [57.6, 59.6, 'b3', 'Sampai Minggu depan!'], [57.8, 59.6, 'b4', 'Sampai Minggu depan!', 62]
  ];

  const CH = () => root.PPOrang.CHARS;
  const LOOK = {
    maria: () => CH().ag_katolik.o,
    jas: { skin: '#e8b58a', hair: '#3b2416', hs: 'short', kos: 'kristen', top: '#f5f5f5', bottom: '#37474f' },
    koko: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', top: '#1e88e5', bottom: '#263238' },
    ibuP: { skin: '#e0a877', hair: '#2a1a12', hs: 'bun', top: '#c2185b', bottom: '#c2185b', skirt: true },
    ibuB: { skin: '#f1c9a0', hair: '#1b1b1b', hs: 'ponytail', top: '#1565c0', bottom: '#1565c0', skirt: true },
    nenek: { skin: '#e8b58a', hair: '#d4d4d4', hs: 'bun', top: '#6a1b9a', bottom: '#6a1b9a', skirt: true, glass: true },
    anak: { skin: '#e8b58a', hair: '#2a1a12', hs: 'ponytail', top: '#ffffff', bottom: '#ffffff', skirt: true, bow: '#f06292', shoe: '#ffffff' },
    remaja: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', top: '#ffffff', bottom: '#1b1b1b', tie: '#c62828' },
    pendeta: { skin: '#d9a066', hair: '#bdbdbd', hs: 'short', top: '#17171d', bottom: '#17171d', skirt: true, glass: true, shoe: '#111' }
  };
  const look = k => { const v = LOOK[k]; return typeof v === 'function' ? v() : v; };

  const ORANG = [
    { id: 'b1', k: 'koko', seat: 440, row: 'b', arr: 2.0 },
    { id: 'b2', k: 'ibuP', seat: 640, row: 'b', arr: 3.7 },
    { id: 'b3', k: 'ibuB', seat: 840, row: 'b', arr: 4.9 },
    { id: 'b4', k: 'remaja', seat: 1010, row: 'b', arr: 5.3, sc: .86 },
    { id: 'f1', k: 'maria', seat: 380, row: 'f', arr: 4.1, katolik: 1 },
    { id: 'f2', k: 'jas', seat: 590, row: 'f', arr: 3.1 },
    { id: 'f3', k: 'nenek', seat: 800, row: 'f', arr: 4.7 },
    { id: 'f4', k: 'anak', seat: 985, row: 'f', arr: 5.2, sc: .82, anak: 1 }
  ];
  ORANG.forEach((p, i) => { p.s = (p.row === 'b' ? 2.6 : 3.2) * (p.sc || 1); p.gy = p.row === 'b' ? 775 : 850; p.spd = p.row === 'b' ? 128 : 150; p.i = i; p.sit = i % 2 ? .5 : 0; });
  const BYID = {}; ORANG.forEach(p => BYID[p.id] = p);
  const PENDETA = { x: 1330, gy: 785, s: 3.0 };
  const FONT = { x: 1172, gy: 785 };
  (function () {
    [['f1', 'f2'], ['b1', 'b2'], ['b3', 'b4']].forEach(([a, b]) => { const A = BYID[a], B = BYID[b], m = (A.seat + B.seat) / 2, gap = 44 * ((A.s + B.s) / 2); A.xd = m - gap / 2; B.xd = m + gap / 2; A.hadap = 'kanan'; B.hadap = 'kiri'; });
  })();

  const P = (ex, ey, hx, hy) => ({ ex, ey, hx, hy });
  const mixP = (a, b, k) => ({ ex: lerp(a.ex, b.ex, k), ey: lerp(a.ey, b.ey, k), hx: lerp(a.hx, b.hx, k), hy: lerp(a.hy, b.hy, k) });
  const mixA = (A, B, k) => [mixP(A[0], B[0], k), mixP(A[1], B[1], k)];
  const REST = [P(1, -37, 3, -27), P(0, -37, 2, -28)];
  const BUKU = [P(7, -37, 15, -45), P(6, -38, 14, -46)];
  const LIPAT = [P(8, -37, 14, -46.5), P(7, -37.5, 13.5, -46)];
  const LUTUT = [P(6, -38, 14, -31), P(5, -38, 13, -32)];
  function poseSalib(u) {
    const K = [[14, -46.5], [9, -71], [10, -43], [3, -50], [15, -50], [14, -46.5]];
    const f = u * (K.length - 1), i = Math.min(K.length - 2, Math.floor(f)), k = ez(f - i);
    const hx = lerp(K[i][0], K[i + 1][0], k), hy = lerp(K[i][1], K[i + 1][1], k);
    return [P(hx * .5 + 2, -38 + (hy + 43) * .35, hx, hy), LIPAT[1]];
  }

  function jemaat(p, t) {
    const r = { x: p.seat, y: p.gy, s: p.s, arah: 'kanan', jalan: false, sink: 0, nunduk: 0, pejam: false, bicara: false, arm: null, buku: false, tilt: 0, vis: true };
    if (t < p.arr) { r.x = p.seat - p.spd * (p.arr - t); r.jalan = true; if (r.x < -160) r.vis = false; return r; }
    let A = REST;
    const sitT = ez(sg(t, T.khotbah + .1 + p.sit * .4, T.khotbah + 1.1 + p.sit * .4));
    if (t >= T.lagu - .4 && t < T.doa) {
      const k = ez(sg(t, T.lagu - .4, T.lagu + .2)); A = mixA(REST, BUKU, k); r.buku = k > .5; r.bicara = t > T.lagu + .1; r.tilt = sn(t * 2.1 + p.i) * .012; r.nunduk = -.04;
      if (p.id === 'b1' && t > 12 && t < 18) { A = [P(10, -60, 16, -78 + sn(t * 3) * 2), BUKU[1]]; r.buku = false; }
    }
    if (t >= T.doa && t < T.khotbah) {
      const kin = ez(sg(t, T.doa + .1, T.doa + 1.1)), kout = 1 - ez(sg(t, 38.3, 39.2)), k = kin * kout;
      A = mixA(BUKU, LIPAT, ez(sg(t, T.doa + .1, T.doa + .9)));
      if (t > 38.3) A = mixA(LIPAT, REST, ez(sg(t, 38.3, 39.1)));
      r.nunduk = .4 * k; r.pejam = k > .55; r.tilt = .015 * k;
      if (p.katolik) { const u = sg(t, 19.6, 22.4); if (u > 0 && u < 1) A = poseSalib(u); }
    }
    if (t >= T.khotbah) {
      r.sink = sitT; r.nunduk = (sn(t * 1.7 + p.i * 1.3) * .05 + .02) * sitT;
      A = mixA(REST, LUTUT, ez(sg(t, T.khotbah + .2, T.khotbah + 1.2)));
      r.alkitab = p.i % 3 === 1;
    }
    if (p.anak && t >= 45.2) {
      r.alkitab = false;
      const up = ez(sg(t, 45.2, 45.9)); r.sink = sitT * (1 - up); r.nunduk = 0;
      const w0 = 46.0, w1 = 47.9, k = sg(t, w0, w1), x1 = 1118;
      if (t < w1) { if (t >= w0) { r.jalan = true; const xx = lerp(p.seat, x1, k); r.x = xx; r.y = 850 - 65 * ez(sg(xx, 1070, 1125)); r.s = p.s * lerp(1, .78, ez(sg(xx, 1070, 1140))); } A = REST; }
      else {
        r.x = x1; r.y = 786; r.s = p.s * .78; A = REST;
        if (t < 53.3) { r.nunduk = .28 * ez(sg(t, 47.9, 48.5)); r.pejam = t > 48.5; A = LIPAT; }
        else if (t < 55) { r.nunduk = .28 * (1 - ez(sg(t, 53.3, 54))); r.pejam = t < 53.8; A = LIPAT; }
        else A = [P(12, -60, 17, -76 + sn(t * 9) * 3), REST[1]];
      }
    }
    if (t >= T.damai && !p.anak) {
      const up = ez(sg(t, T.damai + .2, T.damai + 1.0)); r.sink = sitT * (1 - up); r.nunduk = 0; r.alkitab = false;
      const w0 = T.damai + .6, w1 = T.damai + 1.6;
      if (p.xd != null) {
        const k = sg(t, w0, w1); r.x = lerp(p.seat, p.xd, ez(k)); r.jalan = t >= w0 && t < w1; r.arah = t < w0 + .3 ? 'kanan' : p.hadap;
        if (t >= w1) { A = [P(11, -42, 22, -43 + sn(t * 11) * 2), REST[1]]; r.bicara = t > 56.4 && t < 59.3; r.nunduk = .03; } else A = REST;
      } else { A = mixA(LUTUT, LIPAT, ez(sg(t, T.damai + 1, T.damai + 2))); r.nunduk = .05 * sn(t * 2); r.bicara = t > 56.5 && t < 58.5; }
    }
    r.arm = A; return r;
  }

  function pendeta(t) {
    const q = PENDETA, r = { x: q.x, y: q.gy, s: q.s, arah: 'kiri', jalan: false, nunduk: 0, pejam: false, bicara: false, arm: REST, buku: false, air: 0 };
    const BIB = [P(8, -37, 17, -46), P(8, -38, 17, -46)];
    if (t < T.lagu) {
      r.arm = t > 4.4 ? BIB : [P(14, -56, 22 + sn(t * 7) * 3, -72 + sn(t * 7) * 2), BIB[1]]; r.bicara = t > .6 && t < 4.2;
    } else if (t < T.doa) { r.arm = BUKU; r.bicara = t > T.lagu + .1; r.buku = true; r.nunduk = -.04; }
    else if (t < T.khotbah) {
      const k = ez(sg(t, T.doa + .3, T.doa + 1.3)), kout = 1 - ez(sg(t, 38.4, 39.2)), ORANS = [P(14, -54, 27, -68), P(12, -52, 24, -73)];
      r.arm = mixA(BUKU, ORANS, k); if (kout < 1) r.arm = mixA(ORANS, BIB, 1 - kout);
      r.bicara = t > 18.8 && t < 38.4; r.pejam = t > 20.3 && t < 38.5; r.nunduk = -.1 * k * kout;
    } else if (t < T.baptis) {
      const g = sn(t * 3.3), g2 = sn(t * 2.1 + 1);
      r.bicara = t < 45.8; r.nunduk = .02; r.arm = [P(13, -54 + g2 * 3, 22 + g * 2, -62 + g2 * 8), BIB[1]];
      if (t > 42.2 && t < 43.8) r.arm = [P(14, -58, 26, -78 + sn(t * 8) * 2), BIB[1]];
      if (t > 45.4) r.arm = mixA(r.arm, BIB, ez(sg(t, 45.4, 46)));
    } else if (t < T.damai) {
      const xa = 1330, xb = 1228, walkK = sg(t, 46.2, 47.6); r.nunduk = .04;
      if (walkK < 1) { r.x = lerp(xa, xb, ez(walkK)); r.jalan = walkK > 0; r.arm = BIB; }
      else {
        r.x = xb;
        if (t < 48.2) r.arm = [P(10, -40, 14, -31), BIB[1]];
        else if (t < 53.0) {
          const cyc = ((t - 48.2) % 1.6) / 1.6, k = cyc < .35 ? 0 : cyc < .55 ? ez((cyc - .35) / .2) : 1;
          r.arm = [mixP(P(10, -40, 14, -31), P(11, -52, 19, -60), k), BIB[1]]; r.air = k > .9 ? 1 : 0; r.cyc = cyc; r.bicara = true;
        } else if (t < 54) { r.arm = [mixP(P(11, -52, 19, -60), P(14, -56, 24, -74), ez(sg(t, 53, 53.8))), BIB[1]]; r.nunduk = -.05; }
        else r.arm = [P(14, -56, 24, -74), P(12, -54, 23, -76)];
      }
    } else { r.x = 1228; r.arm = [P(14, -56, 25, -76 + sn(t * 2) * 1.5), P(12, -53, 23, -73)]; r.bicara = t > 55.5 && t < 58.3; r.nunduk = -.03; }
    return r;
  }

  function buku(c, wrn) {
    c.save(); c.rotate(-.25); c.fillStyle = wrn; c.fillRect(-7, -5, 14, 10); c.lineWidth = 1.6; c.strokeStyle = OL; c.strokeRect(-7, -5, 14, 10);
    c.fillStyle = '#f2d36b'; c.fillRect(-.7, -4, 1.4, 8); c.fillRect(-3, -.7, 6, 1.4); c.restore();
  }
  function gambarOrang(c, q, o, t, extra) {
    c.save();
    if (q.tilt) { c.translate(q.x, q.y); c.rotate(q.tilt); c.translate(-q.x, -q.y); }
    const yy = q.y + (q.sink || 0) * 14 * q.s, oo = q.pejam ? Object.assign({}, o, { pejam: true }) : o;
    const st = { arah: q.arah, jalan: q.jalan, bicara: q.bicara, nunduk: q.nunduk };
    if (q.arm) { const a = q.arm; st.armS = i => a[i ? 1 : 0]; }
    if (q.buku && q.arm) st.hand = c2 => { c2.save(); c2.translate(q.arm[0].hx + 2, q.arm[0].hy - 1); buku(c2, '#1e3a8a'); c2.restore(); };
    else if (q.alkitab) st.hand = c2 => { c2.save(); c2.translate(15, -33); c2.rotate(-.5); buku(c2, '#3b2417'); c2.restore(); };
    if (extra && extra.front) st.front = extra.front;
    root.PPOrang.draw(c, q.x, yy, q.s, oo, t, st);
    c.restore();
  }
  function stola(c2) {
    c2.save(); c2.fillStyle = '#fafafa'; c2.fillRect(-4.5, -55.5, 10, 4); c2.lineWidth = 1.4; c2.strokeStyle = OL; c2.strokeRect(-4.5, -55.5, 10, 4);
    c2.fillStyle = '#6a1b9a'; c2.beginPath(); c2.moveTo(5.5, -52); c2.lineTo(10.5, -52); c2.lineTo(11, -14); c2.lineTo(5.5, -14); c2.closePath(); c2.fill(); c2.lineWidth = 1.6; c2.stroke();
    c2.strokeStyle = '#f2c230'; c2.lineWidth = 1.5; c2.beginPath(); c2.moveTo(8, -46); c2.lineTo(8, -38); c2.moveTo(5.8, -43.5); c2.lineTo(10.4, -43.5); c2.moveTo(5.6, -14); c2.lineTo(11, -14); c2.stroke(); c2.restore();
  }

  let BG = null;
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function kacaPatri(c, x, y, w, h, seed) {
    const cols = [['#2a4fa3', '#3d6fd1'], ['#b3262e', '#d6453d'], ['#e0a91e', '#f4cb4a'], ['#2f8a4f', '#4fb36f']];
    c.save(); c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, PI, 0); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = '#b9a68a'; c.fill(); c.restore();
    const m = 9; c.save(); c.beginPath(); c.moveTo(x + m, y + h - m); c.lineTo(x + m, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 - m, PI, 0); c.lineTo(x + w - m, y + h - m); c.closePath(); c.clip();
    const cw = 22, ch = 22;
    for (let yy = y; yy < y + h; yy += ch) for (let xx = x; xx < x + w; xx += cw) { const cc = cols[(Math.floor((xx - x) / cw) * 7 + Math.floor((yy - y) / ch) * 3 + seed) % 4]; const g = c.createLinearGradient(xx, yy, xx + cw, yy + ch); g.addColorStop(0, cc[1]); g.addColorStop(1, cc[0]); c.fillStyle = g; c.fillRect(xx, yy, cw, ch); }
    c.fillStyle = 'rgba(255,255,255,.9)'; const cx = x + w / 2, cy = y + h * .42; c.fillRect(cx - 5, cy - 34, 10, 68); c.fillRect(cx - 22, cy - 14, 44, 10);
    c.strokeStyle = '#2b2230'; c.lineWidth = 2.6; for (let xx = x; xx <= x + w; xx += cw) { c.beginPath(); c.moveTo(xx, y); c.lineTo(xx, y + h); c.stroke(); } for (let yy = y; yy <= y + h; yy += ch) { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + w, yy); c.stroke(); }
    c.restore();
    c.lineWidth = 5; c.strokeStyle = '#6e5d45'; c.beginPath(); c.moveTo(x + m, y + h - m); c.lineTo(x + m, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2 - m, PI, 0); c.lineTo(x + w - m, y + h - m); c.closePath(); c.stroke();
    c.fillStyle = '#a99677'; c.fillRect(x - 8, y + h - 2, w + 16, 12);
  }
  function gambarSalib(c, cx, top, bottom, ty) {
    const bw = 34, g = c.createLinearGradient(cx - bw / 2, 0, cx + bw / 2, 0); g.addColorStop(0, '#5d3716'); g.addColorStop(.5, '#8a5a2b'); g.addColorStop(1, '#5d3716');
    c.fillStyle = g; c.fillRect(cx - bw / 2, top, bw, bottom - top); c.fillRect(cx - 125, ty - bw / 2, 250, bw);
    c.lineWidth = 2.2; c.strokeStyle = OL; c.strokeRect(cx - bw / 2, top, bw, bottom - top); c.strokeRect(cx - 125, ty - bw / 2, 250, bw);
    c.fillStyle = '#e8d3a2'; rr(c, cx - 30, top + 18, 60, 22, 3); c.fill(); c.stroke(); c.fillStyle = '#4a2e1b'; c.font = 'bold 16px ' + EMO; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('INRI', cx, top + 30);
    const sk = '#d6a77e', sh = '#b98a62', hr = '#4a2f1a'; c.lineCap = c.lineJoin = 'round';
    const stroke = (pts, w, col) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = w; c.strokeStyle = col; c.stroke(); };
    const sy = ty + 8;
    stroke([[cx - 36, sy], [cx - 104, ty - 4]], 20, OL); stroke([[cx + 36, sy], [cx + 104, ty - 4]], 20, OL);
    stroke([[cx - 36, sy], [cx - 104, ty - 4]], 15, sk); stroke([[cx + 36, sy], [cx + 104, ty - 4]], 15, sk);
    c.fillStyle = '#3a2410'; [-104, 104].forEach(p => { c.beginPath(); c.arc(cx + p, ty - 4, 4, 0, 7); c.fill(); });
    stroke([[cx - 12, sy + 150], [cx - 3, sy + 250]], 22, OL); stroke([[cx + 12, sy + 150], [cx + 3, sy + 250]], 22, OL);
    stroke([[cx - 12, sy + 150], [cx - 3, sy + 250]], 17, sk); stroke([[cx + 12, sy + 150], [cx + 3, sy + 250]], 17, sh);
    c.fillStyle = '#3a2410'; c.beginPath(); c.arc(cx, sy + 252, 4, 0, 7); c.fill();
    c.beginPath(); c.moveTo(cx - 36, sy - 4); c.quadraticCurveTo(cx, sy - 12, cx + 36, sy - 4); c.quadraticCurveTo(cx + 30, sy + 70, cx + 24, sy + 130); c.lineTo(cx - 24, sy + 130); c.quadraticCurveTo(cx - 30, sy + 70, cx - 36, sy - 4); c.closePath(); c.fillStyle = sk; c.fill(); c.lineWidth = 2.4; c.strokeStyle = OL; c.stroke();
    c.strokeStyle = sh; c.lineWidth = 2; for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(cx - 20, sy + 26 + i * 14); c.quadraticCurveTo(cx - 8, sy + 31 + i * 14, cx - 2, sy + 28 + i * 14); c.moveTo(cx + 20, sy + 26 + i * 14); c.quadraticCurveTo(cx + 8, sy + 31 + i * 14, cx + 2, sy + 28 + i * 14); c.stroke(); }
    c.beginPath(); c.moveTo(cx - 26, sy + 118); c.lineTo(cx + 26, sy + 118); c.lineTo(cx + 30, sy + 176); c.quadraticCurveTo(cx + 6, sy + 186, cx - 20, sy + 178); c.lineTo(cx - 28, sy + 150); c.closePath(); c.fillStyle = '#f2efe6'; c.fill(); c.lineWidth = 2.2; c.strokeStyle = OL; c.stroke();
    c.strokeStyle = '#d3cdbd'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(cx - 14 + i * 14, sy + 126); c.lineTo(cx - 12 + i * 14, sy + 172); c.stroke(); }
    const hx = cx + 5, hy = ty - 26, gl = c.createRadialGradient(hx, hy, 8, hx, hy, 66); gl.addColorStop(0, 'rgba(255,236,150,.75)'); gl.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = gl; c.beginPath(); c.arc(hx, hy, 66, 0, 7); c.fill();
    c.save(); c.translate(hx, hy); c.rotate(.14);
    c.beginPath(); c.moveTo(-26, -6); c.quadraticCurveTo(-30, 60, -18, 56); c.lineTo(18, 56); c.quadraticCurveTo(30, 60, 26, -6); c.fillStyle = hr; c.fill();
    c.beginPath(); c.ellipse(0, 0, 21, 26, 0, 0, 7); c.fillStyle = sk; c.fill(); c.lineWidth = 2.2; c.strokeStyle = OL; c.stroke();
    c.beginPath(); c.moveTo(-21, -6); c.quadraticCurveTo(-12, -30, 0, -22); c.quadraticCurveTo(12, -30, 21, -6); c.quadraticCurveTo(10, -16, 0, -10); c.quadraticCurveTo(-10, -16, -21, -6); c.fillStyle = hr; c.fill();
    c.beginPath(); c.moveTo(-14, 8); c.quadraticCurveTo(0, 40, 14, 8); c.lineTo(7, 12); c.lineTo(-7, 12); c.closePath(); c.fillStyle = hr; c.fill(); c.strokeStyle = '#7a4a3a'; c.lineWidth = 2; c.beginPath(); c.moveTo(-4, 15); c.lineTo(4, 15); c.stroke();
    c.strokeStyle = OL; c.lineWidth = 2; c.beginPath(); c.arc(-8, -2, 4, .15 * PI, .85 * PI); c.moveTo(12, -2); c.arc(8, -2, 4, .15 * PI, .85 * PI); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(-1, 8); c.stroke();
    c.strokeStyle = '#6b4a22'; c.lineWidth = 3.4; c.beginPath(); c.ellipse(0, -18, 24, 8, 0, 0, 7); c.stroke(); c.lineWidth = 1.8; for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; c.beginPath(); c.moveTo(cs(a) * 24, -18 + sn(a) * 8); c.lineTo(cs(a) * 29, -18 + sn(a) * 12); c.stroke(); }
    c.restore();
  }
  function bangunBG() {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.lineJoin = c.lineCap = 'round';
    let g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#f6ecd9'); g.addColorStop(1, '#e6d4b4'); c.fillStyle = g; c.fillRect(0, 0, W, 720);
    c.fillStyle = 'rgba(120,90,50,.06)'; for (let x = 0; x < W; x += 80) c.fillRect(x, 0, 2, 700);
    c.fillStyle = '#4a2e1b'; c.fillRect(0, 0, W, 64); c.fillStyle = '#5b3a24'; c.fillRect(0, 56, W, 10);
    c.strokeStyle = '#4a2e1b'; c.lineWidth = 12; for (let x = -40; x < W + 200; x += 320) { c.lineWidth = 12; c.beginPath(); c.moveTo(x, 66); c.lineTo(x + 160, 8); c.lineTo(x + 320, 66); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(x + 160, 8); c.lineTo(x + 160, 66); c.stroke(); }
    c.fillStyle = '#7a5232'; c.fillRect(0, 610, W, 110); c.fillStyle = '#8b6240'; for (let x = 10; x < W; x += 96) { rr(c, x, 622, 84, 86, 6); c.fill(); }
    c.fillStyle = '#5b3a24'; c.fillRect(0, 604, W, 9);
    c.fillStyle = '#b9a68a'; c.fillRect(10, 330, 170, 290); g = c.createLinearGradient(0, 340, 0, 610); g.addColorStop(0, '#fffbe0'); g.addColorStop(1, '#cfe9ff'); c.beginPath(); c.moveTo(26, 610); c.lineTo(26, 420); c.arc(95, 420, 69, PI, 0); c.lineTo(164, 610); c.closePath(); c.fillStyle = g; c.fill(); c.lineWidth = 5; c.strokeStyle = '#6e5d45'; c.stroke();
    c.fillStyle = '#7ec26b'; c.fillRect(26, 560, 138, 50); c.fillStyle = '#5ea85a'; c.beginPath(); c.arc(60, 566, 24, PI, 0); c.arc(120, 570, 30, PI, 0); c.fill();
    [[290, 0], [520, 1], [750, 2]].forEach(([x, s]) => kacaPatri(c, x, 130, 130, 300, s));
        for (let i = 0; i < 9; i++) { const h = 250 + (i < 5 ? i : 8 - i) * 36, x = 910 + i * 20, gg = c.createLinearGradient(x, 0, x + 16, 0); gg.addColorStop(0, '#9a9aa6'); gg.addColorStop(.5, '#f1f1f6'); gg.addColorStop(1, '#8a8a96'); c.fillStyle = gg; c.fillRect(x, 660 - h, 16, h); c.lineWidth = 1.6; c.strokeStyle = OL; c.strokeRect(x, 660 - h, 16, h); c.fillStyle = '#333'; c.beginPath(); c.ellipse(x + 8, 640, 4, 6, 0, 0, 7); c.fill(); }
    c.fillStyle = '#5b3a24'; rr(c, 892, 650, 206, 60, 6); c.fill(); c.fillStyle = '#f5f0e0'; c.fillRect(902, 658, 186, 10); c.fillStyle = '#222'; for (let i = 0; i < 22; i++) c.fillRect(906 + i * 8.4, 658, 4, 6);
    g = c.createLinearGradient(0, 700, 0, H); g.addColorStop(0, '#a87a4a'); g.addColorStop(1, '#7a5230'); c.fillStyle = g; c.fillRect(0, 700, W, H - 700);
    c.strokeStyle = 'rgba(60,35,15,.35)'; c.lineWidth = 2; [700, 712, 728, 750, 780, 818, 862].forEach(y => { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); });
    c.strokeStyle = 'rgba(60,35,15,.18)'; c.lineWidth = 1.4;
    for (let r = 0; r < 6; r++) { const y0 = [700, 712, 728, 750, 780, 818][r], y1 = [712, 728, 750, 780, 818, 862][r]; for (let x = ((r * 137) % 160) - 160; x < W + 160; x += 160 + r * 14) { c.beginPath(); c.moveTo(x, y0); c.lineTo(x + (x - 800) * .06, y1); c.stroke(); } }
    c.fillStyle = '#6b4426'; c.fillRect(1040, 790, W - 1040, 26); c.fillStyle = '#7f5430'; c.fillRect(1010, 802, 60, 14); c.fillRect(1030, 796, 40, 10);
    c.fillStyle = '#8e1b2b'; c.beginPath(); c.moveTo(1050, 790); c.lineTo(1075, 762); c.lineTo(W, 762); c.lineTo(W, 790); c.closePath(); c.fill(); c.fillStyle = '#f2c230'; c.fillRect(1052, 787, W - 1052, 3);
    gambarSalib(c, 1490, 100, 700, 232);
    c.fillStyle = '#fafafa'; c.fillRect(1395, 692, 210, 96); c.fillStyle = '#e4e0d4'; c.fillRect(1395, 692, 210, 10);
    c.fillStyle = '#f2c230'; for (let x = 1395; x < 1605; x += 14) { c.beginPath(); c.moveTo(x, 788); c.lineTo(x + 7, 800); c.lineTo(x + 14, 788); c.fill(); } c.fillRect(1395, 780, 210, 8);
    c.fillStyle = '#6a1b9a'; c.fillRect(1470, 716, 60, 50); c.fillStyle = '#f2c230'; c.fillRect(1497, 722, 6, 38); c.fillRect(1486, 733, 28, 6);
    c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(1395, 692, 210, 96);
    [1425, 1575].forEach(x => { c.fillStyle = '#fff6e0'; c.fillRect(x - 7, 650, 14, 42); c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(x - 7, 650, 14, 42); c.fillStyle = '#c9a227'; c.fillRect(x - 11, 690, 22, 6); });
    c.fillStyle = '#e6e6ee'; rr(c, 1485, 660, 30, 32, 6); c.fill();
    [['#ff6fa1', -10, -6], ['#ffd23d', 0, -12], ['#fff', 10, -6], ['#ff7a3d', -4, -2], ['#ff6fa1', 6, 0]].forEach(([col, dx, dy]) => { c.fillStyle = col; c.beginPath(); c.arc(1500 + dx, 654 + dy, 7, 0, 7); c.fill(); });
    g = c.createLinearGradient(1235, 0, 1330, 0); g.addColorStop(0, '#5b3a24'); g.addColorStop(1, '#7a5232'); c.fillStyle = g;
    c.beginPath(); c.moveTo(1232, 782); c.lineTo(1240, 662); c.lineTo(1322, 662); c.lineTo(1326, 782); c.closePath(); c.fill(); c.lineWidth = 2.6; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#7a5232'; c.beginPath(); c.moveTo(1228, 662); c.lineTo(1250, 640); c.lineTo(1318, 640); c.lineTo(1326, 662); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#f2c230'; c.fillRect(1274, 684, 6, 40); c.fillRect(1262, 696, 30, 6);
    c.save(); c.translate(1288, 635); c.rotate(-.08); c.fillStyle = '#fafafa'; c.fillRect(-26, -9, 52, 14); c.strokeStyle = OL; c.lineWidth = 2; c.strokeRect(-26, -9, 52, 14); c.fillStyle = '#3b2417'; c.fillRect(-28, 3, 56, 5); c.restore();
    c.fillStyle = '#b8b8c2'; c.beginPath(); c.moveTo(FONT.x - 10, FONT.gy); c.lineTo(FONT.x + 10, FONT.gy); c.lineTo(FONT.x + 6, FONT.gy - 70); c.lineTo(FONT.x - 6, FONT.gy - 70); c.closePath(); c.fill(); c.lineWidth = 2.4; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#d9d9e2'; c.beginPath(); c.ellipse(FONT.x, FONT.gy - 3, 22, 7, 0, 0, 7); c.fill(); c.stroke();
    BG = cv;
  }
  function bejanaAtas(c, t) {
    const x = FONT.x, y = FONT.gy - 76;
    c.fillStyle = '#c9c9d4'; c.beginPath(); c.moveTo(x - 36, y - 8); c.quadraticCurveTo(x - 28, y + 28, x, y + 30); c.quadraticCurveTo(x + 28, y + 28, x + 36, y - 8); c.closePath(); c.fill(); c.lineWidth = 2.6; c.strokeStyle = OL; c.stroke();
    c.fillStyle = '#7fc8ff'; c.beginPath(); c.ellipse(x, y - 8, 34, 8, 0, 0, 7); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.ellipse(x - 6 + sn(t * 3) * 2, y - 8, 12 + sn(t * 3) * 2, 3, 0, 0, 7); c.stroke();
  }
  function pewDepan(c, x0, x1, gy, s) {
    const h = 24 * s, g = c.createLinearGradient(0, gy - h, 0, gy + 6); g.addColorStop(0, '#8b5a32'); g.addColorStop(1, '#5b3a24');
    c.fillStyle = g; c.fillRect(x0, gy - h, x1 - x0, h + 6); c.fillStyle = '#a9743f'; c.fillRect(x0 - 4, gy - h - 7, x1 - x0 + 8, 10);
    c.strokeStyle = OL; c.lineWidth = 2.2; c.strokeRect(x0, gy - h, x1 - x0, h + 6); c.strokeRect(x0 - 4, gy - h - 7, x1 - x0 + 8, 10);
    c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 2; for (let x = x0 + 60; x < x1; x += 120) { c.beginPath(); c.moveTo(x, gy - h + 6); c.lineTo(x, gy); c.stroke(); }
  }

  function berkas(c, t) {
    [[290, '#6f8fe0'], [520, '#e8625a'], [750, '#f4cb4a']].forEach(([x, col], i) => { c.globalAlpha = .08 + .03 * sn(t * .8 + i); c.fillStyle = col; c.beginPath(); c.moveTo(x + 8, 420); c.lineTo(x + 122, 420); c.lineTo(x + 422, 780); c.lineTo(x + 308, 780); c.closePath(); c.fill(); }); c.globalAlpha = 1;
    for (let i = 0; i < 36; i++) { const px = (i * 173 + t * (6 + i % 5)) % 1500 + 100, py = (i * 97 + t * (4 + i % 3) * 3) % 520 + 200; c.globalAlpha = .25 + .2 * sn(t * 1.3 + i); c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(px, py, 1.6 + (i % 3) * .5, 0, 7); c.fill(); } c.globalAlpha = 1;
  }
  function lilin(c, t) {
    [1425, 1575].forEach((x, i) => { const f = 1 + .12 * sn(t * 11 + i * 2) + .06 * sn(t * 17 + i), gl = c.createRadialGradient(x, 636, 2, x, 636, 70); gl.addColorStop(0, 'rgba(255,200,90,.55)'); gl.addColorStop(1, 'rgba(255,200,90,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, 636, 70, 0, 7); c.fill();
      c.save(); c.translate(x, 648); c.scale(1, f); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-8, -10, 0, -26); c.quadraticCurveTo(8, -10, 0, 0); c.fillStyle = '#ffcf4a'; c.fill(); c.beginPath(); c.ellipse(0, -7, 3, 7, 0, 0, 7); c.fillStyle = '#fff6c0'; c.fill(); c.restore(); });
    [400, 800, 1200].forEach(x => { c.strokeStyle = '#2b1a12'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, 64); c.lineTo(x, 130); c.stroke(); c.fillStyle = '#c9a227'; c.fillRect(x - 16, 130, 32, 10); const gl = c.createRadialGradient(x, 150, 4, x, 150, 150); gl.addColorStop(0, 'rgba(255,225,150,.55)'); gl.addColorStop(1, 'rgba(255,225,150,0)'); c.fillStyle = gl; c.beginPath(); c.arc(x, 150, 150, 0, 7); c.fill(); c.fillStyle = '#fff3c0'; c.beginPath(); c.arc(x, 146, 9, 0, 7); c.fill(); });
  }
  function nada(c, x, y, t, n) {
    const ns = ['♪', '♫', '♬', '♩']; c.font = 'bold 34px ' + EMO; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (let i = 0; i < n; i++) { const p = (t * .35 + i / n) % 1; c.globalAlpha = sn(p * PI) * .85; c.fillStyle = i % 2 ? '#c9a227' : '#8e1b2b'; c.fillText(ns[i % 4], x + sn(p * 6 + i * 2) * 60 + (i - n / 2) * 60, y - p * 150); } c.globalAlpha = 1;
  }
  function tetes(c, q) {
    if (!q.air) return;
    const k = cl(((q.cyc || 0) - .55) / .45), hx = q.x - 19 * q.s + 2, hy = q.y - 62 * q.s;
    for (let i = 0; i < 6; i++) { const p = (k * 1.2 + i * .15) % 1; c.fillStyle = 'rgba(140,210,255,' + (1 - p) + ')'; c.beginPath(); c.ellipse(hx - 4 + sn(i * 3) * 4, hy + p * 52, 2.4, 4, 0, 0, 7); c.fill(); }
  }
  function gelembung(c, x, y, teks, a) {
    c.save(); c.globalAlpha = a; c.font = 'bold 30px ' + EMO; const w = c.measureText(teks).width + 36, h = 50, bx = x - w / 2, by = y - h;
    c.fillStyle = '#fff'; rr(c, bx, by, w, h, 20); c.fill(); c.beginPath(); c.moveTo(x - 10, by + h - 1); c.lineTo(x, by + h + 16); c.lineTo(x + 12, by + h - 1); c.closePath(); c.fill();
    c.lineWidth = 3; c.strokeStyle = OL; rr(c, bx, by, w, h, 20); c.stroke(); c.fillStyle = '#2b1a12'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(teks, x, by + h / 2 + 1); c.restore();
  }

  const KF = [[0, 1, 800, 450], [5, 1, 800, 450], [7, 1.06, 760, 470], [17.5, 1.1, 780, 470], [20, 1.22, 760, 500], [37.5, 1.25, 780, 505], [40, 1.32, 1000, 480], [45, 1.38, 1030, 490], [47.4, 1.6, 1100, 540], [54, 1.6, 1100, 540], [56, 1.3, 920, 500], [60, 1.2, 900, 480]];
  function kamera(t) {
    let i = 0; while (i < KF.length - 2 && t > KF[i + 1][0]) i++;
    const a = KF[i], b = KF[i + 1], k = ez(sg(t, a[0], b[0])), z = lerp(a[1], b[1], k);
    return { z, x: cl(lerp(a[2], b[2], k), W / 2 / z, W - W / 2 / z), y: cl(lerp(a[3], b[3], k), H / 2 / z, H - H / 2 / z) };
  }

  function gambar(c, t, w) {
    if (!BG) bangunBG();
    const sc = w / W; c.setTransform(sc, 0, 0, sc, 0, 0); c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    const cm = kamera(t); c.save(); c.translate(W / 2, H / 2); c.scale(cm.z, cm.z); c.translate(-cm.x, -cm.y);
    c.drawImage(BG, 0, 0); berkas(c, t); lilin(c, t);
    const gl = c.createRadialGradient(1500, 300, 20, 1500, 300, 330); gl.addColorStop(0, 'rgba(255,235,170,' + (.22 + .05 * sn(t * 1.5)) + ')'); gl.addColorStop(1, 'rgba(255,235,170,0)'); c.fillStyle = gl; c.beginPath(); c.arc(1500, 300, 330, 0, 7); c.fill();
    const pd = pendeta(t);
    const q = ORANG.map(p => ({ p, q: jemaat(p, t) })), anak = q.find(z => z.p.anak), naik = anak.q.x > 1090;
    q.filter(z => z.p.row === 'b' && z.q.vis).forEach(z => gambarOrang(c, z.q, look(z.p.k), t));
    pewDepan(c, 360, 1090, 775, 2.6);
    q.filter(z => z.p.row === 'f' && z.q.vis && !(z.p.anak && naik)).forEach(z => gambarOrang(c, z.q, look(z.p.k), t));
    pewDepan(c, 300, 1070, 850, 3.2);
    if (naik) gambarOrang(c, anak.q, look('anak'), t);
    gambarOrang(c, pd, LOOK.pendeta, t, { front: stola }); bejanaAtas(c, t); tetes(c, pd);
    if (t > T.lagu && t < T.doa - .5) nada(c, 700, 540, t, 6);
    BUB.forEach(b => { if (t >= b[0] && t <= b[1]) { const z = q.find(u => u.p.id === b[2]); if (z && z.q.vis) { z.q.bicara = true; const a = Math.min(1, (t - b[0]) / .25, (b[1] - t) / .25); gelembung(c, z.q.x + 16, z.q.y + (z.q.sink || 0) * 14 * z.q.s - 92 * z.q.s - 8 - (b[4] || 0), b[3], a); } } });
    c.restore();
    const dim = .22 * ez(sg(t, 18.5, 20)) * (1 - ez(sg(t, 38.4, 39.4)));
    if (dim > 0) { c.fillStyle = 'rgba(30,15,5,' + dim + ')'; c.fillRect(0, 0, W, H); }
    const vg = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,8,0,.35)'); c.fillStyle = vg; c.fillRect(0, 0, W, H);
    const f = Math.max(1 - sg(t, 0, .9), sg(t, DUR - .8, DUR)); if (f > 0) { c.fillStyle = 'rgba(0,0,0,' + f + ')'; c.fillRect(0, 0, W, H); }
  }

  function Suara() {
    let ac = null, master = null, rev = null, base = 0, ada = true;
    const MIDI = n => 440 * Math.pow(2, (n - 69) / 12), NO = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, nt = (n, o) => 12 * (o + 1) + NO[n];
    function init() {
      const AC = root.AudioContext || root.webkitAudioContext; if (!AC) { ada = false; return; }
      ac = new AC(); master = ac.createGain(); master.gain.value = .85; const comp = ac.createDynamicsCompressor(); master.connect(comp); comp.connect(ac.destination);
      const len = ac.sampleRate * 2.6, buf = ac.createBuffer(2, len, ac.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      rev = ac.createConvolver(); rev.buffer = buf; const rg = ac.createGain(); rg.gain.value = .45; rev.connect(rg); rg.connect(master); base = ac.currentTime + .15;
    }
    function out(node, wet) { node.connect(master); if (wet) { const g = ac.createGain(); g.gain.value = wet; node.connect(g); g.connect(rev); } }
    function organ(m, t0, dur, vol) {
      const f = MIDI(m), g = ac.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .05); g.gain.setValueAtTime(vol, t0 + dur - .08); g.gain.linearRampToValueAtTime(0, t0 + dur + .25);
      [[1, 1], [2, .5], [3, .28], [4, .2], [.5, .45]].forEach(([r, a]) => { const o = ac.createOscillator(), og = ac.createGain(); o.type = 'sine'; o.frequency.value = f * r; og.gain.value = a; o.connect(og); og.connect(g); o.start(t0); o.stop(t0 + dur + .3); }); out(g, .5);
    }
    function paduan(m, t0, dur, vol) {
      const f = MIDI(m);
      [-6, 6].forEach(det => {
        const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = det;
        const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 5.2; lg.gain.value = 7; lfo.connect(lg); lg.connect(o.detune); lfo.start(t0); lfo.stop(t0 + dur + .4);
        const g = ac.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .12); g.gain.setValueAtTime(vol, t0 + dur - .1); g.gain.linearRampToValueAtTime(0, t0 + dur + .3);
        [[800, 1.1], [1150, .7], [2800, .25]].forEach(([fr, a]) => { const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = fr; bp.Q.value = 7; const bg = ac.createGain(); bg.gain.value = a; o.connect(bp); bp.connect(bg); bg.connect(g); });
        o.start(t0); o.stop(t0 + dur + .4); out(g, .6);
      });
    }
    function lonceng(t0, m, n, gap) {
      for (let k = 0; k < n; k++) { const tt = t0 + k * gap; [[.5, .5, 4], [1, 1, 3], [1.19, .6, 2.4], [1.56, .45, 2], [2, .5, 1.5], [2.51, .3, 1.1], [3.1, .2, .8]].forEach(([r, a, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = MIDI(m) * r; g.gain.setValueAtTime(0, tt); g.gain.linearRampToValueAtTime(.2 * a, tt + .005); g.gain.exponentialRampToValueAtTime(.0008, tt + d); o.connect(g); o.start(tt); o.stop(tt + d + .1); out(g, .35); }); }
    }
    function gumam(t0, dur, vol) {
      const len = ac.sampleRate * dur, buf = ac.createBuffer(1, len, ac.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource(); s.buffer = buf; const bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = 1.6; const g = ac.createGain();
      g.gain.setValueAtTime(0, t0); for (let k = 0; k < dur * 4; k++) g.gain.linearRampToValueAtTime(vol * (.3 + .7 * Math.abs(sn(k * 1.7))), t0 + k * .25 + .12); g.gain.linearRampToValueAtTime(0, t0 + dur);
      s.connect(bp); bp.connect(g); out(g, .2); s.start(t0);
    }
    const MEL = [[['E', 4, 1], ['G', 4, 1], ['A', 4, 1], ['G', 4, 1], ['E', 4, 2]], [['A', 4, 1], ['C', 5, 1], ['B', 4, 1], ['A', 4, 1], ['G', 4, 2]], [['E', 4, 1], ['G', 4, 1], ['A', 4, 1], ['C', 5, 1], ['D', 5, 2]], [['C', 5, 1], ['B', 4, 1], ['A', 4, 1], ['G', 4, 1], ['C', 5, 2]]];
    const CHO = [['C', 'F'], ['F', 'C'], ['Am', 'G'], ['F', 'C']], TRI = { C: [60, 64, 67], F: [53, 57, 60], Am: [57, 60, 64], G: [55, 59, 62] };
    function jadwal() {
      if (!ada) return;
      lonceng(base, 67, 7, .95); lonceng(base + 55.6, 67, 4, 1.0); gumam(base + .5, 5, .05);
      MEL.forEach((line, li) => {
        const t0 = base + T.lagu + li * LINE; let b = 0;
        line.forEach(([n, o, d]) => { const m = nt(n, o); paduan(m, t0 + b * BEAT, d * BEAT * .96, .034); paduan(m - 12, t0 + b * BEAT, d * BEAT * .96, .02); organ(m, t0 + b * BEAT, d * BEAT * .96, .03); b += d; });
        CHO[li].forEach((ch, ci) => { TRI[ch].forEach(m => organ(m, t0 + ci * 3 * BEAT, 3 * BEAT * .97, .028)); organ(TRI[ch][0] - 24, t0 + ci * 3 * BEAT, 3 * BEAT * .97, .06); });
      });
      ['C', 'F', 'Am', 'G', 'C'].forEach((c1, i) => TRI[c1].forEach(m => organ(m - 12, base + 19.5 + i * 3.8, 3.9, .02)));
      [60, 64, 67].forEach(m => { paduan(m, base + 38.2, 1.4, .03); organ(m - 12, base + 38.2, 1.4, .035); });
      ['F', 'C', 'G', 'C'].forEach((c1, i) => TRI[c1].forEach(m => organ(m - 12, base + 46.5 + i * 2.2, 2.3, .018)));
      ['C', 'F', 'G', 'C'].forEach((c1, i) => { TRI[c1].forEach(m => organ(m, base + 55.3 + i * 1.1, 1.2, .03)); organ(TRI[c1][0] - 24, base + 55.3 + i * 1.1, 1.2, .06); });
    }
    return {
      mulai() { if (!ac) init(); if (!ada) return; if (ac.state === 'suspended') ac.resume(); jadwal(); },
      senyap(b) { if (master) master.gain.setTargetAtTime(b ? 0 : .85, ac.currentTime, .05); if (b && root.speechSynthesis) root.speechSynthesis.cancel(); },
      henti() { try { if (master) master.gain.setTargetAtTime(0, ac.currentTime, .05); const a = ac; setTimeout(() => { try { a && a.close(); } catch (e) { } }, 400); } catch (e) { } ac = null; master = null; if (root.speechSynthesis) root.speechSynthesis.cancel(); },
      ada: () => ada
    };
  }

  const CSS = `
.pg-ov{position:fixed;inset:0;z-index:2147483000;background:#000;display:flex;align-items:center;justify-content:center;font-family:"Baloo 2","Trebuchet MS",system-ui,sans-serif;color:#fff;-webkit-user-select:none;user-select:none}
.pg-ov canvas{display:block;width:min(100vw,calc(100vh*16/9));height:min(100vh,calc(100vw*9/16));background:#000}
.pg-ov *{box-sizing:border-box}
.pg-cap{position:absolute;left:0;right:0;bottom:3.2vh;display:flex;justify-content:center;pointer-events:none;padding:0 4vw}
.pg-cap div{max-width:min(92vw,calc(100vh*16/9*.86));background:rgba(20,10,4,.72);border:2px solid rgba(255,225,150,.35);border-radius:14px;padding:.45em .9em;font-size:clamp(15px,2.5vmax,40px);line-height:1.25;text-align:center;text-wrap:balance;font-weight:700;color:#fff8e6;text-shadow:0 2px 4px rgba(0,0,0,.6)}
.pg-cap div:empty{display:none}
.pg-cap .on{color:#ffd96b}
.pg-chip{position:absolute;left:2vw;top:2vh;background:rgba(20,10,4,.72);border:2px solid rgba(255,225,150,.35);border-radius:999px;padding:.2em .9em;font-size:clamp(14px,1.9vmax,30px);font-weight:700;color:#ffe9b0}
.pg-bar{position:absolute;right:2vw;top:2vh;display:flex;gap:.6vw}
.pg-bar button{font:inherit;font-weight:700;font-size:clamp(14px,1.8vmax,28px);min-width:2.4em;height:2.2em;border-radius:999px;border:2px solid rgba(255,225,150,.45);background:rgba(20,10,4,.72);color:#fff8e6;cursor:pointer;padding:0 .8em}
.pg-bar button:hover{background:rgba(90,50,20,.85)}
.pg-prog{position:absolute;left:0;right:0;bottom:0;height:.7vh;background:rgba(255,255,255,.15)}
.pg-prog i{display:block;height:100%;width:0;background:#ffd96b}
.pg-end{position:absolute;inset:0;background:rgba(10,5,0,.82);display:none;align-items:center;justify-content:center;flex-direction:column;gap:2vh;text-align:center;padding:4vw}
.pg-end h2{margin:0;font-size:clamp(24px,4.2vmax,64px);color:#ffe9b0}
.pg-end p{margin:0;font-size:clamp(15px,2vmax,30px);color:#f1dfc0}
.pg-end .r{display:flex;gap:1.4vw;flex-wrap:wrap;justify-content:center}
.pg-end button{font:inherit;font-weight:700;font-size:clamp(16px,2.2vmax,34px);padding:.5em 1.3em;border-radius:999px;border:0;cursor:pointer;background:#ffd96b;color:#3a2410}
.pg-end button.s{background:rgba(255,255,255,.14);color:#fff8e6;border:2px solid rgba(255,225,150,.45)}
`;
  let cssOK = false;
  function pasangCss() { if (cssOK) return; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); cssOK = true; }

  function mulai(opt) {
    opt = opt || {}; pasangCss();
    const host = opt.host || document.body, ov = document.createElement('div'); ov.className = 'pg-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Animasi ibadah di gereja');
    ov.innerHTML = '<canvas></canvas><div class="pg-chip"></div><div class="pg-bar"><button data-a="suara" title="Suara (M)">🔊</button><button data-a="layar" title="Layar penuh">⛶</button><button data-a="keluar" title="Keluar (Esc)">✕ Keluar</button></div><div class="pg-cap"><div></div></div><div class="pg-prog"><i></i></div><div class="pg-end"><h2>Ibadah selesai</h2><p>Damai sejahtera. Tuhan memberkati.</p><div class="r"><button data-a="ulang">↻ Putar lagi</button><button class="s" data-a="keluar">Keluar</button></div></div>';
    host.appendChild(ov);
    const cv = ov.querySelector('canvas'), ctx = cv.getContext('2d'), chip = ov.querySelector('.pg-chip'), cap = ov.querySelector('.pg-cap div'), prog = ov.querySelector('.pg-prog i'), end = ov.querySelector('.pg-end'), bSuara = ov.querySelector('[data-a=suara]');
    let on = opt.suara !== false, hidup = true, t0 = 0, raf = 0, selesai = false, tsel = null, fired = {}, suara = null, ujiT = null;
    try { if (localStorage.getItem('pg_suara') === '0') on = false; } catch (e) { }
    function ukur() { const r = cv.getBoundingClientRect(), d = Math.min(root.devicePixelRatio || 1, 2), w = Math.max(320, Math.min(1920, Math.round(r.width * d))); if (cv.width !== w) { cv.width = w; cv.height = Math.round(w * 9 / 16); } }
    function layar() { try { if (document.fullscreenElement) { document.exitFullscreen(); return; } const f = ov.requestFullscreen || ov.webkitRequestFullscreen; if (f) { const p = f.call(ov); p && p.catch && p.catch(() => { }); } } catch (e) { } }
    function tts(a) { if (!on || !root.speechSynthesis) return; try { const u = new SpeechSynthesisUtterance(a[1]); u.lang = 'id-ID'; u.pitch = a[2]; u.rate = a[3]; const v = (root.speechSynthesis.getVoices() || []).filter(x => /^id/i.test(x.lang)); if (v.length) u.voice = v[0]; root.speechSynthesis.speak(u); } catch (e) { } }
    function mulaiSuara() { try { suara = suara || Suara(); suara.mulai(); suara.senyap(!on); } catch (e) { } }
    function setSuara(b) { on = b; bSuara.textContent = b ? '🔊' : '🔇'; try { localStorage.setItem('pg_suara', b ? '1' : '0'); } catch (e) { } if (suara) suara.senyap(!b); }
    const waktu = () => ujiT != null ? ujiT : (performance.now() - t0) / 1000;
    function teksCap(t) {
      for (let k = 0; k < LIRIK.length; k++) { const a = T.lagu + k * LINE; if (t >= a && t < a + LINE) { const ws = LIRIK[k].split(' '), n = Math.ceil(cl((t - a) / (LINE * .92)) * ws.length); return '♪ ' + ws.map((w, i) => i < n ? '<span class="on">' + w + '</span>' : w).join(' ') + ' ♪'; } }
      for (const c of CAP) if (t >= c[0] && t < c[1]) return c[2]; return '';
    }
    function bingkai() {
      if (!hidup) return; ukur(); const t = Math.min(DUR, waktu()); gambar(ctx, t, cv.width);
      TTS.forEach((a, i) => { if (!fired[i] && t >= a[0] && ujiT == null) { fired[i] = 1; tts(a); } });
      let nm = ADEGAN[0][1]; ADEGAN.forEach(a => { if (t >= a[0]) nm = a[1]; }); if (chip.textContent !== nm) chip.textContent = nm;
      const h = teksCap(t); if (h !== tsel) { cap.innerHTML = h; tsel = h; }
      prog.style.width = (t / DUR * 100) + '%';
      if (t >= DUR && !selesai && ujiT == null) { selesai = true; end.style.display = 'flex'; opt.onSelesai && opt.onSelesai(); }
      raf = requestAnimationFrame(bingkai);
    }
    function ulang() { selesai = false; end.style.display = 'none'; fired = {}; tsel = null; if (suara) { suara.henti(); suara = null; } t0 = performance.now(); if (on) mulaiSuara(); }
    function berhenti(tombol) { if (!hidup) return; hidup = false; cancelAnimationFrame(raf); if (suara) suara.henti(); if (root.speechSynthesis) root.speechSynthesis.cancel(); try { if (document.fullscreenElement === ov) document.exitFullscreen(); } catch (e) { } ov.remove(); document.removeEventListener('keydown', kb); root.removeEventListener('resize', ukur); if (tombol) opt.onKeluar && opt.onKeluar(); }
    function kb(e) { if (e.key === 'Escape') berhenti(true); else if (e.key === 'm' || e.key === 'M') setSuara(!on); }
    ov.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-a]'); if (!a) return; const k = a.getAttribute('data-a'); if (k === 'keluar') berhenti(true); else if (k === 'suara') { setSuara(!on); if (on && !suara) mulaiSuara(); } else if (k === 'layar') layar(); else if (k === 'ulang') ulang(); });
    document.addEventListener('keydown', kb); root.addEventListener('resize', ukur);
    setSuara(on);
    if (opt.layarPenuh !== false && !opt.uji) layar();
    ujiT = opt.uji ? (opt.mulaiDi || 0) : null; t0 = performance.now();
    if (!opt.uji && on) mulaiSuara();
    raf = requestAnimationFrame(bingkai);
    return { berhenti: () => berhenti(false), waktu, ke(x) { ujiT = x; }, ov, hidup: () => hidup };
  }

  root.PPGereja = { mulai, gambar, DURASI: DUR, ADEGAN, JADWAL: T };
})(typeof window !== 'undefined' ? window : this);
