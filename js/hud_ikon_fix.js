/* Menjaga ikon bilah atas (HUD) tetap benar: tombol kembali, aksesibilitas, dan bintang.
   Kasus: setelah "Buat karakter sendiri", kepala karakter muncul di 3 ikon itu. Skrip ini
   (1) mengunci src ketiga ikon supaya tidak bisa diganti gambar lain, dan
   (2) mengembalikan ikon bila elemennya diganti/ditulis ulang oleh skrip lain. */
(function () {
  'use strict';
  if (window.__hudFix) return; window.__hudFix = true;
  const MAP = [['#hudBack', 'assets/img/ic_left.png', /ic_left/], ['#a11yBtn', 'assets/lomba/ikon/ikon_aksesibilitas.png', /ikon_aksesibilitas/], ['.hud-stars', 'assets/img/new/m_star.png', /m_star/]];
  const lock = (img, good, re) => {
    if (img.__hl) return; img.__hl = 1;
    const sa = img.setAttribute.bind(img), proto = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    img.setAttribute = (n, v) => { if (String(n).toLowerCase() === 'src' && !re.test(String(v))) return; if (/^srcset$/i.test(n)) return; return sa(n, v); };
    try { Object.defineProperty(img, 'src', { configurable: true, get() { return proto.get.call(img); }, set(v) { if (re.test(String(v))) proto.set.call(img, v); } }); } catch (e) { }
  };
  let busy = false;
  function fix() {
    if (busy) return; busy = true;
    try {
      MAP.forEach(m => document.querySelectorAll('#hud ' + m[0] + ' img').forEach(i => {
        const s = i.getAttribute('src') || '';
        if (!m[2].test(s)) { i.__hl = 0; i.removeAttribute('srcset'); Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src').set.call(i, m[1]); delete i.src; delete i.setAttribute; }
        lock(i, m[1], m[2]);
        if (i.style && i.style.content) i.style.content = '';
      }));
    } catch (e) { }
    busy = false;
  }
  const h = document.getElementById('hud');
  if (h) new MutationObserver(fix).observe(h, { subtree: true, attributes: true, attributeFilter: ['src', 'srcset', 'style', 'class'], childList: true });
  setInterval(fix, 1500); fix();
})();
