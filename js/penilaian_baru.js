/* Program Penilaian: tampilan baru (pembagian panel, ikon, kartu pos). Dimuat SETELAH report.js dan app.js.
   Membungkus PP.screens.nilai; fungsi lama (tab, cetak, CSV) tetap dipakai. */
(function () {
  'use strict';
  if (window.__pnBaru || !window.PP || !PP.screens || !PP.screens.nilai) return; window.__pnBaru = true;
  const orig = PP.screens.nilai;
  const TAB = ['📋', '🎮', '🏅', '💭'];
  const STAT = ['🎯', '⭐', '🚀', '✅'];
  function ubah(root) {
    const rp = root.querySelector('#report'); if (!rp || rp.dataset.pn) return; rp.dataset.pn = 1; rp.classList.add('pn');
    /* ikon di tab dan kartu angka */
    rp.querySelectorAll('[data-rp]').forEach((b, i) => { if (TAB[i]) b.insertAdjacentHTML('afterbegin', '<i class="pn-ti">' + TAB[i] + '</i>'); });
    rp.querySelectorAll('.fin-stats > div').forEach((d, i) => { if (STAT[i]) d.insertAdjacentHTML('afterbegin', '<i class="pn-si">' + STAT[i] + '</i>'); });
    /* Game & Kuis: dua kartu bersebelahan */
    const p1 = rp.querySelector('.rp-pane[data-p="1"]');
    if (p1) { const hs = [...p1.querySelectorAll(':scope > .h-sub')]; if (hs.length === 2) {
      const a = document.createElement('div'), b = document.createElement('div'); a.className = 'pn-card'; b.className = 'pn-card';
      const kids = [...p1.children], i2 = kids.indexOf(hs[1]);
      kids.forEach((k, i) => { const h = k.classList.contains('h-sub'); if (h) { const t = document.createElement('h4'); t.className = 'pn-ct'; t.textContent = (i < i2 ? '🎮 ' : '📝 ') + k.textContent; (i < i2 ? a : b).appendChild(t); k.remove(); } else (i < i2 ? a : b).appendChild(k); });
      const g = document.createElement('div'); g.className = 'pn-two'; g.append(a, b); p1.appendChild(g); } }
    /* Ringkasan: dua kolom. Kiri predikat + penjelasan, kanan progres + kartu pos */
    const p0 = rp.querySelector('.rp-pane[data-p="0"]'); if (!p0) return;
    const pill = p0.querySelector('.pill'), ps = [...p0.querySelectorAll(':scope > p')], sub = p0.querySelector('.h-sub'), bar = p0.querySelector('.bar'), tw = p0.querySelector('.tbl-wrap');
    const left = document.createElement('div'); left.className = 'pn-card pn-left';
    left.innerHTML = '<h4 class="pn-ct">🏆 Predikat</h4>';
    if (pill) left.appendChild(pill); ps.forEach(p => { if (!p.contains(pill)) left.appendChild(p); });
    const right = document.createElement('div'); right.className = 'pn-card pn-right';
    right.innerHTML = '<h4 class="pn-ct">🗺️ ' + (sub ? sub.textContent : 'Progres Petualangan') + '</h4>';
    if (bar) right.appendChild(bar);
    if (tw) {
      const grid = document.createElement('div'); grid.className = 'pn-pos';
      [...tw.querySelectorAll('tbody tr')].forEach(tr => {
        const c = tr.children, st = (c[1] ? c[1].textContent : '').trim(), nm = (c[0] ? c[0].textContent : '').replace(/^\d+\.\s*/, '');
        const no = ((c[0] ? c[0].textContent : '').match(/^\d+/) || [''])[0];
        const k = st === 'Selesai' ? 'ok' : st === 'Terbuka' ? 'open' : 'lock';
        const d = document.createElement('div'); d.className = 'pn-p ' + k;
        d.innerHTML = '<i>' + (k === 'ok' ? '✅' : k === 'open' ? '🔓' : '🔒') + '</i><b>' + no + '</b><span>' + nm + '</span><em>' + (c[2] ? c[2].innerHTML : '') + '</em>';
        grid.appendChild(d);
      });
      right.appendChild(grid);
    }
    if (sub) sub.remove(); if (tw) tw.remove();
    const wrap = document.createElement('div'); wrap.className = 'pn-sum'; wrap.append(left, right); p0.appendChild(wrap);
  }
  PP.screens.nilai = function () {
    const s = orig.apply(this, arguments), m = s.mount;
    s.mount = function (root) { if (m) m.call(this, root); try { ubah(root); } catch (e) { } };
    return s;
  };
})();
