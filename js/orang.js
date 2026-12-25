/* =====================================================================
   PPOrang - karakter animasi buatan kode (vektor, tajam di ukuran berapa pun)
   14 karakter, 4 arah (kanan, kiri, bawah/depan, atas/belakang), jalan + diam.

   PAKAI:
     <script src="js/orang.js"></script>
     PPOrang.draw(ctx, x, y, skala, PPOrang.CHARS.ujang.o, waktuDetik, {jalan:true, arah:'kanan'});
   (x,y) = titik kaki. Tinggi karakter = sekitar 86 * skala piksel.
   arah: 'kanan' | 'kiri' | 'bawah' | 'atas'
   Opsi pakaian ada di PPOrang.CHARS[id].o (boleh dibuat sendiri).
   ===================================================================== */
(function (root) {
  'use strict';
  const OL = '#2b1a12';
  function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  /* =====================================================================
     KOSTUM: pakaian adat dan busana ibadah (o.kos = nama kostum)
     badan(c,g) digambar di atas badan; kepala(c,g) di atas rambut (origin = pusat kepala).
     g = {v:'d'|'b'|'s' (depan/belakang/samping), w:setengah lebar badan, hx, hy, sw:ayunan kain}
     ===================================================================== */
  const GOLD = '#f2c230', GOLD2 = '#b8860b';
  const poly = (c, p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
  const fl = (c, col) => { c.fillStyle = col; c.fill(); };
  const ol = (c, w) => { c.lineWidth = w || 2; c.strokeStyle = OL; c.stroke(); };
  const dot = (c, x, y, r, col, line) => { c.beginPath(); c.arc(x, y, r, 0, 7); fl(c, col); if (line) ol(c, line); };
  function kainPoly(g) { const s = g.sw || 0; return g.v === 's' ? [[-10, -31], [10, -31], [15 + s * .6, -3], [-15 + s * .3, -3]] : [[-14, -30], [14, -30], [17, -4], [-17, -4]]; }
  function kain(c, g, base, ink, mode, ink2) {
    const P = kainPoly(g); poly(c, P); fl(c, base); c.save(); poly(c, P); c.clip();
    if (mode === 'batik') { c.strokeStyle = ink; c.lineWidth = 1.1; for (let y = -30; y < -2; y += 7) for (let x = -20; x < 20; x += 8) { const o = ((y + 30) / 7 % 2) * 4; c.beginPath(); c.moveTo(x + o, y); c.lineTo(x + o + 4, y + 3.5); c.lineTo(x + o, y + 7); c.lineTo(x + o - 4, y + 3.5); c.closePath(); c.stroke(); dot(c, x + o, y + 3.5, 1, ink); } }
    else if (mode === 'check') { c.strokeStyle = ink; c.globalAlpha = .75; c.lineWidth = 1.6; for (let x = -20; x < 20; x += 5) { c.beginPath(); c.moveTo(x, -31); c.lineTo(x, -3); c.stroke(); } for (let y = -30; y < -2; y += 5) { c.beginPath(); c.moveTo(-20, y); c.lineTo(20, y); c.stroke(); } c.globalAlpha = 1; }
    else if (mode === 'poleng') { c.fillStyle = ink; for (let y = -30, r = 0; y < -2; y += 5, r++) for (let x = -20 + (r % 2) * 5; x < 20; x += 10) c.fillRect(x, y, 5, 5); }
    else if (mode === 'songket') { c.fillStyle = ink; for (let y = -26; y < -2; y += 6) for (let x = -18; x < 18; x += 6) { c.fillRect(x + (y % 12 ? 3 : 0), y, 3, 2); } c.fillStyle = ink2 || ink; c.fillRect(-20, -10, 40, 3); }
    c.restore(); poly(c, P); ol(c, 2.2);
  }
  function jak(c, g, col, h) { rr(c, -g.w, -52, g.w * 2, h || 24, 8); fl(c, col); ol(c, 2); }
  function belt(c, g, col, buckle) { rr(c, -g.w - .5, -33, g.w * 2 + 1, 5, 2); fl(c, col); ol(c, 1.8); if (g.v === 'd' && buckle) dot(c, 0, -30.5, 2.2, buckle, 1.4); }
  function kancing(c, g, ys, col) { if (g.v === 'd') ys.forEach(y => dot(c, 0, y, 1.5, col, 1)); else if (g.v === 's') ys.forEach(y => dot(c, g.w - 2.5, y, 1.4, col, 1)); }
  function feather(c, a, len, w, col, col2) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -len / 2, w, len / 2, 0, 0, 7); fl(c, col); ol(c, 1.6); if (col2) { c.beginPath(); c.ellipse(0, -len * .62, w * .55, len * .22, 0, 0, 7); fl(c, col2); } c.restore(); }
  function frangipani(c, x, y, r) { for (let i = 0; i < 5; i++) { c.save(); c.translate(x, y); c.rotate(i * 1.2566); c.beginPath(); c.ellipse(0, -r * .8, r * .55, r * .9, 0, 0, 7); fl(c, '#fffdf2'); ol(c, 1); c.restore(); } dot(c, x, y, r * .35, '#ffc400'); }
  const head = (c, g, f) => { c.save(); c.translate(g.hx, g.hy); f(c, g.v === 's' ? 1 : 0, g.v); c.restore(); };

  /* ---------- SERAGAM SEKOLAH per hari (ubah warna di sini) ---------- */
  const SR = {
    senin:  { nama: 'Senin',  ket: 'Putih Merah',      atas: '#ffffff', bawah: '#c62828', kerah: '#ffffff', dasi: '#c62828', hc: '#ffffff', pola: 'kemeja', warna: '#c62828' },
    selasa: { nama: 'Selasa', ket: 'Batik Biru',       atas: '#2c5aa8', bawah: '#1b2a5e', kerah: '#1b3f86', dasi: null,      hc: '#1b3f86', pola: 'batik',  warna: '#2c5aa8', motif: '#f3dfa8' },
    rabu:   { nama: 'Rabu',   ket: 'Pramuka',          atas: '#c9a263', bawah: '#6b4a2a', kerah: '#a8803f', dasi: null,      hc: '#8a5a2b', pola: 'pramuka', warna: '#a8803f' },
    kamis:  { nama: 'Kamis',  ket: 'Hijau Sekolah',    atas: '#3fa34d', bawah: '#1d5a3a', kerah: '#ffffff', dasi: '#f2c230', hc: '#2f8a3d', pola: 'kemeja', warna: '#3fa34d' },
    jumat:  { nama: 'Jumat',  ket: 'Olahraga',         atas: '#f6c21c', bawah: '#4b4b55', kerah: '#2a4aa0', dasi: null,      hc: '#f6c21c', pola: 'olahraga', warna: '#f6c21c' }
  };
  const HARI = ['senin', 'selasa', 'rabu', 'kamis', 'jumat'];
  const lencana = (c, x, y, k, col) => { c.beginPath(); c.moveTo(x - 3.4 * k, y - 3.6 * k); c.lineTo(x + 3.4 * k, y - 3.6 * k); c.lineTo(x + 3.4 * k, y + 1 * k); c.quadraticCurveTo(x, y + 5.4 * k, x - 3.4 * k, y + 1 * k); c.closePath(); fl(c, col); ol(c, 1.2); c.fillStyle = '#ffd54f'; c.beginPath(); c.arc(x, y - .8 * k, 1.3 * k, 0, 7); c.fill(); };
  const SERAGAM = {
    badan(c, g) {
      const o = g.o, p = SR[o.sr] || SR.senin, v = g.v, w = g.w, side = v === 's', front = v === 'd', girl = !!o.cew, hij = o.hs === 'hijab', F = o.srp || { atas: 1, bawah: 1, aks: 1 };
      // pola badan
      c.save(); rr(c, -w, -52, w * 2, 31, 8); c.clip();
      if (!F.atas) { } else if (p.pola === 'batik') {
        c.strokeStyle = p.motif; c.fillStyle = p.motif; c.lineWidth = 1.1; c.globalAlpha = .9;
        for (let r = 0; r < 5; r++) for (let q = -2; q < 4; q++) { const x = q * 9 + (r % 2 ? 4.5 : 0) - (side ? 2 : 0), y = -49 + r * 7; c.beginPath(); c.arc(x, y, 2.6, 0, 7); c.stroke(); c.beginPath(); c.arc(x, y, .9, 0, 7); c.fill(); c.beginPath(); c.moveTo(x + 4.5, y - 3); c.quadraticCurveTo(x + 6.5, y, x + 4.5, y + 3); c.stroke(); }
        c.globalAlpha = 1;
      } else if (p.pola === 'olahraga') {
        c.fillStyle = p.bawah; c.fillRect(-w, -52, 4, 31); c.fillRect(w - 4, -52, 4, 31); c.fillStyle = '#fff'; c.fillRect(-w + 4, -52, 1.6, 31); c.fillRect(w - 5.6, -52, 1.6, 31);
      } else if (p.pola === 'pramuka') {
        c.fillStyle = 'rgba(80,50,10,.18)'; c.fillRect(-w, -33, w * 2, 12);
      }
      c.restore(); rr(c, -w, -52, w * 2, 31, 8); ol(c, 2.4);
      // rok / celana
      if (F.bawah && girl && (hij || o.rokPanjang)) { const P = kainPoly(g); poly(c, P); fl(c, p.bawah); c.save(); poly(c, P); c.clip(); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 1.4; for (let i = -16; i <= 16; i += 4) { c.beginPath(); c.moveTo(i * .75, -30); c.lineTo(i * 1.2 + (g.sw || 0) * .3, -4); c.stroke(); } c.restore(); poly(c, P); ol(c, 2.2); }
      else if (F.bawah && girl && front) { c.save(); c.beginPath(); c.moveTo(-14, -30); c.lineTo(14, -30); c.lineTo(19, -9); c.lineTo(-19, -9); c.closePath(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.22)'; c.lineWidth = 1.3; for (let i = -5; i <= 5; i++) { c.beginPath(); c.moveTo(i * 2.6, -30); c.lineTo(i * 3.6, -9); c.stroke(); } c.restore(); }
      if (!girl || hij) { /* sabuk */ }
      if (!F.bawah) { }
      else if (!(girl && (hij || o.rokPanjang))) belt(c, g, p.pola === 'pramuka' ? '#4a2d12' : '#2a1a10', '#e0b030');
      else { rr(c, -w - .5, -33, w * 2 + 1, 4.4, 2); fl(c, p.pola === 'pramuka' ? '#4a2d12' : p.bawah); ol(c, 1.6); }
      // kerah
      if (v !== 'b') {
        if (F.atas && (p.pola === 'kemeja' || p.pola === 'pramuka')) {
          const k = p.kerah; if (front) { c.beginPath(); c.moveTo(0, -46); c.lineTo(-8.5, -52); c.lineTo(-6, -43.5); c.closePath(); fl(c, k); ol(c, 1.6); c.beginPath(); c.moveTo(0, -46); c.lineTo(8.5, -52); c.lineTo(6, -43.5); c.closePath(); fl(c, k); ol(c, 1.6); }
          else { c.beginPath(); c.moveTo(w - 9, -52); c.lineTo(w - 1, -52); c.lineTo(w - 4, -44); c.closePath(); fl(c, k); ol(c, 1.6); }
        }
        if (F.atas && p.pola === 'batik') { if (front) { c.beginPath(); c.moveTo(-6, -52); c.lineTo(0, -45); c.lineTo(6, -52); c.lineWidth = 3.4; c.strokeStyle = p.kerah; c.stroke(); c.lineWidth = 1; c.strokeStyle = OL; c.stroke(); } else { c.beginPath(); c.arc(w - 2, -51, 3, 0, 7); fl(c, p.kerah); ol(c, 1.4); } }
        if (F.atas && p.pola === 'olahraga') { if (front) { c.beginPath(); c.arc(0, -52, 7, .1, Math.PI - .1); c.lineWidth = 3.6; c.strokeStyle = p.bawah; c.stroke(); c.lineWidth = 1; c.strokeStyle = OL; c.stroke(); } else { c.beginPath(); c.arc(w - 4, -51, 3, 0, 7); fl(c, p.bawah); ol(c, 1.2); } }
        // dasi / kacu
        if (F.aks && p.dasi && front) { c.beginPath(); c.moveTo(-2.4, -46); c.lineTo(2.4, -46); c.lineTo(3.8, -30); c.lineTo(0, -26.5); c.lineTo(-3.8, -30); c.closePath(); fl(c, p.dasi); ol(c, 1.5); c.beginPath(); c.moveTo(-2.8, -48); c.lineTo(2.8, -48); c.lineTo(1.6, -45); c.lineTo(-1.6, -45); c.closePath(); fl(c, p.dasi); ol(c, 1.3); }
        if (F.aks && p.dasi && side) { c.beginPath(); c.moveTo(w - 4, -46); c.lineTo(w - 0, -44); c.lineTo(w - 1, -30); c.lineTo(w - 5, -29); c.closePath(); fl(c, p.dasi); ol(c, 1.4); }
        if ((F.kacu === undefined ? F.aks : F.kacu) && p.pola === 'pramuka') { if (front) { c.beginPath(); c.moveTo(-7.5, -51); c.lineTo(7.5, -51); c.lineTo(0, -36); c.closePath(); fl(c, '#c62828'); c.save(); c.clip(); c.fillStyle = '#fff'; c.fillRect(-9, -52, 9, 18); c.restore(); c.beginPath(); c.moveTo(-7.5, -51); c.lineTo(7.5, -51); c.lineTo(0, -36); c.closePath(); ol(c, 1.5); dot(c, 0, -46.5, 1.7, '#e0b030', 1); } else { c.beginPath(); c.moveTo(w - 8, -51); c.lineTo(w, -50); c.lineTo(w - 4, -38); c.closePath(); fl(c, '#c62828'); ol(c, 1.4); } }
        // kancing / saku / lencana
        if (front && F.atas) {
          if (p.pola !== 'olahraga') { c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -33); c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.35)'; c.stroke(); kancing(c, g, [-41, -37], '#f5f5f5'); }
          if (p.pola === 'pramuka') { for (const x of [-10.5, 3.5]) { rr(c, x, -43, 7.5, 8, 1.4); fl(c, '#b88f4e'); ol(c, 1.2); c.beginPath(); c.moveTo(x, -41); c.lineTo(x + 7.5, -41); c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.45)'; c.stroke(); } lencana(c, -6.7, -39, .8, '#2e7d32'); }
          else if (p.pola === 'olahraga') { c.beginPath(); c.arc(-6.5, -42, 3.6, 0, 7); fl(c, '#fff'); ol(c, 1.2); c.fillStyle = p.bawah; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 1.1 : 2.6; c.lineTo(-6.5 + Math.cos(a) * r, -42 + Math.sin(a) * r); } c.closePath(); c.fill(); c.font = 'bold 5px sans-serif'; c.textAlign = 'center'; c.fillStyle = p.bawah; c.fillText('SD', 6.5, -37); }
          else { lencana(c, 7.5, -42, 1, p.pola === 'batik' ? '#c62828' : '#e53935'); rr(c, -10.5, -36, 6, 4, 1); fl(c, '#fff'); ol(c, 1); }
        }
        if (o.kalung && front) { c.beginPath(); c.moveTo(-5.5, -52); c.quadraticCurveTo(0, -42, 5.5, -52); c.lineWidth = 1.2; c.strokeStyle = '#e0b030'; c.stroke(); c.fillStyle = '#e0b030'; c.fillRect(-.7, -44.6, 1.4, 5); c.fillRect(-2, -43.2, 4, 1.3); }
      }
    },
    kepala(c, g) {
      const o = g.o, p = SR[o.sr] || SR.senin, F = o.srp || { atas: 1, bawah: 1, aks: 1 };
      if (o.hs === 'hijab' || g.v === 'b') return;
      if (p.pola === 'pramuka' && (F.baret === undefined ? F.aks : F.baret)) head(c, g, (c, sd, v) => { c.beginPath(); c.ellipse(sd ? -2 : 0, -10.5, sd ? 17 : 17.5, 8.4, sd ? -.08 : 0, Math.PI, 0); c.lineTo(sd ? 14 : 17.5, -9); c.quadraticCurveTo(0, -5, sd ? -17 : -17.5, -9); c.closePath(); fl(c, '#8a5a2b'); ol(c, 2); c.beginPath(); c.arc(sd ? 6 : 0, -14, 2.3, 0, 7); fl(c, '#e0b030'); ol(c, 1); });
      else if (p.pola === 'olahraga' && !o.cew && F.atas) head(c, g, (c, sd, v) => { c.beginPath(); c.moveTo(-16.4, -6); c.quadraticCurveTo(0, -12, 16.4, -6); c.lineTo(16.4, -3); c.quadraticCurveTo(0, -9, -16.4, -3); c.closePath(); fl(c, '#fff'); ol(c, 1.4); });
    }
  };
  const KOS = {
    seragam: null,
    jawa: {
      badan(c, g) { kain(c, g, '#7a4a1e', '#e9c46a', 'batik'); jak(c, g, '#1f2d5a', 22); kancing(c, g, [-47, -42, -37], GOLD); belt(c, g, '#5a3416', GOLD); if (g.v === 'b') { c.beginPath(); c.moveTo(0, -40); c.lineTo(0, -22); c.lineWidth = 3; c.strokeStyle = '#3a2010'; c.stroke(); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.beginPath(); c.moveTo(-16, -5); c.quadraticCurveTo(-15, -26, 0, -26); c.quadraticCurveTo(15, -26, 16, -5); c.lineTo(16, -1); c.lineTo(-16, -1); c.closePath(); fl(c, '#6b3f1d'); ol(c, 2); c.fillStyle = '#e9c46a'; for (let i = -2; i <= 2; i++) { poly(c, [[i * 5, -16], [i * 5 + 2.5, -13], [i * 5, -10], [i * 5 - 2.5, -13]]); c.fill(); } c.fillStyle = '#3a2010'; c.fillRect(-16, -5, 32, 4); if (v !== 'd') dot(c, sd ? -16 : 0, -7, 4.5, '#5a3416', 2); }); }
    },
    sunda: {
      badan(c, g) { kain(c, g, '#8a5a2b', '#f1d58a', 'batik'); jak(c, g, '#1e8e7e', 22); if (g.v === 'd') { poly(c, [[-5, -52], [0, -44], [5, -52]]); fl(c, '#fff4d6'); ol(c, 1.4); } c.save(); rr(c, -g.w, -52, g.w * 2, 24, 8); c.clip(); c.beginPath(); c.moveTo(-g.w - 2, -48); c.lineTo(g.w + 2, -28); c.lineWidth = 6; c.strokeStyle = '#ffd24a'; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = '#c28a00'; c.stroke(); c.restore(); belt(c, g, '#ffd24a', null); },
      kepala(c, g) { head(c, g, (c, sd, v) => { const bx = v === 'd' ? 0 : v === 'b' ? 0 : -9; dot(c, bx, -24, 8, '#1b1b1b', 2); for (let i = 0; i < 8; i++) { const a = i * .785; dot(c, bx + Math.cos(a) * 9, -24 + Math.sin(a) * 9, 1.7, '#fffdf2', .8); } dot(c, bx, -24, 3, '#ffd24a', 1); }); }
    },
    bali: {
      badan(c, g) { kain(c, g, '#7b1fa2', GOLD, 'songket', '#ffd24a'); jak(c, g, '#f2b705', 21); if (g.v === 'd') { for (let i = 0; i < 3; i++) dot(c, -4 + i * 4, -46, 1.3, '#fff3c4'); } c.save(); rr(c, -g.w - .5, -34, g.w * 2 + 1, 7, 2); fl(c, '#d6336c'); ol(c, 2); c.restore(); if (g.v === 'd') { c.beginPath(); c.moveTo(-4, -28); c.lineTo(-6, -12); c.lineTo(0, -16); c.lineTo(6, -12); c.lineTo(4, -28); fl(c, '#ffd24a'); ol(c, 1.4); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.save(); c.translate(sd ? -2 : 0, -14); for (const a of [-.9, -.45, 0, .45, .9]) { c.save(); c.rotate(a); c.beginPath(); c.ellipse(0, -13, 3.2, 8, 0, 0, 7); fl(c, GOLD); ol(c, 1.4); c.restore(); } c.restore(); c.beginPath(); c.moveTo(-15, -6); c.quadraticCurveTo(0, -15, 15, -6); c.lineTo(15, -2); c.lineTo(-15, -2); c.closePath(); fl(c, GOLD); ol(c, 1.8); const fx = v === 's' ? [-9, 3] : [-12, 12, 0]; fx.forEach(x => frangipani(c, x, -7, 4.2)); }); }
    },
    minang: {
      badan(c, g) { kain(c, g, '#1b1b1b', GOLD, 'songket', '#f2c230'); jak(c, g, '#b71c1c', 23); c.save(); rr(c, -g.w, -52, g.w * 2, 23, 8); c.clip(); c.fillStyle = GOLD; c.fillRect(-g.w, -52, g.w * 2, 3); c.fillRect(-g.w, -32, g.w * 2, 3); c.restore(); if (g.v === 'd') for (let i = 0; i < 4; i++) dot(c, -6 + i * 4, -47, 1.3, GOLD); },
      kepala(c, g) { head(c, g, (c, sd) => { c.save(); if (sd) c.scale(.8, 1); c.beginPath(); c.moveTo(-17, -4); c.lineTo(-18, -14); c.quadraticCurveTo(-27, -22, -20, -33); c.quadraticCurveTo(-13, -26, -6, -22); c.quadraticCurveTo(0, -20, 6, -22); c.quadraticCurveTo(13, -26, 20, -33); c.quadraticCurveTo(27, -22, 18, -14); c.lineTo(17, -4); c.closePath(); fl(c, '#c62828'); ol(c, 2); c.fillStyle = GOLD; c.fillRect(-17.5, -9, 35, 4); dot(c, 0, -7, 2.2, '#fff3c4', 1); dot(c, -20, -31, 1.6, GOLD); dot(c, 20, -31, 1.6, GOLD); c.restore(); }); }
    },
    batak: {
      badan(c, g) { kain(c, g, '#1b1b1b', '#b71c1c', 'songket', '#f5f5f5'); jak(c, g, '#222', 22); c.save(); rr(c, -g.w, -52, g.w * 2, 24, 8); c.clip(); const cols = ['#c62828', '#1b1b1b', '#f5f5f5', '#c62828']; c.save(); c.beginPath(); c.moveTo(-g.w - 4, -53); c.lineTo(g.w + 4, -25); const dx = -2.5; for (let i = 0; i < 4; i++) { c.save(); c.translate(0, i * 2.6 - 4); c.beginPath(); c.moveTo(-g.w - 4, -53); c.lineTo(g.w + 4, -25); c.lineWidth = 2.6; c.strokeStyle = cols[i]; c.stroke(); c.restore(); } c.restore(); c.restore(); c.save(); poly(c, kainPoly(g)); c.clip(); for (let i = 0; i < 3; i++) { c.fillStyle = ['#c62828', '#f5f5f5', '#c62828'][i]; c.fillRect(-20, -9 + i * 2.6, 40, 2.4); } c.restore(); },
      kepala(c, g) { head(c, g, (c, sd, v) => { const cols = ['#c62828', '#f5f5f5', '#1b1b1b', '#c62828']; c.save(); c.beginPath(); c.moveTo(-17, -7); c.quadraticCurveTo(0, -16, 17, -7); c.lineTo(17, -2); c.quadraticCurveTo(0, -11, -17, -2); c.closePath(); fl(c, '#c62828'); ol(c, 1.8); c.clip(); for (let i = 0; i < 4; i++) { c.fillStyle = cols[i]; c.fillRect(-18, -15 + i * 3.2, 36, 1.6); } c.restore(); poly(c, [[-17, -4], [-23, 0], [-19, 3], [-15, -1]]); fl(c, '#c62828'); ol(c, 1.6); }); }
    },
    papua: {
      badan(c, g) { const S = kainPoly(g); poly(c, S); fl(c, '#c9a227'); c.save(); poly(c, S); c.clip(); c.strokeStyle = '#7a5a10'; c.lineWidth = 1.5; for (let x = -18; x <= 18; x += 3) { c.beginPath(); c.moveTo(x, -20); c.lineTo(x * 1.15, -3); c.stroke(); } c.restore(); c.beginPath(); c.moveTo(-17, -4); for (let x = -17; x <= 17; x += 3.4) { c.lineTo(x + 1.7, 0); c.lineTo(x + 3.4, -4); } c.closePath(); fl(c, '#c9a227'); ol(c, 1.8); poly(c, [[-g.w, -33], [g.w, -33], [g.w, -28], [-g.w, -28]]); fl(c, '#b71c1c'); ol(c, 1.6); const n = g.v === 's' ? 5 : 9; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1, x = t * (g.w - 2), y = -52 + (1 - t * t) * 11; dot(c, x, y + 4, 2.1, i % 2 ? '#ffffff' : '#e53935', 1.1); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.save(); c.translate(sd ? -3 : 0, -8); const cols = ['#e53935', '#fdd835', '#1e88e5', '#43a047', '#fb8c00']; for (let i = -4; i <= 4; i++) feather(c, i * .27, 26 - Math.abs(i) * 1.2, 3.4, cols[Math.abs(i) % 5], i % 2 ? '#fff' : null); c.restore(); c.beginPath(); c.moveTo(-16, -6); c.quadraticCurveTo(0, -14, 16, -6); c.lineTo(16, -2); c.lineTo(-16, -2); c.closePath(); fl(c, '#fff'); ol(c, 1.8); for (let i = -3; i <= 3; i++) dot(c, i * 4.5, -5.2, 1.5, i % 2 ? '#e53935' : '#1b1b1b'); }); }
    },
    dayak: {
      badan(c, g) { kain(c, g, '#8b1a1a', '#fdd835', 'batik'); jak(c, g, '#1b1b1b', 24); c.save(); rr(c, -g.w, -52, g.w * 2, 24, 8); c.clip(); for (let r = 0; r < 3; r++) for (let x = -g.w - 2; x < g.w + 2; x += 5) { poly(c, [[x + (r % 2) * 2.5, -48 + r * 7], [x + 2.5 + (r % 2) * 2.5, -42 + r * 7], [x + 5 + (r % 2) * 2.5, -48 + r * 7]]); fl(c, (x / 5 + r) % 2 ? '#e53935' : '#fdd835'); } c.restore(); poly(c, [[-g.w, -33], [g.w, -33], [g.w, -28], [-g.w, -28]]); fl(c, '#fdd835'); ol(c, 1.6); },
      kepala(c, g) { head(c, g, (c, sd) => { c.save(); c.translate(sd ? -3 : 0, -8); for (let i = -3; i <= 3; i++) { c.save(); c.rotate(i * .22); c.beginPath(); c.ellipse(0, -17, 3.6, 17, 0, 0, 7); fl(c, '#1b1b1b'); ol(c, 1.6); for (let k = 0; k < 3; k++) { c.fillStyle = '#fff'; c.fillRect(-3.4, -30 + k * 8, 6.8, 2.6); } c.restore(); } c.restore(); c.beginPath(); c.moveTo(-16, -6); c.quadraticCurveTo(0, -14, 16, -6); c.lineTo(16, -2); c.lineTo(-16, -2); c.closePath(); fl(c, '#e53935'); ol(c, 1.8); for (let i = -3; i <= 3; i++) dot(c, i * 4.5, -5, 1.5, i % 2 ? '#fdd835' : '#fff'); }); }
    },
    bugis: {
      badan(c, g) { kain(c, g, '#b71c1c', '#2e7d32', 'check'); jak(c, g, '#1b1b1b', 23); kancing(c, g, [-48, -43, -38, -33], GOLD); if (g.v === 'd') { c.beginPath(); c.moveTo(-4, -52); c.lineTo(-4, -49); c.moveTo(4, -52); c.lineTo(4, -49); c.lineWidth = 3; c.strokeStyle = GOLD; c.stroke(); } belt(c, g, '#b8860b', GOLD); },
      kepala(c, g) { head(c, g, (c, sd) => { c.beginPath(); c.moveTo(-14, -4); c.lineTo(-13, -17); c.quadraticCurveTo(0, -22, 13, -17); c.lineTo(14, -4); c.closePath(); fl(c, '#1b1b1b'); ol(c, 2); c.fillStyle = GOLD; c.fillRect(-14, -8, 28, 4); for (let i = -2; i <= 2; i++) dot(c, i * 5, -13, 1.2, GOLD); }); }
    },
    koko: {
      badan(c, g) { kain(c, g, '#1565c0', '#e3f2fd', 'check'); jak(c, g, '#fafafa', 22); if (g.v === 'd') { c.beginPath(); c.moveTo(0, -52); c.lineTo(0, -31); c.lineWidth = 1.4; c.strokeStyle = '#9aa7b0'; c.stroke(); kancing(c, g, [-47, -42, -37], '#c9a227'); c.beginPath(); c.moveTo(-6, -52); c.lineTo(0, -45); c.lineTo(6, -52); c.lineWidth = 2; c.strokeStyle = '#c9a227'; c.stroke(); } belt(c, g, '#0d47a1', null); },
      kepala() {}
    },
    mukena: {
      badan(c, g) { c.save(); rr(c, -g.w - 1, -52, g.w * 2 + 2, 44, 10); c.clip(); c.fillStyle = '#fff'; c.fillRect(-g.w - 1, -52, g.w * 2 + 2, 44); c.restore(); c.fillStyle = '#e8e0f5'; for (let x = -g.w; x <= g.w; x += 4.7) { c.beginPath(); c.arc(x, -9, 2.6, 0, Math.PI); fl(c, '#fff'); ol(c, 1.4); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { if (v === 'b') return; c.beginPath(); c.ellipse(sd ? 3 : 0, 1, 13.4, 14.6, 0, Math.PI * 1.02, Math.PI * 1.98); c.lineWidth = 2; c.strokeStyle = '#d9cdee'; c.stroke(); for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * .105); dot(c, (sd ? 3 : 0) + Math.cos(a) * 13.4, 1 + Math.sin(a) * 14.6, 1.4, '#d9cdee'); } }); }
    },
    kristen: {
      badan(c, g) { jak(c, g, '#f5f5f5', 22); belt(c, g, '#37474f', null); if (g.v === 'd') { poly(c, [[-5, -52], [0, -47], [5, -52], [5, -49], [0, -44], [-5, -49]]); fl(c, '#c62828'); ol(c, 1.4); c.beginPath(); c.moveTo(-6, -52); c.quadraticCurveTo(0, -36, 6, -52); c.lineWidth = 1.4; c.strokeStyle = GOLD; c.stroke(); c.beginPath(); c.moveTo(0, -43); c.lineTo(0, -34); c.moveTo(-3.6, -40.6); c.lineTo(3.6, -40.6); c.lineWidth = 3.4; c.strokeStyle = OL; c.stroke(); c.lineWidth = 1.8; c.strokeStyle = GOLD; c.stroke(); } else if (g.v === 's') { c.beginPath(); c.moveTo(0, -52); c.lineTo(g.w - 3, -40); c.moveTo(g.w - 3, -43); c.lineTo(g.w - 3, -34); c.moveTo(g.w - 6.5, -40.5); c.lineTo(g.w + .5, -40.5); c.lineWidth = 3.2; c.strokeStyle = OL; c.stroke(); c.lineWidth = 1.6; c.strokeStyle = GOLD; c.stroke(); } },
      kepala() {}
    },
    katolik: {
      badan(c, g) { jak(c, g, '#fafafa', 22); if (g.v !== 'b') { const xs = g.v === 'd' ? 0 : g.w - 2; for (let i = 0; i < 7; i++) { const t = i / 6, a = Math.PI * (.1 + .8 * t); const x = g.v === 'd' ? Math.cos(Math.PI - a) * 8 : xs - 4 + t * 4, y = -51 + Math.sin(a) * (g.v === 'd' ? 16 : 14); dot(c, x, y, 1.6, '#7a4b1f', .9); } c.beginPath(); c.moveTo(xs, -34); c.lineTo(xs, -27); c.moveTo(xs - 2.6, -31.6); c.lineTo(xs + 2.6, -31.6); c.lineWidth = 2.8; c.strokeStyle = OL; c.stroke(); c.lineWidth = 1.4; c.strokeStyle = GOLD; c.stroke(); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.save(); if (sd) c.translate(-4, 0); c.beginPath(); c.moveTo(-19, -3); c.quadraticCurveTo(-21, -27, 0, -26); c.quadraticCurveTo(21, -27, 19, -3); c.quadraticCurveTo(24, 16, 20, 30); c.lineTo(-20, 30); c.quadraticCurveTo(-24, 16, -19, -3); if (v !== 'b') { c.moveTo(sd ? 15 : 12.5, 1); c.ellipse(sd ? 4 : 0, 1, sd ? 11 : 12.5, 15, 0, 0, Math.PI * 2, true); } c.globalAlpha = .93; c.fillStyle = '#fff'; c.fill('evenodd'); c.globalAlpha = 1; c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); c.strokeStyle = '#cfd8dc'; c.lineWidth = 1.2; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(-16 + i * 4, -5 + Math.abs(i - 4) * -1.8, 1.6, 0, 7); c.stroke(); } c.restore(); }); }
    },
    hindu: {
      badan(c, g) { kain(c, g, '#fafafa', '#1b1b1b', 'poleng'); jak(c, g, '#fafafa', 22); belt(c, g, '#f9a825', null); if (g.v === 'd') { poly(c, [[-4, -33], [-7, -18], [-1, -22], [5, -18], [4, -33]]); fl(c, '#f9a825'); ol(c, 1.4); } },
      kepala(c, g) { head(c, g, (c, sd, v) => { if (v === 'b') return; const x = sd ? 12 : 0; dot(c, x, -1.8, 1.9, '#d32f2f'); if (!sd) for (let i = -1; i <= 1; i += 2) dot(c, 6 * i, -17, .01, '#fff'); }); }
    },
    jubah: {
      badan(c, g) { const S = kainPoly(g); poly(c, S); fl(c, '#f28a00'); c.save(); poly(c, S); c.clip(); c.strokeStyle = '#c96b00'; c.lineWidth = 1.5; for (let x = -14; x <= 14; x += 6) { c.beginPath(); c.moveTo(x, -30); c.quadraticCurveTo(x * 1.1 + 2, -16, x * 1.2, -3); c.stroke(); } c.restore(); ol(c, 2.2); rr(c, -g.w, -52, g.w * 2, 24, 8); fl(c, '#f28a00'); ol(c, 2); c.save(); rr(c, -g.w, -52, g.w * 2, 24, 8); c.clip(); c.strokeStyle = '#c96b00'; c.lineWidth = 1.6; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-g.w - 2, -50 + i * 6); c.lineTo(g.w + 2, -34 + i * 6); c.stroke(); } if (g.v === 'd') { poly(c, [[-g.w, -52], [-2, -52], [-g.w, -40]]); fl(c, '#e0a877'); } c.restore(); if (g.v !== 'b') for (let i = 0; i < 9; i++) { const a = Math.PI * (.05 + .9 * i / 8), x = g.v === 'd' ? Math.cos(Math.PI - a) * 8 : g.w - 6 + Math.sin(a) * 4 - 2, y = -52 + Math.sin(a) * 11; dot(c, x, y + 2, 1.6, '#5b3a1e', .8); } },
      kepala() {}
    },
    konghucu: {
      badan(c, g) { jak(c, g, '#c62828', 22); c.save(); rr(c, -g.w, -52, g.w * 2, 24, 8); c.clip(); c.fillStyle = GOLD; c.fillRect(-g.w, -52, g.w * 2, 3.5); c.restore(); if (g.v === 'd') { c.beginPath(); c.moveTo(-3, -49); c.lineTo(9, -34); c.lineWidth = 1.4; c.strokeStyle = GOLD; c.stroke(); [[0, -45], [3.5, -41], [7, -37]].forEach(p => dot(c, p[0], p[1], 1.7, GOLD, .9)); } c.beginPath(); c.moveTo(-g.w - 1, -9); c.lineTo(g.w + 1, -9); c.lineWidth = 2.2; c.strokeStyle = GOLD; c.stroke(); },
      kepala(c, g) { head(c, g, (c, sd, v) => { const bs = v === 'd' ? [-13, 13] : v === 'b' ? [-12, 12] : [-9]; bs.forEach(x => { dot(c, x, -14, 6.4, '#1b1b1b', 2); dot(c, x, -9, 2, '#c62828', 1); }); }); }
    }
  };
  Object.assign(KOS, {
    aceh: {
      badan(c, g) { kain(c, g, '#b71c1c', GOLD, 'songket', '#f2c230'); jak(c, g, '#1b1b1b', 23); c.save(); rr(c, -g.w, -52, g.w * 2, 23, 8); c.clip(); c.fillStyle = GOLD; c.fillRect(-g.w, -52, g.w * 2, 3); c.fillRect(-g.w, -31, g.w * 2, 2.5); c.restore(); kancing(c, g, [-47, -42, -37], GOLD); belt(c, g, '#b8860b', GOLD); },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.beginPath(); c.moveTo(-14, -4); c.lineTo(-12, -18); c.quadraticCurveTo(0, -24, 12, -18); c.lineTo(14, -4); c.closePath(); fl(c, '#1b1b1b'); ol(c, 2); c.save(); c.clip(); for (let i = -3; i <= 3; i++) { c.beginPath(); c.moveTo(i * 5 - 4, -4); c.lineTo(i * 5 + 4, -24); c.lineWidth = 2; c.strokeStyle = i % 2 ? '#e53935' : GOLD; c.stroke(); } c.restore(); c.fillStyle = GOLD; c.fillRect(-14, -8, 28, 4); poly(c, [[-3, -23], [3, -23], [0, -30]]); fl(c, GOLD); ol(c, 1.6); }); }
    },
    sumba: {
      badan(c, g) { kain(c, g, '#13294b', '#e8d5a0', 'songket', '#c0392b'); c.save(); poly(c, kainPoly(g)); c.clip(); for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = -20; x <= 20; x += 4) c.lineTo(x, -22 + i * 9 + ((x / 4) % 2 ? 2.2 : -2.2)); c.lineWidth = 1.8; c.strokeStyle = i % 2 ? '#e8d5a0' : '#c0392b'; c.stroke(); } c.restore(); poly(c, kainPoly(g)); ol(c, 2.2); jak(c, g, '#e8d5a0', 22); c.save(); rr(c, -g.w, -52, g.w * 2, 22, 8); c.clip(); c.fillStyle = '#c0392b'; c.fillRect(-g.w, -34, g.w * 2, 3); c.fillStyle = '#13294b'; for (let x = -g.w; x < g.w; x += 5) c.fillRect(x, -50, 2.5, 2.5); c.restore(); belt(c, g, '#c0392b', GOLD); },
      kepala(c, g) { head(c, g, (c, sd, v) => { c.beginPath(); c.moveTo(-15, -5); c.quadraticCurveTo(0, -17, 15, -5); c.lineTo(15, -1); c.lineTo(-15, -1); c.closePath(); fl(c, '#c0392b'); ol(c, 1.8); c.save(); c.clip(); c.fillStyle = '#e8d5a0'; for (let x = -15; x < 15; x += 5) c.fillRect(x, -8, 2.5, 2.5); c.restore(); c.save(); c.translate(sd ? -1 : 0, -13); c.beginPath(); c.arc(0, 0, 11, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = 4.5; c.strokeStyle = OL; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = GOLD; c.stroke(); feather(c, 0, 14, 2.4, '#fff'); c.restore(); }); }
    },
    minahasa: {
      badan(c, g) { kain(c, g, '#1b1b1b', '#e53935', 'songket', '#f2c230'); jak(c, g, '#c62828', 23); c.save(); rr(c, -g.w, -52, g.w * 2, 23, 8); c.clip(); c.fillStyle = '#fff'; c.fillRect(-g.w, -52, g.w * 2, 3); c.fillStyle = GOLD; c.fillRect(-g.w, -49, g.w * 2, 1.6); c.restore(); kancing(c, g, [-46, -41, -36], '#fff'); belt(c, g, '#f2c230', '#c62828'); },
      kepala(c, g) { head(c, g, (c, sd) => { c.beginPath(); c.moveTo(-15, -6); c.quadraticCurveTo(0, -14, 15, -6); c.lineTo(15, -2); c.lineTo(-15, -2); c.closePath(); fl(c, '#c62828'); ol(c, 1.8); c.save(); c.translate(sd ? -4 : 7, -8); for (const a of [-.25, .1, .45]) feather(c, a, 24, 2.6, a > .3 ? '#fdd835' : '#fff'); c.restore(); }); }
    },
    ternate: {
      badan(c, g) { kain(c, g, '#7d5a1c', '#ffd24a', 'batik'); jak(c, g, '#f7f3e8', 23); c.save(); rr(c, -g.w, -52, g.w * 2, 23, 8); c.clip(); c.fillStyle = GOLD; c.fillRect(-g.w, -52, g.w * 2, 3); c.fillRect(-g.w, -33, g.w * 2, 2); c.restore(); kancing(c, g, [-47, -42, -37], GOLD); belt(c, g, '#b71c1c', GOLD); },
      kepala(c, g) { head(c, g, (c, sd) => { c.beginPath(); c.moveTo(-14, -4); c.lineTo(-13, -16); c.quadraticCurveTo(0, -21, 13, -16); c.lineTo(14, -4); c.closePath(); fl(c, '#1b1b1b'); ol(c, 2); c.fillStyle = GOLD; c.fillRect(-14, -8, 28, 4); for (let i = -2; i <= 2; i++) { poly(c, [[i * 5, -17], [i * 5 + 2, -14], [i * 5, -11], [i * 5 - 2, -14]]); fl(c, GOLD); } }); }
    }
  });

  /* ---------- variasi wajah: o.mata ('bulat'|'besar'|'lonjong'|'senyum'), o.iris, o.bulu (bulu mata), o.alis, o.bintik, o.pipi ---------- */
  function eye1(c, o, x, y, k, side) {
    const m = o.mata || (o.eye === 'sipit' ? 'sipit' : 'bulat'), r = side ? 1 : 1;
    if (m === 'sipit') {
      c.strokeStyle = OL; c.lineWidth = 2.4; c.beginPath(); c.moveTo(x - 3.4, y + (k < 0 ? .6 : -.4) + .6); c.quadraticCurveTo(x, y - 2.2, x + 3.4, y + (k < 0 ? -.4 : .6) + .6); c.stroke();
    } else if (m === 'bulat' && o.eye === 'besar') {
      c.fillStyle = OL; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + .9, y - .4, 1.3, 0, 7); c.fill();
    } else if (m === 'besar') {
      c.fillStyle = '#fff'; c.beginPath(); c.ellipse(x, y, 3.5, 4, 0, 0, 7); c.fill(); c.lineWidth = 1.2; c.strokeStyle = OL; c.stroke();
      c.fillStyle = o.iris || '#3b2416'; c.beginPath(); c.ellipse(x, y + .4, 2.5, 3, 0, 0, 7); c.fill();
      c.fillStyle = '#0b0b10'; c.beginPath(); c.arc(x, y + .6, 1.3, 0, 7); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 1, y - 1, 1, 0, 7); c.arc(x - 1, y + 1.6, .5, 0, 7); c.fill();
    } else if (m === 'lonjong') {
      c.save(); c.translate(x, y + .4); c.rotate(k * .12); c.fillStyle = OL; c.beginPath(); c.ellipse(0, 0, 2.9, 1.9, 0, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(.8, -.6, .8, 0, 7); c.fill(); c.restore();
    } else if (m === 'senyum') {
      c.beginPath(); c.arc(x, y + 1.6, 2.7, Math.PI * 1.1, Math.PI * 1.9); c.lineWidth = 2; c.strokeStyle = OL; c.stroke();
    } else {
      c.fillStyle = OL; c.beginPath(); c.arc(x, y, 2.3, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(x + .7, y - 1, .8, 0, 7); c.fill();
    }
    if (o.bulu) { c.lineWidth = 1.2; c.strokeStyle = OL; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x + k * (2.8 + i * .2), y - 1.6 + i * 1.3); c.lineTo(x + k * (5 + i * .3), y - 3 + i * 1.6); c.stroke(); } }
    if (o.alis) { c.lineWidth = 1.8; c.strokeStyle = o.alis; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 3, y - 5.4 + k * .4); c.quadraticCurveTo(x, y - 7.6, x + 3, y - 5.4 - k * .4); c.stroke(); }
  }
  function eyes(c, o, x1, x2, y, side) {
    if (x2 == null) { eye1(c, o, x1, y, 1, true); return; }
    eye1(c, o, x1, y, -1, side); eye1(c, o, x2, y, 1, side);
  }
  function blush(c, o, x1, x2, y) {
    c.fillStyle = o.pipi || 'rgba(255,110,110,.35)'; c.beginPath(); c.arc(x1, y, 3.4, 0, 7); if (x2 != null) c.arc(x2, y, 3.4, 0, 7); c.fill();
    if (o.bintik) { c.fillStyle = 'rgba(120,60,20,.55)'; for (const [dx, dy] of [[-2, -1.6], [0, .4], [2, -1.2]]) { c.beginPath(); c.arc(x1 + dx, y + dy - 1.8, .75, 0, 7); if (x2 != null) c.arc(x2 + dx, y + dy - 1.8, .75, 0, 7); c.fill(); } }
  }
  KOS.seragam = SERAGAM;
  const hasKos = (o, f) => o.kos && KOS[o.kos] && KOS[o.kos][f];
  function drawFB(c, x, y, s, o, t, st) {
    st = st || {}; const walk = !!st.jalan, arah = st.arah || 'kanan';
    const side = arah === 'kanan' || arah === 'kiri', front = arah === 'bawah', back = arah === 'atas';
    const flip = arah === 'kiri' ? -1 : 1;
    c.save(); c.translate(x, y); c.scale(s * flip, s); c.lineJoin = c.lineCap = 'round';
    const ph = t * 11, sw = walk ? Math.sin(ph) : 0;
    const bob = walk ? Math.abs(Math.cos(ph)) * 2.4 : Math.sin(t * 2.3) * 0.8;
    const F = col => { c.fillStyle = col; c.fill(); }, K = w => { c.lineWidth = w || 2.4; c.strokeStyle = OL; c.stroke(); };
    const hy = -66, shoe = o.shoe || '#3b2a22';
    // bayangan
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 1, 20, 6, 0, 0, 7); c.fill();
    // ---- kaki
    const longSkirt = o.sarung;
    for (const k of [-1, 1]) {
      const lx = side ? k * 6 + k * sw * 4.5 : k * 6.5;
      const lift = walk ? Math.max(0, k * sw) * 3 : 0;
      if (!longSkirt || !(side || front || back)) { }
      rr(c, lx - 4.5, -23 - lift, 9, 22, 3); F(o.skirt || o.sarung ? o.skin : o.bottom); K();
      c.beginPath(); c.ellipse(lx + (side ? 1 : 0), -1.5 - lift, 7, 4, 0, 0, 7); F(shoe); K(2);
    }
    c.translate(walk ? Math.sin(ph) * 1.5 : 0, -bob);
    if (walk) { c.translate(0, -24); c.rotate(Math.sin(ph) * .035); c.translate(0, 24); }
    if (st.behind) st.behind(c);
    // ---- tas (belakang badan pada tampak samping)
    if (o.bag && side) { rr(c, -22, -52, 12, 26, 5); F(o.bag); K(); }
    // ---- badan
    rr(c, -14, -52, 28, 31, 8); F(o.top); K();
    if (o.stripes) { c.save(); rr(c, -14, -52, 28, 31, 8); c.clip(); c.fillStyle = o.stripes; for (let yy = -48; yy < -22; yy += 9) c.fillRect(-15, yy, 30, 4); c.restore(); rr(c, -14, -52, 28, 31, 8); K(); }
    if (o.skirt) { c.beginPath(); c.moveTo(-14, -30); c.lineTo(14, -30); c.lineTo(19, -9); c.lineTo(-19, -9); c.closePath(); F(o.bottom); K(); }
    else if (o.sarung) {
      c.beginPath(); c.moveTo(-14, -30); c.lineTo(14, -30); c.lineTo(17, -4); c.lineTo(-17, -4); c.closePath(); F(o.sarung); K();
      c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.6; for (let i = -16; i <= 16; i += 6) { c.beginPath(); c.moveTo(i, -30); c.lineTo(i * 1.2, -4); c.stroke(); } for (let yy = -26; yy < -4; yy += 6) { c.beginPath(); c.moveTo(-20, yy); c.lineTo(20, yy); c.stroke(); } c.restore();
    } else { rr(c, -14, -28, 28, 8, 3); F(o.bottom); K(); }
    if (o.tie && !back) { c.beginPath(); c.moveTo(0, -51); c.lineTo(-4, -44); c.lineTo(0, -30); c.lineTo(4, -44); c.closePath(); F(o.tie); K(1.8); }
    if (o.collar && !back) { c.beginPath(); c.moveTo(-8, -52); c.lineTo(0, -44); c.lineTo(8, -52); c.strokeStyle = o.collar; c.lineWidth = 3; c.stroke(); }
    if (o.sash) { rr(c, -14.5, -33, 29, 6, 2); F(o.sash); K(2); }
    if (o.bag && (front || back)) { if (back) { rr(c, -11, -50, 22, 26, 6); F(o.bag); K(); } else { c.beginPath(); c.moveTo(-9, -52); c.lineTo(-9, -36); c.moveTo(9, -52); c.lineTo(9, -36); c.lineWidth = 3; c.strokeStyle = o.bag; c.stroke(); } }
    if (hasKos(o, 'badan')) KOS[o.kos].badan(c, { v: front ? 'd' : back ? 'b' : 's', w: 14, hx: 0, hy: hy, sw: 0, o: o });
    if (o.deckBody) o.deckBody(c, back ? 'b' : front ? 'f' : 's', F, K);
    if (st.mid) st.mid(c);
    // ---- lengan
    for (const k of [-1, 1]) {
      const ov = st.arm && st.arm(k);
      if (ov) {
        c.beginPath(); c.moveTo(k * 14, -47); c.lineTo(ov.ex, ov.ey); c.lineWidth = 8; c.strokeStyle = OL; c.stroke();
        c.beginPath(); c.moveTo(ov.ex, ov.ey); c.lineTo(ov.hx, ov.hy); c.lineWidth = 7; c.strokeStyle = OL; c.stroke();
        c.beginPath(); c.moveTo(k * 14, -47); c.lineTo(ov.ex, ov.ey); c.lineWidth = 4.4; c.strokeStyle = o.top; c.stroke();
        c.beginPath(); c.moveTo(ov.ex, ov.ey); c.lineTo(ov.hx, ov.hy); c.lineWidth = 3.6; c.strokeStyle = o.skin; c.stroke();
        c.beginPath(); c.arc(ov.hx, ov.hy, 4, 0, 7); F(o.skin); K(2); continue;
      }
      let ex, ey;
      if (side) { const a = walk ? -k * sw * 7 : 0; ex = k * 19 + a * .3; ey = -28 + Math.abs(a) * .3; }
      else { const a = walk ? k * sw * 3.2 : 0; ex = k * 19.5; ey = -28 + a; }
      c.beginPath(); c.moveTo(k * 14, -47); c.lineTo(ex, ey); c.lineWidth = 8; c.strokeStyle = OL; c.stroke();
      c.beginPath(); c.moveTo(k * 14, -47); c.lineTo(ex, ey); c.lineWidth = 4.4; c.strokeStyle = o.top; c.stroke();
      c.beginPath(); c.arc(ex, ey + 2, 4, 0, 7); F(o.skin); K(2);
    }
    // ---- kepala: lapisan belakang
    const hs = o.hs || 'short';
    if (hs === 'hijab') { c.beginPath(); c.arc(0, hy + 1, 22, 0, 7); F(o.hc || '#fff'); K(); rr(c, -18, -52, 36, 18, 9); F(o.hc || '#fff'); K(); }
    if (hs === 'ponytail') {
      if (side) { c.beginPath(); c.ellipse(-17, hy + 6, 6, 12, .3, 0, 7); F(o.hair); K(); }
      else if (back) { c.beginPath(); c.ellipse(0, hy + 14, 7, 15, 0, 0, 7); F(o.hair); K(); }
      else { c.beginPath(); c.ellipse(-17, hy + 8, 5, 11, .15, 0, 7); c.ellipse(17, hy + 8, 5, 11, -.15, 0, 7); F(o.hair); K(); }
    }
    if (hs === 'braids') {
      const bx = side ? [-17] : [-17, 17];
      for (const b of bx) { for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(b * (back || front ? 1 : 1), hy + 6 + i * 6, 5, 4.2, 0, 0, 7); F(o.hair); K(1.8); } c.beginPath(); c.arc(b, hy + 30, 3.4, 0, 7); F(o.bow || '#e8710a'); K(1.6); }
      if (back) { c.beginPath(); c.ellipse(0, hy + 6, 6, 14, 0, 0, 7); F(o.hair); K(); }
    }
    if (hs === 'bun') { c.beginPath(); c.arc(side ? -9 : 0, hy - 19, 8, 0, 7); F(o.hair); K(); }
    if (hs === 'long' || hs === 'wavy') {
      rr(c, hs === 'wavy' ? -20 : -18, hy - 14, hs === 'wavy' ? 40 : 36, hs === 'wavy' ? 52 : 44, hs === 'wavy' ? 16 : 10); F(o.hair); K();
      if (hs === 'wavy') for (const k of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(k * 20.5, hy + 3 + i * 10, 6.5, 0, 7); F(o.hair); K(1.8); }
    }
    if (hs === 'ikal') for (const k of [-1, 1]) for (let i = 0; i < 2; i++) { const cx = k * (18 - i), cy = hy + 5 + i * 13; c.beginPath(); c.arc(cx, cy, 7.5 - i, 0, 7); F(o.hair); K(1.8); c.beginPath(); c.arc(cx, cy, 3.4, 0.4, 4.8); c.lineWidth = 1.8; c.strokeStyle = 'rgba(255,255,255,.4)'; c.stroke(); }
    // kepala utama
    c.beginPath(); c.ellipse(0, hy, 16.5, 17.5, 0, 0, 7); F(o.skin); K();
    if (!side) { c.beginPath(); c.arc(-16.6, hy + 2, 3.3, 0, 7); c.arc(16.6, hy + 2, 3.3, 0, 7); F(o.skin); K(1.8); c.beginPath(); c.ellipse(0, hy, 16.5, 17.5, 0, 0, 7); F(o.skin); K(); }
    if (hs === 'hijab') { c.beginPath(); c.ellipse(0, hy + 1, 13, 14, 0, 0, 7); F(o.skin); }
    // ---- rambut depan / penutup
    if (hs === 'curly') {
      const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI * (1.02 + .96 * i / (n - 1)); c.beginPath(); c.arc(Math.cos(a) * 15, hy - 2 + Math.sin(a) * 16, 7.5, 0, 7); F(o.hair); K(2); }
      c.beginPath(); c.arc(0, hy - 8, 15, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); F(o.hair);
      if (back) { c.beginPath(); c.ellipse(0, hy, 17.5, 18.5, 0, 0, 7); F(o.hair); K(); }
    } else if (hs === 'short' || hs === 'ponytail' || hs === 'braids' || hs === 'bun' || hs === 'long' || hs === 'wavy' || hs === 'ikal') {
      if (back) { c.beginPath(); c.ellipse(0, hy, 17.2, 18, 0, 0, 7); F(o.hair); K(); }
      else { c.beginPath(); c.arc(0, hy - 1, 18.5, Math.PI * 1.04, Math.PI * 1.96); c.lineTo(15, hy - 9); c.quadraticCurveTo(2, hy - 13, -15, hy - 7); c.closePath(); F(o.hair); K(); }
    } else if (hs === 'hijab') {
      if (back) { c.beginPath(); c.arc(0, hy + 1, 22, 0, 7); F(o.hc || '#fff'); K(); }
      else { c.beginPath(); c.arc(0, hy + 1, 22, Math.PI * 1.05, Math.PI * 1.95); c.quadraticCurveTo(0, hy - 12, -20, hy - 6); c.closePath(); F(o.hc || '#fff'); K(); }
    }
    if (o.peci) { c.beginPath(); c.moveTo(-14, hy - 12); c.quadraticCurveTo(0, hy - 27, 14, hy - 12); c.lineTo(14, hy - 7); c.lineTo(-14, hy - 7); c.closePath(); F(o.peci); K(); }
    if (o.udeng) { c.beginPath(); c.moveTo(-16, hy - 9); c.quadraticCurveTo(0, hy - 24, 16, hy - 9); c.lineTo(16, hy - 3); c.lineTo(-16, hy - 3); c.closePath(); F(o.udeng); K(); c.beginPath(); c.moveTo(side ? 8 : -5, hy - 20); c.lineTo(side ? 14 : 0, hy - 31); c.lineTo(side ? 20 : 5, hy - 20); c.closePath(); F(o.udeng); K(2); c.fillStyle = '#ffc83d'; c.fillRect(-16, hy - 8, 32, 2.4); }
    if (o.helm) { c.beginPath(); c.arc(0, hy - 2, 19.5, Math.PI, 0); c.lineTo(19.5, hy - 1); c.lineTo(-19.5, hy - 1); c.closePath(); F(o.helm); K(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-3, hy - 21, 6, 20); c.beginPath(); c.moveTo(-17, hy + 2); c.lineTo(-14, hy + 14); c.moveTo(17, hy + 2); c.lineTo(14, hy + 14); c.lineWidth = 1.8; c.strokeStyle = OL; c.stroke(); }
    if (o.bow && hs !== 'braids') { c.beginPath(); c.arc(side ? -15 : -12, hy - 10, 4.5, 0, 7); F(o.bow); K(1.8); }
    if (o.flower) { c.fillStyle = '#ffd23d'; c.beginPath(); c.arc(side ? -12 : 12, hy - 11, 4.2, 0, 7); c.fill(); c.fillStyle = '#ff7043'; c.beginPath(); c.arc(side ? -12 : 12, hy - 11, 1.8, 0, 7); c.fill(); c.lineWidth = 1.6; c.strokeStyle = OL; c.beginPath(); c.arc(side ? -12 : 12, hy - 11, 4.2, 0, 7); c.stroke(); }
    if (hasKos(o, 'kepala')) KOS[o.kos].kepala(c, { v: front ? 'd' : back ? 'b' : 's', w: 14, hx: 0, hy: hy, o: o });
    if (o.deckHead) o.deckHead(c, back ? 'b' : front ? 'f' : 's', hy, 0, F, K);
    // ---- wajah
    if (!back) {
      const ex = side ? 2 : 0, sp = side ? 5.5 : 6;
      eyes(c, o, -sp + ex, sp + ex, hy + 1, side); blush(c, o, -9.5 + ex, 9.5 + ex, hy + 6);
      const nb = typeof st.bicara === 'number';
      const talk = nb ? (st.bicara > .04 ? .9 + st.bicara * 4.6 : 0) : (st.bicara ? (Math.sin(t * 16) > 0 ? 3.2 : 1) : 0);
      if (talk) { c.beginPath(); c.ellipse(1 * (side ? 1 : 0) + ex, hy + 7, nb ? 2.4 + st.bicara * 1.6 : 3.2, talk, 0, 0, 7); F('#7a2e22'); K(1.6); }
      else { c.beginPath(); c.arc((side ? 1 : 0) + ex, hy + 5, 4.4, .15 * Math.PI, .85 * Math.PI); c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); }
      if (o.glass) { c.lineWidth = 1.8; c.strokeStyle = OL; c.beginPath(); c.arc(-sp + ex, hy + 1, 5.2, 0, 7); c.moveTo(sp + ex + 5.2, hy + 1); c.arc(sp + ex, hy + 1, 5.2, 0, 7); c.moveTo(-sp + ex + 5.2, hy + 1); c.lineTo(sp + ex - 5.2, hy + 1); c.stroke(); }
    }
    if (st.front) st.front(c);
    c.restore();
  }

  /* ---------- tampak samping: tulang sendi asli (paha, betis, lutut, bahu, siku) ---------- */
  function drawSide(c, x, y, s, o, t, st) {
    const walk = !!st.jalan, flip = st.arah === 'kiri' ? -1 : 1;
    const ph = t * 9.5, sn = Math.sin, cs = Math.cos;
    c.save(); c.translate(x, y); c.scale(s * flip, s); c.lineJoin = c.lineCap = 'round';
    const F = col => { c.fillStyle = col; c.fill(); }, K = w => { c.lineWidth = w || 2.4; c.strokeStyle = OL; c.stroke(); };
    const rot = (px, py, a) => [px * cs(a) - py * sn(a), px * sn(a) + py * cs(a)];
    const limb = (pts, w, col, shade) => {
      c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.lineWidth = w; c.strokeStyle = OL; c.stroke();
      c.lineWidth = w - 3.6; c.strokeStyle = col; c.stroke(); if (shade) { c.strokeStyle = 'rgba(0,0,0,.2)'; c.stroke(); }
    };
    // gaya jalan: i=0 kaki dekat, i=1 kaki jauh
    const gait = i => { const p = ph + i * Math.PI; return walk ? { h: .6 * sn(p), k: .1 + .95 * Math.pow(Math.max(0, cs(p + .3)), 1.3) } : { h: i ? .09 : -.09, k: .04 }; };
    const LONGK = ['jawa','sunda','bali','minang','batak','dayak','bugis','koko','hindu','aceh','sumba','minahasa','ternate','papua','jubah','mukena'];
    const longK = !!(o.sarung || o.skirt || (o.kos && LONGK.indexOf(o.kos) >= 0));      // kain panjang: kaki tertutup
    const gm = longK ? .5 : 1;
    const g = [gait(0), gait(1)].map(q => ({ h: q.h * gm, k: q.k * (longK ? .45 : 1) })), HIP = -24, TH = 12, SH = 12.5;
    const legs = g.map(q => { const kx = TH * sn(q.h), ky = HIP + TH * cs(q.h); const a2 = q.h - q.k; return { kx, ky, fx: kx + SH * sn(a2), fy: ky + SH * cs(a2), a2 }; });
    const dy = -Math.max(legs[0].fy, legs[1].fy);       // kaki terendah selalu menyentuh tanah
    const bob = walk ? Math.abs(sn(ph)) * -1.2 : sn(t * 2.3) * .6;
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(1, 1, 19, 5.5, 0, 0, 7); c.fill();
    c.translate(0, dy + bob);
    const legCol = (o.skirt || o.sarung) ? o.skin : o.bottom, shoe = o.shoe || '#3b2a22';
    const drawLeg = (i, shade) => { const L = legs[i]; limb([[0, HIP], [L.kx, L.ky], [L.fx, L.fy]], 10, legCol, shade);
      c.save(); c.translate(L.fx + 3.5, L.fy - 1.5); c.rotate(L.a2 * .35); c.beginPath(); c.ellipse(0, 0, 7.5, 4.2, 0, 0, 7); F(shoe); K(2); c.restore(); };
    const lean = walk ? .07 + .02 * sn(2 * ph) : .01;
    const armA = i => walk ? (i ? 1 : -1) * .62 * sn(ph) : (i ? .06 : -.04);
    const SHY = -47;
    const drawArm = (i, shade) => { const a = armA(i), e = walk ? .22 + .75 * Math.max(0, a) + .1 : .15;
      let sx = 0, sy = SHY, ex = sx + 10 * sn(a), ey = sy + 10 * cs(a), hx = ex + 10 * sn(a + e), hy2 = ey + 10 * cs(a + e);
      const ov = st.armS && st.armS(i); if (ov) { ex = ov.ex; ey = ov.ey; hx = ov.hx; hy2 = ov.hy; }
      limb([[sx, sy], [ex, ey]], 9, o.top, shade); limb([[ex, ey], [hx, hy2]], 8, o.skin, shade);
      c.beginPath(); c.arc(hx, hy2, 3.8, 0, 7); F(o.skin); K(1.8); if (shade) { c.fillStyle = 'rgba(0,0,0,.2)'; c.fill(); } };
    if (st.behind) st.behind(c);
    // --- lapisan jauh
    drawArm(1, true); drawLeg(1, true); if (longK) drawLeg(0, false);
    // --- badan (miring ke depan)
    c.save(); c.translate(0, HIP); c.rotate(lean); c.translate(0, -HIP);
    if (o.bag) { rr(c, -19, -50, 12, 27, 5); F(o.bag); K(); }
    const swing = walk ? (sn(g[0].h) + sn(g[1].h)) * 3 : 0;
    if (o.skirt) { c.beginPath(); c.moveTo(-10, -31); c.lineTo(10, -31); c.lineTo(15 + swing, -5); c.lineTo(-15 + swing * .5, -5); c.closePath(); F(o.bottom); K(); }
    else if (o.sarung) { c.beginPath(); c.moveTo(-10, -31); c.lineTo(10, -31); c.lineTo(15 + swing * .6, -3); c.lineTo(-15 + swing * .3, -3); c.closePath(); F(o.sarung); K(); c.save(); c.clip(); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1.6; for (let yy = -26; yy < -4; yy += 6) { c.beginPath(); c.moveTo(-20, yy); c.lineTo(20, yy); c.stroke(); } for (let i = -12; i <= 12; i += 6) { c.beginPath(); c.moveTo(i, -31); c.lineTo(i * 1.1 + swing * .4, -4); c.stroke(); } c.restore(); }
    else { rr(c, -10, -31, 20, 11, 4); F(o.bottom); K(); }
    rr(c, -10, -52, 20, 29, 8); F(o.top); K();
    if (o.stripes) { c.save(); rr(c, -10, -52, 20, 29, 8); c.clip(); c.fillStyle = o.stripes; for (let yy = -48; yy < -24; yy += 9) c.fillRect(-12, yy, 24, 4); c.restore(); rr(c, -10, -52, 20, 29, 8); K(); }
    if (o.sash) { rr(c, -10.5, -34, 21, 6, 2); F(o.sash); K(2); }
    if (o.tie) { c.beginPath(); c.moveTo(8, -50); c.lineTo(4, -43); c.lineTo(8, -30); c.lineTo(11, -43); c.closePath(); F(o.tie); K(1.6); }
    if (hasKos(o, 'badan')) KOS[o.kos].badan(c, { v: 's', w: 10, hx: 2, hy: -66, sw: swing, o: o });
    if (o.deckBody) o.deckBody(c, 's', F, K);
    // --- lapisan dekat (kaki dan lengan di depan badan)
    c.restore();
    if (!longK) drawLeg(0, false);
    c.save(); c.translate(0, HIP); c.rotate(lean); c.translate(0, -HIP); drawArm(0, false);
    if (st.hand) st.hand(c);
    // --- kepala
    const hx = 2, HY = -66, hs = o.hs || 'short', sw = walk ? sn(ph - 1) : sn(t * 1.7) * .3;
    c.save(); c.translate(hx, HY + 2); c.rotate(-lean * .7 + (walk ? sn(ph) * .02 : 0)); c.translate(-hx, -(HY + 2));
    rr(c, -2, HY + 14, 8, 8, 3); F(o.skin); K(1.8);                       // leher
    const tail = (ax, ay, len, wd, ang, col) => { c.save(); c.translate(ax, ay); c.rotate(ang); c.beginPath(); c.ellipse(0, len / 2, wd, len / 2, 0, 0, 7); F(col); K(); c.restore(); };
    if (hs === 'hijab') { c.beginPath(); c.arc(-1, HY + 1, 21, 0, 7); F(o.hc || '#fff'); K(); rr(c, -14, HY + 14, 27, 24, 9); F(o.hc || '#fff'); K(); }
    if (hs === 'ponytail') tail(-12, HY - 4, 26, 6, .5 + sw * .45, o.hair);
    if (hs === 'braids') { c.save(); c.translate(-12, HY); c.rotate(sw * .3); for (let i = 0; i < 4; i++) { c.beginPath(); c.ellipse(-3, 6 + i * 6, 5, 4.2, 0, 0, 7); F(o.hair); K(1.8); } c.beginPath(); c.arc(-3, 30, 3.4, 0, 7); F(o.bow || '#e8710a'); K(1.6); c.restore(); }
    if (hs === 'bun') { c.beginPath(); c.arc(-7, HY - 20, 8, 0, 7); F(o.hair); K(); }
    if (hs === 'hijab') { c.beginPath(); c.ellipse(hx + 1.5, HY + 2, 11.5, 14, 0, 0, 7); F(o.skin); K(2); }
    else { c.beginPath(); c.ellipse(hx, HY, 15.5, 17.2, 0, 0, 7); F(o.skin); K(); }
    // telinga dan hidung
    if (hs !== 'hijab') { c.beginPath(); c.ellipse(hx - 4, HY + 3, 3, 4.2, 0, 0, 7); F(o.skin); K(1.6); }
    c.beginPath(); c.arc(hx + 14.5, HY + 3.5, 2.8, -Math.PI * .6, Math.PI * .6); c.lineWidth = 2.2; c.strokeStyle = OL; c.stroke();
    // rambut / penutup
    if (hs === 'curly') { for (let i = 0; i < 9; i++) { const a = Math.PI * (.86 + 1.0 * i / 8); c.beginPath(); c.arc(hx + Math.cos(a) * 14, HY - 1 + Math.sin(a) * 15.5, 7.3, 0, 7); F(o.hair); K(2); } c.beginPath(); c.arc(hx - 1, HY - 8, 14, Math.PI, 2 * Math.PI); F(o.hair); }
    else if (hs === 'short' || hs === 'ponytail' || hs === 'braids' || hs === 'bun' || hs === 'long' || hs === 'wavy' || hs === 'ikal') {
      c.beginPath(); c.ellipse(hx - .5, HY - .5, 17.4, 18.6, 0, Math.PI * .72, Math.PI * 1.8); c.lineTo(hx + 12.5, HY - 9); c.quadraticCurveTo(hx + 3, HY - 12, hx - 6, HY - 3); c.lineTo(hx - 8, HY + 5); c.closePath(); F(o.hair); K(); }
    else if (hs === 'hijab') { c.beginPath(); c.arc(-1, HY + 1, 21, Math.PI * .85, Math.PI * 1.78); c.quadraticCurveTo(hx + 8, HY - 12, hx + 11, HY - 6); c.lineTo(hx + 10, HY + 12); c.quadraticCurveTo(hx - 6, HY + 14, hx - 10, HY + 4); c.closePath(); F(o.hc || '#fff'); K(); }
    if (o.peci) { c.save(); c.translate(hx, HY - 9); c.rotate(.06); c.beginPath(); c.moveTo(-14, 2); c.quadraticCurveTo(-1, -17, 14, 2); c.lineTo(14, 6); c.lineTo(-14, 6); c.closePath(); F(o.peci); K(); c.restore(); }
    if (o.udeng) { c.beginPath(); c.moveTo(hx - 15, HY - 7); c.quadraticCurveTo(hx, HY - 22, hx + 15, HY - 7); c.lineTo(hx + 15, HY - 1); c.lineTo(hx - 15, HY - 1); c.closePath(); F(o.udeng); K(); c.beginPath(); c.moveTo(hx + 4, HY - 17); c.lineTo(hx + 10, HY - 29); c.lineTo(hx + 17, HY - 15); c.closePath(); F(o.udeng); K(2); c.fillStyle = '#ffc83d'; c.fillRect(hx - 15, HY - 6, 30, 2.4); }
    if (o.helm) { c.beginPath(); c.ellipse(hx, HY - 2, 19.5, 18.5, 0, Math.PI, 2 * Math.PI); c.lineTo(hx + 19.5, HY + 1); c.lineTo(hx - 19.5, HY + 1); c.closePath(); F(o.helm); K(); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(hx - 3, HY - 21, 6, 20); c.beginPath(); c.moveTo(hx + 4, HY + 1); c.lineTo(hx + 9, HY + 14); c.lineWidth = 1.8; c.strokeStyle = OL; c.stroke(); }
    if (o.bow && hs !== 'braids') { c.beginPath(); c.arc(hx - 9, HY - 14, 4.5, 0, 7); F(o.bow); K(1.8); }
    if (o.flower) { c.fillStyle = '#ffd23d'; c.beginPath(); c.arc(hx - 5, HY - 14, 4.2, 0, 7); c.fill(); c.fillStyle = '#ff7043'; c.beginPath(); c.arc(hx - 5, HY - 14, 1.8, 0, 7); c.fill(); c.lineWidth = 1.6; c.strokeStyle = OL; c.beginPath(); c.arc(hx - 5, HY - 14, 4.2, 0, 7); c.stroke(); }
    if (hasKos(o, 'kepala')) KOS[o.kos].kepala(c, { v: 's', w: 10, hx: hx, hy: HY, o: o });
    if (o.deckHead) o.deckHead(c, 's', HY, hx, F, K);
    // wajah
    const ex = hx + 7.5; eyes(c, o, ex, null, HY + 1.5, true); blush(c, o, ex - 2, null, HY + 8);
    if (st.bicara) { const m = Math.sin(t * 16) > 0 ? 3 : 1; c.beginPath(); c.ellipse(ex + 3, HY + 10, 2.8, m, 0, 0, 7); F('#7a2e22'); K(1.5); }
    else { c.beginPath(); c.arc(ex + 2.5, HY + 7.5, 3.6, .2 * Math.PI, .85 * Math.PI); c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); }
    if (o.glass) { c.lineWidth = 1.8; c.strokeStyle = OL; c.beginPath(); c.arc(ex + .5, HY + 1.5, 5.4, 0, 7); c.moveTo(ex - 5, HY + 1.5); c.lineTo(hx - 5, HY + 2); c.stroke(); }
    c.restore(); c.restore();
    if (st.front) st.front(c);
    c.restore();
  }
  function draw(c, x, y, s, o, t, st) {
    st = st || {};
    if (st.arah === 'kanan' || st.arah === 'kiri' || !st.arah) return drawSide(c, x, y, s, o, t, st);
    return drawFB(c, x, y, s, o, t, st);
  }
  const KELAS = { putih: '#ffffff', merah: '#c62828' };
  const SD = (extra) => Object.assign({ top: '#ffffff', bottom: '#c62828', tie: '#c62828' }, extra);
  const CHARS = {
    siswa:    { nama: 'Siswa',          o: SD({ skin: '#e0a877', hair: '#2a1a12', hs: 'short', bag: '#2b6cb0' }) },
    siswi:    { nama: 'Siswi',          o: SD({ skin: '#e8b58a', hair: '#2a1a12', hs: 'ponytail', skirt: true, bag: '#d6336c', bow: '#ffd54f' }) },
    siswi_hijab: { nama: 'Siswi berhijab', o: SD({ skin: '#e8b58a', hs: 'hijab', hc: '#ffffff', skirt: true, bag: '#2e7d32' }) },
    ujang:    { nama: 'Ujang',          o: { skin: '#d9a066', hair: '#2a1a12', hs: 'short', helm: '#d32f2f', top: '#fbc02d', bottom: '#1e4fa3', bag: null } },
    sari:     { nama: 'Sari',           o: { skin: '#d9a066', hair: '#3b2416', hs: 'braids', bow: '#e8710a', top: '#43a047', bottom: '#f4d35e', skirt: true } },
    dimas:    { nama: 'Dimas',          o: SD({ skin: '#e8b58a', hair: '#1b1b1b', hs: 'short', bag: '#00838f' }) },
    bela:     { nama: 'Bela',           o: SD({ skin: '#f0c8a0', hair: '#2a1a12', hs: 'ponytail', skirt: true, glass: true, flower: true, bag: null }) },
    mario:    { nama: 'Mario',          o: { skin: '#a8663a', hair: '#2b1608', hs: 'curly', top: '#d32f2f', bottom: '#1e4fa3' } },
    marta:    { nama: 'Marta',          o: { skin: '#b97a4a', hair: '#2a1a12', hs: 'ponytail', glass: true, flower: true, top: '#c2185b', stripes: '#ffd54f', bottom: '#d32f2f', skirt: true, shoe: '#d6336c' } },
    rizal:    { nama: 'Rizal',          o: { skin: '#e0a877', hair: '#2a1a12', hs: 'short', peci: '#1b1b1b', top: '#fafafa', bottom: '#1565c0', sarung: '#1565c0', collar: '#cfd8dc' } },
    wayan:    { nama: 'Wayan',          o: { skin: '#d9a066', hair: '#2a1a12', hs: 'short', udeng: '#fafafa', top: '#fafafa', bottom: '#fafafa', sarung: '#f9a825', sash: '#f9a825' } },
    maria:    { nama: 'Maria',          o: { skin: '#e8b98d', hair: '#3b2416', hs: 'ponytail', bow: '#d6336c', top: '#ffffff', bottom: '#3949ab', skirt: true, bag: '#e8710a' } },
    chen:     { nama: 'Chen',           o: { skin: '#f1c9a0', hair: '#1b1b1b', hs: 'short', top: '#c62828', bottom: '#1b1b1b', collar: '#f9a825' } },
    joni:     { nama: 'Joni',           o: SD({ skin: '#a8663a', hair: '#2b1608', hs: 'curly', bag: '#7b1fa2' }) },
    adat_jawa:   { nama: 'Joko',   o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'jawa', top: '#1f2d5a', bottom: '#7a4a1e', sarung: '#7a4a1e' } },
    adat_sunda:  { nama: 'Ayu',    o: { skin: '#e8b58a', hair: '#1b1b1b', hs: 'short', kos: 'sunda', top: '#1e8e7e', bottom: '#8a5a2b', sarung: '#8a5a2b', shoe: '#6b3f1d' } },
    adat_bali:   { nama: 'Ketut',  o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'bali', top: '#f2b705', bottom: '#7b1fa2', sarung: '#7b1fa2' } },
    adat_minang: { nama: 'Upik',   o: { skin: '#e8b58a', hair: '#1b1b1b', hs: 'short', kos: 'minang', top: '#b71c1c', bottom: '#1b1b1b', sarung: '#1b1b1b' } },
    adat_batak:  { nama: 'Bonar',  o: { skin: '#c98d5a', hair: '#1b1b1b', hs: 'short', kos: 'batak', top: '#222222', bottom: '#1b1b1b', sarung: '#1b1b1b' } },
    adat_papua:  { nama: 'Yosef',  o: { skin: '#7a4a2a', hair: '#1b1208', hs: 'curly', kos: 'papua', top: '#ffffff', bottom: '#c9a227', sarung: '#c9a227', stripes: '#e53935' } },
    adat_dayak:  { nama: 'Dayo',   o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'dayak', top: '#1b1b1b', bottom: '#8b1a1a', sarung: '#8b1a1a' } },
    adat_aceh:   { nama: 'Teuku',  o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'aceh', top: '#1b1b1b', bottom: '#b71c1c', sarung: '#b71c1c' } },
    adat_sumba:  { nama: 'Umbu',   o: { skin: '#a86b3c', hair: '#1b1208', hs: 'curly', kos: 'sumba', top: '#e8d5a0', bottom: '#13294b', sarung: '#13294b' } },
    adat_minahasa: { nama: 'Wenas', o: { skin: '#e8b58a', hair: '#1b1b1b', hs: 'short', kos: 'minahasa', top: '#c62828', bottom: '#1b1b1b', sarung: '#1b1b1b' } },
    adat_ternate:{ nama: 'Hasan',  o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'ternate', top: '#f7f3e8', bottom: '#7d5a1c', sarung: '#7d5a1c' } },
    adat_bugis:  { nama: 'Daeng',  o: { skin: '#d9a066', hair: '#1b1b1b', hs: 'short', kos: 'bugis', top: '#1b1b1b', bottom: '#b71c1c', sarung: '#b71c1c' } },
    ag_islam_l:  { nama: 'Rizal',  o: { skin: '#e0a877', hair: '#2a1a12', hs: 'short', peci: '#1b1b1b', kos: 'koko', top: '#fafafa', bottom: '#1565c0', sarung: '#1565c0' } },
    ag_islam_p:  { nama: 'Aisyah', o: { skin: '#e8b58a', hs: 'hijab', hc: '#ffffff', kos: 'mukena', top: '#ffffff', bottom: '#ffffff', skirt: true } },
    ag_kristen:  { nama: 'Daniel', o: { skin: '#e8b58a', hair: '#3b2416', hs: 'short', kos: 'kristen', top: '#f5f5f5', bottom: '#37474f' } },
    ag_katolik:  { nama: 'Maria',  o: { skin: '#e8b98d', hair: '#3b2416', hs: 'short', kos: 'katolik', top: '#fafafa', bottom: '#fafafa', skirt: true } },
    ag_hindu:    { nama: 'Made',   o: { skin: '#d9a066', hair: '#2a1a12', hs: 'short', udeng: '#fafafa', kos: 'hindu', top: '#fafafa', bottom: '#fafafa', sarung: '#fafafa' } },
    ag_buddha:   { nama: 'Jaya',   o: { skin: '#e8b98d', hs: 'bald', kos: 'jubah', top: '#f28a00', bottom: '#f28a00', sarung: '#f28a00', shoe: '#7a4a1e' } },
    ag_konghucu: { nama: 'Mei',    o: { skin: '#f1c9a0', hair: '#1b1b1b', hs: 'short', kos: 'konghucu', top: '#c62828', bottom: '#c62828', skirt: true } }
  };

  /* =====================================================================
     SISWA BERSERAGAM: 10 siswa (kulit, wajah, rambut, agama beda), seragam sesuai hari.
     PPOrang.hari = 'senin'|'selasa'|'rabu'|'kamis'|'jumat' -> semua CHARS 'sr_*' otomatis ganti seragam.
     PPOrang.siswa('aisyah','rabu') -> opsi pakaian untuk hari tertentu.
     ===================================================================== */
  const SISWA = [
    { id: 'aisyah', nama: 'Aisyah', agama: 'Islam', cew: 1, skin: '#d9a066', hair: '#1b1b1b', hs: 'hijab', mata: 'besar', iris: '#3b2416', bulu: 1, bag: '#d6336c', alis: '#2a1a12', pipi: 'rgba(255,110,130,.4)' },
    { id: 'rizal', nama: 'Rizal', agama: 'Islam', skin: '#c98d5a', hair: '#1b1b1b', hs: 'short', mata: 'bulat', glass: true, bag: '#1565c0', alis: '#1b1b1b' },
    { id: 'maria', nama: 'Maria', agama: 'Katolik', cew: 1, skin: '#e8b98d', hair: '#6b3a1c', hs: 'braids', bow: '#e8710a', mata: 'besar', iris: '#2e6b4a', bulu: 1, bintik: 1, kalung: 1, bag: '#e8710a' },
    { id: 'daniel', nama: 'Daniel', agama: 'Kristen', skin: '#8a5a3a', hair: '#1b1208', hs: 'curly', mata: 'lonjong', kalung: 1, bag: '#7b1fa2', alis: '#1b1208' },
    { id: 'made', nama: 'Made', agama: 'Hindu', skin: '#d9a066', hair: '#2a1a12', hs: 'short', mata: 'senyum', bag: '#00838f', alis: '#2a1a12' },
    { id: 'mei', nama: 'Mei', agama: 'Konghucu', cew: 1, skin: '#f3d2b3', hair: '#1b1b1b', hs: 'ponytail', bow: '#e53935', mata: 'lonjong', bulu: 1, pipi: 'rgba(255,120,120,.45)', bag: '#c62828' },
    { id: 'jaya', nama: 'Jaya', agama: 'Buddha', skin: '#f0c8a0', hair: '#2a1a12', hs: 'short', mata: 'lonjong', glass: true, bag: '#2e7d32', alis: '#2a1a12' },
    { id: 'yosef', nama: 'Yosef', agama: 'Kristen', skin: '#6b4328', hair: '#120b06', hs: 'curly', mata: 'besar', iris: '#2a1608', bag: '#d32f2f', alis: '#120b06', kalung: 1 },
    { id: 'nur', nama: 'Nur', agama: 'Islam', cew: 1, skin: '#8a5a3a', hair: '#1b1208', hs: 'hijab', mata: 'senyum', glass: true, bag: '#43a047', pipi: 'rgba(255,100,110,.35)' },
    { id: 'sinta', nama: 'Sinta', agama: 'Hindu', cew: 1, skin: '#e0a877', hair: '#2a1a12', hs: 'bun', flower: true, mata: 'besar', iris: '#3b2416', bulu: 1, bag: '#8e24aa', bintik: 1 }
  ];
  const cacheSr = {};
  function siswa(id, hari, parts) {
    hari = hari || PPOrang.hari || 'senin'; const k = id + '|' + hari + (parts ? '|' + (parts.atas ? 1 : 0) + (parts.bawah ? 1 : 0) + (parts.aks ? 1 : 0) + (parts.kacu ? 1 : 0) + (parts.baret ? 1 : 0) : ''); if (cacheSr[k]) return cacheSr[k];
    const d = SISWA.find(x => x.id === id), p = SR[hari] || SR.senin, o = {};
    Object.keys(d).forEach(q => { if (['id', 'nama', 'agama'].indexOf(q) < 0) o[q] = d[q]; });
    Object.assign(o, { top: p.atas, bottom: p.bawah, kos: 'seragam', sr: hari, hc: p.hc, shoe: p.pola === 'olahraga' ? '#f5f5f5' : (p.pola === 'pramuka' ? '#2a1a10' : '#1b1b1b') });
    if (d.cew) o.skirt = true;
    if (parts) { o.srp = { atas: !!parts.atas, bawah: !!parts.bawah, aks: !!parts.aks, kacu: parts.kacu, baret: parts.baret }; if (!parts.atas) o.top = '#f4f1ea'; if (!parts.bawah) o.bottom = '#8a94a6'; if (d.hs === 'hijab' && !parts.aks) o.hc = '#f4f1ea'; }
    return cacheSr[k] = o;
  }
  SISWA.forEach(d => { CHARS['sr_' + d.id] = { nama: d.nama, agama: d.agama, seragam: true }; Object.defineProperty(CHARS['sr_' + d.id], 'o', { enumerable: true, get() { return siswa(d.id); } }); });
  root.PPOrang = { draw, CHARS, IDS: Object.keys(CHARS), SISWA, SERAGAM: SR, HARI, siswa, hari: 'senin' };
})(typeof window !== 'undefined' ? window : this);
