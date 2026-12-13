/* Menjaga ikon bilah atas (HUD) tetap benar: tombol kembali, aksesibilitas, dan bintang.
   Bila ada skrip/gaya lain yang menimpa ikon-ikon itu dengan gambar karakter, ikon dikembalikan otomatis. */
(function () {
  'use strict';
  if (window.__hudFix) return; window.__hudFix = true;
  const MAP = [['#hudBack img', 'assets/img/ic_left.png', /ic_left/], ['#a11yBtn img', 'assets/lomba/ikon/ikon_aksesibilitas.png', /ikon_aksesibilitas/], ['.hud-stars img', 'assets/img/new/m_star.png', /m_star/]];
  let busy = false;
  function fix() {
    if (busy) return; busy = true;
    try {
      MAP.forEach(m => document.querySelectorAll('#hud ' + m[0].replace(/^#hud /, '')).forEach(i => {
        const s = i.getAttribute('src') || '';
        if (!m[2].test(s)) i.setAttribute('src', m[1]);
        if (i.style && i.style.content) i.style.content = '';
      }));
    } catch (e) { }
    busy = false;
  }
  const h = document.getElementById('hud');
  if (h) new MutationObserver(fix).observe(h, { subtree: true, attributes: true, attributeFilter: ['src', 'style', 'class'], childList: true });
  setInterval(fix, 1500); fix();
})();
