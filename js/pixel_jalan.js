/* =========================================================
   KARAKTER PIXEL BERJALAN (empat arah) — dari "Aset Pengembang Bab 3".
   Lembar sprite 32x32: jalan_{bawah,kiri,kanan,atas} 4 frame (140 ms), diam_* 2 frame (500 ms).
   PP.Pix.el(char, dir, mode) -> elemen yang bisa diganti animasinya lewat .set(mode, dir)
   Dipakai di: Peta (pemain berjalan dari pos sebelumnya ke pos berikutnya, ketuk untuk ganti tokoh)
   dan kartu Progres di Menu (tokoh berlari di ujung bar).
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP) return;
  const S = () => window.PPStore;
  const CHARS = ['ujang', 'bela', 'mario', 'rizal', 'marta', 'chen', 'made', 'fatia'];
  const NAMA = { ujang: 'Ujang', bela: 'Bela', mario: 'Mario', rizal: 'Rizal', marta: 'Marta', chen: 'Chen', made: 'Made', fatia: 'Fatia' };
  const DIRS = ['bawah', 'kiri', 'kanan', 'atas'];
  const reduce = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const P = {};
  P.chars = CHARS; P.nama = NAMA;
  P.char = () => { const d = S().data; return CHARS.includes(d.pxChar) ? d.pxChar : CHARS[hash(String(d.name || 'x')) % CHARS.length]; };
  P.next = () => { const d = S().data, i = CHARS.indexOf(P.char()); d.pxChar = CHARS[(i + 1) % CHARS.length]; try { S().save(); } catch (e) { } return d.pxChar; };
  P.el = function (char, dir, mode) {
    const e = document.createElement('span'); e.className = 'pxw'; e.dataset.char = char || P.char();
    e.innerHTML = '<img alt="" draggable="false">';
    e.set = function (m, d) {
      m = m || 'diam'; d = DIRS.includes(d) ? d : 'bawah'; const n = m === 'jalan' ? 4 : 2;
      e.dataset.mode = m; e.dataset.dir = d;
      const im = e.firstChild;
      im.src = `assets/pixel/jalan/${e.dataset.char}/${m}_${d}_${n}f_32x32.png`;
      im.style.width = n * 100 + '%';
      im.style.animationDuration = (m === 'jalan' ? 560 : 1000) + 'ms';
      im.style.animationTimingFunction = `steps(${n},end)`;
      im.style.animationPlayState = reduce() ? 'paused' : 'running';
    };
    e.setChar = c => { e.dataset.char = c; e.set(e.dataset.mode, e.dataset.dir); };
    e.set(mode || 'diam', dir || 'bawah');
    return e;
  };
  /* berjalan dari titik (dx,dy) relatif ke posisi akhir; dua ruas: sumbu dominan dulu */
  P.walkIn = function (hero, px, dx, dy, done) {
    if (reduce() || (!dx && !dy)) { px.set('diam', 'bawah'); done && done(); return () => { }; }
    const SPD = 130;                                  // px per detik
    const horizFirst = Math.abs(dx) >= Math.abs(dy);
    let cx = dx, cy = dy, stopped = false, timer = null;
    hero.style.transition = 'none'; hero.style.transform = `translate(${cx}px,${cy}px)`;
    const hx = ['x', dx > 0 ? 'kiri' : 'kanan'], hy = ['y', dy > 0 ? 'atas' : 'bawah'];   // offset awal positif = mulai di kanan/bawah, jadi berjalan ke kiri/atas
    const seq = horizFirst ? [hx, hy] : [hy, hx];
    function step(i) {
      if (stopped) return;
      if (i >= seq.length) { px.set('diam', 'bawah'); hero.classList.add('arrived'); done && done(); return; }
      const ax = seq[i][0], dir = seq[i][1], dist = Math.abs(ax === 'x' ? cx : cy);
      if (!dist) return step(i + 1);
      px.set('jalan', dir);
      const t = dist / SPD * 1000;
      void hero.offsetWidth;
      if (ax === 'x') cx = 0; else cy = 0;
      hero.style.transition = `transform ${t}ms linear`; hero.style.transform = `translate(${cx}px,${cy}px)`;
      timer = setTimeout(() => step(i + 1), t + 30);
    }
    setTimeout(() => step(0), 60);
    return () => { stopped = true; clearTimeout(timer); };
  };
  PP.Pix = P;

  /* ---------- gaya ---------- */
  const st = document.createElement('style'); st.id = 'pxw-css';
  st.textContent = `.pxw{display:block;position:relative;width:100%;aspect-ratio:1/1;overflow:hidden;pointer-events:none}
  .pxw img{position:absolute;left:0;top:0;height:100%;image-rendering:pixelated;animation-name:pxwStep;animation-iteration-count:infinite;max-width:none}
  @keyframes pxwStep{to{transform:translateX(-100%)}}
  .hero.pxhero{width:calc(6 * var(--u));pointer-events:auto;cursor:pointer;filter:drop-shadow(0 3px 0 rgba(0,0,0,.22))}
  .hero.pxhero.arrive{animation:none}
  @media (max-aspect-ratio:1/1){.hero.pxhero{width:14cqw}}
  .pc-l .bar{position:relative;overflow:visible}
  .pc-run{position:absolute;bottom:100%;width:34px;margin-left:-17px;margin-bottom:-6px;transition:left .8s ease}
  @media (prefers-reduced-motion:reduce){.pxw img{animation:none}}`;
  document.head.appendChild(st);

  /* ---------- Peta: pemain berjalan ke pos berikutnya ---------- */
  const basePeta = PP.screens.peta;
  if (typeof basePeta === 'function') {
    PP.screens.peta = function () {
      const r = basePeta.apply(this, arguments), baseMount = r.mount, baseUn = r.unmount; let stop = null;
      r.mount = function (root) {
        try { baseMount && baseMount.call(this, root); } catch (e) { }
        const hero = root.querySelector('#hero');
        if (hero) {
          const img = hero.querySelector('img'); if (img) img.remove();
          const px = P.el(P.char(), 'bawah', 'diam'); hero.classList.add('pxhero'); hero.appendChild(px);
          hero.title = 'Ketuk untuk ganti tokoh';
          hero.onclick = ev => { ev.stopPropagation();  const c = P.next(); px.setChar(c); try { PP.ui.toast('Tokoh: ' + NAMA[c]); } catch (e) { } };
          const here = hero.closest('.node');
          const prev = here && /^\d+$/.test(here.dataset.id || '') && +here.dataset.id > 1 ? root.querySelector('.node[data-id="' + (+here.dataset.id - 1) + '"] .node-spr') : null;
          setTimeout(() => {
            const hr = hero.getBoundingClientRect(); let dx, dy;
            if (prev) { const pr = prev.getBoundingClientRect(); dx = pr.left + pr.width / 2 - (hr.left + hr.width / 2); dy = pr.top + pr.height * .8 - (hr.top + hr.height / 2); }
            else { dx = -Math.min(220, innerWidth * .2); dy = 0; }
            stop = P.walkIn(hero, px, dx, dy);
          }, 350);
        }
      };
      r.unmount = function () { if (stop) stop(); try { baseUn && baseUn.apply(this, arguments); } catch (e) { } };
      return r;
    };
  }

  /* ---------- Menu: tokoh berlari di ujung bar progres ---------- */
  const baseMenu = PP.screens.menu;
  if (typeof baseMenu === 'function') {
    PP.screens.menu = function () {
      const r = baseMenu.apply(this, arguments), baseMount = r.mount;
      r.mount = function (root) {
        try { baseMount && baseMount.call(this, root); } catch (e) { }
        const bar = root.querySelector('.prog-card .bar'), i = bar && bar.querySelector('i'); if (!bar || !i) return;
        const w = parseFloat(i.style.width) || 0;
        const w1 = document.createElement('span'); w1.className = 'pc-run'; w1.style.left = '0%';
        w1.appendChild(P.el(P.char(), 'kanan', 'jalan')); bar.appendChild(w1);
        requestAnimationFrame(() => requestAnimationFrame(() => { w1.style.left = Math.max(2, Math.min(w, 98)) + '%'; }));
        setTimeout(() => { const p = w1.firstChild; if (p && p.set) p.set('diam', 'bawah'); }, 900);
      };
      return r;
    };
  }
})();
