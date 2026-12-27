/* =========================================================
   EKSPLORASI SAHABAT (Pendidikan Pancasila SD Kelas II · Bab 3 "Aku dan Teman-Temanku")
   Menggantikan isi lama "Eksplorasi Pythagoras" (Edukasi). Tata letak, kelas CSS, ubin tab, warna,
   papan status, dan animasi WOW tetap sama; hanya materinya yang diganti:
     1. Ciri Teman      (Eksplor)  - atur ciri fisik, lihat bahwa berbeda tetap berteman
     2. Pasangkan Hobi  (Puzzle)   - seret hobi ke tempat yang tepat / pasangkan alat hobi
     3. Puzzle Simbol   (Puzzle)   - pasangkan agama dengan tempat ibadah, hari raya, kitab suci
     4. Cari Sikap Baik (Game)     - bangun jembatan persahabatan dengan sikap yang tepat
     5. Latihan         (Soal)     - soal bertingkat dengan petunjuk dan pembahasan
     6. Jalur Belajar   (6 pos)    - rute 6 pos Peta Petualangan
   Lagu, pantun, dan puisi dari buku tidak disalin.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || !PP.screens) return;
  const S = PP.PPStore || window.PPStore;
  const NS = 'http://www.w3.org/2000/svg';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const sfx = n => { try { window.PPAudio && PPAudio.sfx && PPAudio.sfx(n); } catch (e) { } };
  const done = (key, xp) => { try { S.data.explored = (S.data.explored || 0) + 1; S.data['pz_' + key] = true; S.save(); S.award('explorer'); S.addXP(xp || 15); } catch (e) { } };
  const isDone = k => !!(S && S.data && S.data['pz_' + k]);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* ---------------------------------------------------------
     Anak kartun (SVG) untuk aktivitas 1 dan 4
     --------------------------------------------------------- */
  const SKIN = ['#ffe3c8', '#f6cf9c', '#d9a066', '#b9763f', '#7a4a2a'];
  const SKINN = ['Putih', 'Kuning langsat', 'Sawo matang', 'Cokelat', 'Gelap'];
  const HAIRN = ['Lurus', 'Ikal', 'Keriting', 'Bergelombang'];
  const BODYN = ['Kecil', 'Sedang', 'Tinggi'];
  const PRESET = [
    { n: 'Ujang', k: 2, h: 0, b: 1, sh: '#3a8fe0', hc: '#2b1b10' },
    { n: 'Bela', k: 0, h: 3, b: 1, sh: '#e0525e', hc: '#4a2c17' },
    { n: 'Mario', k: 3, h: 2, b: 2, sh: '#2fa24a', hc: '#1d130c' },
    { n: 'Marta', k: 1, h: 1, b: 0, sh: '#e08a10', hc: '#2b1b10' },
    { n: 'Rizal', k: 2, h: 1, b: 1, sh: '#8a5ad8', hc: '#2b1b10' }
  ];
  const OUT = '#3b2412';
  function kid(o) {
    const x = o.x, y = o.y, sk = SKIN[o.k], hc = o.hc || '#2b1b10', lh = 14, th = [15, 18, 22][o.b], hr = 15, ty = y - lh - th, cy = ty - hr + 3;
    let s = `<g class="es-kid${o.cls ? ' ' + o.cls : ''}">`;
    s += `<ellipse cx="${x}" cy="${y + 1}" rx="20" ry="4" fill="rgba(0,0,0,.18)"/>`;
    s += `<rect x="${x - 10}" y="${y - lh}" width="8" height="${lh}" rx="2" fill="#3b4a8f" stroke="${OUT}" stroke-width="2"/><rect x="${x + 2}" y="${y - lh}" width="8" height="${lh}" rx="2" fill="#3b4a8f" stroke="${OUT}" stroke-width="2"/>`;
    s += `<rect x="${x - 12}" y="${y - 3}" width="11" height="5" rx="2.4" fill="#fff" stroke="${OUT}" stroke-width="2"/><rect x="${x + 1}" y="${y - 3}" width="11" height="5" rx="2.4" fill="#fff" stroke="${OUT}" stroke-width="2"/>`;
    const sy = ty + 5, hy = ty + th * .55 + 2;
    const arm = (dir, hold) => { const sx = x + dir * 13, ex = hold ? x + dir * 29 : x + dir * 18, ey = hold ? hy - 2 : ty + th - 2; return `<path d="M${sx} ${sy} L${ex} ${ey}" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/><path d="M${sx} ${sy} L${ex} ${ey}" stroke="${o.sh}" stroke-width="4.6" stroke-linecap="round"/><circle cx="${ex}" cy="${ey}" r="3.6" fill="${sk}" stroke="${OUT}" stroke-width="2"/>`; };
    s += arm(-1, o.hl) + arm(1, o.hr);
    s += `<rect x="${x - 14}" y="${ty}" width="28" height="${th}" rx="7" fill="${o.sh}" stroke="${OUT}" stroke-width="2.6"/><rect x="${x - 10}" y="${ty + 3}" width="20" height="3" rx="1.5" fill="rgba(255,255,255,.35)"/>`;
    s += `<circle cx="${x}" cy="${cy}" r="${hr}" fill="${sk}" stroke="${OUT}" stroke-width="2.6"/>`;
    const hairBack = o.h === 3 ? `<path d="M${x - hr - 2} ${cy + 14} Q${x - hr - 7} ${cy + 4} ${x - hr - 1} ${cy - 3} L${x - hr + 3} ${cy + 2} Q${x - hr - 1} ${cy + 8} ${x - hr + 2} ${cy + 13} Z M${x + hr + 2} ${cy + 14} Q${x + hr + 7} ${cy + 4} ${x + hr + 1} ${cy - 3} L${x + hr - 3} ${cy + 2} Q${x + hr + 1} ${cy + 8} ${x + hr - 2} ${cy + 13} Z" fill="${hc}" stroke="${OUT}" stroke-width="2"/>` : '';
    s += hairBack;
    if (o.h === 2) {
      for (let k = 0; k < 9; k++) { const a = Math.PI * (1.04 + k * .115); s += `<circle cx="${(x + Math.cos(a) * (hr + 1)).toFixed(1)}" cy="${(cy + Math.sin(a) * (hr + 1)).toFixed(1)}" r="5.6" fill="${hc}" stroke="${OUT}" stroke-width="1.6"/>`; }
      s += `<path d="M${x - hr + 2} ${cy - 3} Q${x} ${cy - 13} ${x + hr - 2} ${cy - 3} L${x + hr - 4} ${cy - 7} Q${x} ${cy - 16} ${x - hr + 4} ${cy - 7} Z" fill="${hc}"/>`;
    } else {
      const side = o.h === 0 ? 9 : 4;
      s += `<path d="M${x - hr - 1} ${cy + side} L${x - hr - 1} ${cy} A${hr + 1} ${hr + 1} 0 0 1 ${x + hr + 1} ${cy} L${x + hr + 1} ${cy + side} L${x + hr - 4} ${cy + 1} Q${x} ${cy - 10} ${x - hr + 4} ${cy + 1} Z" fill="${hc}" stroke="${OUT}" stroke-width="2.2" stroke-linejoin="round"/>`;
      if (o.h === 1) s += [[-hr - 1, 5], [hr + 1, 5], [-hr + 2, -6], [hr - 2, -6], [0, -hr - 1]].map(p => `<circle cx="${x + p[0]}" cy="${cy + p[1]}" r="4.4" fill="${hc}" stroke="${OUT}" stroke-width="1.8"/>`).join('');
      if (o.h === 3) s += `<path d="M${x - hr + 3} ${cy - 8} Q${x - 6} ${cy - 13} ${x} ${cy - 8} T${x + hr - 3} ${cy - 8}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="2"/>`;
    }
    s += `<circle cx="${x - 6}" cy="${cy + 3}" r="2" fill="#2b1b10"/><circle cx="${x + 6}" cy="${cy + 3}" r="2" fill="#2b1b10"/><circle cx="${x - 5.4}" cy="${cy + 2.3}" r=".7" fill="#fff"/><circle cx="${x + 6.6}" cy="${cy + 2.3}" r=".7" fill="#fff"/>`;
    s += `<circle cx="${x - 10}" cy="${cy + 8}" r="3" fill="#ff7b8a" opacity=".45"/><circle cx="${x + 10}" cy="${cy + 8}" r="3" fill="#ff7b8a" opacity=".45"/><path d="M${x - 4} ${cy + 9} Q${x} ${cy + 13} ${x + 4} ${cy + 9}" fill="none" stroke="${OUT}" stroke-width="1.7" stroke-linecap="round"/>`;
    if (o.name) s += `<text x="${x}" y="${y + 17}" text-anchor="middle" font-size="11" font-weight="800" fill="${OUT}" font-family="Nunito,system-ui,sans-serif">${esc(o.name)}</text>`;
    return s + '</g>';
  }
  const svgOpen = (vb, cls) => `<svg class="${cls || ''}" viewBox="${vb}" xmlns="${NS}" role="img" preserveAspectRatio="xMidYMid meet">`;

  /* ---------------------------------------------------------
     1. CIRI TEMAN (Eksplor)
     --------------------------------------------------------- */
  function ciriTeman(body) {
    body.innerHTML = `<div><div><div class="ex-wrap"><div class="figure"><div id="exFig"></div></div>
      <div class="ex-ctl">
        <label class="slide es-sl"><span>Warna kulit</span><input type="range" id="esK" min="0" max="4" step="1" value="2" aria-label="Warna kulit"><output id="esKn" class="es-val"></output></label>
        <label class="slide es-sl"><span>Bentuk rambut</span><input type="range" id="esH" min="0" max="3" step="1" value="0" aria-label="Bentuk rambut"><output id="esHn" class="es-val"></output></label>
        <label class="slide es-sl"><span>Ukuran tubuh</span><input type="range" id="esB" min="0" max="2" step="1" value="1" aria-label="Ukuran tubuh"><output id="esBn" class="es-val"></output></label>
        <div class="chips" id="esPre">${PRESET.map((p, i) => `<button class="chip" data-i="${i}">${p.n}</button>`).join('')}</div>
        <div class="calc" id="esCalc"></div></div></div>
      <div class="tip">${PP.img ? PP.img('owl_1', 'tip-i') : ''}<span>Misi: geser pilihan ciri fisik, lalu lihat teman-temanmu. Apakah teman yang berbeda tetap bisa bergandengan tangan? Coba juga contoh Ujang, Bela, Mario, Marta, dan Rizal.</span></div></div></div>`;
    const R = id => $(id, body); let changes = 0, who = null, pair = [1, 2];
    const val = id => +R(id).value;
    const draw = () => {
      const k = val('#esK'), h = val('#esH'), b = val('#esB'), me = who != null ? PRESET[who] : { n: 'Kamu', sh: '#ff8a3c', hc: '#2b1b10' };
      const L = PRESET[pair[0]], Rr = PRESET[pair[1]];
      R('#esKn').textContent = SKINN[k]; R('#esHn').textContent = HAIRN[h]; R('#esBn').textContent = BODYN[b];
      R('#exFig').innerHTML = svgOpen('0 0 360 300', 'es-fig') +
        `<defs><linearGradient id="esSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#f1fbff"/></linearGradient></defs>
        <rect width="360" height="300" fill="url(#esSky)"/><circle cx="312" cy="46" r="22" fill="#ffd34d" stroke="${OUT}" stroke-width="3"/>
        <g class="es-cloud"><ellipse cx="70" cy="52" rx="34" ry="12" fill="#fff"/><ellipse cx="92" cy="44" rx="22" ry="12" fill="#fff"/></g>
        <path d="M0 232 Q90 200 180 226 T360 214 V300 H0Z" fill="#8fd96a" stroke="${OUT}" stroke-width="3"/><path d="M0 262 H360 V300 H0Z" fill="#6cc24f" stroke="${OUT}" stroke-width="3"/>
        <text x="180" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="${OUT}" font-family="Nunito,system-ui,sans-serif">Teman-temanku</text>
        ${kid({ x: 82, y: 244, k: PRESET[pair[0]].k, h: L.h, b: L.b, sh: L.sh, hc: L.hc, hr: 1, name: L.n })}
        ${kid({ x: 278, y: 244, k: Rr.k, h: Rr.h, b: Rr.b, sh: Rr.sh, hc: Rr.hc, hl: 1, name: Rr.n })}
        <g class="es-me">${kid({ x: 180, y: 250, k, h, b, sh: me.sh, hc: me.hc, hl: 1, hr: 1, name: who != null ? me.n : 'Kamu' })}</g>
        <path class="es-heart" d="M180 78 C168 64 148 78 180 100 C212 78 192 64 180 78Z" fill="#ff5a6e" stroke="${OUT}" stroke-width="2.4"/>
        </svg>`;
      R('#esCalc').innerHTML = `<div class="cl"><span class="dot" style="background:${SKIN[k]};border:2px solid ${OUT}"></span>Kulit: <b>${SKINN[k]}</b></div>
        <div class="cl"><span class="dot es-dot-h"></span>Rambut: <b>${HAIRN[h]}</b></div>
        <div class="cl"><span class="dot es-dot-b"></span>Tubuh: <b>${BODYN[b]}</b></div>
        <div class="cl sum">${esc(who != null ? me.n : 'Temanmu')} berkulit ${SKINN[k].toLowerCase()}, berambut ${HAIRN[h].toLowerCase()}, bertubuh ${BODYN[b].toLowerCase()}.</div>
        <div class="cl ok">Selalu benar: berbeda itu boleh. Kita tetap bermain bersama dan saling menghargai.</div>`;
      $$('#esPre .chip', body).forEach((c, i) => c.classList.toggle('on', i === who));
    };
    const bump = () => { changes++; if (changes === 6) { try { S.data.explored++; S.save(); S.award('explorer'); S.addXP(10); } catch (e) { } } };
    ['K', 'H', 'B'].forEach(k => R('#es' + k).addEventListener('input', () => { who = null; draw(); bump(); sfx('tick'); }));
    R('#esPre').addEventListener('click', e => {
      const c = e.target.closest('.chip'); if (!c) return; const i = +c.dataset.i, p = PRESET[i];
      who = i; R('#esK').value = p.k; R('#esH').value = p.h; R('#esB').value = p.b;
      pair = [0, 1, 2, 3, 4].filter(n => n !== i).slice((i % 2) * 2, (i % 2) * 2 + 2); draw(); bump(); sfx('click');
      const m = R('.es-me'); if (m) { m.classList.remove('es-hop'); void m.getBoundingClientRect(); m.classList.add('es-hop'); }
    });
    draw();
  }

  /* ---------------------------------------------------------
     Mesin puzzle seret-dan-letakkan (aktivitas 2 dan 3)
     --------------------------------------------------------- */
  const ZC = ['#5ec4ff', '#ff9fc0', '#ffd15a', '#7fe08a', '#b99bff', '#ff9f6a'];
  function sortGame(host, cfg) {
    const items = cfg.items, zones = cfg.zones, placed = {}; let sel = null, finished = false;
    host.innerHTML = `<div class="pz es-pz"><div class="pz-top"><div class="pz-rafi">${PP.Rafi ? PP.Rafi.head() : ''}</div><div class="pz-say">${esc(cfg.say)}</div></div>
      <div class="es-board"><div class="es-zones" style="--cols:${zones.length <= 2 ? zones.length : (zones.length === 4 ? 2 : 3)}">${zones.map((z, i) => `<div class="es-zone" data-z="${z.id}"><div class="es-zh" style="--c:${ZC[i % ZC.length]}"><i>${z.ic}</i><b>${esc(z.t)}</b>${z.sub ? `<small>${esc(z.sub)}</small>` : ''}</div><div class="es-slot" data-slot="${z.id}"></div></div>`).join('')}</div>
        <div class="es-pool" role="group" aria-label="Kartu yang harus dipasangkan">${shuffle(items).map(it => `<button type="button" class="es-card" data-i="${it.id}"><i>${it.ic}</i><span>${esc(it.t)}</span></button>`).join('')}</div></div>
      <div class="pz-prog"><i style="width:0%"></i></div></div>`;
    const say = $('.pz-say', host), rf = $('.rafi', host), bar = $('.pz-prog i', host);
    const left = () => items.filter(it => !placed[it.id]).length;
    host.__pz = { left, total: items.length, unit: cfg.unit || 'kartu' };
    const talk = (t, cls) => { say.textContent = t; say.className = 'pz-say' + (cls ? ' ' + cls : ''); if (rf) { rf.classList.add('talk'); setTimeout(() => rf.classList.remove('talk'), 1100); } };
    const zoneFull = zid => !cfg.multi && Object.keys(placed).some(k => placed[k] === zid);
    const tryPlace = (card, zid) => {
      const it = items.find(x => String(x.id) === card.dataset.i); if (!it || placed[it.id] || finished) return;
      if (it.z.indexOf(zid) >= 0 && !zoneFull(zid)) {
        placed[it.id] = zid; card.classList.remove('sel'); card.classList.add('placed'); card.disabled = true; $('[data-slot="' + zid + '"]', host).appendChild(card); sfx('correct');
        bar.style.width = Math.round(100 * (items.length - left()) / items.length) + '%';
        if (left() === 0) { finished = true; talk(cfg.win || 'Hebat! Semua kartu sudah tepat.', 'ok'); sfx('win'); done(cfg.key, 15); }
        else talk((cfg.ok ? cfg.ok(it, zones.find(z => z.id === zid)) : 'Tepat!') + ' Tinggal ' + left() + ' ' + (cfg.unit || 'kartu') + ' lagi.', 'ok');
      } else {
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); sfx('wrong');
        talk(zoneFull(zid) && it.z.indexOf(zid) >= 0 ? 'Tempat itu sudah terisi. Coba tempat lain.' : (cfg.no ? cfg.no(it, zones.find(z => z.id === zid)) : 'Belum tepat. Coba lagi.'), 'no');
      }
    };
    /* ketuk kartu lalu ketuk tempatnya, atau seret */
    let drag = null;
    const zoneAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('.es-zone') : null; };
    host.addEventListener('pointerdown', e => {
      const c = e.target.closest('.es-card'); if (!c || c.classList.contains('placed') || e.button > 0) return;
      drag = { c, x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
    });
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onCancel);
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.on && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) {
        drag.on = true; const g = drag.c.cloneNode(true); g.classList.add('es-ghost'); document.body.appendChild(g); drag.g = g; drag.c.classList.add('lift');
      }
      if (drag.on) { drag.g.style.left = e.clientX + 'px'; drag.g.style.top = e.clientY + 'px'; const z = zoneAt(e.clientX, e.clientY); $$('.es-zone', host).forEach(x => x.classList.toggle('hot', x === z)); e.preventDefault(); }
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
      $$('.es-zone', host).forEach(x => x.classList.remove('hot')); d.c.classList.remove('lift'); if (d.g) d.g.remove();
      if (d.on) { const z = zoneAt(e.clientX, e.clientY); if (z) tryPlace(d.c, z.dataset.z); }
      else { $$('.es-card.sel', host).forEach(x => x.classList.remove('sel')); sel = d.c; d.c.classList.add('sel'); talk('Sekarang ketuk tempat yang tepat untuk "' + (items.find(x => String(x.id) === d.c.dataset.i) || {}).t + '".'); sfx('click'); }
    }
    function onCancel() { if (drag) { drag.c.classList.remove('lift'); if (drag.g) drag.g.remove(); drag = null; $$('.es-zone', host).forEach(x => x.classList.remove('hot')); } }
    host.addEventListener('click', e => { const z = e.target.closest('.es-zone'); if (!z || !sel || sel.classList.contains('placed')) return; const c = sel; sel = null; c.classList.remove('sel'); tryPlace(c, z.dataset.z); });
    const gc = setInterval(() => { if (!host.isConnected) { clearInterval(gc); window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onCancel); } }, 800);
  }

  const HOBI1 = {
    key: 'hobi1', unit: 'hobi', multi: true, say: 'Ketuk atau seret setiap hobi ke tempat yang paling cocok: di dalam atau di luar ruangan.',
    zones: [{ id: 'in', t: 'Di dalam ruangan', ic: '🏠', sub: 'kamar, kelas, ruang tamu' }, { id: 'out', t: 'Di luar ruangan', ic: '🌳', sub: 'halaman, lapangan, taman' }],
    items: [
      { id: 1, t: 'Membaca buku', ic: '📖', z: ['in'] }, { id: 2, t: 'Menggambar', ic: '🖍️', z: ['in'] }, { id: 3, t: 'Menyusun puzzle', ic: '🧩', z: ['in'] }, { id: 4, t: 'Bernyanyi', ic: '🎤', z: ['in'] },
      { id: 5, t: 'Bersepeda', ic: '🚲', z: ['out'] }, { id: 6, t: 'Bermain bola', ic: '⚽', z: ['out'] }, { id: 7, t: 'Bermain karet', ic: '🪢', z: ['out'] }, { id: 8, t: 'Berkebun', ic: '🌱', z: ['out'] }
    ],
    ok: (it, z) => it.t + ' cocok dilakukan ' + z.t.toLowerCase() + '.', no: (it, z) => it.t + ' lebih cocok di tempat yang lain. Pikirkan: butuh tempat luas atau cukup di meja?',
    win: 'Hebat! Semua hobi sudah di tempat yang cocok. Setiap orang boleh punya hobi berbeda.'
  };
  const HOBI2 = {
    key: 'hobi2', unit: 'alat', say: 'Pasangkan setiap alat dengan hobi yang memakainya. Ketuk alat, lalu ketuk hobinya, atau seret.',
    zones: [{ id: 'sepeda', t: 'Bersepeda', ic: '🚴' }, { id: 'baca', t: 'Membaca', ic: '📚' }, { id: 'gambar', t: 'Menggambar', ic: '🎨' }, { id: 'nyanyi', t: 'Bernyanyi', ic: '🎶' }, { id: 'bola', t: 'Sepak bola', ic: '🥅' }, { id: 'kebun', t: 'Berkebun', ic: '🧑‍🌾' }],
    items: [{ id: 1, t: 'Sepeda', ic: '🚲', z: ['sepeda'] }, { id: 2, t: 'Buku cerita', ic: '📕', z: ['baca'] }, { id: 3, t: 'Pensil warna', ic: '✏️', z: ['gambar'] }, { id: 4, t: 'Mikrofon', ic: '🎤', z: ['nyanyi'] }, { id: 5, t: 'Bola', ic: '⚽', z: ['bola'] }, { id: 6, t: 'Pot tanaman', ic: '🪴', z: ['kebun'] }],
    ok: (it, z) => it.t + ' dipakai untuk hobi ' + z.t.toLowerCase() + '.', no: it => it.t + ' bukan alat untuk hobi itu. Coba hobi yang lain.',
    win: 'Keren! Semua alat sudah berpasangan dengan hobinya.'
  };
  const AGAMA = [{ id: 'islam', t: 'Islam', ic: '☪️' }, { id: 'kristen', t: 'Kristen', ic: '✝️' }, { id: 'katolik', t: 'Katolik', ic: '⛪' }, { id: 'hindu', t: 'Hindu', ic: '🕉️' }, { id: 'buddha', t: 'Buddha', ic: '☸️' }, { id: 'khonghucu', t: 'Khonghucu', ic: '☯️' }];
  const AG = (key, label, items, win) => ({
    key, unit: 'kartu', say: 'Pasangkan ' + label + ' dengan agamanya. Ketuk kartu lalu ketuk agamanya, atau seret kartunya.', zones: AGAMA, items,
    ok: (it, z) => it.t + ' adalah ' + label + ' umat ' + z.t + '.', no: (it, z) => 'Belum tepat. ' + it.t + ' bukan ' + label + ' umat ' + z.t + '.', win
  });
  const AGM = [
    AG('agm1', 'tempat ibadah', [{ id: 1, t: 'Masjid', ic: '🕌', z: ['islam'] }, { id: 2, t: 'Gereja', ic: '⛪', z: ['kristen', 'katolik'] }, { id: 3, t: 'Gereja', ic: '⛪', z: ['kristen', 'katolik'] }, { id: 4, t: 'Pura', ic: '🛕', z: ['hindu'] }, { id: 5, t: 'Vihara', ic: '🏯', z: ['buddha'] }, { id: 6, t: 'Kelenteng', ic: '⛩️', z: ['khonghucu'] }], 'Hebat! Setiap agama punya tempat ibadahnya. Kita saling menghormati tempat ibadah teman.'),
    AG('agm2', 'hari raya', [{ id: 1, t: 'Idulfitri', ic: '🌙', z: ['islam'] }, { id: 2, t: 'Natal', ic: '🎄', z: ['kristen'] }, { id: 3, t: 'Paskah', ic: '🐣', z: ['katolik'] }, { id: 4, t: 'Nyepi', ic: '🤫', z: ['hindu'] }, { id: 5, t: 'Waisak', ic: '🪷', z: ['buddha'] }, { id: 6, t: 'Imlek', ic: '🏮', z: ['khonghucu'] }], 'Mantap! Hari raya tiap agama berbeda. Kita ikut bergembira dan tidak mengganggu perayaan teman.'),
    AG('agm3', 'kitab suci', [{ id: 1, t: "Al-Qur'an", ic: '📗', z: ['islam'] }, { id: 2, t: 'Alkitab', ic: '📘', z: ['kristen', 'katolik'] }, { id: 3, t: 'Alkitab', ic: '📘', z: ['kristen', 'katolik'] }, { id: 4, t: 'Weda', ic: '📙', z: ['hindu'] }, { id: 5, t: 'Tripitaka', ic: '📜', z: ['buddha'] }, { id: 6, t: 'Si Shu', ic: '📕', z: ['khonghucu'] }], 'Luar biasa! Kitab suci dipelajari dan dihormati oleh pemeluknya masing-masing.')
  ];

  /* ---------------------------------------------------------
     4. CARI SIKAP BAIK (Game): bangun jembatan persahabatan
     --------------------------------------------------------- */
  function sikapGame(body) {
    const sc = (PP.SCENES_C || []).slice(); let idx = 0, good = 0, tried = false;
    const total = sc.length || 6;
    body.innerHTML = `<div><div><div class="ex-wrap"><div class="figure"><div id="exFig"></div></div><div class="ex-ctl es-story" id="esStory"></div></div>
      <div class="tip">${PP.img ? PP.img('owl_1', 'tip-i') : ''}<span>Misi: baca ceritanya, pilih sikap yang membuat persahabatan kuat. Setiap sikap yang tepat memasang satu papan jembatan.</span></div></div></div>`;
    const fig = () => {
      const px = Math.min(300, 62 + good * 40);
      let pl = ''; for (let i = 0; i < total; i++) { const on = i < good; pl += `<g class="es-plank${on ? ' on' : ''}"><rect x="${70 + i * 38}" y="170" width="34" height="14" rx="3" fill="${on ? '#c98f50' : 'rgba(255,255,255,.35)'}" stroke="${on ? OUT : '#7aa7c7'}" stroke-width="2.4" ${on ? '' : 'stroke-dasharray="4 3"'}/>${on ? `<rect x="${73 + i * 38}" y="172" width="28" height="3" rx="1.5" fill="rgba(255,255,255,.35)"/>` : ''}</g>`; }
      $('#exFig', body).innerHTML = svgOpen('0 0 360 300', 'es-fig') + `<defs><linearGradient id="esSk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#f1fbff"/></linearGradient></defs>
        <rect width="360" height="300" fill="url(#esSk2)"/><circle cx="46" cy="42" r="20" fill="#ffd34d" stroke="${OUT}" stroke-width="3"/>
        <g class="es-cloud"><ellipse cx="250" cy="48" rx="34" ry="12" fill="#fff"/><ellipse cx="272" cy="40" rx="22" ry="12" fill="#fff"/></g>
        <rect x="0" y="176" width="360" height="124" fill="#4aa8e8" stroke="${OUT}" stroke-width="3"/>
        <g class="es-wave" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3" stroke-linecap="round"><path d="M10 215 q10 -8 20 0 t20 0 t20 0 t20 0"/><path d="M150 240 q10 -8 20 0 t20 0 t20 0 t20 0"/><path d="M240 210 q10 -8 20 0 t20 0 t20 0"/></g>
        <rect x="0" y="150" width="64" height="150" fill="#8fd96a" stroke="${OUT}" stroke-width="3"/><rect x="298" y="150" width="62" height="150" fill="#8fd96a" stroke="${OUT}" stroke-width="3"/>
        <g><path d="M326 150 V92" stroke="${OUT}" stroke-width="3"/><path d="M326 92 L352 100 L326 110Z" fill="#e0252d" stroke="${OUT}" stroke-width="2.4"/><text x="330" y="132" font-size="9" font-weight="800" fill="${OUT}" font-family="Nunito,system-ui,sans-serif">Teman</text></g>
        ${pl}${kid({ x: px, y: 170, k: 2, h: 1, b: 1, sh: '#ff8a3c', hc: '#2b1b10', hl: 1, hr: 1, name: 'Kamu', cls: 'es-walk' })}
        <text x="180" y="278" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" stroke="${OUT}" stroke-width="3" paint-order="stroke" font-family="Nunito,system-ui,sans-serif">Jembatan Persahabatan ${good}/${total}</text></svg>`;
    };
    const story = () => {
      const box = $('#esStory', body);
      if (!sc.length) { box.innerHTML = '<p>Cerita belum tersedia.</p>'; return; }
      if (idx >= total) {
        const star = good >= total - 1;
        box.innerHTML = `<div class="cl ${star ? 'ok' : 'sum'}"><b>Selesai! Jembatan terpasang ${good} dari ${total} papan.</b></div><div class="cl">Sikap baik membuat teman merasa diterima, apa pun hobi, ciri fisik, dan agamanya.</div><div class="row center"><button class="btn green sm" id="esAgain">Main lagi</button></div>`;
        if (star) { sfx('win'); try { PP.ui.confetti && PP.ui.confetti(); } catch (e) { } done('sikap', 15); }
        $('#esAgain', box).onclick = () => { idx = 0; good = 0; tried = false; fig(); story(); };
        return;
      }
      const c = sc[idx], order = shuffle(c.o.map((t, i) => ({ t, ok: i === c.a })));
      box.innerHTML = `<div class="es-st"><span class="es-no">Cerita ${idx + 1} dari ${total}</span><h3 class="es-h">${esc(c.title)}</h3><p class="es-p">${esc(c.story)}</p><p class="es-q"><b>${esc(c.q)}</b></p>
        <div class="es-opts">${order.map((o, i) => `<button type="button" class="opt nosfx" data-ok="${o.ok ? 1 : 0}">${esc(o.t)}</button>`).join('')}</div><p class="lt-fb" aria-live="polite"></p></div>`;
      const fb = $('.lt-fb', box); let locked = false;
      $('.es-opts', box).onclick = e => {
        const b = e.target.closest('.opt'); if (!b || locked || b.classList.contains('bad')) return;
        if (b.dataset.ok === '1') {
          locked = true; b.classList.add('good'); sfx('correct'); if (!tried) good++; fb.className = 'lt-fb ok'; fb.textContent = 'Tepat! ' + c.e;
          fig(); const nx = document.createElement('button'); nx.className = 'btn gold sm'; nx.textContent = idx + 1 >= total ? 'Lihat hasil ▶' : 'Cerita berikutnya ▶'; nx.onclick = () => { idx++; tried = false; fig(); story(); }; box.appendChild(nx);
        } else { b.classList.add('bad'); tried = true; sfx('wrong'); fb.className = 'lt-fb no'; fb.textContent = 'Belum tepat. Baca lagi ceritanya, lalu pilih sikap yang membuat teman merasa diterima.'; }
      };
    };
    fig(); story();
  }

  /* ---------------------------------------------------------
     5. LATIHAN & PEMBAHASAN (dari kumpulan soal Bab 3)
     --------------------------------------------------------- */
  const SUB = [[0, 4, 'A · Hobi'], [5, 10, 'B · Ciri fisik'], [11, 99, 'C · Simbol agama']];
  function latihan(body) {
    const Q = PP.QUIZ || []; let cur = 0; const sv = () => (S.data.latihan = S.data.latihan || {});
    const draw = () => {
      const it = Q[cur]; if (!it) { body.innerHTML = '<p class="small muted">Soal belum tersedia.</p>'; return; }
      const sub = (SUB.find(s => cur >= s[0] && cur <= s[1]) || SUB[0])[2], solved = sv();
      body.innerHTML = `<div class="lt"><div class="chips lt-pick">${Q.map((x, i) => `<button class="chip ${i === cur ? 'on' : ''} ${solved[i] ? 'done' : ''}" data-i="${i}">${i + 1}</button>`).join('')}</div>
        <div class="lt-card"><div class="lt-no">Subbab ${esc(sub)} · ${esc(it.lv || 'Sedang')}</div><h3 class="lt-h">Soal ${cur + 1} dari ${Q.length}</h3><p class="lt-q">${esc(it.q)}</p>
        <div class="es-opts">${it.o.map((t, i) => `<button type="button" class="opt nosfx" data-i="${i}">${esc(t)}</button>`).join('')}</div>
        <p class="lt-fb" aria-live="polite"></p><div class="lt-steps" hidden><ol></ol></div>
        <div class="row center"><button class="btn sm" id="esHint">💡 Petunjuk</button><button class="btn gold sm" id="ltStep">Lihat pembahasan</button></div></div></div>`;
      const fb = $('.lt-fb', body), box = $('.lt-steps', body), ol = $('ol', box); let hints = 0, answered = !!solved[cur];
      $('.lt-pick', body).onclick = e => { const b = e.target.closest('.chip'); if (b) { cur = +b.dataset.i; draw(); } };
      $('#esHint', body).onclick = () => { const h = hints === 0 ? it.hint1 : it.hint2; if (!h) { fb.className = 'lt-fb'; fb.textContent = 'Baca soal pelan-pelan, lalu pilih jawaban yang paling baik.'; return; } hints = Math.min(2, hints + 1); fb.className = 'lt-fb'; fb.textContent = 'Petunjuk ' + hints + ': ' + h; };
      $('.es-opts', body).onclick = e => {
        const b = e.target.closest('.opt'); if (!b || b.classList.contains('bad') || $('.opt.good', body)) return;
        if (+b.dataset.i === it.a) {
          b.classList.add('good'); fb.className = 'lt-fb ok'; fb.textContent = 'Benar! ' + it.e; sfx('correct');
          if (!answered) { answered = true; solved[cur] = 1; S.save(); S.addXP(8); try { PP.ui.confetti && PP.ui.confetti(14); } catch (x) { } done('lat' + cur, 0); }
          $$('.lt-pick .chip', body)[cur].classList.add('done');
        } else { b.classList.add('bad'); fb.className = 'lt-fb no'; fb.textContent = 'Belum tepat. Coba lagi, atau tekan Petunjuk.'; sfx('wrong'); }
      };
      let shown = 0; const steps = ['Jawaban yang tepat: ' + it.o[it.a] + '.', it.e];
      $('#ltStep', body).onclick = () => {
        if (shown < steps.length) { box.hidden = false; const li = document.createElement('li'); li.textContent = steps[shown++]; ol.appendChild(li); }
        const btn = $('#ltStep', body); if (shown >= steps.length) { btn.textContent = 'Pembahasan lengkap ditampilkan'; btn.disabled = true; } else btn.textContent = `Langkah berikutnya (${shown}/${steps.length})`;
      };
    };
    draw();
  }

  /* ---------------------------------------------------------
     6. JALUR BELAJAR: 6 pos Peta Petualangan
     --------------------------------------------------------- */
  const POSIC = ['🚪', '🌳', '🏠', '🏫', '🌉', '🏰'];
  function jalur(body) {
    const P = PP.POS || [];
    const st = p => { try { return S.missionDone(p.id) ? 'done' : (S.missionUnlocked(p.id) ? 'open' : 'lock'); } catch (e) { return 'open'; } };
    body.innerHTML = `<div class="jb-card"><div class="jb-card-t"><h3>Jalur Belajar</h3><p>Rute 6 pos di peta, dari Gerbang Hobi sampai Istana Bhinneka. Di tiap pos kamu membaca cerita singkat, lalu mengerjakan tantangan. Pos berikutnya terbuka setelah pos sebelumnya selesai.</p>
      <div class="es-pos">${P.map((p, i) => { const s = st(p); return `<div class="es-p6 ${s}"><i>${POSIC[i] || '⭐'}</i><b>${i + 1}. ${esc(p.name)}</b><span>${esc(p.mission)}</span><em>${s === 'done' ? '✓ Selesai' : s === 'lock' ? '🔒 Terkunci' : '▶ Siap'}</em></div>`; }).join('')}</div>
      <button class="btn green xl" id="jbGo">Mulai Jalur Belajar</button></div></div>`;
    $('#jbGo', body).onclick = () => { try { PP.go('peta'); } catch (e) { PP.ui.toast('Peta belum bisa dibuka.'); } };
  }

  /* ---------------------------------------------------------
     Hub (sama dengan tata letak lama)
     --------------------------------------------------------- */
  const TABS = [
    ['geser', '1. Ciri Teman', 'Atur ciri fisik temanmu dan lihat bahwa berbeda tetap bisa berteman.'],
    ['persegi', '2. Pasangkan Hobi', 'Letakkan hobi di tempat yang cocok, lalu pasangkan alat dengan hobinya.'],
    ['bukti', '3. Puzzle Simbol Agama', 'Pasangkan agama dengan tempat ibadah, hari raya, dan kitab sucinya.'],
    ['cari', '4. Cari Sikap Baik', 'Baca ceritanya, lalu pilih sikap yang membuat persahabatan kuat.'],
    ['latihan', '5. Latihan & Pembahasan', 'Kerjakan soal, periksa jawabanmu, lalu baca pembahasannya.'],
    ['jalur', '6. Jalur Belajar', 'Enam pos belajar berurutan dari Gerbang Hobi sampai Istana Bhinneka.']
  ];
  function askLeave(z, go) {
    const n = z.total - z.left();
    PP.ui.modal(`<h3>🧩 Puzzle belum selesai!</h3>
      <p class="modal-text">Kamu baru menyelesaikan <b>${n} dari ${z.total} ${z.unit}</b>. Masih ada <b>${z.left()} ${z.unit}</b> lagi yang harus dipasangkan.</p>
      <p class="modal-text small">Kalau pindah sekarang, susunanmu akan hilang. Lanjutkan sampai semua selesai supaya lengkap.</p>
      <div class="row end"><button class="btn gold" id="pzStay">👍 Lanjut menyusun</button><button class="btn" id="pzLeave">Tetap pindah</button></div>`);
    $('#pzStay').onclick = () => PP.ui.close();
    $('#pzLeave').onclick = () => { PP.ui.close(); go(); };
  }
  const VARS = {
    persegi: [['hobi1', 'Dalam atau luar ruangan', HOBI1], ['hobi2', 'Alat hobi', HOBI2]],
    bukti: [['agm1', 'Tempat ibadah', AGM[0]], ['agm2', 'Hari raya', AGM[1]], ['agm3', 'Kitab suci', AGM[2]]]
  };
  const NOTE = { persegi: 'Temuan: hobi boleh berbeda-beda, di dalam atau di luar ruangan. Yang penting aman dan tidak mengganggu orang lain.', bukti: 'Temuan: setiap agama punya tempat ibadah, hari raya, dan kitab suci sendiri. Kita saling menghormati.' };

  PP.screens.eksplorasiEdu = function () {
    return {
      html: `<div class="wrap narrowish"><div class="panel fill pad exh"><h2 class="h-title">Eksplorasi Sahabat</h2>
        <div class="exh-tabs" role="tablist">${TABS.map((t, i) => `<button class="tab${i ? '' : ' on'}" role="tab" data-t="${t[0]}">${t[1]}</button>`).join('')}</div>
        <p class="exh-desc"></p><div class="exh-body"></div></div></div>`,
      mount(root) {
        const body = $('.exh-body', root), desc = $('.exh-desc', root); let cur = null, curKey = null, statT = null;
        const hostEl = () => $('.pz-host', body);
        const unfinished = () => { const h = hostEl(), z = h && h.__pz; return (z && curKey && !isDone(curKey) && z.left() > 0) ? z : null; };
        const guardGo = go => { const z = unfinished(); if (z) askLeave(z, go); else go(); };
        const paintStat = () => {
          const st = $('.pz-stat', body), h = hostEl(); if (!st || !h || !h.__pz) return;
          const z = h.__pz, left = z.left(), n = z.total - left, fin = left === 0;
          const rest = (VARS[cur] || []).map((v, i) => [v[0], v[1], i]).filter(v => v[0] !== curKey && !isDone(v[0]));
          $$('.pz-pick .chip', body).forEach((c, i) => { const v = (VARS[cur] || [])[i]; c.classList.toggle('pzdone', !!(v && isDone(v[0]))); });
          let html;
          if (fin) html = `<span class="ps-ic">✅</span><div class="ps-tx"><b>Puzzle ini selesai. Hebat!</b>${rest.length ? `<span>Masih ada <b>${rest.length} puzzle lagi</b> yang belum dikerjakan: ${rest.map(v => v[1]).join(', ')}.</span>` : '<span>Semua puzzle di bagian ini sudah selesai.</span>'}</div>${rest.length ? `<button type="button" class="btn sm gold nosfx" data-ps="next" data-i="${rest[0][2]}">Kerjakan ${rest[0][1]} ▶</button>` : ''}`;
          else html = `<span class="ps-ic">🧩</span><div class="ps-tx"><b>Puzzle belum selesai · ${n} dari ${z.total} ${z.unit}</b><span>${n === 0 ? 'Cara main: ketuk kartu lalu ketuk tempatnya, atau seret kartu ke tempat yang pas. Kartu ada di bawah, gulir ke bawah kalau belum terlihat.' : 'Masih ada <b>' + left + ' ' + z.unit + '</b> lagi yang harus dipasangkan.'}</span></div><div class="ps-bar"><i style="width:${Math.round(100 * n / z.total)}%"></i></div>`;
          st.className = 'pz-stat ' + (fin ? 'ok' : (n === 0 ? 'new' : 'warn'));
          if (st.__h !== html) { st.innerHTML = html; st.__h = html; }
          const note = $('.pz-note', body); if (note) note.hidden = !fin;
        };
        const mkStat = () => { const d = document.createElement('div'); d.className = 'pz-stat'; d.setAttribute('role', 'status'); d.setAttribute('aria-live', 'polite'); d.onclick = e => { const b = e.target.closest('[data-ps=next]'); if (b) { const c = $$('.pz-pick .chip', body)[+b.dataset.i]; c && c.click(); } }; return d; };
        PP.leaveGuard = route => {
          if ((location.hash || '').replace(/^#/, '') === route) return true;
          const z = unfinished(); if (!z) return true;
          askLeave(z, () => { PP.leaveGuard = null; PP.go(route); }); return false;
        };
        statT = setInterval(() => { if (!root.isConnected) { clearInterval(statT); if (PP.leaveGuard && PP.leaveGuard.__eks) PP.leaveGuard = null; return; } paintStat(); }, 350);
        PP.leaveGuard.__eks = true;
        const puzzle = id => {
          const vs = VARS[id];
          body.innerHTML = `<div class="chips pz-pick">${vs.map((v, i) => `<button class="chip${i ? '' : ' on'}" data-v="${i}">${v[1]}</button>`).join('')}</div><div class="pz-host"></div><div class="pz-note tip" hidden><span>${NOTE[id]}</span></div>`;
          const host = $('.pz-host', body), go = i => { curKey = vs[i][0]; $('.pz-note', body).hidden = true; sortGame(host, vs[i][2]); paintStat(); };
          host.parentNode.insertBefore(mkStat(), host);
          $('.pz-pick', body).onclick = e => { const c = e.target.closest('.chip'); if (!c || c.classList.contains('on')) return; guardGo(() => { $$('.pz-pick .chip', body).forEach(x => x.classList.toggle('on', x === c)); go(+c.dataset.v); }); };
          go(0);
        };
        const show = id => {
          cur = id; curKey = null; $$('.exh-tabs .tab', root).forEach(b => b.classList.toggle('on', b.dataset.t === id)); desc.textContent = TABS.find(t => t[0] === id)[2]; body.innerHTML = '';
          if (id === 'geser') ciriTeman(body);
          else if (id === 'persegi' || id === 'bukti') puzzle(id);
          else if (id === 'cari') sikapGame(body);
          else if (id === 'latihan') latihan(body);
          else jalur(body);
          try { PP.scrollAssist(body); } catch (e) { } body.scrollTop = 0;
        };
        $('.exh-tabs', root).onclick = e => { const b = e.target.closest('.tab'); if (b && b.dataset.t !== cur) guardGo(() => show(b.dataset.t)); };
        show('geser');
      },
      unmount() { if (PP.leaveGuard && PP.leaveGuard.__eks) PP.leaveGuard = null; }
    };
  };
  /* Jalur Belajar lama (Pythagoras) tidak dipakai lagi: arahkan ke Peta Petualangan Bab 3 */
  PP.screens.jalur = function () { return { html: '<div class="wrap narrowish"><div class="panel fill pad"><p class="small muted">Membuka Peta Petualangan…</p></div></div>', mount() { setTimeout(() => { try { PP.go('peta'); } catch (e) { } }, 30); } }; };
  try { if (window.JB) JB.enabled = false; } catch (e) { }
  PP.eksplorSD = { kid };
})();
