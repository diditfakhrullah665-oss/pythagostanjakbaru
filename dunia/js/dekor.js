/* =========================================================
   DEKOR DUNIA DI SAPA — menghidupkan desa: rumah berasap, pohon bergoyang (hijau, sakura, musim gugur,
   berbuah), bunga, pot, kebun sayur, lumbung jerami, orang-orangan sawah, lampu taman, bangku, sumur,
   hewan yang berkeliaran (ayam, sapi, kucing, bebek), kupu-kupu, lebah, ikan melompat, kelopak berguguran,
   lampion dan kembang api di Zona Hasil. Semua sprite hewan/properti digambar lewat kode (piksel), aset
   animasi dari paket pengembang (sw_*.png). Dimuat sebelum game.js; game memanggil DEKOR.init/build/update/fx.
   ========================================================= */
(function () {
  'use strict';
  const D = window.DEKOR = {};
  let IMG, A, rnd;
  const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  const SP = {};                                  // sprite jadi

  /* ---------- pewarnaan ulang (pohon sakura / musim gugur) ---------- */
  function recolor(src, mode) {
    const c = mkc(src.width, src.height), x = c.getContext('2d'); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      const r = p[i], g = p[i + 1], b = p[i + 2];
      if (p[i + 3] && g > r + 8 && g >= b) {
        if (mode === 'sakura') { p[i] = Math.min(255, g * 1.05 + 75); p[i + 1] = Math.min(255, g * .62 + 45); p[i + 2] = Math.min(255, g * .7 + 55) }
        else if (mode === 'gugur') { p[i] = Math.min(255, g * 1.2 + 45); p[i + 1] = g * .72; p[i + 2] = b * .25 }
        else if (mode === 'kuning') { p[i] = Math.min(255, g * 1.1 + 60); p[i + 1] = Math.min(255, g * 1.05 + 20); p[i + 2] = b * .3 }
      }
    }
    x.putImageData(d, 0, 0); return c;
  }

  /* ---------- sprite hewan & properti (digambar dengan kode) ---------- */
  function build_sprites() {
    let c, x;
    const S = (w, h, fn) => { const cv = mkc(w, h), cx = cv.getContext('2d'); fn(cx); return cv };
    SP.chick = [0, 1].map(f => S(12, 11, x => { R(x, 2, 4, 6, 4, '#fffdf4'); R(x, 1, 5, 2, 2, '#e9e2c9'); R(x, 7, f ? 3 : 2, 3, 3, '#fffdf4'); R(x, 8, f ? 2 : 1, 2, 1, '#e53935'); R(x, 10, f ? 4 : 3, 1, 1, '#ff9800'); R(x, 9, f ? 4 : 3, 1, 1, '#222'); R(x, 4, 8, 1, 2, '#ff9800'); R(x, f ? 6 : 5, 8, 1, 2, '#ff9800'); R(x, 3, 7, 4, 1, '#e9e2c9') }));
    SP.chickPeck = S(12, 11, x => { R(x, 2, 4, 6, 4, '#fffdf4'); R(x, 1, 5, 2, 2, '#e9e2c9'); R(x, 8, 5, 3, 3, '#fffdf4'); R(x, 9, 4, 2, 1, '#e53935'); R(x, 10, 7, 1, 1, '#ff9800'); R(x, 4, 8, 1, 2, '#ff9800'); R(x, 6, 8, 1, 2, '#ff9800') });
    SP.cow = [0, 1].map(f => S(22, 16, x => { R(x, 3, 4, 13, 7, '#fbf6ea'); R(x, 5, 5, 4, 4, '#7a4a2a'); R(x, 11, 6, 3, 4, '#7a4a2a'); R(x, 16, 3, 6, 6, '#fbf6ea'); R(x, 16, 3, 2, 2, '#7a4a2a'); R(x, 18, 1, 1, 2, '#e8d9a8'); R(x, 21, 1, 1, 2, '#e8d9a8'); R(x, 19, 6, 3, 3, '#f4a7b0'); R(x, 19, 4, 1, 1, '#222'); R(x, 2, 3, 1, 6, '#7a4a2a'); const o = f ? 1 : 0; R(x, 4 + o, 11, 2, 5, '#fbf6ea'); R(x, 8 - o, 11, 2, 5, '#fbf6ea'); R(x, 11 + o, 11, 2, 5, '#fbf6ea'); R(x, 14 - o, 11, 2, 5, '#fbf6ea'); R(x, 4 + o, 15, 2, 1, '#3b2a20'); R(x, 8 - o, 15, 2, 1, '#3b2a20'); R(x, 11 + o, 15, 2, 1, '#3b2a20'); R(x, 14 - o, 15, 2, 1, '#3b2a20') }));
    SP.cat = [0, 1].map(f => S(14, 11, x => { R(x, 3, 5, 7, 4, '#f29a3c'); R(x, 4, 5, 2, 4, '#d9782a'); R(x, 9, 2, 4, 4, '#f29a3c'); R(x, 9, 1, 1, 1, '#f29a3c'); R(x, 12, 1, 1, 1, '#f29a3c'); R(x, 10, 3, 1, 1, '#222'); R(x, 12, 3, 1, 1, '#222'); R(x, 0, f ? 2 : 3, 3, 1, '#f29a3c'); R(x, 0, f ? 3 : 4, 1, 4, '#f29a3c'); R(x, 3, 9, 2, 2, '#fff'); R(x, 8, 9, 2, 2, '#fff') }));
    SP.duck = S(11, 9, x => { R(x, 1, 3, 7, 4, '#fff3b0'); R(x, 7, 1, 3, 3, '#2e7d32'); R(x, 10, 2, 2, 1, '#ff9800'); R(x, 8, 2, 1, 1, '#111'); R(x, 0, 2, 2, 2, '#fff3b0'); R(x, 2, 7, 7, 1, 'rgba(255,255,255,.6)') });
    SP.fly = [0, 1].map(f => S(9, 8, x => { const w = f ? 2 : 4; R(x, 4, 2, 1, 5, '#3b2a20'); R(x, 4 - w, 1, w, 3, '#ffb74d'); R(x, 5, 1, w, 3, '#ffb74d'); R(x, 4 - w, 4, w - 1, 2, '#ff7043'); R(x, 5, 4, w - 1, 2, '#ff7043'); R(x, 4 - w, 2, 1, 1, '#fff'); R(x, 4 + w, 2, 1, 1, '#fff') }));
    SP.fly2 = [0, 1].map(f => S(9, 8, x => { const w = f ? 2 : 4; R(x, 4, 2, 1, 5, '#2a2a40'); R(x, 4 - w, 1, w, 3, '#64b5f6'); R(x, 5, 1, w, 3, '#64b5f6'); R(x, 4 - w, 4, w - 1, 2, '#ba68c8'); R(x, 5, 4, w - 1, 2, '#ba68c8') }));
    SP.bee = [0, 1].map(f => S(8, 7, x => { R(x, 2, 3, 4, 3, '#ffd23f'); R(x, 3, 3, 1, 3, '#222'); R(x, 5, 3, 1, 3, '#222'); R(x, 1, 4, 1, 1, '#222'); R(x, f ? 2 : 3, 1, 2, 2, 'rgba(255,255,255,.85)'); R(x, f ? 4 : 3, 0, 2, 2, 'rgba(255,255,255,.85)') }));
    const FL = ['#ff5c8a', '#ffd23f', '#ffffff', '#b388ff', '#ff8a3d', '#5ec8ff'];
    SP.flower = FL.map(col => S(7, 8, x => { R(x, 3, 4, 1, 4, '#2e7d32'); R(x, 1, 5, 2, 1, '#43a047'); R(x, 4, 6, 2, 1, '#43a047'); R(x, 2, 1, 3, 3, col); R(x, 1, 2, 5, 1, col); R(x, 3, 2, 1, 1, '#fff176') }));
    SP.tuft = S(7, 6, x => { R(x, 0, 3, 1, 3, '#2e7d32'); R(x, 2, 1, 1, 5, '#43a047'); R(x, 4, 2, 1, 4, '#2e7d32'); R(x, 6, 3, 1, 3, '#43a047') });
    SP.shroom = S(8, 8, x => { R(x, 3, 4, 2, 4, '#f5e9d0'); R(x, 1, 1, 6, 3, '#e53935'); R(x, 0, 3, 8, 1, '#e53935'); R(x, 2, 1, 1, 1, '#fff'); R(x, 5, 2, 1, 1, '#fff') });
    SP.rock = S(12, 8, x => { R(x, 1, 3, 10, 5, '#8a8f98'); R(x, 3, 1, 6, 3, '#9aa0a8'); R(x, 2, 4, 3, 1, '#b4bac2'); R(x, 1, 7, 10, 1, '#6d727a') });
    SP.stump = S(14, 12, x => { R(x, 2, 4, 10, 8, '#7a4b2b'); R(x, 2, 2, 10, 4, '#c18a52'); R(x, 4, 3, 6, 2, '#a8723e'); R(x, 5, 3, 4, 1, '#c18a52'); R(x, 2, 11, 10, 1, '#5a3520') });
    SP.pot = FL.map(col => S(12, 15, x => { R(x, 3, 6, 6, 1, '#2e7d32'); R(x, 2, 3, 3, 3, col); R(x, 7, 2, 3, 3, FL[(FL.indexOf(col) + 2) % 6]); R(x, 5, 4, 2, 3, '#fff176'); R(x, 2, 9, 8, 6, '#c0643a'); R(x, 1, 8, 10, 2, '#d77a4a'); R(x, 3, 11, 6, 1, '#a24f2c') }));
    SP.hay = S(20, 18, x => { R(x, 2, 8, 16, 10, '#e2b44a'); R(x, 4, 4, 12, 6, '#eec45e'); R(x, 7, 1, 6, 4, '#f3d070'); R(x, 4, 10, 1, 8, '#c4922e'); R(x, 9, 6, 1, 12, '#c4922e'); R(x, 14, 10, 1, 8, '#c4922e'); R(x, 2, 17, 16, 1, '#a87a22') });
    SP.barrel = S(12, 15, x => { R(x, 2, 2, 8, 12, '#9a6234'); R(x, 1, 4, 10, 8, '#b4773f'); R(x, 1, 5, 10, 1, '#5a3a1d'); R(x, 1, 10, 10, 1, '#5a3a1d'); R(x, 3, 1, 6, 2, '#6d4423'); R(x, 2, 14, 8, 1, '#4a2e17') });
    SP.crate = S(14, 14, x => { R(x, 0, 0, 14, 14, '#b9803f'); R(x, 1, 1, 12, 12, '#d0984f'); R(x, 0, 6, 14, 2, '#8a5b28'); R(x, 6, 0, 2, 14, '#8a5b28'); R(x, 0, 13, 14, 1, '#6d4423') });
    SP.bench = S(24, 14, x => { R(x, 1, 6, 22, 3, '#c18a52'); R(x, 1, 3, 22, 3, '#d9a566'); R(x, 2, 9, 3, 5, '#6d4423'); R(x, 19, 9, 3, 5, '#6d4423'); R(x, 1, 5, 22, 1, '#a8723e') });
    SP.lamp = S(12, 34, x => { R(x, 5, 10, 2, 22, '#2d2d3a'); R(x, 3, 31, 6, 3, '#2d2d3a'); R(x, 2, 2, 8, 9, '#fff2a8'); R(x, 3, 3, 6, 7, '#ffe066'); R(x, 1, 1, 10, 2, '#2d2d3a'); R(x, 1, 11, 10, 1, '#2d2d3a'); R(x, 5, 0, 2, 1, '#2d2d3a') });
    SP.glow = S(40, 40, x => { const g = x.createRadialGradient(20, 20, 2, 20, 20, 20); g.addColorStop(0, 'rgba(255,230,120,.55)'); g.addColorStop(1, 'rgba(255,230,120,0)'); x.fillStyle = g; x.fillRect(0, 0, 40, 40) });
    SP.sign = S(18, 24, x => { R(x, 8, 8, 2, 16, '#6d4423'); R(x, 1, 2, 16, 9, '#c18a52'); R(x, 2, 3, 14, 7, '#e0b070'); R(x, 4, 5, 10, 1, '#7a4a2a'); R(x, 4, 7, 7, 1, '#7a4a2a') });
    SP.well = S(24, 30, x => { R(x, 2, 14, 20, 14, '#9aa0a8'); R(x, 4, 16, 16, 8, '#4a90d9'); R(x, 2, 14, 20, 2, '#b4bac2'); R(x, 2, 27, 20, 3, '#6d727a'); R(x, 2, 4, 2, 12, '#6d4423'); R(x, 20, 4, 2, 12, '#6d4423'); R(x, 0, 1, 24, 5, '#c0392b'); R(x, 2, 0, 20, 2, '#e5574a'); R(x, 11, 6, 2, 8, '#d9a566') });
    SP.scare = S(18, 30, x => { R(x, 8, 8, 2, 22, '#6d4423'); R(x, 1, 12, 16, 2, '#6d4423'); R(x, 5, 11, 8, 8, '#d2691e'); R(x, 6, 4, 6, 6, '#f2d1a0'); R(x, 3, 2, 12, 2, '#c18a52'); R(x, 6, 0, 6, 3, '#c18a52'); R(x, 7, 6, 1, 1, '#222'); R(x, 10, 6, 1, 1, '#222'); R(x, 0, 13, 2, 3, '#e2b44a'); R(x, 16, 13, 2, 3, '#e2b44a') });
    SP.mail = S(12, 22, x => { R(x, 5, 10, 2, 12, '#6d4423'); R(x, 1, 3, 10, 8, '#d94a3a'); R(x, 1, 3, 10, 2, '#f06a5a'); R(x, 9, 0, 2, 5, '#ffd23f') });
    SP.lily = S(14, 9, x => { R(x, 1, 3, 12, 5, '#3f9a4a'); R(x, 3, 2, 8, 1, '#3f9a4a'); R(x, 6, 3, 2, 2, '#1e1e1e'); R(x, 9, 1, 3, 3, '#ff9ecb'); R(x, 10, 2, 1, 1, '#fff176') });
    SP.sprout = S(7, 8, x => { R(x, 3, 4, 1, 4, '#3f9a4a'); R(x, 1, 3, 2, 2, '#66bb6a'); R(x, 4, 2, 2, 2, '#66bb6a') });
    SP.carrot = S(7, 9, x => { R(x, 2, 0, 1, 3, '#43a047'); R(x, 3, 0, 1, 4, '#66bb6a'); R(x, 4, 1, 1, 3, '#43a047'); R(x, 2, 4, 3, 2, '#ff8a3d'); R(x, 3, 6, 1, 3, '#e56b1f') });
    SP.cabbage = S(8, 8, x => { R(x, 1, 2, 6, 5, '#8bd36a'); R(x, 2, 1, 4, 1, '#a5e07f'); R(x, 2, 3, 4, 2, '#b8ea94'); R(x, 1, 7, 6, 1, '#5aa045') });
    SP.eggp = S(7, 9, x => { R(x, 2, 0, 3, 2, '#43a047'); R(x, 1, 2, 5, 5, '#7e3fa8'); R(x, 2, 7, 3, 2, '#6a2f90'); R(x, 2, 3, 1, 1, '#b57ad8') });
    SP.tomato = S(8, 9, x => { R(x, 3, 0, 1, 9, '#3f9a4a'); R(x, 1, 3, 2, 2, '#e53935'); R(x, 5, 5, 2, 2, '#e53935'); R(x, 4, 1, 3, 2, '#66bb6a'); R(x, 1, 6, 2, 2, '#e53935') });
    SP.soil = S(16, 16, x => { R(x, 0, 0, 16, 16, '#6b4423'); R(x, 0, 0, 16, 2, '#7a5230'); [[2, 5], [9, 3], [5, 10], [12, 12], [1, 13]].forEach(p => R(x, p[0], p[1], 2, 1, '#8a6038')); R(x, 0, 15, 16, 1, '#573619') });
    SP.sparkle = S(5, 5, x => { R(x, 2, 0, 1, 5, '#fff'); R(x, 0, 2, 5, 1, '#fff') });
    SP.leaf = ['#ff8a3d', '#ffb74d', '#e57373', '#ffd23f'].map(col => S(4, 3, x => { R(x, 0, 1, 3, 2, col); R(x, 1, 0, 3, 1, col) }));
    SP.petal = ['#ffc1dc', '#ffd9ec', '#ffffff'].map(col => S(3, 3, x => { R(x, 0, 1, 3, 1, col); R(x, 1, 0, 1, 3, col) }));
  }

  D.init = function (images) {
    IMG = images; build_sprites();
    SP.treeV = { hijau: IMG.sw_pohon, sakura: recolor(IMG.sw_pohon, 'sakura'), gugur: recolor(IMG.sw_pohon, 'gugur'), kuning: recolor(IMG.sw_pohon, 'kuning') };
    SP.hijauT = IMG.t_pohon;
  };

  /* pohon bergoyang: dipakai oleh addTree di game.js */
  D.treeDraw = function (px, py) {
    const h = ((px * 73856093) ^ (py * 19349663)) >>> 0, q = h % 100, ph = h % 8;
    const v = q < 56 ? 'hijau' : q < 72 ? 'sakura' : q < 88 ? 'gugur' : 'kuning', sh = SP.treeV[v], T = () => A.T();
    return c => { const f = (Math.floor(T() / 190) + ph) % 8; c.drawImage(sh, f * 40, 0, 40, 44, px - 4, py - 4, 40, 44) };
  };

  /* ---------- pembangunan dunia ---------- */
  const animals = [], bugs = [], ambient = { leaf: [], petal: [], pop: [] };
  D.build = function (api) {
    A = api; const { g, TS, WW, WH, objs, addCol, NPCS } = api; rnd = api.mulberry(2026);
    animals.length = bugs.length = 0;
    const occ = new Uint8Array(WW * WH);
    const mark = (tx0, ty0, tx1, ty1) => { for (let y = Math.max(0, ty0); y <= Math.min(WH - 1, ty1); y++)for (let x = Math.max(0, tx0); x <= Math.min(WW - 1, tx1); x++)occ[y * WW + x] = 1 };
    for (let i = 0; i < api.PATH.length; i++) if (api.PATH[i]) occ[i] = 1;
    api.colliders.forEach(c => mark(Math.floor(c.x / TS) - 0, Math.floor(c.y / TS) - 0, Math.floor((c.x + c.w) / TS), Math.floor((c.y + c.h) / TS)));
    NPCS.forEach(n => mark(n.x - 2, n.y - 3, n.x + 2, n.y + 1));
    [72, 30].forEach(b => mark(0, b - 2, WW - 1, b + 2));
    mark(12, 3, 17, 10);                                   // piala
    const free = (tx, ty, w, h, m) => { m = m || 0; for (let y = ty - m; y < ty + h + m; y++)for (let x = tx - m; x < tx + w + m; x++) { if (x < 1 || y < 3 || x >= WW - 1 || y >= WH - 3) return false; if (occ[y * WW + x]) return false } return true };
    const spot = (y0, y1, w, h, m, tries) => { for (let i = 0; i < (tries || 120); i++) { const tx = 2 + Math.floor(rnd() * (WW - 4 - w)), ty = y0 + Math.floor(rnd() * (y1 - y0 - h)); if (free(tx, ty, w, h, m)) { mark(tx, ty, tx + w - 1, ty + h - 1); return [tx, ty] } } return null };
    const Z = { pend: [73, 95], inti: [31, 71], tutup: [4, 29] };
    const prop = (img, px, py, col, yoff) => { objs.push({ y: py + (yoff || img.height), draw: c => c.drawImage(img, px, py) }); if (col) addCol(px + col[0], py + col[1], col[2], col[3]) };
    const anim = (img, w, h, frames, ms, px, py, yb) => objs.push({ y: py + (yb || h), draw: c => c.drawImage(img, (Math.floor(A.T() / ms + (px >> 3)) % frames) * w, 0, w, h, px, py, w, h) });

    /* rumah berasap */
    [['pend', 3], ['inti', 3], ['tutup', 2]].forEach(([z, n]) => { for (let i = 0; i < n; i++) { const s = spot(Z[z][0], Z[z][1], 4, 5, 0, 400); D.houses = (D.houses||0) + (s?1:0); if (!s) continue; const px = s[0] * TS, py = s[1] * TS - 8; objs.push({ y: py + 56, draw: c => c.drawImage(IMG.sw_rumah, (Math.floor(A.T() / 160 + s[0]) % 8) * 48, 0, 48, 56, px, py, 48, 56) }); addCol(px + 3, py + 36, 42, 18);
      // pagar kecil + bunga di depan rumah
      for (let k = 0; k < 3; k++)g.drawImage(IMG.t_pagar, px + k * 16 - 0, py + 58); addCol(px, py + 62, 48, 8); } });
    /* bunga & rumput (digambar ke tanah) */
    for (let i = 0; i < 260; i++) { const tx = 1 + Math.floor(rnd() * (WW - 2)), ty = 3 + Math.floor(rnd() * (WH - 6)); if (occ[ty * WW + tx]) continue; const col = Math.floor(rnd() * 6); g.drawImage(rnd() < .75 ? SP.flower[col] : SP.tuft, tx * TS + Math.floor(rnd() * 9), ty * TS + Math.floor(rnd() * 8)) }
    /* kelompok bunga besar (taman) */
    for (let k = 0; k < 18; k++) { const s = spot(5, WH - 5, 3, 2, 0, 60); if (!s) continue; const col = Math.floor(rnd() * 6); for (let j = 0; j < 7; j++)g.drawImage(SP.flower[(col + (j % 2)) % 6], s[0] * TS + (j * 7) % 40, s[1] * TS + ((j * 5) % 22)) }
    /* pot bunga */
    for (let i = 0; i < 16; i++) { const s = spot(5, WH - 5, 1, 1, 0, 60); if (!s) continue; prop(SP.pot[i % 6], s[0] * TS + 2, s[1] * TS - 4, [1, 8, 10, 6]) }
    /* lampu taman di tepi jalan utama */
    for (let y = 10; y < 94; y += 12) [13, 16].forEach(tx => { if (y > 27 && y < 33 || y > 69 && y < 75) return; const px = tx * TS + 2, py = y * TS - 18; prop(SP.lamp, px, py, [4, 28, 4, 5]); objs.push({ y: py + 40, draw: c => { c.globalAlpha = .55 + .25 * Math.sin(A.T() / 420 + y); c.drawImage(SP.glow, px - 14, py - 12); c.globalAlpha = 1 } }) });
    /* kebun sayur */
    const crops = [SP.carrot, SP.cabbage, SP.eggp, SP.tomato, SP.sprout];
    for (let f = 0; f < 5; f++) { const s = spot(6, WH - 8, 5, 3, 0, 500); D.farms = (D.farms||0) + (s?1:0); if (!s) continue; const tx0 = s[0], ty0 = s[1], kind = f % 5;
      for (let y = 0; y < 3; y++)for (let x = 0; x < 5; x++) { g.drawImage(SP.soil, (tx0 + x) * TS, (ty0 + y) * TS); const cr = crops[(kind + (y % 2)) % 4]; g.drawImage(rnd() < .85 ? cr : SP.sprout, (tx0 + x) * TS + 4, (ty0 + y) * TS + 3) }
      for (let x = 0; x < 5; x++)g.drawImage(IMG.t_pagar, (tx0 + x) * TS, (ty0 - 1) * TS < 48 ? 48 : (ty0 - 1) * TS);
      prop(SP.scare, (tx0 + 5) * TS - 4, (ty0 + 2) * TS - 12, [6, 22, 6, 6]) }
    /* lumbung jerami, tong, peti, bangku, sumur, papan, kotak pos, batu, tunggul, jamur */
    const scatter = (img, n, z, col, w, h) => { for (let i = 0; i < n; i++) { const s = spot(Z[z][0], Z[z][1], w || 2, h || 2, 0, 60); if (s) prop(img, s[0] * TS, s[1] * TS - (img.height - (h || 2) * TS) - 2, col) } };
    scatter(SP.hay, 4, 'inti', [2, 10, 16, 7], 2, 2); scatter(SP.hay, 2, 'pend', [2, 10, 16, 7], 2, 2);
    scatter(SP.barrel, 4, 'pend', [2, 6, 8, 7], 1, 1); scatter(SP.barrel, 3, 'inti', [2, 6, 8, 7], 1, 1);
    scatter(SP.crate, 3, 'pend', [1, 2, 12, 11], 1, 1); scatter(SP.crate, 3, 'tutup', [1, 2, 12, 11], 1, 1);
    scatter(SP.bench, 2, 'pend', [1, 5, 22, 7], 2, 1); scatter(SP.bench, 2, 'tutup', [1, 5, 22, 7], 2, 1); scatter(SP.bench, 1, 'inti', [1, 5, 22, 7], 2, 1);
    scatter(SP.well, 1, 'pend', [3, 14, 18, 13], 2, 2); scatter(SP.well, 1, 'inti', [3, 14, 18, 13], 2, 2);
    scatter(SP.sign, 5, 'pend', [6, 16, 4, 6], 1, 1); scatter(SP.sign, 4, 'inti', [6, 16, 4, 6], 1, 1);
    scatter(SP.mail, 2, 'pend', [4, 14, 4, 6], 1, 1);
    scatter(SP.rock, 9, 'pend', [1, 3, 10, 5], 1, 1); scatter(SP.rock, 9, 'inti', [1, 3, 10, 5], 1, 1); scatter(SP.rock, 5, 'tutup', [1, 3, 10, 5], 1, 1);
    scatter(SP.stump, 4, 'inti', [2, 6, 10, 5], 1, 1); scatter(SP.stump, 2, 'pend', [2, 6, 10, 5], 1, 1);
    for (let i = 0; i < 24; i++) { const s = spot(5, WH - 5, 1, 1, 0, 40); if (s) objs.push({ y: s[1] * TS + 14, draw: c => c.drawImage(SP.shroom, s[0] * TS + 4, s[1] * TS + 5) }) }
    /* teratai & ikan melompat di kolam */
    api.ponds.forEach((p, pi) => { const w = (p[2] - p[0] + 1) * TS, h = (p[3] - p[1] + 1) * TS; for (let i = 0; i < 3; i++) { const lx = p[0] * TS + 4 + Math.floor(rnd() * (w - 22)), ly = p[1] * TS + 3 + Math.floor(rnd() * (h - 14)); objs.push({ y: ly + 6, draw: c => c.drawImage(SP.lily, lx, ly) }) }
      bugs.push({ kind: 'fish', x: p[0] * TS + w / 2, y: p[1] * TS + h / 2, w, h, p, t: -rnd() * 4000 }); });
    /* bebek di kolam (animasi mengapung) */
    api.ponds.slice(0, 3).forEach((p, i) => animals.push({ kind: 'duck', x: p[0] * TS + 16 + i * 8, y: p[1] * TS + 16, hx: p[0] * TS + 8, hy: p[1] * TS + 8, hw: (p[2] - p[0] + 1) * TS - 20, hh: (p[3] - p[1] + 1) * TS - 20, tx: 0, ty: 0, wait: 0, dir: 1, sp: 6 }));
    /* hewan darat */
    const wander = (kind, z, n, sp, hr) => { for (let i = 0; i < n; i++) { const tx = 3 + Math.floor(rnd() * (WW - 6)), ty = Z[z][0] + 2 + Math.floor(rnd() * (Z[z][1] - Z[z][0] - 4)); if (occ[ty * WW + tx] && kind !== 'x') { i--; if (rnd() < .2) continue } animals.push({ kind, x: tx * TS, y: ty * TS, hx: tx * TS, hy: ty * TS, hr: hr || 60, tx: tx * TS, ty: ty * TS, wait: rnd() * 2, dir: rnd() < .5 ? -1 : 1, sp: sp, fr: 0, peck: 0 }) } };
    wander('cow', 'inti', 4, 7, 70); wander('chick', 'inti', 6, 11, 55); wander('chick', 'pend', 5, 11, 55); wander('cat', 'pend', 2, 14, 60); wander('chick', 'tutup', 3, 11, 50); wander('cat', 'tutup', 1, 14, 50);
    animals.forEach(a => { objs.push({ y: a.y, get ref() { return a }, draw: c => drawAnimal(c, a) }); });
    animals.forEach((a, i) => { const o = objs[objs.length - animals.length + i]; a._o = o });
    /* kupu-kupu & lebah */
    for (let i = 0; i < 16; i++)bugs.push({ kind: 'fly', x: 30 + rnd() * (WW * TS - 60), y: 80 + rnd() * (WH * TS - 160), ph: rnd() * 9, v: .6 + rnd() * .6, a: rnd() * 6.28, c: i % 2 });
    for (let i = 0; i < 5; i++)bugs.push({ kind: 'bee', x: 30 + rnd() * (WW * TS - 60), y: 80 + rnd() * (WH * TS - 160), ph: rnd() * 9, v: 1.2, a: rnd() * 6.28 });
    bugs.forEach(b => { if (b.kind === 'fly' || b.kind === 'bee') objs.push({ y: 9000 + 0, get yy() { return b.y }, draw: c => drawBug(c, b) }) });
    /* lampion di Zona Hasil, hati, nada, bola, kembang api dekat NPC tertentu */
    [[11, 21], [18, 21], [11, 26], [18, 26], [6, 20], [24, 20]].forEach(([tx, ty], i) => anim(IMG.sw_lampion, 40, 44, 8, 170, tx * TS - 14, ty * TS - 30, 44));
    const near = (id, f) => { const n = NPCS.find(x => x.id === id); if (n) f(n) };
    near('kak_nada', n => anim(IMG.sw_nada, 32, 32, 8, 160, n.x * TS + 10, n.y * TS - 52, 90));
    near('dik_simak', n => anim(IMG.sw_bola, 24, 32, 8, 130, n.x * TS + 14, n.y * TS - 30, 90));
    near('bu_refleksi', n => objs.push({ y: n.y * TS + 90, draw: c => c.drawImage(IMG.sw_hati, (Math.floor(A.T() / 250) % 3) * 16, 0, 16, 16, n.x * TS + 14, n.y * TS - 48 - Math.sin(A.T() / 300) * 2, 16, 16) }));
    near('bu_tuntas', n => objs.push({ y: n.y * TS + 200, draw: c => { const ph = Math.floor(A.T() / 130) % 36; if (ph < 12) c.drawImage(IMG.sw_api, ph * 48, 0, 48, 48, n.x * TS - 64, n.y * TS - 110, 48, 48); else if (ph > 18 && ph < 30) c.drawImage(IMG.sw_api, (ph - 18) * 48, 0, 48, 48, n.x * TS + 18, n.y * TS - 120, 48, 48) } }));
    /* kelopak berguguran */
    ambient.leaf.length = 0;
    for (let i = 0; i < 40; i++)ambient.leaf.push({ x: rnd() * 400, y: rnd() * 300, v: 6 + rnd() * 10, s: 10 + rnd() * 18, k: Math.floor(rnd() * 4), pet: rnd() < .45, ph: rnd() * 9 });
  };

  function drawAnimal(c, a) {
    let im, w, h;
    if (a.kind === 'cow') { im = SP.cow[a.fr]; } else if (a.kind === 'cat') { im = SP.cat[a.fr] } else if (a.kind === 'chick') { im = a.peck > 0 ? SP.chickPeck : SP.chick[a.fr] } else if (a.kind === 'duck') { im = SP.duck } else return;
    w = im.width; h = im.height;
    c.save(); c.translate(Math.round(a.x), Math.round(a.y));
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0, 0, w * .38, 2.2, 0, 0, 7); c.fill();
    if (a.kind === 'duck') { c.fillStyle = 'rgba(255,255,255,.5)'; c.beginPath(); c.ellipse(0, 0, w * .55, 2.6, 0, 0, 7); c.fill() }
    c.scale(a.dir, 1); c.drawImage(im, -w / 2, -h + 1 + (a.kind === 'duck' ? Math.sin(A.T() / 400 + a.x) * .6 : 0)); c.restore();
  }
  function drawBug(c, b) {
    if (b.kind === 'fly') { const f = Math.floor(A.T() / 120 + b.ph) % 2; c.drawImage((b.c ? SP.fly2 : SP.fly)[f], Math.round(b.x) - 4, Math.round(b.y - 14 + Math.sin(A.T() / 300 + b.ph) * 3)) }
    else if (b.kind === 'bee') { const f = Math.floor(A.T() / 60) % 2; c.drawImage(SP.bee[f], Math.round(b.x) - 4, Math.round(b.y - 10 + Math.sin(A.T() / 150 + b.ph) * 2)) }
  }
  function walkable(x, y) { return !A.blocked(x, y) }
  D.update = function (dt, T, player) {
    animals.forEach(a => {
      if (a.kind === 'duck') { a.wait -= dt; if (a.wait <= 0) { a.tx = a.hx + rnd() * a.hw; a.ty = a.hy + rnd() * a.hh; a.wait = 2 + rnd() * 3 } }
      else { a.wait -= dt; if (a.peck > 0) a.peck -= dt;
        if (a.wait <= 0 && a.peck <= 0) { if (a.kind === 'chick' && rnd() < .4) { a.peck = .8 + rnd() } else { const nx = a.hx + (rnd() - .5) * 2 * a.hr, ny = a.hy + (rnd() - .5) * 2 * a.hr * .7; if (walkable(nx, ny)) { a.tx = nx; a.ty = ny } } a.wait = 1.2 + rnd() * 3 }
        const pd = Math.hypot(player.x - a.x, player.y - a.y); if (pd < 26 && a.kind === 'chick') { const ang = Math.atan2(a.y - player.y, a.x - player.x), nx = a.x + Math.cos(ang) * 30, ny = a.y + Math.sin(ang) * 20; if (walkable(nx, ny)) { a.tx = nx; a.ty = ny; a.peck = 0 } } }
      const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy);
      if (d > 1.5 && a.peck <= 0) { const sp = (a.kind === 'chick' && Math.hypot(player.x - a.x, player.y - a.y) < 30 ? 2.2 : 1) * a.sp * dt, nx = a.x + dx / d * sp, ny = a.y + dy / d * sp; if (a.kind === 'duck' || walkable(nx, ny)) { a.x = nx; a.y = ny; if (Math.abs(dx) > 1) a.dir = dx < 0 ? -1 : 1; a.fr = Math.floor(T / 180) % 2 } else { a.tx = a.x; a.ty = a.y } } else a.fr = 0;
      if (a._o) a._o.y = a.y;
    });
    bugs.forEach(b => {
      if (b.kind === 'fly' || b.kind === 'bee') { b.a += (Math.sin(T / 700 + b.ph) * 1.6) * dt; b.x += Math.cos(b.a) * 16 * b.v * dt; b.y += Math.sin(b.a) * 11 * b.v * dt; if (b.x < 12) b.a = 0; if (b.x > 468) b.a = Math.PI; if (b.y < 50) b.a = 1.5; if (b.y > 1520) b.a = -1.5 }
    });
  };
  /* efek di atas objek: ikan melompat, kelopak/daun jatuh */
  D.fx = function (c, camX, camY, VW, VH, T) {
    bugs.forEach(b => { if (b.kind !== 'fish') return; const t = (T - b.t) % 6500; if (t < 700) { const u = t / 700, fx = b.x + (b.p[0] * 0 + Math.sin(b.p[1]) * 14), y = b.y - Math.sin(u * Math.PI) * 14; c.save(); c.translate(fx, y); c.rotate((u - .5) * 2.2); c.fillStyle = '#ff9f43'; c.fillRect(-4, -2, 8, 4); c.fillStyle = '#ffd08a'; c.fillRect(-4, 0, 7, 2); c.fillStyle = '#ff6b3d'; c.fillRect(-7, -2, 3, 4); c.fillStyle = '#111'; c.fillRect(2, -1, 1, 1); c.restore(); if (u < .15 || u > .85) { c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(fx - 5, b.y + 2, 10, 1); c.fillRect(fx - 3, b.y + 4, 6, 1) } } });
    ambient.leaf.forEach(l => { const x = ((l.x + T / 1000 * l.v * 1.4 + Math.sin(T / 900 + l.ph) * 8) % (VW + 20) + (VW + 20)) % (VW + 20) - 10, y = ((l.y + T / 1000 * l.v * .9) % (VH + 20) + (VH + 20)) % (VH + 20) - 10; const im = l.pet ? SP.petal[l.k % 3] : SP.leaf[l.k]; c.drawImage(im, Math.round(camX + x), Math.round(camY + y)) });
  };
})();
