/* PPAdeganPZ - adegan animasi kartu: hobi, ibadah, fisik, saling menghormati.
   Butuh PPOrang (orang.js). PPAdeganPZ.draw(ctx, scene, waktuDetik, lebar, tinggi, dpr, kurangiGerak) */
(function (root) {
  'use strict';
  const sn = Math.sin, cs = Math.cos, PI = Math.PI, OL = '#2b1a12';
  const EMO = '"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
  const ch = (c, id, x, y, s, t, st) => root.PPOrang.draw(c, x, y, s, root.PPOrang.CHARS[id].o, t, st);
  function emo(c, e, x, y, sz, a, rot) { c.save(); c.globalAlpha = a == null ? 1 : a; c.translate(x, y); if (rot) c.rotate(rot); c.font = sz + 'px ' + EMO; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(e, 0, 0); c.restore(); }
  function txt(c, s, x, y, sz, col, a, o) { c.save(); c.globalAlpha = a == null ? 1 : a; c.font = 'bold ' + sz + 'px "Baloo 2","Trebuchet MS",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz * .2; c.strokeStyle = (o && o.st) || 'rgba(30,15,10,.85)'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
  function at(c, x, y, s, fn) { c.save(); c.translate(x, y); c.scale(s, s); c.lineJoin = c.lineCap = 'round'; fn(); c.restore(); }
  function stroke(c, w, col) { c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
  function floor(c, W, H, gy, col) { c.fillStyle = col || 'rgba(0,0,0,.16)'; c.fillRect(0, gy, W, H - gy); c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(0, gy, W, 2); }
  function glow(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function floatTxt(c, list, x0, y0, s, t, n, spd, col) { for (let i = 0; i < n; i++) { const p = (t * spd + i / n) % 1; c.save(); c.globalAlpha = Math.sin(p * PI); c.fillStyle = col || '#fff'; c.font = 'bold ' + (s * (9 + (i % 3) * 2)) + 'px ' + EMO; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(list[i % list.length], x0 + s * (10 + p * 38 + sn(p * 7 + i) * 7) * (i % 2 ? 1 : .6), y0 - p * s * 70, 0); c.restore(); } }
  const ARM = (ex, ey, hx, hy) => ({ ex, ey, hx, hy });

  const S = {};
  /* ---------------- HOBI ---------------- */
  S.menyanyi = (c, W, H, t, P) => {
    const s = P.s, cx = W / 2, gy = P.gy;
    c.fillStyle = 'rgba(160,20,40,.55)'; c.fillRect(0, 0, W * .12, H); c.fillRect(W * .88, 0, W * .12, H);
    for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(W * .02 * i + 2, 0, 3, H); c.fillRect(W * (.88 + .02 * i) + 2, 0, 3, H); }
    c.save(); c.globalAlpha = .22 + .05 * sn(t * 3); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(cx - 10, 0); c.lineTo(cx + 10, 0); c.lineTo(cx + W * .3, gy); c.lineTo(cx - W * .3, gy); c.fill(); c.restore();
    floor(c, W, H, gy, 'rgba(90,40,20,.35)');
    const m = .35 + .45 * Math.abs(sn(t * 7)), sw = sn(t * 3);
    ch(c, 'siswi', cx, gy, s, t, { arah: 'bawah', bicara: m,
      arm: k => k === 1 ? ARM(29, -44, 17, -55) : ARM(-27, -46 + sw * 3, -37, -57 + sw * 8),
      front: c2 => { c2.beginPath(); c2.moveTo(15, -52); c2.lineTo(10.5, -60); stroke(c2, 3.2, '#444'); c2.beginPath(); c2.arc(9.4, -62, 3.8, 0, 7); c2.fillStyle = '#8b8b95'; c2.fill(); stroke(c2, 1.6, OL); } });
    floatTxt(c, ['♪', '♫', '♬', '♩'], cx + s * 10, gy - s * 58, s, t, 6, .5, '#fff');
    for (let i = 0; i < 6; i++) { const x = W * (.2 + i * .12), a = .4 + .4 * sn(t * 4 + i); c.fillStyle = ['#ffd23d', '#ff7aa8', '#7bd8ff'][i % 3]; c.globalAlpha = a; c.beginPath(); c.arc(x, H * .12 + sn(t * 2 + i) * 6, s * 1.6, 0, 7); c.fill(); c.globalAlpha = 1; }
  };
  S.membaca = (c, W, H, t, P) => {
    const s = P.s, cx = W / 2, gy = P.gy;
    c.fillStyle = 'rgba(110,70,30,.55)'; c.fillRect(W * .08, H * .2, W * .84, H * .28); c.fillStyle = 'rgba(70,40,15,.7)'; c.fillRect(W * .08, H * .34, W * .84, 5); c.fillRect(W * .08, H * .2, W * .84, 5);
    const cols = ['#e0552b', '#2f9bd6', '#f5b400', '#3aa655', '#8e44ad', '#ec5f8c'];
    for (let r = 0; r < 2; r++) for (let i = 0; i < 16; i++) { const bw = W * .045, h = H * (.09 + ((i * 7 + r * 3) % 4) * .012); c.fillStyle = cols[(i + r * 2) % 6]; c.fillRect(W * .1 + i * bw * 1.08, H * (r ? .46 : .32) - h - (r ? 0 : 0) + (r ? 0 : 0) - (r ? H * .14 : 0) + (r ? H * .14 : 0) - (r ? 0 : 0), bw * .9, h); }
    floor(c, W, H, gy, 'rgba(120,80,40,.35)');
    const p = (t % 3.2) / 3.2;
    ch(c, 'maria', cx, gy, s, t, { arah: 'bawah',
      arm: k => ARM(k * 22, -42, k * 13, -35),
      mid: c2 => {
        c2.beginPath(); c2.moveTo(-14, -31); c2.lineTo(14, -31); c2.lineTo(15, -28); c2.lineTo(-15, -28); c2.closePath(); c2.fillStyle = '#c0392b'; c2.fill(); stroke(c2, 1.6, OL);
        c2.beginPath(); c2.moveTo(-14, -34); c2.lineTo(0, -31); c2.lineTo(0, -48); c2.lineTo(-14, -51); c2.closePath(); c2.fillStyle = '#fffdf5'; c2.fill(); stroke(c2, 1.6, OL);
        c2.beginPath(); c2.moveTo(14, -34); c2.lineTo(0, -31); c2.lineTo(0, -48); c2.lineTo(14, -51); c2.closePath(); c2.fillStyle = '#fffdf5'; c2.fill(); stroke(c2, 1.6, OL);
        c2.strokeStyle = 'rgba(0,0,0,.25)'; c2.lineWidth = 1; for (let i = 0; i < 4; i++) { c2.beginPath(); c2.moveTo(-11, -36 - i * 3.4); c2.lineTo(-3, -34.6 - i * 3.4); c2.moveTo(11, -36 - i * 3.4); c2.lineTo(3, -34.6 - i * 3.4); c2.stroke(); }
        if (p < .3) { const a = p / .3 * PI, w = 14 * cs(a); c2.beginPath(); c2.moveTo(0, -31); c2.lineTo(w, -34 + (1 - Math.abs(cs(a))) * -4); c2.lineTo(w, -51 + (1 - Math.abs(cs(a))) * -4); c2.lineTo(0, -48); c2.closePath(); c2.fillStyle = '#fff'; c2.fill(); stroke(c2, 1.4, OL); } } });
    emo(c, '💡', cx + s * 26, gy - s * 88 + sn(t * 3) * 4, s * 11, .6 + .4 * sn(t * 2));
    for (let i = 0; i < 4; i++) emo(c, '✨', cx + s * (-34 + i * 22), gy - s * (96 + sn(t * 2 + i) * 4), s * 6, .5 + .4 * sn(t * 3 + i));
  };
  S.melukis = (c, W, H, t, P) => {
    const s = P.s, cx = W * .36, gy = P.gy; floor(c, W, H, gy, 'rgba(120,90,60,.3)');
    const p = (t % 9) / 8, A = k => cl((p - k) / .12);
    at(c, cx, gy, s, () => {
      c.beginPath(); c.moveTo(52, -96); c.lineTo(36, 0); c.moveTo(52, -96); c.lineTo(68, 0); c.moveTo(52, -96); c.lineTo(52, -18); stroke(c, 3, '#7a5233');
      c.fillStyle = '#fffdf5'; c.fillRect(32, -98, 42, 54); stroke(c, 2.4, '#7a5233'); c.strokeRect(32, -98, 42, 54);
      c.save(); c.beginPath(); c.rect(33, -97, 40, 52); c.clip();
      c.globalAlpha = A(.05); c.fillStyle = '#9ed8ff'; c.fillRect(33, -97, 40, 34 * A(.05));
      c.globalAlpha = A(.25); c.fillStyle = '#ffd23d'; c.beginPath(); c.arc(64, -88, 5, 0, 7); c.fill();
      c.globalAlpha = A(.4); c.fillStyle = '#58b05a'; c.beginPath(); c.moveTo(33, -52); c.quadraticCurveTo(48, -72, 73, -58); c.lineTo(73, -45); c.lineTo(33, -45); c.fill();
      c.globalAlpha = A(.6); c.fillStyle = '#f3d9a8'; c.fillRect(44, -66, 14, 12); c.fillStyle = '#d6553b'; c.beginPath(); c.moveTo(42, -66); c.lineTo(51, -74); c.lineTo(60, -66); c.fill();
      c.restore(); c.globalAlpha = 1;
    });
    const bx = 38 + sn(t * 6) * 6, by = -64 + cs(t * 4.3) * 6;
    ch(c, 'marta', cx, gy, s, t, { arah: 'bawah',
      arm: k => k === 1 ? ARM(29, -52, bx, by) : ARM(-24, -42, -31, -37),
      front: c2 => { c2.beginPath(); c2.moveTo(bx, by); c2.lineTo(bx + 8, by - 9); stroke(c2, 2.6, '#8a5a2b'); c2.beginPath(); c2.arc(bx + 8.6, by - 9.8, 2, 0, 7); c2.fillStyle = ['#e0552b', '#2f9bd6', '#f5b400'][Math.floor(t * 1.2) % 3]; c2.fill();
        c2.beginPath(); c2.ellipse(-37, -35, 9, 6, -.3, 0, 7); c2.fillStyle = '#e8c08a'; c2.fill(); stroke(c2, 1.8, OL); ['#e0552b', '#2f9bd6', '#f5b400', '#58b05a'].forEach((q, i) => { c2.beginPath(); c2.arc(-42 + i * 4.5, -36 + (i % 2) * 2.4, 1.7, 0, 7); c2.fillStyle = q; c2.fill(); }); } });
    emo(c, '🎨', W * .12, H * .2, s * 10, .9);
  };
  S.menari = (c, W, H, t, P) => {
    const s = P.s, gy = P.gy;
    for (let i = 0; i < 7; i++) { const a = .25 + .2 * sn(t * 3 + i); glow(c, W * (.1 + i * .13), H * .12, s * 14, ['rgba(255,120,200,' + a + ')', 'rgba(255,230,90,' + a + ')', 'rgba(120,220,255,' + a + ')'][i % 3]); }
    for (let i = 0; i < 12; i++) { c.fillStyle = (i + Math.floor(t * 3)) % 2 ? 'rgba(255,255,255,.22)' : 'rgba(0,0,0,.12)'; c.fillRect(i * W / 12, gy, W / 12, H - gy); }
    const dx = sn(t * 2.5) * s * 8, dy = Math.abs(sn(t * 5)) * s * 3, cx = W / 2 + dx, a = sn(t * 5);
    const hand = [{ x: -32, y: -74 + a * 10 }, { x: 32, y: -74 - a * 10 }];
    ch(c, 'bela', cx, gy - dy, s, t, { arah: 'bawah', jalan: true,
      arm: k => k === -1 ? ARM(-25, -60, hand[0].x, hand[0].y) : ARM(25, -60, hand[1].x, hand[1].y),
      front: c2 => { [[-1, '#ff5d9e'], [1, '#ffd23d']].forEach(([k, col]) => { const h = hand[k === -1 ? 0 : 1]; c2.beginPath(); c2.moveTo(h.x, h.y); for (let i = 1; i <= 8; i++) c2.lineTo(h.x + k * i * 4 + sn(t * 8 - i * .7) * 5, h.y + i * 2.2 + cs(t * 6 - i) * 3); stroke(c2, 3, col); }); } });
    floatTxt(c, ['🎵', '✨', '💃'], W / 2 + s * 20, gy - s * 60, s, t, 6, .45, '#fff');
  };
  S.gitar = (c, W, H, t, P) => {
    const s = P.s, cx = W / 2, gy = P.gy;
    floor(c, W, H, gy, 'rgba(60,40,90,.3)');
    for (let i = 0; i < 5; i++) glow(c, W * (.15 + i * .18), H * .15, s * 12, 'rgba(255,210,120,' + (.25 + .15 * sn(t * 3 + i)) + ')');
    const st = sn(t * 9) * 5;
    ch(c, 'rizal', cx, gy, s, t, { arah: 'bawah', bicara: .15 + .15 * Math.abs(sn(t * 3)),
      arm: k => k === -1 ? ARM(-26, -52, -34, -61) : ARM(24, -40, 10, -32 + st),
      mid: c2 => { c2.beginPath(); c2.moveTo(-4, -38); c2.lineTo(-40, -66); stroke(c2, 6, OL); c2.beginPath(); c2.moveTo(-4, -38); c2.lineTo(-40, -66); stroke(c2, 3.4, '#a0612f'); c2.beginPath(); c2.arc(-41, -67, 4, 0, 7); c2.fillStyle = '#6b3d1c'; c2.fill(); stroke(c2, 1.4, OL);
        c2.beginPath(); c2.ellipse(8, -26, 18, 15, -.3, 0, 7); c2.fillStyle = '#d9822b'; c2.fill(); stroke(c2, 2.4, OL); c2.beginPath(); c2.ellipse(2, -37, 12, 10, -.3, 0, 7); c2.fillStyle = '#d9822b'; c2.fill(); stroke(c2, 2.4, OL);
        c2.beginPath(); c2.ellipse(6, -29, 5.2, 5.2, 0, 0, 7); c2.fillStyle = '#2a1608'; c2.fill(); c2.beginPath(); c2.moveTo(-2, -38); c2.lineTo(20, -20); stroke(c2, 1, 'rgba(255,255,255,.7)'); } });
    floatTxt(c, ['♪', '♫', '🎶'], cx + s * 24, gy - s * 52, s, t, 6, .5, '#fff');
  };
  S.bola = (c, W, H, t, P) => {
    const s = P.s, cx = W * .38, gy = P.gy, ph = t * 9.5, sp = s * 60;
    c.fillStyle = '#4fae52'; c.fillRect(0, gy - s * 1, W, H - gy + s);
    for (let i = -1; i < 12; i++) { const x = ((i * W / 8) - (t * sp) % (W / 4) * 2 + W * 2) % (W * 1.3) - W * .15; c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x, gy, 4, H - gy); }
    c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(0, gy + (H - gy) * .55, W, 3);
    for (let i = 0; i < 5; i++) { const x = ((i * W * .27 - t * sp * 1.2) % (W * 1.3) + W * 1.3) % (W * 1.3) - W * .15; c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(x, H * .2 + i * 14, s * 18, 3); }
    const by = gy - s * 4.5 - Math.abs(sn(ph)) * s * 7, bx = cx + s * (30 + 4 * sn(ph * 2));
    c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(bx, gy + s, s * 5, s * 1.4, 0, 0, 7); c.fill();
    ch(c, 'dimas', cx, gy, s, t, { arah: 'kanan', jalan: true });
    at(c, bx, by, s, () => { c.rotate(-t * 9); c.beginPath(); c.arc(0, 0, 4.6, 0, 7); c.fillStyle = '#fff'; c.fill(); stroke(c, 1.6, OL); c.fillStyle = '#222'; for (let i = 0; i < 5; i++) { const a = i * 2 * PI / 5; c.beginPath(); c.arc(cs(a) * 2.6, sn(a) * 2.6, 1.1, 0, 7); c.fill(); } });
  };
  S.sepeda = (c, W, H, t, P) => {
    const s = P.s, cx = W * .46, gy = P.gy, ph = t * 9.5, sp = s * 50;
    c.fillStyle = 'rgba(90,90,100,.5)'; c.fillRect(0, gy, W, H - gy); c.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 10; i++) { const x = ((i * W / 5 - t * sp * 2) % (W * 1.2) + W * 1.2) % (W * 1.2) - W * .1; c.fillRect(x, gy + (H - gy) * .5, W * .08, 4); }
    for (let i = 0; i < 3; i++) { const x = ((i * W * .45 - t * sp * .7) % (W * 1.4) + W * 1.4) % (W * 1.4) - W * .2; at(c, x, gy - 2, s * .8, () => { c.fillStyle = '#7a5233'; c.fillRect(-4, -34, 8, 34); c.fillStyle = '#3f9150'; c.beginPath(); c.arc(0, -44, 22, 0, 7); c.fill(); }); }
    const wheel = (x) => { c.beginPath(); c.arc(x, -20, 19, 0, 7); stroke(c, 3.4, '#222'); c.lineWidth = 1; c.strokeStyle = 'rgba(0,0,0,.45)'; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + t * 7; c.beginPath(); c.moveTo(x - cs(a) * 18, -20 - sn(a) * 18); c.lineTo(x + cs(a) * 18, -20 + sn(a) * 18); c.stroke(); } c.beginPath(); c.arc(x, -20, 2.4, 0, 7); c.fillStyle = '#888'; c.fill(); };
    const ox = cx, cox = -10, coy = -16;
    at(c, ox, gy, s, () => { c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(0, 1, 36, 4, 0, 0, 7); c.fill(); wheel(-27); wheel(27);
      c.beginPath(); c.moveTo(-27, -20); c.lineTo(0, -16); c.lineTo(-10, -40); c.lineTo(-27, -20); c.moveTo(-10, -40); c.lineTo(8, -44); c.lineTo(0, -16); stroke(c, 3.4, '#d6382b'); c.beginPath(); c.moveTo(8, -44); c.lineTo(27, -20); stroke(c, 3, '#c9c9d0'); c.beginPath(); c.moveTo(-16, -42); c.lineTo(-6, -42); stroke(c, 4, '#222');
      c.beginPath(); c.arc(0, -16, 3.6, 0, 7); c.fillStyle = '#999'; c.fill(); });
    ch(c, 'ujang', ox + s * cox, gy + s * coy, s, t, { arah: 'kanan', jalan: true,
      armS: i => ARM(8 + i * 2, -41, 18, -34 - i * 1.5),
      front: c2 => { } });
    at(c, ox, gy, s, () => { c.beginPath(); c.moveTo(8, -44); c.lineTo(8, -50); c.lineTo(12, -51); stroke(c, 3, '#222'); const pa = ph; c.beginPath(); c.moveTo(0, -16); c.lineTo(cs(pa) * 7, -16 + sn(pa) * 7); stroke(c, 2.6, '#555'); });
    for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(cx - s * (50 + i * 22 + (t * 90) % 20), gy - s * (26 + i * 8), s * 14, 3); }
  };
  S.badminton = (c, W, H, t, P) => {
    const s = P.s, cx = W * .3, gy = P.gy;
    floor(c, W, H, gy, 'rgba(70,140,90,.5)'); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, gy + (H - gy) * .5, W, 3);
    const nx = W * .72, nt = gy - H * .26; c.fillStyle = '#8a8a95'; c.fillRect(nx - 3, nt, 6, gy - nt); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(nx, nt + 4, 34, H * .09); c.fillStyle = '#fff'; c.fillRect(nx, nt + 2, 34, 4);
    const tau = (t % 2) / 2; let th;
    if (tau < .6) th = -.95 + .08 * sn(t * 6); else if (tau < .75) th = lerp(-.95, .95, (tau - .6) / .15); else th = lerp(.95, -.95, (tau - .75) / .25);
    const hand = { x: 20 * sn(th), y: -47 - 20 * cs(th) };
    const el = { x: hand.x * .5 + 2, y: -47 + (hand.y + 47) * .5 + 3 };
    ch(c, 'chen', cx, gy, s, t, { arah: 'kanan', jalan: false,
      armS: i => i === 0 ? ARM(el.x, el.y, hand.x, hand.y) : ARM(6, -38, 14, -35),
      hand: c2 => { const dx = sn(th), dy = -cs(th); c2.beginPath(); c2.moveTo(hand.x, hand.y); c2.lineTo(hand.x + dx * 14, hand.y + dy * 14); stroke(c2, 2.4, '#444'); const ex = hand.x + dx * 24, ey = hand.y + dy * 24; c2.save(); c2.translate(ex, ey); c2.rotate(th); c2.beginPath(); c2.ellipse(0, 0, 7, 10, 0, 0, 7); c2.fillStyle = 'rgba(255,255,255,.5)'; c2.fill(); stroke(c2, 2, '#d6382b'); c2.strokeStyle = 'rgba(0,0,0,.35)'; c2.lineWidth = .8; for (let i = -6; i <= 6; i += 3) { c2.beginPath(); c2.moveTo(i, -8); c2.lineTo(i, 8); c2.moveTo(-6, i); c2.lineTo(6, i); c2.stroke(); } c2.restore(); } });
    const rx = cx + s * 22, ry = gy - s * 76, fx = W * .93, u = ((t / 2) + .3) % 2;
    let a, x, y; if (u < 1) { a = u; x = lerp(rx, fx, a); y = lerp(ry, gy - s * 6, a * a) - sn(a * PI) * H * .3 * (1 - a * .2); } else { a = u - 1; x = lerp(fx, rx, a); y = lerp(gy - s * 20, ry, a) - sn(a * PI) * H * .22; }
    const ang = u < 1 ? .8 : PI - .8;
    c.save(); c.translate(x, y); c.rotate(ang + (u < 1 ? 0 : 0)); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(-s * 8, -s * 3.4); c.lineTo(-s * 8, s * 3.4); c.lineTo(0, s * 1.2); c.lineTo(0, -s * 1.2); c.fill(); stroke(c, 1.4, 'rgba(0,0,0,.5)'); c.beginPath(); c.arc(s * 1.4, 0, s * 1.8, 0, 7); c.fillStyle = '#e9c27b'; c.fill(); c.restore();
  };
  S.memancing = (c, W, H, t, P) => {
    const s = P.s, cx = W * .3, gy = P.gy, yw = gy + s * 10;
    c.fillStyle = '#58b4e8'; c.fillRect(W * .36, yw, W * .64, H - yw); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(W * (.4 + i * .1) + sn(t * 2 + i) * 8, yw + 6 + i * 6, s * 10, 2.5); }
    c.fillStyle = '#9a6a3a'; c.fillRect(0, gy, W * .46, s * 5); c.fillStyle = '#6b4423'; for (let i = 0; i < 5; i++) c.fillRect(W * .02 + i * W * .1, gy + s * 5, s * 3, H - gy); c.fillStyle = '#3f9150'; c.fillRect(0, yw, W * .36, H - yw);
    const tug = (t % 7) > 5.6 ? 1 : 0, tipx = cx + s * (62 + tug * -4), tipy = gy - s * (86 - tug * 14), fx = cx + s * 78 - tug * s * 6, fy = yw + sn(t * 3) * s * 1.2 + (tug ? s * 4 : 0);
    ch(c, 'wayan', cx, gy, s, t, { arah: 'kanan', jalan: false, armS: i => ARM(10 + i * 2, -40, 16 + i * 5, -42 - i * 2),
      hand: c2 => { c2.beginPath(); c2.moveTo(10, -38); c2.quadraticCurveTo(36, -64 - tug * 6, 62 + tug * -4, -86 + tug * 14); stroke(c2, 2.4, '#7a5233'); } });
    c.beginPath(); c.moveTo(tipx, tipy); c.quadraticCurveTo(tipx + (fx - tipx) * .2, (tipy + fy) / 2, fx, fy); c.lineWidth = 1.4; c.strokeStyle = 'rgba(40,40,40,.8)'; c.stroke();
    c.beginPath(); c.arc(fx, fy, s * 2, 0, 7); c.fillStyle = '#e0392b'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.2; c.stroke();
    for (let i = 0; i < 3; i++) { const r = ((t * .7 + i / 3) % 1); c.beginPath(); c.ellipse(fx, fy + s, s * (3 + r * 9), s * (1 + r * 2.5), 0, 0, 7); c.strokeStyle = 'rgba(255,255,255,' + (1 - r) * .7 + ')'; c.lineWidth = 1.5; c.stroke(); }
    if (tug) { const j = ((t % 7) - 5.6) / 1.4; emo(c, '🐟', fx + s * 10 * j, fy - sn(j * PI) * s * 34, s * 12, 1, j * 4 - 2); }
    emo(c, '☀️', W * .88, H * .14, s * 12, .95);
  };
  S.berkebun = (c, W, H, t, P) => {
    const s = P.s, cx = W * .36, gy = P.gy, gr = (t % 9) / 8, g = cl(gr);
    emo(c, '☀️', W * .85, H * .15, s * 12, .95); c.fillStyle = 'rgba(90,60,30,.5)'; c.fillRect(0, gy, W, H - gy);
    for (let k = 0; k < 3; k++) at(c, cx + s * (46 + k * 22), gy, s, () => { const h = 8 + g * (20 + k * 4); c.fillStyle = '#b5683a'; c.beginPath(); c.moveTo(-7, 0); c.lineTo(7, 0); c.lineTo(5, -9); c.lineTo(-5, -9); c.fill(); stroke(c, 1.6, OL); c.beginPath(); c.moveTo(0, -9); c.lineTo(0, -9 - h); stroke(c, 2.4, '#3f9150');
      c.beginPath(); c.ellipse(-5, -9 - h * .5, 5, 2.5, -.5, 0, 7); c.ellipse(5, -9 - h * .65, 5, 2.5, .5, 0, 7); c.fillStyle = '#58b05a'; c.fill(); if (g > .7) { const r = (g - .7) / .3 * 5; c.fillStyle = ['#ff6fa1', '#ffd23d', '#ff7a3d'][k]; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(cs(i * 1.256) * r, -9 - h + sn(i * 1.256) * r, r * .6, 0, 7); c.fill(); } c.fillStyle = '#fff3a0'; c.beginPath(); c.arc(0, -9 - h, r * .4, 0, 7); c.fill(); } });
    const pour = (t % 3) < 2.2, tilt = pour ? -.5 : -.1, hx = 34, hy = -47;
    ch(c, 'sari', cx, gy, s, t, { arah: 'bawah', arm: k => k === 1 ? ARM(26, -50, hx, hy) : ARM(-24, -40, -14, -33),
      front: c2 => { c2.save(); c2.translate(hx + 4, hy); c2.rotate(tilt); c2.beginPath(); c2.moveTo(-8, -6); c2.lineTo(9, -6); c2.lineTo(8, 9); c2.lineTo(-7, 9); c2.closePath(); c2.fillStyle = '#4aa3ff'; c2.fill(); stroke(c2, 1.8, OL); c2.beginPath(); c2.moveTo(8, 4); c2.lineTo(24, -6); stroke(c2, 3, OL); c2.beginPath(); c2.moveTo(8, 4); c2.lineTo(24, -6); stroke(c2, 1.6, '#4aa3ff'); c2.beginPath(); c2.arc(-8, 0, 5, PI * .5, PI * 1.5); stroke(c2, 2, OL); c2.restore(); } });
    if (pour) for (let i = 0; i < 9; i++) { const p = (t * 1.6 + i / 9) % 1, sx = cx + s * (hx + 4 + 22), sy = gy + s * (hy - 8), x = sx + s * 26 * p, y = sy + s * (p * p * 62); c.fillStyle = 'rgba(120,200,255,' + (1 - p * .4) + ')'; c.beginPath(); c.ellipse(x, y, s * 1.2, s * 2, 0, 0, 7); c.fill(); }
  };
  S.memasak = (c, W, H, t, P) => {
    const s = P.s, cx = W / 2, gy = P.gy; floor(c, W, H, gy, 'rgba(200,170,130,.35)');
    for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(W * (.1 + i * .15), H * .18, W * .1, H * .1); }
    const u = (t % 2) / 2, st = sn(t * 4) * 2;
    ch(c, 'mario', cx, gy, s, t, { arah: 'bawah', bicara: 0,
      arm: k => k === 1 ? ARM(22, -38, 15, -31) : ARM(-25, -44, -27 + st, -35 + sn(t * 4) * 3),
      mid: c2 => { c2.fillStyle = '#b9854e'; c2.fillRect(-80, -27, 160, 40); stroke(c2, 2, OL); c2.strokeRect(-80, -27, 160, 40); c2.fillStyle = '#e8c9a0'; c2.fillRect(-82, -30, 164, 5); c2.fillStyle = '#555'; c2.fillRect(-38, -33, 22, 7); c2.beginPath(); c2.moveTo(-40, -33); c2.lineTo(-14, -33); c2.lineTo(-17, -50); c2.lineTo(-37, -50); c2.closePath(); c2.fillStyle = '#9aa3b0'; c2.fill(); stroke(c2, 2, OL);
        c2.beginPath(); c2.ellipse(30, -32, 16, 4, 0, 0, 7); c2.fillStyle = '#333'; c2.fill(); stroke(c2, 1.8, OL); c2.beginPath(); c2.moveTo(14, -32); c2.lineTo(2, -29); stroke(c2, 3.4, OL); },
      front: c2 => { c2.beginPath(); c2.moveTo(-27 + st, -35); c2.lineTo(-27 + st * .6, -49); stroke(c2, 2.4, '#6b4423'); c2.beginPath(); c2.ellipse(-27 + st * .6, -50, 3.4, 2, 0, 0, 7); c2.fillStyle = '#6b4423'; c2.fill();
        [[-7, -92, 10], [7, -92, 10], [0, -96, 12], [-12, -86, 8], [12, -86, 8]].forEach(q => { c2.beginPath(); c2.arc(q[0], q[1], q[2] * .8, 0, 7); c2.fillStyle = '#fff'; c2.fill(); stroke(c2, 1.8, OL); }); c2.fillStyle = '#fff'; c2.fillRect(-14, -86, 28, 7); c2.strokeStyle = OL; c2.lineWidth = 1.8; c2.strokeRect(-14, -86, 28, 7); } });
    const px = cx + s * 30, py = gy - s * 34, fy = py - sn(u * PI) * s * 36, r = u * PI * 2;
    c.save(); c.translate(px - s * 2, fy - s * 4); c.rotate(r); c.fillStyle = '#ffd96b'; c.beginPath(); c.ellipse(0, 0, s * 8, s * 3, 0, 0, 7); c.fill(); stroke(c, 1.6, OL); c.restore();
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const p = (t * .6 + i / 4 + k * .2) % 1, x = (k ? cx - s * 27 : px) + sn(p * 6 + i) * s * 3, y = (k ? gy - s * 52 : py - s * 8) - p * s * 26; c.fillStyle = 'rgba(255,255,255,' + (1 - p) * .65 + ')'; c.beginPath(); c.arc(x, y, s * (2 + p * 3), 0, 7); c.fill(); }
  };
  /* ---------------- IBADAH ---------------- */
  function ibadah(c, W, H, t, P, o) {
    const s = P.s, cx = W * .4, gy = P.gy, bow = sn(t * 1.6) * .02;
    glow(c, W * .72, H * .4, H * .5, 'rgba(255,240,170,' + (.5 + .1 * sn(t * 2)) + ')');
    c.save(); c.translate(W * .72, H * .4); for (let i = 0; i < 10; i++) { c.rotate(PI * 2 / 10 + t * .02); c.fillStyle = 'rgba(255,255,255,.1)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-18, -H); c.lineTo(18, -H); c.fill(); } c.restore();
    emo(c, o.b, W * .72, H * .44, H * .42, .95); floor(c, W, H, gy, 'rgba(60,40,20,.25)');
    c.save(); c.translate(cx, gy); c.rotate(bow); c.translate(-cx, -gy);
    ch(c, o.ch, cx, gy, s, t, { arah: 'bawah', arm: k => ARM(k * o.e[0], o.e[1], k * o.h[0] + (o.d || 0) * (k === 1 ? 1 : -1), o.h[1] + (o.f ? sn(t * 2) * .8 : 0)), front: o.front });
    c.restore();
    emo(c, o.i, W * .12, H * .2 + sn(t * 2) * 4, s * 14, .95);
    o.f2 && o.f2(c, W, H, t, s, cx, gy);
    for (let i = 0; i < 5; i++) emo(c, '✨', W * (.12 + i * .18), H * (.1 + .05 * sn(t * 2 + i)), s * 6, .4 + .4 * sn(t * 3 + i));
  }
  S.islam = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '🕌', i: '☪️', ch: 'rizal', e: [19, -41], h: [9, -50], f2: (c, W, H, t, s, cx, gy) => emo(c, '📖', cx + s * 34, gy - s * 38 + sn(t * 2) * 3, s * 10, .9) });
  S.kristen = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '⛪', i: '✝️', ch: 'maria', e: [17, -38], h: [3, -43], f2: (c, W, H, t, s, cx, gy) => emo(c, '📖', cx + s * 34, gy - s * 38 + sn(t * 2) * 3, s * 10, .9) });
  S.katolik = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '⛪', i: '✝️', ch: 'siswi', e: [17, -38], h: [3, -43], front: c2 => { c2.beginPath(); c2.moveTo(0, -42); for (let i = 1; i <= 7; i++) c2.lineTo(i % 2 ? -3 : 3, -42 + i * 3.3); stroke(c2, 1.6, '#7a4b1f'); for (let i = 1; i <= 7; i++) { c2.beginPath(); c2.arc(i % 2 ? -3 : 3, -42 + i * 3.3, 1.7, 0, 7); c2.fillStyle = '#c0392b'; c2.fill(); } }, f2: (c, W, H, t, s, cx, gy) => emo(c, '📿', cx + s * 34, gy - s * 38 + sn(t * 2) * 3, s * 10, .9) });
  S.hindu = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '🛕', i: '🕉️', ch: 'wayan', e: [15, -43], h: [2, -53], f2: (c, W, H, t, s, cx, gy) => { emo(c, '🌺', cx + s * 32, gy - s * 8, s * 10, .95); emo(c, '🌸', cx - s * 32, gy - s * 8, s * 10, .95); } });
  S.buddha = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '🏯', i: '☸️', ch: 'joni', e: [15, -43], h: [2, -53], f2: (c, W, H, t, s, cx, gy) => { emo(c, '🪔', cx + s * 32, gy - s * 8, s * 10, .95); emo(c, '🪔', cx - s * 32, gy - s * 8, s * 10, .95); } });
  S.khonghucu = (c, W, H, t, P) => ibadah(c, W, H, t, P, { b: '🏮', i: '☯️', ch: 'chen', e: [14, -40], h: [4, -46], d: 0, f2: (c, W, H, t, s, cx, gy) => { emo(c, '🧧', cx + s * 34, gy - s * 38 + sn(t * 2) * 3, s * 10, .9); } });
  /* ---------------- FISIK & SIKAP ---------------- */
  function barisan(c, W, H, t, P, list, ket) {
    const n = list.length, gy = P.gy; floor(c, W, H, gy, 'rgba(0,0,0,.14)');
    list.forEach((q, i) => { const x = W * (i + .5) / n, s = P.s * (q.k || 1) * (n > 2 ? .8 : 1), a = sn(t * 3 + i * 1.7);
      ch(c, q.id, x, gy, s, t, { arah: 'bawah', arm: q.arm ? q.arm(a) : null, bicara: 0 });
      ket(c, q, x, gy, s, t, i); }); }
  S.rambut = (c, W, H, t, P) => barisan(c, W, H, t, P, [{ id: 'dimas', l: 'Lurus' }, { id: 'sari', l: 'Dikepang' }, { id: 'marta', l: 'Keriting' }], (c, q, x, gy, s, t, i) => {
    const p = ob(cl((t - .4 - i * .5) / .5)); c.save(); c.translate(x, gy - s * 108); c.scale(p, p); c.fillStyle = '#fff'; c.beginPath(); if (c.roundRect) c.roundRect(-s * 20, -s * 7, s * 40, s * 14, s * 7); else c.rect(-s * 20, -s * 7, s * 40, s * 14); c.fill(); stroke(c, 2, OL); c.restore(); if (p > .2) txt(c, q.l, x, gy - s * 108, s * 9, '#2a2233', cl(p), { st: 'rgba(255,255,255,0)' }); });
  S.kulit = (c, W, H, t, P) => barisan(c, W, H, t, P, [{ id: 'ujang' }, { id: 'siswi' }, { id: 'marta' }, { id: 'chen' }], (c, q, x, gy, s, t, i) => { const y = gy - s * 98 - sn(t * 3 + i) * 4, r = ob(cl((t - .3 - i * .4) / .5)); c.save(); c.translate(x, y); c.scale(Math.max(.01, r), Math.max(.01, r)); c.beginPath(); c.arc(0, 0, s * 11, 0, 7); c.fillStyle = root.PPOrang.CHARS[q.id].o.skin; c.fill(); stroke(c, 3, '#fff'); c.restore(); });
  S.tinggi = (c, W, H, t, P) => { const L = [{ id: 'siswa', k: .82 }, { id: 'siswi', k: .95 }, { id: 'mario', k: 1.12 }, { id: 'rizal', k: 1.28 }]; const gy = P.gy; c.fillStyle = 'rgba(255,255,255,.35)'; for (let i = 0; i <= 8; i++) { c.fillRect(W * .03, gy - i * P.s * 14, i % 2 ? W * .02 : W * .04, 2); } barisan(c, W, H, t, P, L, (c, q, x, gy, s, t, i) => { const top = gy - s * 90, a = 4 * sn(t * 3 + i); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x + s * 22, top); c.lineTo(x + s * 22, gy); c.stroke(); c.beginPath(); c.moveTo(x + s * 22 - 5, top + 8); c.lineTo(x + s * 22, top); c.lineTo(x + s * 22 + 5, top + 8); c.stroke(); emo(c, '↕️', x, top - s * 10 + a, s * 9, .85); }); };
  S.rawat = (c, W, H, t, P) => { const s = P.s, cx = W / 2, gy = P.gy; floor(c, W, H, gy, 'rgba(0,0,0,.14)'); const a = sn(t * 4);
    ch(c, 'siswi', cx, gy, s, t, { arah: 'bawah', arm: k => k === 1 ? ARM(28, -58, 33, -74 + a * 6) : ARM(-19, -38, -14, -32) });
    ['🧼', '🪥', '🍎', '💧', '🥛'].forEach((e, i) => { const an = t * .8 + i * 1.2566; emo(c, e, cx + cs(an) * W * .3, gy - s * 52 + sn(an) * s * 18, s * 12, .9, sn(t * 2 + i) * .3); }); };
  S.salaman = (c, W, H, t, P) => { const s = P.s, gy = P.gy, mid = W / 2, d = s * 23, sh = sn(t * 6) * 2; floor(c, W, H, gy, 'rgba(0,0,0,.14)');
    const hs = i => ARM(13, -42 + sh * .5, 22, -38 + sh); ch(c, 'rizal', mid - d, gy, s, t, { arah: 'kanan', armS: hs, bicara: .3 * Math.abs(sn(t * 5)) }); ch(c, 'maria', mid + d, gy, s, t, { arah: 'kiri', armS: hs });
    const p = ob(cl(t / .6)); c.save(); c.translate(mid, gy - s * 104); c.scale(p, p); c.fillStyle = '#fff'; c.beginPath(); if (c.roundRect) c.roundRect(-s * 44, -s * 11, s * 88, s * 22, s * 11); else c.rect(-s * 44, -s * 11, s * 88, s * 22); c.fill(); stroke(c, 2.5, OL); c.restore(); txt(c, 'Selamat hari raya!', mid, gy - s * 104, s * 10.5, '#2a2233', cl(p), { st: 'rgba(255,255,255,0)' });
    ['🎉', '💛', '✨', '🌙', '⭐'].forEach((e, i) => emo(c, e, W * (.12 + i * .19), H * (.18 + .05 * sn(t * 2 + i)), s * 10, .85)); };
  S.bersama = (c, W, H, t, P) => { const gy = P.gy, ids = ['ujang', 'sari', 'rizal', 'maria', 'chen', 'wayan'], s = P.s * .72; floor(c, W, H, gy, 'rgba(0,0,0,.14)');
    ids.forEach((id, i) => { const x = W * (i + .5) / ids.length, j = Math.abs(sn(t * 4 + i * .8)) * s * 6; ch(c, id, x, gy - j, s, t, { arah: 'bawah', arm: k => ARM(k * 24, -64, k * 28, -80 + sn(t * 8 + i) * 4), bicara: .2 }); });
    emo(c, '🇮🇩', W / 2, H * .17, P.s * 14, 1, sn(t * 3) * .1); for (let i = 0; i < 8; i++) emo(c, '💛', W * (.08 + i * .12), H * .34 + sn(t * 3 + i) * 10, P.s * 7, .7 + .3 * sn(t * 2 + i)); };

  /* ---------------- BUDAYA (tambahan) ---------------- */
  S.rumahadat = (c, W, H, t, P) => {
    const s = P.s, gy = P.gy, h = H * .4;
    floor(c, W, H, gy, 'rgba(60,110,40,.28)');
    const label = (txt0, x) => { c.save(); c.fillStyle = 'rgba(255,255,255,.92)'; const w = s * 40; c.beginPath(); if (c.roundRect) c.roundRect(x - w / 2, gy + H * .015, w, s * 10, s * 5); else c.rect(x - w / 2, gy + H * .015, w, s * 10); c.fill(); c.fillStyle = '#6b2f12'; c.font = 'bold ' + (s * 6) + 'px "Baloo 2","Trebuchet MS",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt0, x, gy + H * .015 + s * 5.2); c.restore(); };
    /* Rumah Gadang (kiri) */
    { const x = W * .2, w = W * .3, top = gy - h * .42;
      c.fillStyle = '#9b3b2a'; c.fillRect(x - w * .34, top, w * .68, h * .42); c.strokeStyle = '#5b1f14'; c.lineWidth = 3; c.strokeRect(x - w * .34, top, w * .68, h * .42);
      c.fillStyle = '#f2c14e'; for (let i = 0; i < 6; i++) c.fillRect(x - w * .3 + i * w * .105, top + h * .04, w * .05, h * .34);
      c.fillStyle = '#4a2a1a'; c.beginPath(); c.moveTo(x - w * .5, top + h * .03); c.quadraticCurveTo(x - w * .44, top - h * .06, x - w * .32, top - h * .44); c.quadraticCurveTo(x - w * .16, top - h * .2, x, top - h * .22); c.quadraticCurveTo(x + w * .16, top - h * .2, x + w * .32, top - h * .44); c.quadraticCurveTo(x + w * .44, top - h * .06, x + w * .5, top + h * .03); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(x - w * .42 + i * w * .02, top - h * .02 - i * h * .02); c.quadraticCurveTo(x, top - h * .1 - i * h * .02, x + w * .42 - i * w * .02, top - h * .02 - i * h * .02); c.stroke(); }
      c.fillStyle = '#2b1a12'; c.fillRect(x - w * .05, top + h * .18, w * .1, h * .24); label('Rumah Gadang', x); }
    /* Honai (tengah) */
    { const x = W * .5, w = W * .2, top = gy - h * .3;
      c.fillStyle = '#d9b27c'; c.fillRect(x - w * .3, top, w * .6, h * .3); c.strokeStyle = '#7a5530'; c.lineWidth = 3; c.strokeRect(x - w * .3, top, w * .6, h * .3);
      c.beginPath(); for (let i = 1; i < 6; i++) { c.moveTo(x - w * .3 + i * w * .1, top); c.lineTo(x - w * .3 + i * w * .1, top + h * .3); } c.lineWidth = 1.5; c.stroke();
      c.fillStyle = '#b9822f'; c.beginPath(); c.moveTo(x - w * .42, top + h * .02); c.quadraticCurveTo(x - w * .2, top - h * .08, x, top - h * .52); c.quadraticCurveTo(x + w * .2, top - h * .08, x + w * .42, top + h * .02); c.closePath(); c.fill(); c.lineWidth = 3; c.stroke();
      c.strokeStyle = 'rgba(90,50,10,.55)'; c.lineWidth = 1.6; for (let i = 0; i < 7; i++) { const k = i / 6; c.beginPath(); c.moveTo(x - w * .38 + k * w * .76, top); c.lineTo(x + (k - .5) * w * .1, top - h * .5); c.stroke(); }
      c.fillStyle = '#2b1a12'; c.beginPath(); c.ellipse(x, top + h * .2, w * .06, h * .09, 0, 0, 7); c.fill(); label('Honai', x); }
    /* Joglo (kanan) */
    { const x = W * .8, w = W * .28, top = gy - h * .3;
      c.fillStyle = '#e9d3a3'; c.fillRect(x - w * .38, top, w * .76, h * .3); c.strokeStyle = '#6b4423'; c.lineWidth = 3; c.strokeRect(x - w * .38, top, w * .76, h * .3);
      c.fillStyle = '#7a4a24'; for (let i = 0; i < 4; i++) c.fillRect(x - w * .34 + i * w * .23, top, w * .04, h * .3);
      c.fillStyle = '#8b5a2b'; c.beginPath(); c.moveTo(x - w * .5, top + h * .01); c.lineTo(x - w * .3, top - h * .17); c.lineTo(x + w * .3, top - h * .17); c.lineTo(x + w * .5, top + h * .01); c.closePath(); c.fill(); c.lineWidth = 3; c.stroke();
      c.fillStyle = '#a06a35'; c.beginPath(); c.moveTo(x - w * .28, top - h * .17); c.lineTo(x - w * .14, top - h * .36); c.lineTo(x + w * .14, top - h * .36); c.lineTo(x + w * .28, top - h * .17); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#b97b3d'; c.beginPath(); c.moveTo(x - w * .14, top - h * .36); c.lineTo(x, top - h * .5); c.lineTo(x + w * .14, top - h * .36); c.closePath(); c.fill(); c.stroke(); label('Joglo', x); }
    const bob = i => Math.abs(sn(t * 4 + i)) * s * 3;
    [['rizal', .345], ['maria', .655]].forEach(([id, fx], i) => ch(c, id, W * fx, gy + H * .14 - bob(i), s * .5, t, { arah: 'bawah', arm: k => k === 1 ? ARM(28, -58, 33, -74 + sn(t * 8 + i) * 6) : ARM(-19, -38, -14, -32) }));
    emo(c, '🇮🇩', W * .5, H * .13, s * 10, 1, sn(t * 2) * .08);
  };
  S.angklung = (c, W, H, t, P) => {
    const s = P.s * .62, gy = P.gy + H * .02; floor(c, W, H, gy, 'rgba(60,110,40,.28)');
    c.fillStyle = 'rgba(40,130,60,.35)'; for (let i = 0; i < 7; i++) { const x = W * (.06 + i * .15); c.fillRect(x, gy - H * .5, W * .012, H * .5); c.fillRect(x - W * .005, gy - H * .3, W * .022, 4); c.fillRect(x - W * .005, gy - H * .18, W * .022, 4); }
    const cast = [['sari', .28], ['maria', .5], ['dimas', .72]];
    cast.forEach(([id, fx], i) => { const x = W * fx, sh = sn(t * 12 + i * 1.3), jx = sh * s * 1.2;
      ch(c, id, x, gy + H * .04, s, t, { arah: 'bawah', bicara: .25 + .3 * Math.abs(sn(t * 5 + i)),
        arm: k => k === 1 ? ARM(27, -58, 29, -66 + sh * 4) : ARM(-27, -52, -25, -60 - sh * 3),
        front: c2 => { c2.save(); c2.translate(30, -68 + sh * 3); c2.rotate(sh * .14);
          c2.strokeStyle = '#6b4423'; c2.lineWidth = 2.2; c2.beginPath(); c2.moveTo(-9, 18); c2.lineTo(-9, -4); c2.lineTo(9, -4); c2.lineTo(9, 18); c2.stroke(); c2.beginPath(); c2.moveTo(-9, 14); c2.lineTo(9, 14); c2.stroke();
          [[-6, 16], [0, 23], [6, 12]].forEach(([dx, hh], k) => { c2.fillStyle = k === 1 ? '#e0b45a' : '#cfa04a'; c2.fillRect(dx - 2, -hh + 12, 4, hh + 6); c2.strokeStyle = '#6b4423'; c2.lineWidth = 1.2; c2.strokeRect(dx - 2, -hh + 12, 4, hh + 6); });
          c2.restore(); } });
      floatTxt(c, ['♪', '♫', '♬'], x + s * 28, gy - s * 90, s, t + i * .3, 3, .45, ['#ff7aa8', '#ffd23d', '#7bd8ff'][i]); });
    c.save(); c.fillStyle = 'rgba(255,255,255,.92)'; const w = s * 80, y0 = gy + H * .12; c.beginPath(); if (c.roundRect) c.roundRect(W / 2 - w / 2, y0, w, s * 11, s * 5.5); else c.rect(W / 2 - w / 2, y0, w, s * 11); c.fill(); c.fillStyle = '#6b2f12'; c.font = 'bold ' + (s * 7) + 'px "Baloo 2","Trebuchet MS",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Angklung (Jawa Barat)', W / 2, y0 + s * 5.7); c.restore();
  };
  function ob(t) { t = cl(t); const k = 1.8; return 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); }
  function draw(c, sc, t, W, H, dpr, reduce) {
    const f = S[sc.k]; if (!f) return false;
    const P = { s: Math.min(H * .6 / 86, W * .4 / 50), gy: H * .79 };
    c.save(); try { f(c, W, H, reduce ? 0.5 : t, P); } catch (e) { console.error(sc.k, e); } c.restore(); return true;
  }
  root.PPAdeganPZ = { draw, ada: k => !!S[k], daftar: Object.keys(S) };
})(typeof window !== 'undefined' ? window : globalThis);
