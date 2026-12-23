/* =========================================================
   SATU LAYAR — setiap fitur harus muat dalam satu tampilan tanpa menggulir ke bawah.
   Cara kerja: setelah layar tampil (dan setiap isi berubah / ukuran jendela berubah) skrip mencari
   panel yang masih bisa digulir di dalam #app. Jika ada, isi layar diperkecil bertahap (CSS zoom)
   sampai muat. Isi ikut menata ulang (lebih banyak kolom) sehingga tetap terbaca.
   Batas terkecil: MIN. Lencana "Masih ada di bawah" otomatis hilang karena tidak ada lagi yang digulir.
   Matikan: window.PP_SATU_LAYAR_OFF = true sebelum berkas ini.
   ========================================================= */
(function () {
  'use strict';
  if (window.PP_SATU_LAYAR_OFF) return;
  const MIN = 0.45, STEP_OK = 6;
  const st = document.createElement('style');
  st.textContent = '#app[data-zoom-fit]:not([data-zoom-fit="1"]) :is(.tb-board,.sar-board,.stx,.gx-wrap,.rf-panel,.pgt-w){max-height:none!important}.sl-measure *{animation-play-state:paused!important}';
  document.head.appendChild(st);
  const app = () => document.getElementById('app');
  let busy = false, timer = 0, lastKey = '';

  function scrollers(root) {
    const out = [];
    root.querySelectorAll('*').forEach(el => {
      if (el.scrollHeight - el.clientHeight <= STEP_OK) return;
      if (/^(TEXTAREA|SELECT|INPUT|OPTION|svg|CANVAS|IFRAME|PRE|CODE)$/i.test(el.tagName)) return;
      if (el.closest('.no-fit,[hidden],.modal,#modal')) return;
      const cs = getComputedStyle(el); if (cs.overflowY !== 'auto' && cs.overflowY !== 'scroll') return;
      if (el.clientHeight < 60 || cs.display === 'none') return;
      out.push(el);
    });
    return out;
  }
  const tops = root => [...root.children].filter(e => !/^(SCRIPT|STYLE)$/.test(e.tagName));
  const setZ = (root, z) => tops(root).forEach(e => {
    e.style.zoom = z >= 0.999 ? '' : String(z);
    /* lebar maksimum ikut dibesarkan agar panel tidak mengecil ikut zoom */
    if (z >= 0.999) { e.style.maxWidth = ''; e.style.width = ''; e._ow = null; return; }
    if (e._ow == null) { const cs = getComputedStyle(e); e._ow = { mw: parseFloat(cs.maxWidth) || 0 }; }
    if (e._ow.mw) e.style.maxWidth = Math.round(e._ow.mw / z) + 'px';
  });
  const over = root => scrollers(root).length > 0;

  function fit() {
    const root = app(); if (!root || busy) return; busy = true;
    try {
      document.body.classList.add('sl-measure');
      setZ(root, 1);
      if (over(root)) {
        let lo = MIN, hi = 1, best = MIN;
        setZ(root, MIN);
        if (!over(root)) {
          for (let i = 0; i < 6; i++) { const mid = (lo + hi) / 2; setZ(root, mid); if (over(root)) hi = mid; else { best = mid; lo = mid; } }
          setZ(root, Math.floor(best * 100) / 100);
        } else setZ(root, MIN);
      }
      root.dataset.zoomFit = (tops(root)[0] && tops(root)[0].style.zoom) || '1';
    } catch (e) { } finally { document.body.classList.remove('sl-measure'); busy = false; }
  }
  const later = ms => { clearTimeout(timer); timer = setTimeout(() => requestAnimationFrame(fit), ms); };

  function start() {
    const root = app(); if (!root) return setTimeout(start, 300);
    new MutationObserver(m => { if (busy) return; if (m.some(x => x.type === 'childList' && !(x.target.closest && x.target.closest('#xw') && !x.target.closest('#xQ')))) { later(120); setTimeout(fit, 700); setTimeout(fit, 1800); } }).observe(root, { childList: true, subtree: true });
    addEventListener('resize', () => later(150)); addEventListener('orientationchange', () => later(400));
    addEventListener('hashchange', () => { later(200); setTimeout(fit, 900); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => later(50));
    later(300);
    window.PPSatuLayar = { fit };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
