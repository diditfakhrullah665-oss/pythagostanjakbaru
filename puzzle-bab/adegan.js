/* PPAdegan - adegan animasi kartu: hobi, ibadah, fisik, saling menghormati.
   Butuh PPOrang (orang.js). PPAdegan.draw(ctx, scene, waktuDetik, lebar, tinggi, dpr, kurangiGerak) */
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
  /* ================= RUMAH IBADAH (gambar vektor) & PAKAIAN ADAT ================= */
  const dot = (c, x, y, r, col, lw) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = col; c.fill(); if (lw) stroke(c, lw, OL); };
  const poly = (c, p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); };
  const fl = (c, col) => { c.fillStyle = col; c.fill(); };
  const ol = (c, w) => { c.lineWidth = w || 2; c.strokeStyle = OL; c.stroke(); };
  function frangipani(c, x, y, r) { for (let i = 0; i < 5; i++) { c.save(); c.translate(x, y); c.rotate(i * 1.2566); c.beginPath(); c.ellipse(0, -r * .8, r * .55, r * .9, 0, 0, 7); c.fillStyle = '#fffdf2'; c.fill(); c.lineWidth = 1; c.strokeStyle = OL; c.stroke(); c.restore(); } dot(c, x, y, r * .35, '#ffc400'); }
  const box = (c, x, y, w, h, col, lw) => { c.fillStyle = col; c.fillRect(x, y, w, h); c.lineWidth = lw || 2; c.strokeStyle = OL; c.strokeRect(x, y, w, h); };
  const tri = (c, a, b, d, col) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(d[0], d[1]); c.closePath(); c.fillStyle = col; c.fill(); stroke(c, 2, OL); };
  const arch = (c, x, y, w, h, col) => { c.beginPath(); c.moveTo(x - w / 2, y); c.lineTo(x - w / 2, y - h + w / 2); c.arc(x, y - h + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w / 2, y); c.closePath(); c.fillStyle = col; c.fill(); stroke(c, 1.6, OL); };
  const cross = (c, x, y, s, col) => { c.beginPath(); c.moveTo(x, y - s); c.lineTo(x, y + s); c.moveTo(x - s * .6, y - s * .3); c.lineTo(x + s * .6, y - s * .3); c.lineWidth = s * .5; c.strokeStyle = OL; c.stroke(); c.lineWidth = s * .28; c.strokeStyle = col || '#ffd24a'; c.stroke(); };
  const BANGUNAN = {
    masjid(c, x, gy, h, t) { const w = h * 1.1; box(c, x - w / 2, gy - h * .42, w, h * .42, '#f7efdc');
      for (const sx of [-1, 1]) { const mx = x + sx * w * .5; box(c, mx - h * .045, gy - h, h * .09, h * .98, '#fbf6ea'); box(c, mx - h * .065, gy - h * .72, h * .13, h * .04, '#d4a017'); tri(c, [mx - h * .06, gy - h], [mx + h * .06, gy - h], [mx, gy - h * 1.14], '#1fa39a'); dot(c, mx, gy - h * 1.17, h * .014, '#ffd24a'); }
      c.beginPath(); c.ellipse(x, gy - h * .42, h * .3, h * .3, 0, Math.PI, 0); c.closePath(); c.fillStyle = '#1fa39a'; c.fill(); stroke(c, 2, OL);
      box(c, x - h * .03, gy - h * .8, h * .06, h * .1, '#d4a017', 1.6); c.beginPath(); c.arc(x, gy - h * .86, h * .06, .6, Math.PI * 2 - .6); c.lineWidth = h * .018; c.strokeStyle = '#ffd24a'; c.stroke();
      arch(c, x, gy, h * .2, h * .3, '#3d2a22'); for (const sx of [-1, 1]) arch(c, x + sx * h * .34, gy, h * .1, h * .2, '#7ad0d6'); },
    gereja(c, x, gy, h, t, kembar) { const w = h * .95; box(c, x - w / 2, gy - h * .5, w, h * .5, '#fff4e0'); tri(c, [x - w / 2 - 4, gy - h * .5], [x + w / 2 + 4, gy - h * .5], [x, gy - h * .75], '#a8472a');
      if (!kembar) { box(c, x - h * .14, gy - h * .95, h * .28, h * .6, '#fff4e0'); tri(c, [x - h * .17, gy - h * .95], [x + h * .17, gy - h * .95], [x, gy - h * 1.3], '#7a2e22'); cross(c, x, gy - h * 1.42, h * .09); c.beginPath(); c.arc(x, gy - h * .8, h * .06, 0, 7); c.fillStyle = '#7ad0d6'; c.fill(); stroke(c, 1.6, OL); }
      else for (const sx of [-1, 1]) { const mx = x + sx * w * .38; box(c, mx - h * .1, gy - h * .9, h * .2, h * .6, '#f3e3c3'); tri(c, [mx - h * .12, gy - h * .9], [mx + h * .12, gy - h * .9], [mx, gy - h * 1.2], '#7a2e22'); cross(c, mx, gy - h * 1.3, h * .07); arch(c, mx, gy - h * .6, h * .07, h * .12, '#3d5a80'); c.beginPath(); c.arc(x, gy - h * .42, h * .08, 0, 7); c.fillStyle = '#7ad0d6'; c.fill(); stroke(c, 1.6, OL); }
      arch(c, x, gy, h * .2, h * .3, '#5a3416'); for (const sx of [-1, 1]) arch(c, x + sx * h * .3, gy - h * .08, h * .09, h * .2, '#7ad0d6'); },
    pura(c, x, gy, h, t) { const gap = h * .09; for (const sx of [-1, 1]) { const x0 = x + sx * (gap + h * .17); for (let i = 0; i < 4; i++) { const ww = h * (.34 - i * .05), yy = gy - h * .1 * (i + 1), hh = h * .1; box(c, x0 - ww / 2, yy, ww, hh, i % 2 ? '#b0aaa0' : '#9a948a', 1.8); } tri(c, [x0 - h * .09, gy - h * .4], [x0 + h * .09, gy - h * .4], [x0 + sx * -h * .02, gy - h * .6], '#8a847a'); }
      for (let k = 0; k < 3; k++) { const ww = h * (.34 - k * .09), yy = gy - h * (.62 + k * .13); tri(c, [x - ww / 2 - 3, yy], [x + ww / 2 + 3, yy], [x, yy - h * .12], '#2b2b2b'); box(c, x - ww * .28, yy, ww * .56, h * .05, '#c9a227', 1.4); }
      box(c, x - h * .02, gy - h * .62, h * .04, h * .24, '#c9a227', 1.4); },
    vihara(c, x, gy, h, t) { box(c, x - h * .45, gy - h * .1, h * .9, h * .1, '#e8d9b0'); box(c, x - h * .36, gy - h * .2, h * .72, h * .1, '#e8d9b0'); c.beginPath(); c.moveTo(x - h * .26, gy - h * .2); c.quadraticCurveTo(x - h * .26, gy - h * .75, x, gy - h * .78); c.quadraticCurveTo(x + h * .26, gy - h * .75, x + h * .26, gy - h * .2); c.closePath(); c.fillStyle = '#f2c230'; c.fill(); stroke(c, 2, OL);
      box(c, x - h * .08, gy - h * .88, h * .16, h * .1, '#e8b923', 1.8); for (let k = 0; k < 4; k++) { c.beginPath(); c.ellipse(x, gy - h * (.95 + k * .045), h * (.07 - k * .014), h * .018, 0, 0, 7); c.fillStyle = '#ffd24a'; c.fill(); stroke(c, 1.4, OL); } dot(c, x, gy - h * 1.15, h * .02, '#ffd24a', 1.4); arch(c, x, gy - h * .2, h * .12, h * .2, '#7a4a1e');
      for (const sx of [-1, 1]) { const mx = x + sx * h * .6; c.beginPath(); c.moveTo(mx - h * .12, gy); c.quadraticCurveTo(mx - h * .12, gy - h * .35, mx, gy - h * .36); c.quadraticCurveTo(mx + h * .12, gy - h * .35, mx + h * .12, gy); c.closePath(); c.fillStyle = '#e8d9b0'; c.fill(); stroke(c, 1.8, OL); } },
    klenteng(c, x, gy, h, t) { const w = h * 1.05; box(c, x - w / 2, gy - h * .4, w, h * .4, '#c62828'); for (const sx of [-1, 1]) box(c, x + sx * w * .36 - h * .03, gy - h * .4, h * .06, h * .4, '#ffd24a', 1.4);
      for (let k = 0; k < 2; k++) { const ww = w * (1.18 - k * .26), yy = gy - h * (.4 + k * .22); c.beginPath(); c.moveTo(x - ww / 2 - h * .06, yy + h * .02); c.quadraticCurveTo(x - ww * .32, yy, x - ww / 2 + h * .06, yy - h * .2); c.lineTo(x + ww / 2 - h * .06, yy - h * .2); c.quadraticCurveTo(x + ww * .32, yy, x + ww / 2 + h * .06, yy + h * .02); c.closePath(); c.fillStyle = k ? '#f2c230' : '#a83a1a'; c.fill(); stroke(c, 2, OL); }
      box(c, x - h * .1, gy - h * .85, h * .2, h * .12, '#c62828', 1.6); dot(c, x, gy - h * .92, h * .04, '#ffd24a', 1.4); arch(c, x, gy, h * .22, h * .28, '#7a1c18'); dot(c, x - h * .04, gy - h * .12, h * .012, '#ffd24a'); dot(c, x + h * .04, gy - h * .12, h * .012, '#ffd24a');
      for (const sx of [-1, 1]) { const lx = x + sx * w * .48, ly = gy - h * .3 + sn(t * 2 + sx) * 2; c.beginPath(); c.moveTo(lx, gy - h * .5); c.lineTo(lx, ly - h * .06); stroke(c, 1.5, OL); c.beginPath(); c.ellipse(lx, ly, h * .06, h * .07, 0, 0, 7); c.fillStyle = '#e53935'; c.fill(); stroke(c, 1.8, OL); c.fillStyle = '#ffd24a'; c.fillRect(lx - h * .02, ly + h * .06, h * .04, h * .04); } }
  };
  const IB = {
    islam:   { b: 'masjid', ch: 'ag_islam_l', e: [17, -44], h: [8, -53], nm: 'Masjid', warna: ['#bfeaff', '#fff7d6'], f: '📖' },
    kristen: { b: 'gereja', ch: 'ag_kristen', e: [16, -38], h: [2, -44], nm: 'Gereja', warna: ['#cde8ff', '#fff2cf'], f: '📖' },
    islam_p: { b: 'masjid', ch: 'ag_islam_p', e: [16, -42], h: [8, -52], nm: 'Masjid', warna: ['#bfeaff', '#fff7d6'], f: '📿' },
    katolik: { b: 'gereja', k: 1, ch: 'ag_katolik', e: [16, -38], h: [2, -44], nm: 'Gereja Katolik', warna: ['#d9e4ff', '#ffe9cf'], f: '🕯️' },
    hindu:   { b: 'pura', ch: 'ag_hindu', e: [14, -52], h: [2, -60], nm: 'Pura', warna: ['#ffd9a8', '#fff1cf'], f: '🌺' },
    buddha:  { b: 'vihara', ch: 'ag_buddha', e: [15, -43], h: [2, -50], nm: 'Vihara', warna: ['#ffe1a8', '#fff6d6'], f: '🪔' },
    khonghucu: { b: 'klenteng', ch: 'ag_konghucu', e: [14, -40], h: [3, -46], nm: 'Klenteng', warna: ['#ffc9c0', '#fff0d6'], f: '🏮' }
  };
  function langit(c, W, H, gy, w2) { const g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, w2[0]); g.addColorStop(1, w2[1]); c.fillStyle = g; c.fillRect(0, 0, W, gy); }
  function ibadah2(c, W, H, t, P, o) {
    const s = P.s, gy = P.gy, cx = W * .3;
    langit(c, W, H, gy, o.warna); glow(c, W * .78, H * .2, H * .5, 'rgba(255,240,170,' + (.45 + .1 * sn(t * 2)) + ')');
    for (let i = 0; i < 3; i++) { const x = ((t * 8 + i * W * .4) % (W * 1.2)) - W * .1; c.fillStyle = 'rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(x, H * (.12 + i * .08), W * .07, H * .035, 0, 0, 7); c.ellipse(x + W * .04, H * (.1 + i * .08), W * .05, H * .04, 0, 0, 7); c.fill(); }
    c.fillStyle = '#7ccf7a'; c.fillRect(0, gy - 6, W, H - gy + 6); c.fillStyle = '#5db25f'; c.fillRect(0, gy + 2, W, 4);
    BANGUNAN[o.b](c, W * .72, gy, H * .6, t, o.k);
    const bow = sn(t * 1.6) * .025;
    c.save(); c.translate(cx, gy); c.rotate(bow); c.translate(-cx, -gy);
    ch(c, o.ch, cx, gy, s * .95, t, { arah: 'bawah', arm: k => ARM(k * o.e[0], o.e[1], k * o.h[0], o.h[1] + sn(t * 2) * .8) }); c.restore();
    emo(c, o.f, cx + s * 30, gy - s * 36 + sn(t * 2) * 3, s * 9, .95);
    for (let i = 0; i < 6; i++) emo(c, '✨', W * (.08 + i * .15), H * (.1 + .05 * sn(t * 2 + i)), s * 6, .4 + .4 * sn(t * 3 + i));
    const w = s * 70; c.save(); c.fillStyle = 'rgba(255,255,255,.93)'; c.beginPath(); if (c.roundRect) c.roundRect(W * .72 - w / 2, gy + H * .035, w, s * 11, s * 5.5); else c.rect(W * .72 - w / 2, gy + H * .035, w, s * 11); c.fill(); c.lineWidth = 2; c.strokeStyle = '#b8860b'; c.stroke(); c.restore(); txt(c, o.nm, W * .72, gy + H * .035 + s * 5.6, s * 6.4, '#6b2f12');
  }
  for (const k in IB) S[k] = ((kk) => (c, W, H, t, P) => ibadah2(c, W, H, t, P, IB[kk]))(k);
  S.rumahibadah = (c, W, H, t, P) => {
    const gy = P.gy, ks = Object.keys(IB).filter(k => k !== 'islam_p'), n = ks.length, s = P.s * .46; langit(c, W, H, gy, ['#aee1ff', '#fff2d6']); glow(c, W * .5, H * .15, H * .6, 'rgba(255,240,170,.5)');
    c.fillStyle = '#7ccf7a'; c.fillRect(0, gy - 6, W, H - gy + 6);
    ks.forEach((k, i) => { const x = W * (i + .5) / n; BANGUNAN[IB[k].b](c, x, gy - H * .04, Math.min(H * .34, W / n * 1.05), t, IB[k].k); const a = sn(t * 2 + i);
      ch(c, IB[k].ch, x, gy + H * .12, s, t, { arah: 'bawah', arm: q => ARM(q * IB[k].e[0], IB[k].e[1], q * IB[k].h[0], IB[k].h[1] + a * .6) }); txt(c, IB[k].nm, x, gy + H * .16 + s * 6, s * 6.2, '#4a2a10'); });
  };
  /* ---- pakaian adat ---- */
  const ADAT = {
    jawa: { id: 'adat_jawa', nm: 'Jawa', a: 'Jawa Tengah', bg: ['#ffe3a8', '#f7b267'], f: ['🎶', '🥁'] },
    sunda: { id: 'adat_sunda', nm: 'Sunda', a: 'Jawa Barat', bg: ['#c6f0dc', '#84cfa8'], f: ['🎶', '🌿'] },
    bali: { id: 'adat_bali', nm: 'Bali', a: 'Bali', bg: ['#ffd1e0', '#f5a3c0'], f: ['🌺', '🪷'] },
    minang: { id: 'adat_minang', nm: 'Minangkabau', a: 'Sumatra Barat', bg: ['#ffc9c0', '#f08a7e'], f: ['🎶', '🌾'] },
    batak: { id: 'adat_batak', nm: 'Batak', a: 'Sumatra Utara', bg: ['#e0d4ff', '#b3a0e8'], f: ['🎵', '🏔️'] },
    papua: { id: 'adat_papua', nm: 'Papua', a: 'Papua', bg: ['#cdeccf', '#7fc784'], f: ['🪶', '🦜'] },
    dayak: { id: 'adat_dayak', nm: 'Dayak', a: 'Kalimantan', bg: ['#d7f0c2', '#8cc56a'], f: ['🪶', '🌳'] },
    bugis: { id: 'adat_bugis', nm: 'Bugis', a: 'Sulawesi Selatan', bg: ['#bfe3ff', '#7cb7ec'], f: ['⛵', '🌊'] }
  };
  const goyang = (t, off) => sn(t * 3 + (off || 0));
  function adat1(c, W, H, t, P, o) {
    const s = P.s * 1.02, gy = P.gy, cx = W / 2; langit(c, W, H, gy, o.bg); c.fillStyle = 'rgba(255,255,255,.18)';
    for (let i = 0; i < 9; i++) { c.save(); c.translate(W * (i + .5) / 9, H * .12 + (i % 2) * H * .1); c.rotate(PI / 4); c.fillRect(-H * .03, -H * .03, H * .06, H * .06); c.restore(); }
    c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(0, gy - 4, W, H - gy + 4);
    c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(cx, gy + 2, s * 38, s * 7, 0, 0, 7); c.fill();
    const a = goyang(t), b = goyang(t, 1.6);
    ch(c, o.id, cx, gy + s * 3, s, t, { arah: 'bawah', bicara: 0, arm: k => k === 1 ? ARM(26, -56 + a * 4, 34 + a * 3, -72 + a * 6) : ARM(-26, -50 + b * 3, -34 - b * 3, -62 + b * 5) });
    o.f.forEach((e, i) => emo(c, e, cx + (i ? 1 : -1) * s * 42, gy - s * (46 + i * 14) + sn(t * 2 + i) * 6, s * 11, .9));
    for (let i = 0; i < 6; i++) emo(c, '✨', W * (.1 + i * .16), H * (.1 + .05 * sn(t * 2 + i)), s * 6, .35 + .4 * sn(t * 3 + i));
    const w = s * 100; c.save(); c.fillStyle = 'rgba(255,255,255,.94)'; c.beginPath(); if (c.roundRect) c.roundRect(cx - w / 2, gy + H * .05, w, s * 12, s * 6); else c.rect(cx - w / 2, gy + H * .05, w, s * 12); c.fill(); c.lineWidth = 2.4; c.strokeStyle = '#b8860b'; c.stroke(); c.restore();
    txt(c, 'Pakaian adat ' + o.nm, cx, gy + H * .05 + s * 6.2, s * 7, '#6b2f12');
  }
  for (const k in ADAT) S['adat_' + k] = ((kk) => (c, W, H, t, P) => adat1(c, W, H, t, P, ADAT[kk]))(k);
  S.adat8 = (c, W, H, t, P) => {
    const gy = P.gy, ks = Object.keys(ADAT), n = ks.length, s = Math.min(P.s * .5, W / n / 52);
    langit(c, W, H, gy, ['#aee1ff', '#fff2d6']); c.fillStyle = '#7ccf7a'; c.fillRect(0, gy - 6, W, H - gy + 6);
    for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.8)'; const x = ((t * 6 + i * W * .3) % (W * 1.2)) - W * .1; c.beginPath(); c.ellipse(x, H * (.1 + (i % 2) * .08), W * .06, H * .03, 0, 0, 7); c.fill(); }
    ks.forEach((k, i) => { const x = W * (i + .5) / n, o = ADAT[k], a = goyang(t, i * .9);
      ch(c, o.id, x, gy + H * .1, s, t, { arah: 'bawah', arm: q => (q === 1 && i % 2 === 0) || (q === -1 && i % 2) ? ARM(q * 25, -54 + a * 3, q * 31, -70 + a * 5) : null });
      txt(c, o.nm, x, gy + H * .1 + s * 8, Math.max(8, s * 6.5), '#4a2a10'); });
    txt(c, 'Indonesia kaya budaya', W / 2, H * .08, Math.max(14, H * .06), '#c0392b'); emo(c, '🇮🇩', W * .9, H * .09, H * .07, .95);
  };
  S.adat_agama = (c, W, H, t, P) => {
    const gy = P.gy, ids = ['ag_islam_l', 'ag_kristen', 'ag_katolik', 'ag_hindu', 'ag_buddha', 'ag_konghucu', 'ag_islam_p'], n = ids.length, s = Math.min(P.s * .5, W / n / 52);
    langit(c, W, H, gy, ['#ffe9b8', '#fff7e0']); glow(c, W / 2, H * .3, H * .6, 'rgba(255,240,170,.5)'); c.fillStyle = '#8fd48c'; c.fillRect(0, gy - 6, W, H - gy + 6);
    ids.forEach((id, i) => { const x = W * (i + .5) / n, a = goyang(t, i); ch(c, id, x, gy + H * .12, s, t, { arah: 'bawah', arm: q => ARM(q * 16, -40, q * 2, -45 + a * .8) }); });
    txt(c, 'Berbeda agama, tetap bersaudara', W / 2, H * .1, Math.max(13, H * .055), '#c0392b'); emo(c, '🤝', W / 2, H * .22, H * .09, .95);
  };
  /* ======================================================================= */
  /* ================= ILUSTRASI KATA (susun huruf): rumah adat, alat musik, suku, dll ================= */
  const tanah = (c, W, H, gy, col, col2) => { c.fillStyle = col; c.fillRect(0, gy - 4, W, H - gy + 4); c.fillStyle = col2 || 'rgba(0,0,0,.12)'; c.fillRect(0, gy - 4, W, 5); };
  const batangPohon = (c, x, y, h, col) => { c.beginPath(); c.moveTo(x - h * .03, y); c.quadraticCurveTo(x + h * .06, y - h * .5, x, y - h); c.lineTo(x + h * .05, y - h); c.quadraticCurveTo(x + h * .12, y - h * .5, x + h * .04, y); c.closePath(); c.fillStyle = col || '#8a5a2b'; c.fill(); stroke(c, 1.8, OL); };
  function palem(c, x, gy, h, t) { batangPohon(c, x, gy, h); const tx = x + h * .02, ty = gy - h; for (let i = 0; i < 6; i++) { const a = -PI / 2 + (i - 2.5) * .55 + sn(t * 1.5 + i) * .05; c.save(); c.translate(tx, ty); c.rotate(a + PI / 2); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(h * .18, -h * .12, h * .36, h * .06); c.quadraticCurveTo(h * .16, -h * .02, 0, 0); c.fillStyle = '#2f9e44'; c.fill(); stroke(c, 1.6, OL); c.restore(); } dot(c, tx, ty + 2, h * .04, '#7a4a1e', 1.2); }
  function gunungApi(c, x, gy, h, w, t, asap) { c.beginPath(); c.moveTo(x - w / 2, gy); c.quadraticCurveTo(x - w * .18, gy - h * .75, x - w * .07, gy - h); c.lineTo(x + w * .07, gy - h); c.quadraticCurveTo(x + w * .18, gy - h * .75, x + w / 2, gy); c.closePath(); const g = c.createLinearGradient(0, gy - h, 0, gy); g.addColorStop(0, '#7c6f8f'); g.addColorStop(1, '#4f6b52'); c.fillStyle = g; c.fill(); stroke(c, 2, OL); if (asap) { for (let i = 0; i < 4; i++) { const p = (t * .35 + i / 4) % 1; c.fillStyle = 'rgba(255,255,255,' + (.8 * (1 - p)) + ')'; c.beginPath(); c.arc(x + sn(p * 6 + i) * w * .04 + p * w * .08, gy - h - p * h * .35, h * (.05 + p * .08), 0, 7); c.fill(); } } }
  const RUMAH = {
    joglo(c, x, gy, h, t) { const w = h * 1.5; box(c, x - w * .5, gy - h * .07, w, h * .07, '#b8b2a6'); for (const px of [-.42, -.14, .14, .42]) box(c, x + px * w - h * .022, gy - h * .42, h * .044, h * .36, '#6b3f1d', 1.6);
      box(c, x - w * .3, gy - h * .36, w * .6, h * .29, '#8a5a2b', 1.8); c.fillStyle = '#e9c46a'; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const px = x - w * .27 + i * w * .15, py = gy - h * .33 + j * h * .12; poly(c, [[px, py + h * .04], [px + w * .03, py], [px + w * .06, py + h * .04], [px + w * .03, py + h * .08]]); c.fill(); stroke(c, 1, OL); } arch(c, x, gy - h * .07, h * .13, h * .22, '#3a2010');
      const tile = (x0, y0, x1, y1, ww0, ww1, col) => { c.beginPath(); c.moveTo(x - ww0, y0); c.lineTo(x + ww0, y0); c.lineTo(x + ww1, y1); c.lineTo(x - ww1, y1); c.closePath(); c.fillStyle = col; c.fill(); stroke(c, 2, OL); c.save(); c.clip(); c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 1.2; for (let k = -ww0; k < ww0; k += h * .06) { c.beginPath(); c.moveTo(x + k, y0); c.lineTo(x + k * (ww1 / ww0), y1); c.stroke(); } c.restore(); };
      tile(0, gy - h * .36, 0, gy - h * .55, w * .62, w * .42, '#b5532e'); box(c, x - w * .3, gy - h * .62, w * .6, h * .08, '#6b3f1d', 1.8); c.fillStyle = '#e9c46a'; for (let i = 0; i < 8; i++) c.fillRect(x - w * .27 + i * w * .075, gy - h * .6, w * .03, h * .04);
      tile(0, gy - h * .62, 0, gy - h * .86, w * .36, w * .13, '#c4603a'); box(c, x - w * .14, gy - h * .9, w * .28, h * .05, '#7a3b1e', 1.8); },
    honai(c, x, gy, h, t) { const w = h * .86; box(c, x - w * .5, gy - h * .34, w, h * .34, '#a8743a'); c.strokeStyle = 'rgba(60,30,10,.5)'; c.lineWidth = 1.6; for (let i = 1; i < 9; i++) { c.beginPath(); c.moveTo(x - w * .5 + w * i / 9, gy - h * .34); c.lineTo(x - w * .5 + w * i / 9, gy); c.stroke(); } stroke(c, 2, OL);
      c.beginPath(); c.moveTo(x - w * .62, gy - h * .32); c.quadraticCurveTo(x - w * .55, gy - h * .62, x - h * .02, gy - h * .98); c.quadraticCurveTo(x + w * .55, gy - h * .62, x + w * .62, gy - h * .32); c.quadraticCurveTo(x, gy - h * .26, x - w * .62, gy - h * .32); c.closePath(); c.fillStyle = '#d9b44a'; c.fill(); stroke(c, 2.2, OL);
      c.save(); c.clip(); c.strokeStyle = 'rgba(110,70,10,.55)'; c.lineWidth = 1.4; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(x - h * .02, gy - h); c.quadraticCurveTo(x - w * .6 + w * 1.2 * i / 11, gy - h * .6, x - w * .65 + w * 1.3 * i / 11, gy - h * .3); c.stroke(); } for (let k = 1; k < 4; k++) { c.beginPath(); c.ellipse(x, gy - h * .98 + k * h * .17, w * (.16 + k * .16), h * .05, 0, 0, PI); c.stroke(); } c.restore();
      arch(c, x, gy, h * .15, h * .22, '#2b1a10'); c.fillStyle = '#6b4a2a'; for (let i = -4; i <= 4; i++) { c.fillRect(x + i * h * .11 - h * .02, gy - h * .1, h * .04, h * .1); } },
    gadang(c, x, gy, h, t) { const w = h * 1.3; for (let i = -3; i <= 3; i++) box(c, x + i * w * .14 - h * .02, gy - h * .17, h * .04, h * .17, '#5a3416', 1.4);
      box(c, x - w * .45, gy - h * .5, w * .9, h * .33, '#7a3b1e'); c.fillStyle = '#e9b44a'; for (let i = 0; i < 9; i++) { const px = x - w * .43 + i * w * .1; poly(c, [[px, gy - h * .33], [px + w * .04, gy - h * .45], [px + w * .08, gy - h * .33], [px + w * .04, gy - h * .22]]); c.fill(); stroke(c, 1, OL); }
      for (const fx of [-.26, 0, .26]) box(c, x + fx * w - h * .045, gy - h * .5, h * .09, h * .08, '#d4a017', 1.2);
      c.beginPath(); c.moveTo(x - w * .56, gy - h * .5); c.quadraticCurveTo(x - w * .5, gy - h * .58, x - w * .46, gy - h * .98); c.quadraticCurveTo(x - w * .3, gy - h * .66, x - w * .15, gy - h * .62); c.quadraticCurveTo(x - w * .06, gy - h * .8, x - w * .02, gy - h * .92); c.quadraticCurveTo(x + w * .02, gy - h * .74, x + w * .1, gy - h * .64); c.quadraticCurveTo(x + w * .3, gy - h * .64, x + w * .46, gy - h * .98); c.quadraticCurveTo(x + w * .5, gy - h * .58, x + w * .56, gy - h * .5); c.closePath(); c.fillStyle = '#2b2b2b'; c.fill(); stroke(c, 2.2, OL);
      for (const [tx, ty] of [[-.46, -.98], [-.02, -.92], [.46, -.98]]) dot(c, x + tx * w, gy + ty * h, h * .02, '#ffd24a', 1.2); },
    bolon(c, x, gy, h, t) { const w = h * 1.35; for (let i = -3; i <= 3; i++) box(c, x + i * w * .14 - h * .022, gy - h * .2, h * .044, h * .2, '#4a2a14', 1.4);
      box(c, x - w * .4, gy - h * .5, w * .8, h * .3, '#9a6a3a'); c.strokeStyle = 'rgba(50,25,10,.5)'; c.lineWidth = 1.4; for (let i = 1; i < 8; i++) { c.beginPath(); c.moveTo(x - w * .4 + w * .8 * i / 8, gy - h * .5); c.lineTo(x - w * .4 + w * .8 * i / 8, gy - h * .2); c.stroke(); } const cols = ['#c62828', '#fff', '#1b1b1b']; for (let i = 0; i < 3; i++) { c.fillStyle = cols[i]; c.fillRect(x - w * .4, gy - h * .5 + i * h * .02, w * .8, h * .02); }
      c.beginPath(); c.moveTo(x - w * .6, gy - h * .46); c.quadraticCurveTo(x - w * .5, gy - h * .56, x - w * .5, gy - h * .96); c.quadraticCurveTo(x, gy - h * .62, x + w * .5, gy - h * .96); c.quadraticCurveTo(x + w * .5, gy - h * .56, x + w * .6, gy - h * .46); c.closePath(); c.fillStyle = '#3a2a1a'; c.fill(); stroke(c, 2.2, OL);
      tri(c, [x - w * .34, gy - h * .5], [x + w * .34, gy - h * .5], [x, gy - h * .8], '#2b1d12'); c.save(); c.beginPath(); c.moveTo(x - w * .34, gy - h * .5); c.lineTo(x + w * .34, gy - h * .5); c.lineTo(x, gy - h * .8); c.closePath(); c.clip(); const cc = ['#c62828', '#fff', '#c62828']; for (let k = 0; k < 3; k++) { c.fillStyle = cc[k]; c.fillRect(x - w * .4, gy - h * (.54 + k * .07), w * .8, h * .02); } c.restore(); arch(c, x, gy - h * .2, h * .12, h * .2, '#2b1a10'); },
    aceh(c, x, gy, h, t) { const w = h * 1.15; for (let i = -3; i <= 3; i++) box(c, x + i * w * .15 - h * .02, gy - h * .3, h * .04, h * .3, '#5a3416', 1.4);
      box(c, x - w * .45, gy - h * .56, w * .9, h * .27, '#8a5a2b'); c.fillStyle = '#e9c46a'; for (let i = 0; i < 6; i++) { const px = x - w * .4 + i * w * .16; poly(c, [[px, gy - h * .43], [px + w * .04, gy - h * .53], [px + w * .08, gy - h * .43], [px + w * .04, gy - h * .33]]); c.fill(); stroke(c, 1, OL); }
      tri(c, [x - w * .58, gy - h * .56], [x + w * .58, gy - h * .56], [x, gy - h * 1], '#6b5a3a'); c.save(); c.beginPath(); c.moveTo(x - w * .58, gy - h * .56); c.lineTo(x + w * .58, gy - h * .56); c.lineTo(x, gy - h); c.closePath(); c.clip(); c.strokeStyle = 'rgba(40,25,10,.45)'; c.lineWidth = 1.4; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(x - w * .6, gy - h * (.58 + k * .07)); c.lineTo(x + w * .6, gy - h * (.58 + k * .07)); c.stroke(); } c.restore(); tri(c, [x - w * .22, gy - h * .8], [x + w * .22, gy - h * .8], [x, gy - h * .97], '#f2c230'); arch(c, x, gy - h * .3, h * .1, h * .17, '#2b1a10');
      c.beginPath(); c.moveTo(x + w * .12, gy); c.lineTo(x + w * .2, gy - h * .3); c.moveTo(x + w * .2, gy); c.lineTo(x + w * .26, gy - h * .3); stroke(c, 3, '#5a3416'); },
    sumba(c, x, gy, h, t) { const w = h * .9; for (let i = -2; i <= 2; i++) box(c, x + i * w * .22 - h * .022, gy - h * .22, h * .044, h * .22, '#4a2a14', 1.4);
      box(c, x - w * .4, gy - h * .45, w * .8, h * .24, '#9a6a3a'); c.beginPath(); c.moveTo(x - w * .62, gy - h * .4); c.lineTo(x - w * .36, gy - h * .66); c.lineTo(x + w * .36, gy - h * .66); c.lineTo(x + w * .62, gy - h * .4); c.quadraticCurveTo(x, gy - h * .34, x - w * .62, gy - h * .4); c.closePath(); c.fillStyle = '#c9a24a'; c.fill(); stroke(c, 2.2, OL);
      c.beginPath(); c.moveTo(x - w * .3, gy - h * .64); c.quadraticCurveTo(x - w * .1, gy - h * .8, x, gy - h * 1.1); c.quadraticCurveTo(x + w * .1, gy - h * .8, x + w * .3, gy - h * .64); c.closePath(); c.fillStyle = '#d4b45a'; c.fill(); stroke(c, 2.2, OL); c.save(); c.clip(); c.strokeStyle = 'rgba(110,70,10,.55)'; c.lineWidth = 1.3; for (let k = 0; k < 7; k++) { c.beginPath(); c.moveTo(x - w * .4, gy - h * (.66 + k * .07)); c.lineTo(x + w * .4, gy - h * (.66 + k * .07)); c.stroke(); } c.restore(); arch(c, x, gy - h * .21, h * .1, h * .18, '#2b1a10'); },
    betang(c, x, gy, h, t) { const w = h * 1.7; for (let i = -5; i <= 5; i++) box(c, x + i * w * .09 - h * .02, gy - h * .32, h * .04, h * .32, '#4a2a14', 1.4);
      box(c, x - w * .48, gy - h * .56, w * .96, h * .24, '#9a6a3a'); for (let i = 0; i < 9; i++) { c.fillStyle = i % 2 ? '#c62828' : '#1b1b1b'; c.fillRect(x - w * .46 + i * w * .105, gy - h * .56, w * .05, h * .05); }
      c.strokeStyle = '#4a2a14'; c.lineWidth = 2; for (let i = 0; i < 10; i++) { c.beginPath(); c.moveTo(x - w * .46 + i * w * .102, gy - h * .5); c.lineTo(x - w * .46 + i * w * .102, gy - h * .36); c.stroke(); } c.beginPath(); c.moveTo(x - w * .48, gy - h * .5); c.lineTo(x + w * .48, gy - h * .5); c.moveTo(x - w * .48, gy - h * .38); c.lineTo(x + w * .48, gy - h * .38); c.stroke();
      c.beginPath(); c.moveTo(x - w * .54, gy - h * .54); c.quadraticCurveTo(x - w * .46, gy - h * .86, x - w * .3, gy - h * .88); c.lineTo(x + w * .3, gy - h * .88); c.quadraticCurveTo(x + w * .46, gy - h * .86, x + w * .54, gy - h * .54); c.closePath(); c.fillStyle = '#b5532e'; c.fill(); stroke(c, 2.2, OL); c.save(); c.clip(); c.strokeStyle = 'rgba(60,20,10,.35)'; c.lineWidth = 1.3; for (let k = 0; k < 8; k++) { c.beginPath(); c.moveTo(x - w * .6, gy - h * (.58 + k * .04)); c.lineTo(x + w * .6, gy - h * (.58 + k * .04)); c.stroke(); } c.restore();
      for (const sx of [-1, 1]) { const px = x + sx * w * .56; box(c, px - h * .035, gy - h * .75, h * .07, h * .75, '#6b3f1d', 1.6); c.fillStyle = '#c62828'; c.fillRect(px - h * .035, gy - h * .6, h * .07, h * .05); c.fillStyle = '#fdd835'; c.fillRect(px - h * .035, gy - h * .45, h * .07, h * .05); dot(c, px, gy - h * .78, h * .05, '#e9c46a', 1.6); } }
  };
  function lanskapLat(c, W, H, gy, a, b, tanahCol) { langit(c, W, H, gy, [a, b]); tanah(c, W, H, gy, tanahCol); }
  function awanGerak(c, W, H, t, n) { for (let i = 0; i < (n || 3); i++) { const x = ((t * 7 + i * W * .37) % (W * 1.3)) - W * .15; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(x, H * (.1 + (i % 3) * .07), W * .07, H * .035, 0, 0, 7); c.ellipse(x + W * .04, H * (.085 + (i % 3) * .07), W * .05, H * .04, 0, 0, 7); c.fill(); } }
  /* alat dan benda */
  function busurPanah(c, hx, hy, s, t) { c.save(); c.translate(hx, hy); c.scale(s, s); c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -34); c.quadraticCurveTo(-18, 0, 0, 34); c.lineWidth = 4.6; c.strokeStyle = OL; c.stroke(); c.lineWidth = 2.6; c.strokeStyle = '#8a5a2b'; c.stroke(); c.beginPath(); c.moveTo(0, -34); c.lineTo(0, 34); c.lineWidth = 1.2; c.strokeStyle = '#f5e6c8'; c.stroke(); c.restore(); }
  function panah(c, x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 30); c.lineTo(0, -34); c.lineWidth = 4; c.strokeStyle = OL; c.stroke(); c.lineWidth = 2.2; c.strokeStyle = '#a8743a'; c.stroke(); poly(c, [[-3.4, -32], [3.4, -32], [0, -42]]); fl(c, '#9aa3ab'); ol(c, 1.4); for (let i = 0; i < 3; i++) { poly(c, [[0, 26 - i * 4], [-4, 31 - i * 4], [0, 29 - i * 4]]); fl(c, '#e53935'); poly(c, [[0, 26 - i * 4], [4, 31 - i * 4], [0, 29 - i * 4]]); fl(c, '#fdd835'); } c.restore(); }
  function angklungKecil(c, x, y, s, t) { c.save(); c.translate(x, y); c.rotate(sn(t * 16) * .09); c.scale(s, s); c.lineCap = 'round'; const hs = [40, 32, 25]; hs.forEach((h, i) => { const px = (i - 1) * 9; c.beginPath(); c.moveTo(px, 12); c.lineTo(px, 12 - h); c.lineWidth = 7; c.strokeStyle = OL; c.stroke(); c.lineWidth = 4.6; c.strokeStyle = '#e8c06a'; c.stroke(); dot(c, px, 12 - h * .5, 2, '#a8743a'); }); c.beginPath(); c.moveTo(-18, 14); c.lineTo(18, 14); c.moveTo(-18, 14); c.lineTo(-18, -30); c.moveTo(18, 14); c.lineTo(18, -30); c.lineWidth = 3.4; c.strokeStyle = '#6b3f1d'; c.stroke(); c.restore(); }
  function not(c, x, y, s, t, n) { floatTxt(c, ['♪', '♫', '♬'], x, y, s, t, n || 5, .5, '#c0392b'); }
  /* tokoh suku: latar + karakter berpakaian adat + benda */
  const SUKU = {
    SUNDA: { id: 'adat_sunda', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#9bdcf5', '#e8f8e0', '#8ccf6a'); c.fillStyle = '#4fa35a'; c.beginPath(); c.moveTo(0, gy); c.quadraticCurveTo(W * .25, gy - H * .3, W * .5, gy - H * .08); c.quadraticCurveTo(W * .75, gy - H * .3, W, gy); c.fill(); stroke(c, 2, OL); for (let i = 0; i < 5; i++) { c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(W * (.1 + i * .06), gy - H * .02 * i); c.quadraticCurveTo(W * (.3 + i * .05), gy - H * (.13 + i * .015), W * (.55 + i * .05), gy - H * .04); c.stroke(); } awanGerak(c, W, H, t, 2); }, prop: (c, hx, hy, s, t) => angklungKecil(c, hx, hy, s * .9, t), arm: (t) => k => k === 1 ? ARM(26, -48 + sn(t * 16) * 1.2, 32, -52 + sn(t * 16) * 2.4) : ARM(-19, -38, -14, -32) },
    ACEH: { id: 'adat_aceh', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#a8e0f2', '#fff2d0', '#c8d98a'); awanGerak(c, W, H, t, 2); palem(c, W * .1, gy, H * .5, t); RUMAH.aceh(c, W * .71, gy, H * .5, t); }, arm: t => k => k === 1 ? ARM(26, -52, 32, -66 + sn(t * 3) * 4) : ARM(-26, -52, -32, -66 - sn(t * 3) * 4) },
    JAWA: { id: 'adat_jawa', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#ffe3a8', '#fff3d0', '#a8cf78'); awanGerak(c, W, H, t, 2); RUMAH.joglo(c, W * .71, gy, H * .5, t); palem(c, W * .08, gy, H * .46, t); }, arm: t => k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 4) : ARM(-19, -40, -13, -36) },
    BALI: { id: 'adat_bali', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#ffd9c0', '#fff1d6', '#8fd48c'); awanGerak(c, W, H, t, 2); BANGUNAN.pura(c, W * .72, gy, H * .56, t); palem(c, W * .1, gy, H * .5, t); }, arm: t => k => k === 1 ? ARM(26, -54, 30, -70 + sn(t * 4) * 4) : ARM(-26, -50, -32, -62 - sn(t * 4) * 4) },
    BATAK: { id: 'adat_batak', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#b9d9f5', '#eaf4ff', '#9bd07a'); awanGerak(c, W, H, t, 2); c.fillStyle = '#3f7f8a'; c.beginPath(); c.moveTo(0, gy); c.lineTo(W * .12, gy - H * .22); c.lineTo(W * .28, gy - H * .1); c.lineTo(W * .45, gy); c.fill(); RUMAH.bolon(c, W * .71, gy, H * .5, t); }, arm: t => k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 3) : ARM(-19, -40, -13, -36) },
    MINANG: { id: 'adat_minang', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#c9ecff', '#fff4e0', '#8fd07a'); awanGerak(c, W, H, t, 2); RUMAH.gadang(c, W * .71, gy, H * .5, t); palem(c, W * .1, gy, H * .46, t); }, arm: t => k => k === 1 ? ARM(26, -52, 31, -68 + sn(t * 4) * 4) : ARM(-26, -52, -31, -68 - sn(t * 4) * 4) },
    PAPUA: { id: 'adat_papua', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#b6e6ff', '#ecf9e6', '#7fc77a'); awanGerak(c, W, H, t, 2); c.fillStyle = '#3f8f6f'; c.beginPath(); c.moveTo(0, gy); c.lineTo(W * .15, gy - H * .3); c.lineTo(W * .32, gy - H * .12); c.lineTo(W * .5, gy - H * .26); c.lineTo(W * .7, gy); c.fill(); stroke(c, 2, OL); RUMAH.honai(c, W * .78, gy, H * .5, t); }, prop: (c, hx, hy, s, t) => busurPanah(c, hx, hy, s * .78, t), arm: t => k => k === 1 ? ARM(28, -44, 31, -50) : ARM(-23, -46, -29, -60), prop2: true },
    SUMBA: { id: 'adat_sumba', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#ffe2a0', '#fff3d0', '#d9c978'); awanGerak(c, W, H, t, 2); RUMAH.sumba(c, W * .74, gy, H * .6, t); palem(c, W * .08, gy, H * .42, t); }, arm: t => k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 3) : ARM(-19, -40, -13, -36) },
    MINAHASA: { id: 'adat_minahasa', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#aee4ff', '#eafaf0', '#78c97a'); awanGerak(c, W, H, t, 2); gunungApi(c, W * .72, gy, H * .6, W * .5, t, true); palem(c, W * .12, gy, H * .5, t); palem(c, W * .9, gy, H * .4, t + 1); }, arm: t => k => k === 1 ? ARM(26, -52, 31, -68 + sn(t * 4) * 4) : ARM(-26, -52, -31, -68 - sn(t * 4) * 4) },
    TERNATE: { id: 'adat_ternate', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#9fd8ff', '#e8f6ff', '#4aa8d8'); c.fillStyle = '#7ccf7a'; c.fillRect(0, gy, W, H * .03); gunungApi(c, W * .7, gy, H * .62, W * .52, t, true); awanGerak(c, W, H, t, 2); for (let i = 0; i < 5; i++) { c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 2; c.beginPath(); c.arc(W * (.1 + i * .2), gy + H * .06 + (i % 2) * H * .04, W * .03, PI, 0); c.stroke(); } }, arm: t => k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 3) : ARM(-19, -40, -13, -36), extra: (c, W, H, gy, s, t) => { c.save(); c.translate(W * .88, gy - H * .02); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-s * 8 + i * s * 8, -s * 14, -s * 10 + i * s * 10, -s * 26 - i * 3); c.lineWidth = 3; c.strokeStyle = '#6b8e23'; c.stroke(); for (let k = 0; k < 4; k++) dot(c, -s * 10 + i * s * 10 + (k - 1.5) * 3, -s * 26 - i * 3 - Math.abs(k - 1.5) * 2, 2.6, '#8a2a1a', 1); } c.restore(); } },
    BUGIS: { id: 'adat_bugis', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#a8dcff', '#e6f6ff', '#3f9ccf'); awanGerak(c, W, H, t, 2); const bx = W * .7, by = gy + H * .03 + sn(t * 1.5) * 2, hh = H * .55; c.beginPath(); c.moveTo(bx - hh * .62, by - hh * .1); c.quadraticCurveTo(bx, by + hh * .12, bx + hh * .62, by - hh * .12); c.lineTo(bx + hh * .5, by - hh * .02); c.quadraticCurveTo(bx, by + hh * .16, bx - hh * .5, by - hh * .02); c.closePath(); c.fillStyle = '#6b3f1d'; c.fill(); stroke(c, 2.2, OL); for (const mx of [-.18, .12]) { box(c, bx + mx * hh - 2, by - hh * .9, 4, hh * .8, '#5a3416', 1); tri(c, [bx + mx * hh + 2, by - hh * .86], [bx + mx * hh + 2, by - hh * .16], [bx + mx * hh + hh * .3, by - hh * .16], '#fffdf5'); tri(c, [bx + mx * hh - 2, by - hh * .8], [bx + mx * hh - 2, by - hh * .16], [bx + mx * hh - hh * .26, by - hh * .16], '#f3ead0'); } tri(c, [bx - hh * .62, by - hh * .1], [bx - hh * .1, by - hh * .86], [bx - hh * .08, by - hh * .1], '#e8dcc0'); for (let i = 0; i < 6; i++) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 2; c.beginPath(); c.arc(W * (.05 + i * .17) + sn(t + i) * 4, gy + H * .07, W * .03, PI, 0); c.stroke(); } }, arm: t => k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 3) : ARM(-19, -40, -13, -36) },
    DAYAK: { id: 'adat_dayak', bg: (c, W, H, gy, t) => { lanskapLat(c, W, H, gy, '#bfe8c0', '#f4fbe8', '#6fb55a'); awanGerak(c, W, H, t, 2); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#2f8f46' : '#3fa55a'; c.beginPath(); c.arc(W * (.05 + i * .17), gy - H * .1, H * .17, 0, 7); c.fill(); stroke(c, 2, OL); } RUMAH.betang(c, W * .68, gy, H * .46, t); }, arm: t => k => k === 1 ? ARM(26, -52, 31, -66 + sn(t * 4) * 4) : ARM(-26, -52, -31, -66 - sn(t * 4) * 4) }
  };
  function sukuScene(c, W, H, t, P, o) {
    const gy = P.gy, s = P.s * 1.02, cx = W * .32; o.bg(c, W, H, gy, t); if (o.extra) o.extra(c, W, H, gy, s, t);
    c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(cx, gy + 3, s * 30, s * 6, 0, 0, 7); c.fill();
    ch(c, o.id, cx, gy + s * 3, s, t, { arah: 'bawah', arm: o.arm(t) });
    if (o.prop) { const hx = cx + 31 * s, hy = gy + s * 3 - 50 * s; if (o.prop2) { busurPanah(c, cx + 31 * s, gy + s * 3 - 50 * s, s * .72, t); panah(c, cx - 29 * s, gy + s * 3 - 62 * s, s * .62, -.08); } else o.prop(c, cx + 32 * s, gy + s * 3 - 56 * s, s, t); }
    if (o.id === 'adat_sunda') not(c, cx + s * 22, gy - s * 70, s, t, 5);
  }
  for (const k in SUKU) S['w_' + k] = ((kk) => (c, W, H, t, P) => sukuScene(c, W, H, t, P, SUKU[kk]))(k);
  /* ---- budaya: benda dan pertunjukan ---- */
  S.w_JOGLO = (c, W, H, t, P) => { lanskapLat(c, W, H, P.gy, '#ffe3a8', '#fff3d0', '#a8cf78'); awanGerak(c, W, H, t, 3); palem(c, W * .1, P.gy, H * .5, t); palem(c, W * .92, P.gy, H * .42, t + 1); RUMAH.joglo(c, W * .5, P.gy, H * .78, t); ch(c, 'adat_jawa', W * .22, P.gy + H * .06, P.s * .55, t, { arah: 'bawah', arm: k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 4) : ARM(-19, -40, -13, -36) }); };
  S.w_HONAI = (c, W, H, t, P) => { lanskapLat(c, W, H, P.gy, '#b6e6ff', '#ecf9e6', '#7fc77a'); awanGerak(c, W, H, t, 3); c.fillStyle = '#3f8f6f'; c.beginPath(); c.moveTo(0, P.gy); c.lineTo(W * .2, P.gy - H * .38); c.lineTo(W * .38, P.gy - H * .16); c.lineTo(W * .6, P.gy - H * .34); c.lineTo(W, P.gy); c.fill(); stroke(c, 2, OL); RUMAH.honai(c, W * .5, P.gy, H * .78, t); ch(c, 'adat_papua', W * .2, P.gy + H * .06, P.s * .55, t, { arah: 'bawah', arm: k => k === 1 ? ARM(25, -52, 30, -66 + sn(t * 3) * 4) : ARM(-19, -40, -13, -36) }); };
  S.w_TIFA = (c, W, H, t, P) => {
    const gy = P.gy; langit(c, W, H, gy, ['#cfeed6', '#fff4d6']); tanah(c, W, H, gy, '#8fcf84'); awanGerak(c, W, H, t, 2); palem(c, W * .1, gy, H * .5, t); palem(c, W * .93, gy, H * .4, t + 2);
    const cx = W * .6, cy = gy - H * .27, L = W * .52, a = -.12; c.save(); c.translate(cx, cy); c.rotate(a);
    c.fillStyle = 'rgba(0,0,0,.14)'; c.beginPath(); c.ellipse(0, H * .3, L * .45, H * .03, -a, 0, 7); c.fill();
    c.beginPath(); c.moveTo(-L / 2, -H * .17); c.lineTo(L * .16, -H * .105); c.quadraticCurveTo(L * .22, -H * .06, L * .5, -H * .075); c.quadraticCurveTo(L * .56, 0, L * .5, H * .075); c.quadraticCurveTo(L * .22, H * .06, L * .16, H * .105); c.lineTo(-L / 2, H * .17); c.closePath();
    const g = c.createLinearGradient(0, -H * .17, 0, H * .17); g.addColorStop(0, '#b97a3c'); g.addColorStop(.5, '#8a5428'); g.addColorStop(1, '#5a3416'); c.fillStyle = g; c.fill(); stroke(c, 3, OL);
    c.save(); c.clip(); c.strokeStyle = '#2b1a10'; c.lineWidth = 2.4; for (let k = 0; k < 6; k++) { c.beginPath(); const x0 = -L * .36 + k * L * .1; for (let q = -3; q <= 3; q++) c.lineTo(x0 + (q % 2 ? 3 : -3), q * H * .042 * (1 - k * .06)); c.stroke(); } c.fillStyle = '#e9c46a'; for (let k = 0; k < 5; k++) for (const sgn of [-1, 1]) dot(c, -L * .33 + k * L * .1 + L * .05, sgn * H * .125 * (1 - k * .1), 2.6, '#e9c46a'); c.restore();
    c.strokeStyle = '#f0dba8'; c.lineWidth = 2.6; for (let k = 0; k < 7; k++) { const x0 = -L / 2 + 12 + k * 9; c.beginPath(); c.moveTo(x0, -H * .175 + k * .6); c.lineTo(x0 + 8, H * .175 - k * .6); c.moveTo(x0, H * .175 - k * .6); c.lineTo(x0 + 8, -H * .175 + k * .6); c.stroke(); } 
    for (const sg of [-1, 1]) { c.beginPath(); c.ellipse(-L / 2, 0, H * .045, H * .17, 0, 0, 7); }
    c.beginPath(); c.ellipse(-L / 2, 0, H * .06, H * .175, 0, 0, 7); c.fillStyle = '#ead7a8'; c.fill(); stroke(c, 3, OL); c.beginPath(); c.ellipse(-L / 2 - 2, -H * .03, H * .03, H * .09, 0, 0, 7); c.fillStyle = 'rgba(255,255,255,.55)'; c.fill();
    for (let i = 0; i < 3; i++) { const p = (t * 1.2 + i / 3) % 1; c.strokeStyle = 'rgba(200,60,30,' + (.8 * (1 - p)) + ')'; c.lineWidth = 3; c.beginPath(); c.ellipse(-L / 2 - p * H * .08, 0, H * .06 + p * H * .06, H * .175 + p * H * .06, 0, 0, 7); c.stroke(); }
    box(c, L * .02, H * .08, L * .08, H * .14, '#6b3f1d', 2); c.restore();
    const hx = cx - L * .52 - 18, hy = cy - H * .02; const tap = Math.abs(sn(t * 7)); ch(c, 'adat_papua', W * .13, gy + H * .07, P.s * .66, t, { arah: 'kanan', arm: k => k === 1 ? ARM(24, -40 + tap * 4, 33, -34 + tap * 8) : ARM(-14, -40, -10, -30) });
    not(c, W * .42, H * .24, P.s * .9, t, 6); };
  S.w_ANGKLUNG = (c, W, H, t, P) => { const gy = P.gy; lanskapLat(c, W, H, gy, '#9bdcf5', '#e8f8e0', '#8ccf6a'); awanGerak(c, W, H, t, 3);
    [[.28, 'adat_sunda'], [.5, 'bela'], [.72, 'adat_jawa']].forEach(([x, id], i) => { const q = sn(t * 14 + i * 2); ch(c, id, W * x, gy + H * .08, P.s * .8, t, { arah: 'bawah', arm: k => k === 1 ? ARM(25, -50 + q, 31, -56 + q * 2) : ARM(-19, -38, -14, -32) }); angklungKecil(c, W * x + 31 * P.s * .8, gy + H * .08 - 56 * P.s * .8, P.s * .85, t + i); });
    not(c, W * .5, H * .3, P.s, t, 7); };
  S.w_WAYANG = (c, W, H, t, P) => { c.fillStyle = '#2b1810'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, H * .55, 0, W / 2, H * .55, W * .55); g.addColorStop(0, '#ffd77a'); g.addColorStop(1, '#c1621f'); c.fillStyle = g; c.fillRect(W * .06, H * .08, W * .88, H * .76); c.strokeStyle = '#6b3f1d'; c.lineWidth = 6; c.strokeRect(W * .06, H * .08, W * .88, H * .76);
    for (const [px, ph, col, fl2] of [[.3, 1, '#161008', 0], [.7, -1, '#161008', 1]]) { c.save(); c.translate(W * px, H * .8); c.rotate(sn(t * 1.4 + px * 9) * .06 * ph); c.scale(ph, 1); const u = H / 128;
      c.beginPath(); c.moveTo(-3 * u, 0); c.lineTo(-3 * u, -22 * u); c.lineTo(-10 * u, -55 * u); c.lineTo(10 * u, -55 * u); c.lineTo(5 * u, -22 * u); c.lineTo(3 * u, 0); c.closePath(); c.fillStyle = col; c.fill();
      c.beginPath(); c.ellipse(0, -62 * u, 8 * u, 9 * u, 0, 0, 7); c.fill(); poly(c, [[6 * u, -62 * u], [14 * u, -60 * u], [7 * u, -57 * u]]); c.fill(); c.beginPath(); c.moveTo(-9 * u, -68 * u); c.lineTo(0, -88 * u); c.lineTo(10 * u, -68 * u); c.closePath(); c.fill(); for (let i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 3.4 * u, -88 * u + Math.abs(i) * 4 * u); c.lineTo(i * 5 * u, -96 * u + Math.abs(i) * 3 * u); c.lineWidth = 3; c.strokeStyle = col; c.stroke(); }
      c.beginPath(); c.moveTo(7 * u, -50 * u); c.quadraticCurveTo(26 * u, -44 * u, 30 * u + sn(t * 3 + px) * 3 * u, -62 * u - sn(t * 3) * 4 * u); c.lineWidth = 3.4; c.strokeStyle = col; c.stroke();
      c.fillStyle = '#e9c46a'; c.globalAlpha = .9; for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(0, -46 * u + i * 8 * u, 1.3 * u, 0, 7); c.fill(); } c.globalAlpha = 1; c.beginPath(); c.moveTo(-1 * u, -30 * u); c.lineTo(-1 * u, 30 * u); c.lineWidth = 3; c.strokeStyle = '#d9b44a'; c.stroke(); c.restore(); }
    c.fillStyle = '#3a2010'; c.fillRect(0, H * .86, W, H * .14); for (let i = 0; i < 6; i++) { const fx = W * (.1 + i * .16); c.fillStyle = 'rgba(255,200,80,' + (.7 + .3 * sn(t * 6 + i)) + ')'; c.beginPath(); c.moveTo(fx, H * .88); c.quadraticCurveTo(fx - 5, H * .8, fx, H * .74 + sn(t * 8 + i) * 2); c.quadraticCurveTo(fx + 5, H * .8, fx, H * .88); c.fill(); } };
  S.w_BATIK = (c, W, H, t, P) => { c.fillStyle = '#f3e3c0'; c.fillRect(0, 0, W, H); c.fillStyle = '#e4cf9c'; for (let y = 0; y < H; y += 26) c.fillRect(0, y, W, 2);
    const cw = W * .58, chh = H * .74, x0 = W * .06, y0 = H * .1; c.save(); c.beginPath(); for (let i = 0; i <= 24; i++) { const x = x0 + cw * i / 24, y = y0 + sn(t * 2 + i * .5) * 2.5; i ? c.lineTo(x, y) : c.moveTo(x, y); } for (let i = 24; i >= 0; i--) c.lineTo(x0 + cw * i / 24, y0 + chh + sn(t * 2 + i * .5) * 2.5); c.closePath(); c.fillStyle = '#e9d7a8'; c.fill(); stroke(c, 3, OL); c.clip();
    const u = H * .075; for (let r = -1; r < 12; r++) for (let q = -1; q < 10; q++) { const px = x0 + q * u * 1.2 + (r % 2 ? u * .6 : 0), py = y0 + r * u * .65; c.beginPath(); for (let k = 0; k < 4; k++) { const a = k * PI / 2; c.ellipse(px + Math.cos(a) * u * .27, py + Math.sin(a) * u * .27, u * .22, u * .13, a, 0, 7); } c.fillStyle = (r + q) % 2 ? '#7a4a1e' : '#5a3416'; c.fill(); dot(c, px, py, u * .07, '#e9d7a8'); } c.fillStyle = '#2b1a10'; c.fillRect(x0, y0 + chh - H * .06, cw, H * .06); c.fillStyle = '#e9c46a'; for (let q = 0; q < 18; q++) { poly(c, [[x0 + q * cw / 18, y0 + chh - H * .03], [x0 + (q + .5) * cw / 18, y0 + chh - H * .055], [x0 + (q + 1) * cw / 18, y0 + chh - H * .03], [x0 + (q + .5) * cw / 18, y0 + chh - H * .005]]); c.fill(); } c.restore();
    const px = W * .78, py = H * .62; c.save(); c.translate(px, py); c.rotate(-.5 + sn(t * 2) * .05); c.fillStyle = '#b87333'; c.beginPath(); c.arc(0, 0, H * .09, 0, PI * 2); c.fill(); stroke(c, 2.6, OL); c.fillStyle = '#d9954a'; c.beginPath(); c.ellipse(0, -H * .01, H * .06, H * .03, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(H * .06, -H * .02); c.lineTo(H * .2, -H * .1); c.lineWidth = 4.2; c.strokeStyle = OL; c.stroke(); c.lineWidth = 2.4; c.strokeStyle = '#b87333'; c.stroke(); c.beginPath(); c.moveTo(-H * .06, 0); c.lineTo(-H * .26, H * .08); c.lineWidth = 8; c.strokeStyle = OL; c.stroke(); c.lineWidth = 5.4; c.strokeStyle = '#8a5a2b'; c.stroke(); c.restore();
    c.fillStyle = '#5a3416'; c.beginPath(); c.arc(W * .88 + sn(t * 4) * 2, H * .78, 3, 0, 7); c.fill(); emo(c, '🕯️', W * .86, H * .84, H * .12, .95); };
  S.w_GAMELAN = (c, W, H, t, P) => { const gy = H * .86; langit(c, W, H, gy, ['#6b1f1f', '#c9772a']); c.fillStyle = '#4a2a14'; c.fillRect(0, gy, W, H - gy); 
    const fx = W * .5; box(c, fx - W * .26, H * .12, W * .52, H * .05, '#b71c1c', 2.4); box(c, fx - W * .27, H * .1, W * .04, H * .76, '#8a1414', 2.4); box(c, fx + W * .23, H * .1, W * .04, H * .76, '#8a1414', 2.4); c.fillStyle = '#ffd24a'; for (let i = 0; i < 11; i++) c.fillRect(fx - W * .24 + i * W * .047, H * .125, W * .018, H * .02);
    const sw = sn(t * 3) * .03; c.save(); c.translate(fx, H * .17); c.rotate(sw); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, H * .08); stroke(c, 3, '#ffd24a'); c.beginPath(); c.arc(0, H * .3, H * .22, 0, 7); const g = c.createRadialGradient(-H * .06, H * .24, 0, 0, H * .3, H * .22); g.addColorStop(0, '#ffe27a'); g.addColorStop(1, '#b8860b'); c.fillStyle = g; c.fill(); stroke(c, 3, OL); c.beginPath(); c.arc(0, H * .3, H * .075, 0, 7); c.fillStyle = '#e0a800'; c.fill(); stroke(c, 2.4, OL); for (let i = 0; i < 2; i++) { const p = (t * .8 + i / 2) % 1; c.strokeStyle = 'rgba(255,230,140,' + (.7 * (1 - p)) + ')'; c.lineWidth = 3; c.beginPath(); c.arc(0, H * .3, H * (.22 + p * .1), 0, 7); c.stroke(); } c.restore();
    for (let i = 0; i < 4; i++) { const kx = W * (.2 + i * .1), ky = H * (.78 - (i % 2) * .02); c.beginPath(); c.ellipse(kx, ky, H * .06, H * .035, 0, 0, 7); c.fillStyle = '#d9a21b'; c.fill(); stroke(c, 2.2, OL); dot(c, kx, ky - H * .02, H * .016, '#8a5a0a', 1.4); }
    box(c, W * .52, H * .72, W * .36, H * .08, '#6b3f1d', 2.4); for (let i = 0; i < 7; i++) { const bw = W * .045, bx = W * .54 + i * W * .047, bh = H * .05 - i * 1.5; c.fillStyle = '#d9a21b'; c.fillRect(bx, H * .66 + (sn(t * 8 + i) > .96 ? 2 : 0), bw, bh); stroke(c, 1.6, OL); c.strokeRect(bx, H * .66, bw, bh); }
    not(c, W * .5, H * .5, P.s, t, 6); };
  S.w_SAMAN = (c, W, H, t, P) => { const gy = H * .82; langit(c, W, H, gy, ['#7a1f1f', '#e8b26a']); c.fillStyle = '#5a3416'; c.fillRect(0, gy, W, H - gy); c.fillStyle = '#c62828'; c.fillRect(0, gy + H * .02, W, H * .05); c.fillStyle = '#f2c230'; for (let i = 0; i < 20; i++) c.fillRect(i * W / 20 + 4, gy + H * .035, W / 40, H * .015);
    const n = 6, s = Math.min(P.s * .66, W / n / 46); for (let i = 0; i < n; i++) { const x = W * (i + .5) / n, ph = t * 3.4 + i * .0; const l = sn(ph), arm = q => (q === 1) ? ARM(21 - 6 * Math.abs(l), -44, 8 + 4 * l, -50 + 4 * Math.abs(l)) : ARM(-21 + 6 * Math.abs(l), -44, -8 + 4 * l, -50 + 4 * Math.abs(l)); c.save(); c.translate(x, gy + H * .12); c.rotate(l * .1); c.translate(-x, -(gy + H * .12)); ch(c, i % 2 ? 'adat_aceh' : 'adat_aceh', x, gy + H * .12, s, t, { arah: 'bawah', arm }); c.restore(); }
    not(c, W * .5, H * .22, P.s * .8, t, 6); };
  S.w_PENDET = (c, W, H, t, P) => { const gy = P.gy; lanskapLat(c, W, H, gy, '#ffd9c0', '#fff1d6', '#8fd48c'); awanGerak(c, W, H, t, 2); BANGUNAN.pura(c, W * .5, gy - H * .03, H * .62, t);
    [[.25, 1], [.75, -1]].forEach(([x, d], i) => { const s = P.s * .85, q = sn(t * 3 + i), px = W * x, py = gy + H * .12; ch(c, 'adat_bali', px, py, s, t, { arah: 'bawah', arm: k => ARM(k * 17, -42 + q * 2, k * 9, -46 + q * 2) }); c.save(); c.translate(px, py - 47 * s + q * 2); c.scale(s, s); c.beginPath(); c.ellipse(0, 3, 12, 4, 0, 0, 7); c.fillStyle = '#c0c8d0'; c.fill(); stroke(c, 1.6, OL); c.beginPath(); c.moveTo(-12, 3); c.quadraticCurveTo(0, 14, 12, 3); c.fillStyle = '#c0c8d0'; c.fill(); stroke(c, 1.6, OL); for (let k = -2; k <= 2; k++) frangipani(c, k * 4.4, -1 - Math.abs(k), 3.2); c.restore(); });
    floatTxt(c, ['🌸', '✨'], W * .5, H * .4, P.s, t, 6, .4, '#fff'); };
  S.w_RENDANG = (c, W, H, t, P) => { c.fillStyle = '#c9a074'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.12)'; for (let i = 0; i < 9; i++) c.fillRect(0, i * H / 9, W, 3);
    const cx = W * .5, cy = H * .58, R = H * .33; c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(cx + 5, cy + H * .06, R * 1.05, R * .8, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(cx, cy, R * 1.05, R * .78, 0, 0, 7); c.fillStyle = '#fff'; c.fill(); stroke(c, 3, OL); c.beginPath(); c.ellipse(cx, cy, R * .86, R * .62, 0, 0, 7); c.fillStyle = '#e8edf2'; c.fill();
    c.beginPath(); c.ellipse(cx + R * .42, cy + R * .08, R * .34, R * .26, 0, 0, 7); c.fillStyle = '#fffdf5'; c.fill(); stroke(c, 2.2, OL); for (let i = 0; i < 18; i++) { c.beginPath(); c.ellipse(cx + R * .42 + (Math.random() * 0 + sn(i * 7.3)) * R * .22, cy + R * .08 + sn(i * 3.1) * R * .15, 3, 1.6, i, 0, 7); c.fillStyle = '#fff'; c.fill(); stroke(c, .8, '#cdd'); }
    for (const [dx, dy, rt] of [[-.4, -.1, .2], [-.15, .12, -.3], [-.5, .2, .5], [-.22, -.25, -.1], [-.05, -.05, .4]]) { c.save(); c.translate(cx + dx * R, cy + dy * R); c.rotate(rt); rr(c, -R * .17, -R * .12, R * .34, R * .24, 8); c.fillStyle = '#5a2a14'; c.fill(); stroke(c, 2.2, OL); c.fillStyle = 'rgba(255,200,140,.3)'; c.fillRect(-R * .12, -R * .09, R * .12, R * .04); c.fillStyle = 'rgba(140,60,20,.5)'; c.fillRect(-R * .1, R * .02, R * .1, R * .03); c.restore(); }
    c.save(); c.translate(cx - R * .7, cy - R * .45); c.rotate(-.5); c.beginPath(); c.ellipse(0, 0, R * .22, R * .1, 0, 0, 7); c.fillStyle = '#2f9e44'; c.fill(); stroke(c, 2, OL); c.restore(); for (const [dx, dy] of [[.55, -.38], [.7, -.25]]) { c.save(); c.translate(cx + dx * R, cy + dy * R); c.rotate(.9); c.beginPath(); c.ellipse(0, 0, R * .14, R * .05, 0, 0, 7); c.fillStyle = '#e53935'; c.fill(); stroke(c, 1.8, OL); c.restore(); }
    for (let i = 0; i < 4; i++) { const p = (t * .5 + i / 4) % 1; c.strokeStyle = 'rgba(255,255,255,' + (.7 * (1 - p)) + ')'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx - R * .5 + i * R * .3, cy - R * .5 - p * H * .22); c.quadraticCurveTo(cx - R * .5 + i * R * .3 + 10, cy - R * .55 - p * H * .26, cx - R * .5 + i * R * .3, cy - R * .62 - p * H * .3); c.stroke(); } };
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  /* ---- rumah ibadah: bangunan besar ---- */
  const GEDUNG = { MASJID: ['masjid', '#bfeaff', '#fff7d6'], GEREJA: ['gereja', '#cde8ff', '#fff2cf'], PURA: ['pura', '#ffd9a8', '#fff1cf'], VIHARA: ['vihara', '#ffe1a8', '#fff6d6'], KLENTENG: ['klenteng', '#ffc9c0', '#fff0d6'] };
  for (const k in GEDUNG) S['w_' + k] = ((kk) => (c, W, H, t, P) => { const [b, a1, a2] = GEDUNG[kk], gy = P.gy + H * .08; langit(c, W, H, gy, [a1, a2]); glow(c, W * .82, H * .18, H * .5, 'rgba(255,240,170,.55)'); awanGerak(c, W, H, t, 3); tanah(c, W, H, gy, '#7ccf7a'); c.fillStyle = '#5db25f'; c.fillRect(0, gy + 4, W, H * .03); palem(c, W * .07, gy, H * .46, t); palem(c, W * .94, gy, H * .4, t + 1); BANGUNAN[b](c, W * .5, gy, H * .66, t, 0); for (let i = 0; i < 3; i++) { const bx = ((t * 20 + i * W * .4) % (W * 1.2)) - W * .1; c.strokeStyle = '#37506a'; c.lineWidth = 2.4; c.beginPath(); c.moveTo(bx, H * (.15 + i * .06)); c.quadraticCurveTo(bx + 6, H * (.15 + i * .06) - 6 - sn(t * 9 + i) * 3, bx + 12, H * (.15 + i * .06)); c.quadraticCurveTo(bx + 18, H * (.15 + i * .06) - 6 - sn(t * 9 + i) * 3, bx + 24, H * (.15 + i * .06)); c.stroke(); } })(k);
  /* ---- wajah: bagian tubuh ---- */
  function wajah(c, W, H, t, P, id, fokus) { c.fillStyle = '#d8efff'; c.fillRect(0, 0, W, H); c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(W / 2, H * .5, H * .46, 0, 7); c.fill(); const s = H * .0215, hx = W / 2, hy = H * .5, gy = hy + 66 * s; ch(c, id, hx, gy, s, t, { arah: 'bawah', bicara: 0 });
    const ring = (x, y, rx, ry) => { const p = .5 + .5 * sn(t * 4); c.save(); c.lineWidth = 4; c.strokeStyle = 'rgba(239,77,70,' + (.6 + .4 * p) + ')'; c.setLineDash([8, 6]); c.lineDashOffset = -t * 20; c.beginPath(); c.ellipse(x, y, rx + p * 3, ry + p * 3, 0, 0, 7); c.stroke(); c.restore(); };
    const F = { MATA: () => { ring(hx - 6.5 * s, hy + s * 1, 6 * s, 5 * s); ring(hx + 6.5 * s, hy + s * 1, 6 * s, 5 * s); }, HIDUNG: () => ring(hx, hy + 4.5 * s, 5 * s, 5.5 * s), TELINGA: () => { ring(hx - 17.5 * s, hy + s, 5 * s, 7 * s); ring(hx + 17.5 * s, hy + s, 5 * s, 7 * s); }, WAJAH: () => ring(hx, hy, 19 * s, 20 * s), KERITING: () => ring(hx, hy - 7 * s, 22 * s, 17 * s) }[fokus]; if (F) F(); }
  S.w_MATA = (c, W, H, t, P) => wajah(c, W, H, t, P, 'bela', 'MATA'); S.w_HIDUNG = (c, W, H, t, P) => wajah(c, W, H, t, P, 'bela', 'HIDUNG'); S.w_TELINGA = (c, W, H, t, P) => wajah(c, W, H, t, P, 'siswa', 'TELINGA'); S.w_WAJAH = (c, W, H, t, P) => wajah(c, W, H, t, P, 'bela', 'WAJAH'); S.w_KERITING = (c, W, H, t, P) => wajah(c, W, H, t, P, 'adat_sumba', 'KERITING');
  /* alias kata -> adegan yang sudah ada */
  const ALIAS = { BOLA: 'bola', MENARI: 'menari', MEMBACA: 'membaca', MELUKIS: 'melukis', GITAR: 'gitar', MEMANCING: 'memancing', BERKEBUN: 'berkebun', MEMASAK: 'memasak', SEPEDA: 'sepeda', BERNYANYI: 'menyanyi', RAMBUT: 'rambut', KULIT: 'kulit', TINGGI: 'tinggi', ISLAM: 'islam', HINDU: 'hindu', BUDDHA: 'buddha', KRISTEN: 'kristen', KATOLIK: 'katolik', KHONGHUCU: 'khonghucu' };
  const LATAR = k => !/^(w_|islam|kristen|katolik|hindu|buddha|khonghucu|adat)/.test(k);
  function kunciKata(w) { w = (w || '').toUpperCase(); if (S['w_' + w]) return 'w_' + w; return ALIAS[w] && S[ALIAS[w]] ? ALIAS[w] : null; }
  function gambarKata(c, w, t, W, H, dpr, reduce) { const k = kunciKata(w); if (!k) return false; if (LATAR(k)) { const q = c.createLinearGradient(0, 0, 0, H * .79); q.addColorStop(0, '#74c4f5'); q.addColorStop(1, '#e8f8ff'); c.fillStyle = q; c.fillRect(0, 0, W, H * .79); c.fillStyle = '#69c06a'; c.fillRect(0, H * .79, W, H * .21); } return draw(c, { k }, t, W, H, dpr, reduce); }
  function ob(t) { t = cl(t); const k = 1.8; return 1 + (k + 1) * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2); }
  function draw(c, sc, t, W, H, dpr, reduce) {
    const f = S[sc.k]; if (!f) return false;
    const P = { s: Math.min(H * .6 / 86, W * .4 / 50), gy: H * .79 };
    c.save(); try { f(c, W, H, reduce ? 0.5 : t, P); } catch (e) { console.error(sc.k, e); } c.restore(); return true;
  }
  root.PPAdegan = { alat: { BANGUNAN, RUMAH }, draw, ada: k => !!S[k], daftar: Object.keys(S), kata: kunciKata, gambarKata };
})(typeof window !== 'undefined' ? window : globalThis);
