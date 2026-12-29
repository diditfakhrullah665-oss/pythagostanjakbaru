/* DUEL SIHIR — lawan hewan liar. Pilih sihir → jawab soal Bab 3 "Aku dan Teman-Temanku" (tanpa batas waktu): benar = selebrasi 2 detik + sinematik pukulan 3 detik, salah = gagal lalu hewan menyerang (sinematik 3 detik). Setel BLOOD=false untuk menghilangkan bercak darah. */
(function () {
  const ENEMY = { rabbit: ['Kelinci', 60, 'rabbit'], deer: ['Rusa', 100, 'deer'], wolf: ['Serigala', 130, 'wolf'], tiger: ['Harimau', 150, 'tiger'], lion: ['Singa', 160, 'lion'], trex: ['Dinosaurus', 210, 'trex'] };
  const SPELL = [{ ic: '🔥', n: 'Api', t: 'fire', lv: 1, d: 45 }, { ic: '❄️', n: 'Es', t: 'ice', lv: 2, d: 65 }, { ic: '⚡', n: 'Petir', t: 'bolt', lv: 3, d: 90 }];
  const BLOOD = true; /* false = ganti bercak darah dengan percikan kuning */
  const rnd = a => a[Math.floor(Math.random() * a.length)];
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Soal diambil dari materi Bab 3 (PP.QUIZ, PP.POOL_D, PP.SCENES_C), diacak, tidak berulang sampai semua habis */
  const USED = new Set(), LVN = { Mudah: 1, Sedang: 2, Sulit: 3 };
  function pool() {
    const P = [], add = (x, lv) => { if (x && x.q && Array.isArray(x.o) && x.o.length > 1 && x.a != null) P.push({ t: x.q, o: x.o, a: x.a, lv }); };
    (PP.QUIZ || []).forEach(x => add(x, LVN[x.lv] || 2));
    (PP.POOL_D || []).forEach(x => add(x, 2));
    (PP.SCENES_C || []).forEach(x => add({ q: x.story + ' ' + x.q, o: x.o, a: x.a }, 3));
    return P;
  }
  function soal(lv) {
    let P = pool(); if (!P.length) P = [{ t: 'Apa yang sebaiknya kita lakukan kepada teman yang berbeda dengan kita?', o: ['Menghargai dan tetap berteman', 'Mengejeknya', 'Menjauhinya', 'Memarahinya'], a: 0, lv }];
    let c = P.filter(x => !USED.has(x.t) && x.lv === lv); if (!c.length) c = P.filter(x => !USED.has(x.t));
    if (!c.length) { USED.clear(); c = P.filter(x => x.lv === lv); if (!c.length) c = P; }
    const it = rnd(c); USED.add(it.t);
    const idx = it.o.map((_, i) => i).sort(() => Math.random() - .5);
    return { t: it.t, o: idx.map(i => it.o[i]), ans: idx.indexOf(it.a) };
  }
  const css = document.createElement('style');
  css.textContent = `#duel{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;font-family:Nunito,sans-serif;color:#fff;background:#7fd6ff;overflow:hidden}
  #duel .ar{flex:1;position:relative;min-height:0;background:linear-gradient(#35b4ff,#9fe3ff 52%,#d8f6ff 62%)}
  #duel .sun{position:absolute;right:9%;top:7%;width:15vmin;height:15vmin;border-radius:50%;background:radial-gradient(#fff6b0,#ffd23f 60%,#ffd23f00 72%);animation:dPulse 4s ease-in-out infinite}
  #duel .cl{position:absolute;height:5vmin;width:18vmin;background:#fff;border-radius:5vmin;box-shadow:5vmin -2vmin 0 -1vmin #fff,-4vmin 1vmin 0 -1.5vmin #fff;opacity:.9;animation:dCloud 40s linear infinite}
  #duel .hl{position:absolute;left:-10%;right:-10%;bottom:34%;height:22%;background:radial-gradient(ellipse at 30% 100%,#5cc24a 60%,#0000 61%),radial-gradient(ellipse at 75% 100%,#3fae45 62%,#0000 63%)}
  #duel .gr{position:absolute;left:0;right:0;bottom:0;height:38%;background:linear-gradient(#0000 0,#0000 100%),url(assets/img/d3/t_grass_a.png) 0 0/90px;box-shadow:inset 0 14px 18px -8px #1d7a2a99}
  #duel .dc{position:absolute;bottom:30%;height:11vmin}#duel .u{position:absolute;bottom:14%;text-align:center}
  #duel .me:before{content:'';position:absolute;left:50%;bottom:-2%;width:130%;height:14%;transform:translateX(-50%);background:radial-gradient(#0006,#0000 70%)}
  #duel .u img{position:relative;display:block;margin:0 auto;height:min(30vh,210px);animation:dBob 1.6s ease-in-out infinite}#duel .me img{image-rendering:pixelated;height:min(27vh,190px)}
  #duel .me{left:9%}#duel .en{right:9%}#duel .hp{width:120px;height:13px;background:#0007;border:2px solid #fff;border-radius:8px;margin:0 auto 3px;overflow:hidden}#duel .hp i{display:block;height:100%;background:linear-gradient(#8bff8b,#27b34a);transition:width .4s}
  #duel .nm{font-weight:900;font-size:.85rem;text-shadow:0 2px 0 #000a}#duel .fx{position:absolute;font-size:3rem;transition:all .5s ease-in;pointer-events:none;z-index:5}
  #duel .hit{animation:dHit .35s}@keyframes dHit{30%{transform:translateX(-12px);filter:brightness(2.2)}60%{transform:translateX(9px)}}@keyframes dBob{50%{transform:translateY(-6px)}}@keyframes dPulse{50%{transform:scale(1.08)}}@keyframes dCloud{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}
  #duel .dock{background:#1b1238;border-top:4px solid #ffd23f;padding:6px 8px calc(8px + env(safe-area-inset-bottom));min-height:112px}
  #duel .msg{text-align:center;font-weight:800;min-height:1.5em;margin-bottom:5px;font-size:.95rem}
  #duel .row{display:flex;gap:7px;justify-content:center;flex-wrap:wrap}
  #duel button{font:inherit;font-weight:900;color:#fff;background:#3a7bd5;border:3px solid #fff;border-radius:12px;padding:7px 10px;min-width:70px}
  #duel .qt{max-width:640px;margin:0 auto 5px;text-align:center;font-weight:700;font-size:.95rem}#duel .tm{height:8px;max-width:640px;margin:0 auto 6px;background:#fff3;border-radius:6px;overflow:hidden}
  #duel .tm i{display:block;height:100%;width:100%;background:#ffd23f;transform-origin:left;animation:dTm 15s linear forwards}@keyframes dTm{to{transform:scaleX(0);background:#ff5a4d}}
  #duel .op button{background:#fff;color:#222;border-color:#ffd23f;min-width:80px;font-size:1.05rem}#duel .op{display:grid;grid-template-columns:repeat(2,1fr);gap:7px;max-width:640px;margin:0 auto}#duel .op button{font-size:.92rem;line-height:1.25;padding:8px 10px}#duel .dock{max-height:54vh;overflow:auto}`;
  document.head.appendChild(css);
  const c2 = document.createElement('style');
  c2.textContent = `#duel .u img{animation:dBr 2.2s ease-in-out infinite;transform-origin:50% 100%;max-width:38vw;object-fit:contain}
  #duel .u .ei{display:block;margin:0 auto;max-width:none;animation:none}#duel .fxc{position:absolute;inset:0;width:100%;height:100%;z-index:6;pointer-events:none}#duel .me:before{content:none}
  #duel .mv{position:relative}#duel .fig{position:relative;transform-origin:50% 100%}
  #duel .sh{position:absolute;left:50%;bottom:-5%;width:92%;height:13%;transform:translateX(-50%);background:radial-gradient(#000a,#0000 70%);pointer-events:none}
  @keyframes dBr{50%{transform:scaleY(1.03) scaleX(.995)}}
  #duel.hostile .ar{background:linear-gradient(#4a1838,#b8402e 46%,#ffae55 63%)}
  #duel.hostile .sun{background:radial-gradient(#fff0c0,#ff7a2f 58%,#ff7a2f00 72%)}
  #duel.hostile .cl{filter:brightness(.45) sepia(.6);opacity:.7}
  #duel.hostile .ar:after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 14vmin 3vmin #000b;pointer-events:none;z-index:6}
  #duel .ex{position:absolute;font-size:3.2rem;z-index:7;pointer-events:none;transform:translate(-50%,-50%);animation:dEx .6s ease-out forwards}#duel .ex.big{font-size:5.5rem}
  @keyframes dEx{0%{transform:translate(-50%,-50%) scale(.3) rotate(-30deg);opacity:1}60%{transform:translate(-50%,-60%) scale(1.5) rotate(15deg);opacity:1}100%{transform:translate(-50%,-90%) scale(1.8);opacity:0}}
  #duel .dn{position:absolute;z-index:8;font-weight:900;font-size:2rem;color:#ff4d4d;text-shadow:0 2px 0 #fff,0 0 8px #000;transform:translate(-50%,-50%);animation:dDn 1s ease-out forwards;pointer-events:none}
  @keyframes dDn{to{transform:translate(-50%,-190%);opacity:0}}
  #duel .fl{position:absolute;inset:0;z-index:7;background:#fff;opacity:0;animation:dFl .5s ease-out}@keyframes dFl{0%{opacity:.9}100%{opacity:0}}
  #duel .bn{position:absolute;left:0;right:0;top:20%;z-index:9;text-align:center;pointer-events:none;animation:dBn 1.7s ease-out forwards}
  #duel .bn b{display:block;font-size:clamp(1.6rem,7vw,3.4rem);font-weight:900;letter-spacing:.04em;color:#ffe066;-webkit-text-stroke:2px #5a0f0f;text-shadow:0 4px 0 #8a1c1c,0 0 22px #ff5a2f}
  #duel .bn small{display:block;margin-top:4px;font-size:clamp(.9rem,3vw,1.3rem);font-weight:800;text-shadow:0 2px 0 #000a}
  @keyframes dBn{0%{transform:scale(3);opacity:0}15%{transform:scale(1);opacity:1}80%{transform:scale(1.04);opacity:1}100%{transform:scale(1.2);opacity:0}}`;
  document.head.appendChild(c2);

  const c3 = document.createElement('style');
  c3.textContent = `#duel .cin{position:absolute;inset:0;z-index:20;overflow:hidden;background:#200a14}
  #duel .cb{position:absolute;inset:0;background:linear-gradient(#4a1838 0,#c4503a 42%,#ffb060 58%,#3f9a3f 58.4%,#1d5a28 100%)}
  #duel .cb:after{content:'';position:absolute;inset:-50%;background:repeating-conic-gradient(#fff0 0 5deg,#ffffff22 5deg 6.5deg);animation:dSpin 6s linear infinite}@keyframes dSpin{to{transform:rotate(360deg)}}
  #duel .cz{position:absolute;inset:0;transform-origin:50% 70%;animation:dZoom 3s ease-out forwards}@keyframes dZoom{from{transform:scale(1)}to{transform:scale(1.09)}}
  #duel .cp{position:absolute;left:2%;bottom:6%;height:64%;max-width:42%;object-fit:contain;image-rendering:pixelated;transform-origin:50% 100%}
  #duel .cc{position:absolute;inset:0;width:100%;height:100%}
  #duel .ch{position:absolute;left:3%;right:3%;top:11%;display:flex;justify-content:space-between;gap:16px;z-index:5;pointer-events:none}
  #duel .ch>div{width:42%;max-width:230px;font-weight:900;text-shadow:0 2px 0 #000a}#duel .ch>div:last-child{text-align:right}#duel .ch .hp{width:100%;margin:2px 0 0}
  #duel .cvg{position:absolute;inset:0;box-shadow:inset 0 0 14vmin 4vmin #000c;pointer-events:none;z-index:4}
  #duel .lb{position:absolute;left:0;right:0;height:9%;background:#000;z-index:6}#duel .lb.t{top:0}#duel .lb.b{bottom:0}
  #duel .cw{position:absolute;z-index:8;font-weight:900;font-size:clamp(2rem,9vw,4.2rem);color:#fff;-webkit-text-stroke:3px #b3121c;text-shadow:0 5px 0 #5a0a10;transform:translate(-50%,-50%);animation:dCw .65s ease-out forwards;pointer-events:none}
  @keyframes dCw{0%{scale:.2;opacity:0}20%{scale:1.3;opacity:1}100%{scale:1;opacity:0;translate:0 -34px}}
  #duel .bn.cel{animation-duration:2s}#duel .bn.cel b{color:#fff35c}`;
  document.head.appendChild(c3);

  const SZ = { rabbit: .4, deer: 1, wolf: .85, tiger: .85, lion: .95, trex: 1.5 };
  window.PPDuel = { ENEMY, start(o) {
    const E = ENEMY[o.kind]; if (!E || document.getElementById('duel')) return;
    const me = PP.me(); let hp = 100, eh = E[1], busy = true, tm = 0;
    const el = document.createElement('div'); el.id = 'duel'; if (!o.peaceful) el.classList.add('hostile'); el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Duel sihir');
    el.innerHTML = `<div class="ar"><i class="sun"></i><i class="cl" style="top:12%;animation-delay:-8s"></i><i class="cl" style="top:24%;animation-delay:-26s;transform:scale(.7)"></i><i class="hl"></i><div class="gr"></div>
      <img class="dc" style="left:3%" src="assets/img/d3/bush_1.png" alt=""><img class="dc" style="right:2%;height:8vmin" src="assets/img/d3/flower_1.png" alt=""><img class="dc" style="left:42%;bottom:24%;height:6vmin" src="assets/img/d3/flower_3.png" alt="">
      <div class="u me"><div class="nm">${PP.nm()}</div><div class="hp"><i id="dh1"></i></div><div class="mv"><i class="sh"></i><div class="fig"><img src="${PP.imgSrc(me.idle)}" alt=""></div></div></div>
      <div class="u en"><div class="nm">${E[0]}</div><div class="hp"><i id="dh2"></i></div><div class="mv"><i class="sh"></i><div class="fig"><canvas class="ei" id="ec"></canvas></div></div></div></div>
      <div class="dock"><div class="msg" id="dm"></div><div id="dp"></div></div>`;
    document.body.appendChild(el);
    const $ = s => el.querySelector(s), M = t => { $('#dm').textContent = t; };
    const bars = () => { $('#dh1').style.width = Math.max(0, hp) + '%'; $('#dh2').style.width = Math.max(0, eh / E[1] * 100) + '%'; };
    const shake = s => { const n = $(s); n.classList.remove('hit'); void n.offsetWidth; n.classList.add('hit'); };
    const end = win => { try { PPSfx.horrorStop(); } catch (x) { } $('#dp').innerHTML = ''; setTimeout(() => { clearTimeout(tm); el.remove(); o.done && o.done(win); }, 1500); };
    const friendly = !!o.peaceful;
    function menu() {
      if (friendly) { $('#dp').innerHTML = ''; return tanya({ ic: '🌿', n: 'Soal', lv: 2, d: 0 }); }
      busy = false; bars(); M('Pilih sihir, lalu jawab soalnya!');
      $('#dp').innerHTML = '<div class="row">' + SPELL.map((s, i) => `<button data-s="${i}">${s.ic} ${s.n}<br><small>${'★'.repeat(s.lv)} · ${s.d} dmg</small></button>`).join('') + '<button data-x="1" style="background:#a33">Kabur</button></div>';
    }
    const TAU = Math.PI * 2, wait = ms => new Promise(r => setTimeout(r, ms));
    const anim = (n, kf, op) => { try { return n.animate(kf, Object.assign({ easing: 'ease-out' }, op)).finished.catch(() => {}); } catch (e) { return wait((op && op.duration) || 300); } };
    const mid = n => { const r = n.getBoundingClientRect(); return r.left + r.width / 2; };
    const arenaShake = (k) => anim($('.ar'), [{ transform: 'translate(0,0)' }, { transform: `translate(${-8 * k}px,${3 * k}px)` }, { transform: `translate(${7 * k}px,${-3 * k}px)` }, { transform: `translate(${-4 * k}px,0)` }, { transform: 'translate(0,0)' }], { duration: 320 });
    function pop(side, txt, cls) {
      const ar = $('.ar'), a = ar.getBoundingClientRect(), t = $('.' + side + ' .fig').getBoundingClientRect(), d = document.createElement('div');
      d.className = cls; d.textContent = txt; d.style.left = (t.left + t.width / 2 - a.left) + 'px'; d.style.top = (t.top + t.height * .35 - a.top) + 'px'; ar.appendChild(d); setTimeout(() => d.remove(), 1100);
    }

    /* ---------- musuh: digambar langsung (PPAnimal), kaki menapak tanah ---------- */
    const ec = $('#ec'), eg = ec.getContext('2d'), SPc = PPAnimal.SPEC[E[2]], dpr = Math.min(2, window.devicePixelRatio || 1);
    const cssH = Math.min(innerHeight * .30, 210) * (SZ[o.kind] || .9), eu = cssH / (SPc.H + 12), cssW = SPc.W * eu;
    ec.style.width = cssW + 'px'; ec.style.height = cssH + 'px'; ec.width = Math.round(cssW * dpr); ec.height = Math.round(cssH * dpr);
    const st = { m: 'idle', p: 0, k: 0 }, SPD = { idle: .45, walk: 1.2, run: 2.2, attack: 0, hurt: 0 };
    let last = performance.now();
    (function loop(t) {
      if (!el.isConnected) return; const dt = Math.min(.05, (t - last) / 1000); last = t; st.p = (st.p + dt * (SPD[st.m] || 0)) % 1;
      eg.setTransform(1, 0, 0, 1, 0, 0); eg.clearRect(0, 0, ec.width, ec.height); eg.translate(ec.width / 2, ec.height - 7 * dpr); eg.scale(-eu * dpr, eu * dpr);
      PPAnimal.draw(eg, E[2], st); requestAnimationFrame(loop);
    })(last);
    const tween = (m, dur) => new Promise(r => { st.m = m; const t0 = performance.now(), f = () => { st.k = Math.min(1, (performance.now() - t0) / dur); if (st.k < 1 && el.isConnected) requestAnimationFrame(f); else r(); }; f(); });

    /* ---------- efek visual (kanvas di atas arena): bola api, serpihan es, petir, cakar ---------- */
    const fc = document.createElement('canvas'); fc.className = 'fxc'; $('.ar').appendChild(fc);
    const fg = fc.getContext('2d'); let FW = 1, FH = 1;
    const fsize = () => { const r = $('.ar').getBoundingClientRect(); FW = r.width; FH = r.height; fc.width = FW * dpr; fc.height = FH * dpr; };
    fsize(); window.addEventListener('resize', fsize);
    const FX = []; let fl = performance.now();
    (function floop(t) {
      if (!el.isConnected) { window.removeEventListener('resize', fsize); return; } const dt = Math.min(.05, (t - fl) / 1000); fl = t;
      fg.setTransform(dpr, 0, 0, dpr, 0, 0); fg.clearRect(0, 0, FW, FH);
      for (let i = FX.length - 1; i >= 0; i--) { fg.save(); const alive = FX[i](fg, dt); fg.restore(); if (!alive) FX.splice(i, 1); }
      requestAnimationFrame(floop);
    })(fl);
    const run = (dur, fn) => new Promise(res => { let t = 0; FX.push((g, dt) => { t += dt; const k = Math.min(1, t / dur); fn(g, k, dt); if (k >= 1) { res(); return false; } return true; }); });
    const at = (side, fx, fy) => { const a = $('.ar').getBoundingClientRect(), r = $('.' + side + ' .fig').getBoundingClientRect(); return [r.left + r.width * fx - a.left, r.top + r.height * fy - a.top]; };
    function burst(x, y, n, cols, sp, life, sz, grav) {
      const ps = []; for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = sp * (.3 + Math.random()); ps.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - sp * .15, l: life * (.6 + Math.random() * .6), a: 0, c: cols[i % cols.length], r: sz * (.5 + Math.random()) }); }
      FX.push((g, dt) => { let alive = 0; g.globalCompositeOperation = 'lighter'; for (const p of ps) { p.a += dt; if (p.a > p.l) continue; alive = 1; p.vy += grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; const q = 1 - p.a / p.l; g.globalAlpha = q; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, Math.max(.5, p.r * (.4 + q * .6)), 0, TAU); g.fill(); } return !!alive; });
    }
    const ring = (x, y, R, col, dur) => run(dur, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = col; g.lineWidth = 7 * (1 - k) + 1; g.beginPath(); g.arc(x, y, R * (.15 + k * .85), 0, TAU); g.stroke(); });
    const glow = (x, y, R, col, dur) => run(dur, (g, k) => { const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, col); gr.addColorStop(1, '#0000'); g.globalAlpha = 1 - k; g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2); });
    const screen = (col, a, dur) => run(dur, (g, k) => { g.globalAlpha = a * (1 - k); g.fillStyle = col; g.fillRect(0, 0, FW, FH); });
    const circle = (x, y, col, dur) => run(dur, (g, k) => { g.globalAlpha = Math.sin(k * Math.PI) * .9; g.strokeStyle = col; g.lineWidth = 3; g.shadowColor = col; g.shadowBlur = 14;
      for (const R of [46, 32]) { g.beginPath(); g.ellipse(x, y, R, R * .3, 0, 0, TAU); g.stroke(); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + k * 5; g.beginPath(); g.moveTo(x + Math.cos(a) * 32, y + Math.sin(a) * 9.6); g.lineTo(x + Math.cos(a) * 46, y + Math.sin(a) * 13.8); g.stroke(); } });
    const bez = (A, C, B, k) => [(1 - k) * (1 - k) * A[0] + 2 * k * (1 - k) * C[0] + k * k * B[0], (1 - k) * (1 - k) * A[1] + 2 * k * (1 - k) * C[1] + k * k * B[1]];

    function fireball(A, B, miss) {
      const C = [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - 70], dur = .5;
      return run(dur + .02, (g, k) => { const p = bez(A, C, B, Math.min(1, k)), rr = 16 + 3 * Math.sin(k * 40);
        if (miss && k > .85) return; burst(p[0], p[1], 3, ['#ffd23f', '#ff8a1a', '#ff3b1a', '#5a2a1a'], 70, .5, 7, -60);
        g.globalCompositeOperation = 'lighter'; const gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr * 2); gr.addColorStop(0, '#fff'); gr.addColorStop(.3, '#ffe27a'); gr.addColorStop(.6, '#ff7a1a'); gr.addColorStop(1, '#ff3b1a00'); g.fillStyle = gr; g.beginPath(); g.arc(p[0], p[1], rr * 2, 0, TAU); g.fill(); });
    }
    async function shards(A, B, miss) {
      const jobs = [0, 1, 2].map(async i => { await wait(i * 90); const off = (i - 1) * 24, S = [A[0], A[1] + off * .3], T = [B[0] + (miss ? 120 : 0), B[1] + off * .9];
        await run(.38, (g, k) => { const x = S[0] + (T[0] - S[0]) * k, y = S[1] + (T[1] - S[1]) * k - Math.sin(k * Math.PI) * 18, a = Math.atan2(T[1] - S[1], T[0] - S[0]);
          if (k < .98) burst(x, y, 1, ['#d8f8ff', '#7fd8ff'], 20, .35, 3, 0);
          g.translate(x, y); g.rotate(a); g.shadowColor = '#7fe1ff'; g.shadowBlur = 14; const gr = g.createLinearGradient(-16, 0, 20, 0); gr.addColorStop(0, '#5ec8ff'); gr.addColorStop(1, '#ffffff'); g.fillStyle = gr;
          g.beginPath(); g.moveTo(22, 0); g.lineTo(0, -7); g.lineTo(-18, 0); g.lineTo(0, 7); g.closePath(); g.fill(); });
        if (!miss) burst(T[0], T[1], 14, ['#ffffff', '#9be7ff', '#5ec8ff'], 160, .6, 4, 260); });
      await Promise.all(jobs);
    }
    function boltLine(x, y0, y1) { const pts = [[x + (Math.random() * 30 - 15), y0]], n = 9; for (let i = 1; i < n; i++) pts.push([x + (Math.random() * 44 - 22), y0 + (y1 - y0) * i / n]); pts.push([x, y1]); return pts; }
    async function lightning(B, miss) {
      const tx = B[0] + (miss ? 110 : 0), ty = B[1] + 40; screen('#0a0a30', .5, .5);
      for (let i = 0; i < 4; i++) { const main = boltLine(tx, -10, ty), br = [main[3], [main[3][0] + 60, main[3][1] + 50], [main[3][0] + 90, main[3][1] + 90]], br2 = [main[5], [main[5][0] - 50, main[5][1] + 40], [main[5][0] - 70, main[5][1] + 90]];
        await run(.07, (g) => { g.globalCompositeOperation = 'lighter'; g.lineJoin = 'round'; g.lineCap = 'round'; for (const [pts, w] of [[main, 1], [br, .5], [br2, .5]]) { g.beginPath(); pts.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
            g.strokeStyle = '#8fc8ffaa'; g.lineWidth = 16 * w; g.shadowColor = '#69b7ff'; g.shadowBlur = 24; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 4.5 * w; g.shadowBlur = 8; g.stroke(); } });
        if (i === 0) { screen('#ffffff', .85, .22); burst(tx, ty, 26, ['#fff6a0', '#ffffff', '#8fc8ff'], 260, .55, 3.5, 300); ring(tx, ty + 6, 70, '#fff6a0', .45); } }
    }
    function claws(P0) {
      const [x, y] = P0; for (let i = 0; i < 3; i++) setTimeout(() => run(.38, (g, k) => { const q = Math.min(1, k * 2.4), x0 = x - 34 + i * 20, y0 = y - 52, x1 = x0 + 46 * q, y1 = y0 + 96 * q;
        g.globalAlpha = k > .6 ? (1 - k) / .4 : 1; g.lineCap = 'round'; g.shadowColor = '#ff2a2a'; g.shadowBlur = 16; g.strokeStyle = '#ff5a4a'; g.lineWidth = 11 * (1 - k * .5); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
        g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }), i * 60);
      burst(x, y, 16, ['#fff', '#ff6a5a', '#ffb0a0'], 190, .5, 3.5, 320);
    }

    const TINT = { fire: 'brightness(1.9) sepia(1) saturate(4) hue-rotate(-25deg)', ice: 'brightness(1.5) saturate(.5) hue-rotate(165deg)', bolt: 'brightness(3) contrast(.7)' };
    const hurtEnemy = (kind) => {
      const FT = $('.en .fig'), dir = 1;
      anim(FT, [{ transform: 'translateX(0) rotate(0)', filter: 'none' }, { transform: `translateX(${dir * 34}px) rotate(${dir * 6}deg)`, filter: TINT[kind], offset: .28 }, { transform: `translateX(${dir * 12}px)`, filter: TINT[kind], offset: .6 }, { transform: 'translateX(0) rotate(0)', filter: 'none' }], { duration: 640 });
      tween('hurt', 560).then(() => { if (st.m === 'hurt') { st.m = 'idle'; st.k = 0; } });
    };
    /* pemain menyihir: mengangkat tangan, lingkaran sihir menyala, sihir melesat ke musuh */
    async function cast(s, onHit, miss) {
      const FA = $('.me .fig'), MV = $('.me .mv'), T = s.t;
      const feet = at('me', .5, 1), A = at('me', .86, .42), B = at('en', .5, .5);
      circle(feet[0], feet[1] - 4, T === 'fire' ? '#ff9a3a' : T === 'ice' ? '#7fe1ff' : '#ffe86a', .9);
      PPSfx.cast(T);
      anim(FA, [{ transform: 'rotate(0) translateX(0)' }, { transform: 'rotate(-8deg) translateX(-12px)', offset: .45 }, { transform: 'rotate(7deg) translateX(20px)', offset: .62 }, { transform: 'rotate(0) translateX(0)' }], { duration: 900, easing: 'ease-in-out' });
      anim(MV, [{ transform: 'translateX(0)' }, { transform: 'translateX(26px)', offset: .6 }, { transform: 'translateX(0)' }], { duration: 900, easing: 'ease-in-out' });
      /* pengisian energi di tangan */
      const ch = run(.5, (g, k) => { const a2 = at('me', .86, .42); g.globalCompositeOperation = 'lighter'; const col = T === 'fire' ? ['#fff', '#ffb43a', '#ff3b1a00'] : T === 'ice' ? ['#fff', '#7fe1ff', '#2a9cff00'] : ['#fff', '#fff27a', '#ffd02a00'];
        const gr = g.createRadialGradient(a2[0], a2[1], 0, a2[0], a2[1], 8 + 22 * k); gr.addColorStop(0, col[0]); gr.addColorStop(.45, col[1]); gr.addColorStop(1, col[2]); g.fillStyle = gr; g.beginPath(); g.arc(a2[0], a2[1], 8 + 22 * k, 0, TAU); g.fill();
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + k * 9, rr = 44 * (1 - k) + 6; g.fillStyle = col[1]; g.beginPath(); g.arc(a2[0] + Math.cos(a) * rr, a2[1] + Math.sin(a) * rr, 2.5, 0, TAU); g.fill(); } });
      await ch;
      if (T === 'fire') { await fireball(A, B, miss); }
      else if (T === 'ice') { await shards(A, B, miss); }
      else { await lightning(B, miss); }
      if (miss) {
        const T0 = at('en', .5, .9); burst(B[0] + 110, T0[1], 12, ['#ccc', '#999', '#fff'], 120, .7, 5, -30); PPSfx.swoosh();
        anim($('.en .mv'), [{ transform: 'translateX(0)' }, { transform: 'translateX(60px)', offset: .35 }, { transform: 'translateX(0)' }], { duration: 560 });
        anim($('.en .fig'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-34px)', offset: .35 }, { transform: 'translateY(0)' }], { duration: 560 });
        await wait(520); return;
      }
      glow(B[0], B[1], 150, T === 'fire' ? '#ffb43a' : T === 'ice' ? '#9be7ff' : '#fff6a0', .5);
      if (T === 'fire') { burst(B[0], B[1], 46, ['#ffd23f', '#ff8a1a', '#ff3b1a', '#ffffff'], 300, .8, 6, 220); ring(B[0], B[1], 95, '#ffb43a', .5); }
      else if (T === 'ice') { ring(B[0], B[1], 90, '#aef0ff', .5); burst(B[0], B[1], 22, ['#ffffff', '#9be7ff'], 220, .7, 5, 280); }
      PPSfx.hit(T); setTimeout(() => PPSfx.hurt(o.kind), 70); onHit && onHit(); arenaShake(1.3); hurtEnemy(T);
      await wait(650);
    }
    /* ---------- selebrasi 2 detik saat jawaban benar ---------- */
    async function celebrate() {
      const ar = $('.ar'), bn = document.createElement('div'); bn.className = 'bn cel';
      bn.innerHTML = '<b>🎉 BENAR! 🎉</b><small>Hebat, ' + esc(PP.nm()) + '!</small>'; ar.appendChild(bn); setTimeout(() => bn.remove(), 2000);
      try { PPSfx.cheer(); } catch (x) { }
      const cols = ['#ff4d6d', '#ffd23f', '#3ad07a', '#4dabff', '#c77dff', '#fff'], cf = [];
      for (let i = 0; i < 110; i++) cf.push({ x: Math.random() * FW, y: -20 - Math.random() * FH * .6, vx: (Math.random() - .5) * 70, vy: 130 + Math.random() * 200, r: Math.random() * TAU, vr: (Math.random() - .5) * 12, c: rnd(cols), w: 6 + Math.random() * 6, h: 10 + Math.random() * 8 });
      run(2, (g, k, dt) => { g.globalAlpha = k > .85 ? (1 - k) / .15 : 1; for (const p of cf) { p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); } });
      const a = at('me', .5, .5), b = at('me', .5, .2); burst(a[0], a[1], 28, ['#ffd23f', '#ffffff', '#ff8ad1'], 260, .9, 4, 240); ring(b[0], b[1], 90, '#ffe066', .7);
      anim($('.me .fig'), [{ transform: 'translateY(0)' }, { transform: 'translateY(-42px)', offset: .4 }, { transform: 'translateY(0)' }], { duration: 500, iterations: 4 });
      await wait(2000);
    }
    const chunk = tot => { const a = Math.round(tot * .25), b = Math.round(tot * .3); return i => i === 0 ? a : i === 1 ? b : tot - a - b; };
    /* ---------- sinematik 3 detik: close-up pukulan (who='me': pemain memukul hewan, who='en': hewan menyerang pemain) ---------- */
    async function cinematic(who, kind, onHit) {
      const ar = $('.ar'), cn = document.createElement('div'); cn.className = 'cin';
      cn.innerHTML = '<div class="cb"></div><div class="cz"><img class="cp" alt="" src="' + PP.imgSrc(me.idle) + '"><canvas class="cc"></canvas></div><div class="ch"><div><span>' + esc(PP.nm()) + '</span><div class="hp"><i class="a1"></i></div></div><div><span>' + esc(E[0]) + '</span><div class="hp"><i class="a2"></i></div></div></div><div class="cvg"></div><i class="lb t"></i><i class="lb b"></i>';
      ar.appendChild(cn);
      const cz = cn.querySelector('.cz'), cp = cn.querySelector('.cp'), cc = cn.querySelector('.cc'), g = cc.getContext('2d'), a1 = cn.querySelector('.a1'), a2 = cn.querySelector('.a2');
      try { await cp.decode(); } catch (x) { }
      const W = cn.clientWidth || 600, H = cn.clientHeight || 340; cc.width = W * dpr; cc.height = H * dpr;
      const px = cp.offsetLeft, py = cp.offsetTop, pw = cp.offsetWidth, ph = cp.offsetHeight;
      const ex = W * .74, ey = H * .93, hT = H * .62 * Math.min(1, .7 + (SZ[o.kind] || .9) * .3); let eu = hT / (SPc.H + 12); if (SPc.W * eu > W * .46) eu = W * .46 / SPc.W;
      const est = { m: 'idle', p: 0, k: 0 }, HITS = [900, 1700, 2450], KF = [1, 1.2, 1.8];
      const splats = [], parts = [], rings = [], slashes = [], dirx = who === 'me' ? 1 : -1;
      const C = BLOOD ? { main: '#b3121c', dark: '#6e0810', hi: '#ff6a6a' } : { main: '#ffd23f', dark: '#ff9a1a', hi: '#ffffff' };
      const KC = { fire: '#ff9a3a', ice: '#7fe1ff', bolt: '#ffe86a' }[kind] || '#ffffff';
      const WORDS = who === 'me' ? ['BUK!', 'DUAK!', 'HANTAM!'] : ['GRAAA!', 'CRAKK!', 'BRAK!'];
      let shake = 0, hi = 0, lastHit = -9999, fo = false;
      const pul = (t, th) => t < th - 260 ? 0 : t < th ? Math.pow((t - th + 260) / 260, 2) : t < th + 380 ? 1 - (t - th) / 380 : 0;
      const rec = (t, th) => t >= th && t < th + 420 ? Math.sin((t - th) / 420 * Math.PI) : 0;
      function addSplat(x, y, own, k) {
        const R = H * .045 * k, bl = [{ dx: 0, dy: 0, r: R }], dr = [];
        for (let i = 0; i < 11; i++) { const a = Math.random() * TAU, d = R * (1 + Math.random() * 2.3); bl.push({ dx: Math.cos(a) * d, dy: Math.sin(a) * d, r: R * (.12 + Math.random() * .34) }); }
        for (let i = 0; i < 3; i++) dr.push({ dx: (Math.random() - .5) * R * 1.8, len: R * (1 + Math.random() * 2.6), w: R * (.14 + Math.random() * .1) });
        splats.push({ x, y, own, t: 0, bl, dr });
        for (let i = 0, n = Math.round(24 * k); i < n; i++) parts.push({ x, y, vx: dirx * (60 + Math.random() * 460) + (Math.random() - .5) * 140, vy: -Math.random() * 380, l: .55 + Math.random() * .5, a: 0, r: 2 + Math.random() * 4 * k });
      }
      function impact(i) {
        const big = i === 2, tg = who === 'me' ? { x: ex - eu * SPc.W * .2, y: ey - eu * SPc.H * .55, own: 'en' } : { x: px + pw * .55, y: py + ph * .4, own: 'me' };
        addSplat(tg.x, tg.y, tg.own, big ? 1.5 : 1); rings.push({ x: tg.x, y: tg.y, t: 0, c: who === 'me' ? KC : '#ffffff', R: big ? 150 : 95 });
        if (who === 'en') slashes.push({ x: tg.x, y: tg.y, t: 0 });
        lastHit = performance.now() - t0; shake = big ? 18 : 10;
        try { PPSfx.smash(big); setTimeout(() => PPSfx.splat(), 60); if (who === 'me') { setTimeout(() => PPSfx.hurt(o.kind), 70); if (big) PPSfx.hit(kind); } else { PPSfx.claw(); setTimeout(() => PPSfx.hurt('me'), 80); if (o.kind === 'trex' || o.kind === 'lion') PPSfx.thud(); } } catch (x) { }
        const v = onHit ? onHit(i) : 0;
        const w = document.createElement('div'); w.className = 'cw'; w.textContent = WORDS[i]; w.style.left = tg.x + 'px'; w.style.top = (tg.y - H * .16) + 'px'; w.style.rotate = (Math.random() * 16 - 8) + 'deg'; cz.appendChild(w); setTimeout(() => w.remove(), 700);
        if (v) { const d = document.createElement('div'); d.className = 'dn'; d.textContent = '−' + v; d.style.left = tg.x + 'px'; d.style.top = tg.y + 'px'; cz.appendChild(d); setTimeout(() => d.remove(), 1000); }
      }
      anim(cn, [{ opacity: 0 }, { opacity: 1 }], { duration: 150 });
      try { PPSfx.swoosh(); } catch (x) { }
      const t0 = performance.now(); let last = t0, sw = 0;
      await new Promise(res => {
        const frame = now => {
          if (!el.isConnected) return res(); const t = now - t0, dt = Math.min(.05, (now - last) / 1000); last = now;
          while (hi < 3 && t >= HITS[hi]) impact(hi++);
          if (sw < 3 && t >= HITS[sw] - 260) { try { PPSfx.swoosh(); } catch (x) { } sw++; }
          let A = 0, R = 0; HITS.forEach((th, i) => { A = Math.max(A, pul(t, th) * (i === 2 ? 1.25 : 1)); R = Math.max(R, rec(t, th) * KF[i]); });
          shake *= Math.pow(.002, dt); cn.style.transform = shake > .4 ? 'translate(' + ((Math.random() - .5) * shake) + 'px,' + ((Math.random() - .5) * shake) + 'px) scale(1.03)' : '';
          const br = Math.sin(t / 260) * 3;
          if (who === 'me') { cp.style.transform = 'translate(' + (A * W * .2) + 'px,' + br + 'px) rotate(' + (A * 7) + 'deg)'; cp.style.filter = ''; }
          else { cp.style.transform = 'translate(' + (-R * W * .05) + 'px,' + br + 'px) rotate(' + (-R * 5) + 'deg)'; cp.style.filter = R > .08 ? 'sepia(1) saturate(5) hue-rotate(-30deg) brightness(' + (1 + R * .6) + ')' : ''; }
          const offx = who === 'me' ? R * W * .06 : -A * W * .22, offy = who === 'en' ? -Math.sin(Math.min(1, A) * Math.PI) * H * .03 : 0;
          if (who === 'en') { est.m = 'attack'; est.k = Math.min(1, A); } else if (R > .02 && t - lastHit < 450) { est.m = 'hurt'; est.k = Math.min(1, (t - lastHit) / 450); } else { est.m = 'idle'; est.p = (est.p + dt * .45) % 1; }
          g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
          g.save(); g.fillStyle = '#0006'; g.beginPath(); g.ellipse(ex + offx, ey, SPc.W * eu * .4, H * .02, 0, 0, TAU); g.fill();
          g.translate(ex + offx, ey + offy); g.scale(-eu, eu); if (who === 'me' && R > .08) g.filter = 'brightness(' + (1 + R) + ') sepia(.6) saturate(3) hue-rotate(-25deg)'; PPAnimal.draw(g, E[2], est); g.restore();
          const po = { en: offx, me: who === 'en' ? -R * W * .05 : A * W * .2 };
          for (const s of splats) { s.t += dt; const gk = Math.min(1, s.t / .12), ox = po[s.own] || 0;
            g.fillStyle = C.dark; for (const b of s.bl) { g.beginPath(); g.arc(s.x + ox + b.dx * gk, s.y + b.dy * gk, b.r * (.4 + .6 * gk) * 1.18, 0, TAU); g.fill(); }
            g.fillStyle = C.main; for (const b of s.bl) { g.beginPath(); g.arc(s.x + ox + b.dx * gk, s.y + b.dy * gk, b.r * (.4 + .6 * gk), 0, TAU); g.fill(); }
            g.strokeStyle = C.main; g.lineCap = 'round'; for (const d of s.dr) { g.lineWidth = d.w * 2; g.beginPath(); g.moveTo(s.x + ox + d.dx, s.y); g.lineTo(s.x + ox + d.dx, s.y + d.len * Math.min(1, s.t / 1.1)); g.stroke(); }
            g.fillStyle = C.hi; g.globalAlpha = .55; g.beginPath(); g.arc(s.x + ox - s.bl[0].r * .3, s.y - s.bl[0].r * .3, s.bl[0].r * .28 * gk, 0, TAU); g.fill(); g.globalAlpha = 1; }
          for (const p of parts) { p.a += dt; if (p.a > p.l) continue; p.vy += 1100 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = 1 - p.a / p.l; g.fillStyle = C.main; g.beginPath(); g.arc(p.x, p.y, p.r, 0, TAU); g.fill(); } g.globalAlpha = 1;
          for (const r of rings) { r.t += dt; const k = Math.min(1, r.t / .4); if (k >= 1) continue; g.globalAlpha = 1 - k; g.strokeStyle = r.c; g.lineWidth = 9 * (1 - k) + 1; g.shadowColor = r.c; g.shadowBlur = 16; g.beginPath(); g.arc(r.x, r.y, r.R * (.2 + k * .8), 0, TAU); g.stroke(); g.shadowBlur = 0;
            if (k < .25) { const gr = g.createRadialGradient(r.x, r.y, 0, r.x, r.y, r.R * .7); gr.addColorStop(0, r.c); gr.addColorStop(1, '#0000'); g.globalAlpha = (1 - k / .25) * .8; g.fillStyle = gr; g.fillRect(r.x - r.R, r.y - r.R, r.R * 2, r.R * 2); } } g.globalAlpha = 1;
          for (const s of slashes) { s.t += dt; const k = Math.min(1, s.t / .3); if (k >= 1) continue; g.globalAlpha = k > .6 ? (1 - k) / .4 : 1; g.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = Math.min(1, k * 2.5), x0 = s.x - 48 + i * 26, y0 = s.y - 70, x1 = x0 + 60 * q, y1 = y0 + 140 * q; g.strokeStyle = '#ff3a3a'; g.lineWidth = 12 * (1 - k * .5); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); } } g.globalAlpha = 1;
          a1.style.width = Math.max(0, hp) + '%'; a2.style.width = Math.max(0, eh / E[1] * 100) + '%';
          if (t >= 2850 && !fo) { fo = true; anim(cn, [{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: 'forwards' }); }
          if (t >= 3000) return res(); requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
      cn.remove(); bars();
    }
    /* musuh menyerang: berlari menerjang pemain, rahang terbuka, cakar menebas */
    async function enemyAttack(onHit) {
      const A = $('.en .mv'), FA = $('.en .fig'), T = $('.me .mv'), dx = (mid(T) - mid(A)) * .86;
      st.m = 'idle'; await anim(A, [{ transform: 'translateX(0)' }, { transform: 'translateX(22px)' }], { duration: 220, fill: 'forwards' });
      PPSfx.swoosh(); st.m = 'run'; anim(FA, [{ transform: 'translateY(0)' }, { transform: 'translateY(-22px)', offset: .6 }, { transform: 'translateY(0)' }], { duration: 440 });
      await anim(A, [{ transform: 'translateX(22px)' }, { transform: `translateX(${dx}px)` }], { duration: 400, easing: 'cubic-bezier(.45,0,.9,.6)', fill: 'forwards' });
      st.m = 'idle'; await wait(120);
      await cinematic('en', null, onHit);
      st.m = 'run'; st.k = 0;
      await anim(A, [{ transform: `translateX(${dx}px)` }, { transform: 'translateX(0)' }], { duration: 420, easing: 'ease-in-out', fill: 'forwards' });
      A.getAnimations().forEach(x => x.cancel()); st.m = 'idle';
    }
    const fall = side => { const F = $('.' + side + ' .fig'); if (side === 'en') { st.m = 'hurt'; st.k = 1; } return anim(F, [{ transform: 'rotate(0) translateY(0)', opacity: 1 }, { transform: `rotate(${side === 'en' ? 84 : -84}deg) translateY(14px)`, opacity: 0 }], { duration: 1000, fill: 'forwards' }); };
    async function enemyTurn() {
      await wait(450); const d = 8 + Math.floor(Math.random() * 7), ch = chunk(d);
      await enemyAttack(i => { const v = ch(i); hp -= v; M(E[0] + ' menyerang!'); bars(); return v; });
      M(E[0] + ' menyerang! −' + d + ' nyawamu');
      if (hp <= 0) { M('Kamu kalah… belajar lagi, lalu coba lagi!'); await fall('me'); return end(false); } await wait(350); menu();
    }
    async function result(ok, s) {
      clearTimeout(tm); $('#dp').innerHTML = '';
      try { window.PPEvl && PPEvl.jawab(ok); } catch (x) { }
      if (ok) await celebrate();
      if (friendly) { M(ok ? 'Benar! ' + E[0] + ' jadi temanmu 🌿 +' + (o.reward || 5) + ' koin' : 'Belum tepat. Coba lagi nanti ya.'); return end(ok); }
      if (!ok) { M('Jawaban salah — sihirmu meleset! 💨'); await cast(s, null, true); return enemyTurn(); }
      M('Benar! ' + s.ic + ' ' + s.n + ' menghantam ' + E[0] + '!');
      const ch = chunk(s.d);
      await cinematic('me', s.t, i => { const v = ch(i); eh -= v; bars(); return v; });
      M(s.n + ' mengenai ' + E[0] + '! −' + s.d); hurtEnemy(s.t); bars();
      if (eh <= 0) { M('Kamu menang! +' + (o.reward || 10) + ' koin 🎉'); PPSfx.hurt(o.kind); await fall('en'); return end(true); }
      await wait(450); enemyTurn();
    }
    async function intro() {
      const ar = $('.ar'), me = $('.me .mv'), en = $('.en .mv');
      st.m = 'run';
      if (friendly) { await Promise.all([anim(me, [{ transform: 'translateX(-60vw)' }, { transform: 'translateX(0)' }], { duration: 600 }), anim(en, [{ transform: 'translateX(60vw)' }, { transform: 'translateX(0)' }], { duration: 600 })]); st.m = 'idle'; return; }
      const fl = document.createElement('div'); fl.className = 'fl'; ar.appendChild(fl); setTimeout(() => fl.remove(), 600);
      const bn = document.createElement('div'); bn.className = 'bn'; bn.innerHTML = '<b>⚔️ PERTARUNGAN! ⚔️</b><small>' + E[0] + ' menghadang jalanmu</small>'; ar.appendChild(bn); setTimeout(() => bn.remove(), 1700);
      await Promise.all([anim(me, [{ transform: 'translateX(-70vw)' }, { transform: 'translateX(0)' }], { duration: 750, easing: 'cubic-bezier(.2,.9,.25,1)' }), anim(en, [{ transform: 'translateX(70vw)' }, { transform: 'translateX(0)' }], { duration: 750, easing: 'cubic-bezier(.2,.9,.25,1)' })]);
      st.m = 'attack'; st.k = 0; tween('attack', 700).then(() => { st.m = 'idle'; });
      try { PPSfx.horrorStart(); } catch (x) { } PPSfx.roar(o.kind); arenaShake(1.6); await wait(1100);
    }
    function tanya(s) {
      busy = true; const q = soal(s.lv); if (window.__PPTEST) window.__PPTEST.ans = q.ans;
      $('#dp').innerHTML = `<div class="qt">${esc(q.t)}</div><div class="op">${q.o.map((v, i) => `<button data-a="${i}">${esc(v)}</button>`).join('')}</div>`;
      M(s.ic + ' ' + s.n + ': jawab dengan benar agar mengenai!');
      $('#dp').onclick = e => { const b = e.target.closest('[data-a]'); if (!b || busy !== true) return; busy = 'x'; $('#dp').onclick = null; result(+b.dataset.a === q.ans, s); };
    }
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || busy) return;
      if (b.dataset.s != null) tanya(SPELL[b.dataset.s]); else if (b.dataset.x) { clearTimeout(tm); try { PPSfx.horrorStop(); } catch (x) { } el.remove(); o.done && o.done(null); } });
    if (friendly) el.querySelectorAll('.hp').forEach(h => h.style.display = 'none');
    M(friendly ? E[0] + ' ini jinak. Jawab soal untuk berteman!' : 'Seekor ' + E[0] + ' liar menyerang!'); bars(); intro().then(menu);
  } };
})();
