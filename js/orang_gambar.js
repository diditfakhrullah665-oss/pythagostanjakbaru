/* PPOrangImg: ubah karakter PPOrang (kanvas) menjadi gambar (data URL) untuk soal bergambar & puzzle.
   Gaya mengikuti karakter animasi di Opening/Cerita: kepala besar, garis tebal, pipi merah muda. */
(function () {
  'use strict';
  const W = window; if (!W.PPOrang) return;
  const SKIN = { terang: '#f6d6b8', kuning: '#f3cf95', sawo: '#c98b57', gelap: '#9a5b32', legam: '#6b3a1f' };
  const HAIR = { lurus: 'long', keriting: 'curly', gelombang: 'wavy', ikal: 'ikal', kuncir: 'ponytail', pendek: 'short' };
  const cache = {};
  function opts(sp) {
    const base = W.PPOrang.CHARS.siswa.o, o = Object.assign({}, base, { bag: null });
    o.skin = SKIN[sp.kulit] || sp.skinHex || '#e0a877';
    o.hs = HAIR[sp.rambut] || sp.hs || (sp.cewek ? 'ponytail' : 'short');
    if (sp.cewek) { o.skirt = true; o.bottom = sp.bottom || '#3949ab'; o.top = sp.top || '#ffffff'; o.bow = '#ffd54f'; }
    if (sp.top) { o.top = sp.top; if (sp.top !== '#fff' && sp.top !== '#ffffff') o.tie = null; } if (sp.bottom && !sp.cewek) o.bottom = sp.bottom;
    if (sp.mata) o.eye = sp.mata; if (sp.tie === false) o.tie = null; if (sp.flower) o.flower = true; if (sp.glass) o.glass = true;
    o.hair = sp.hair || '#2a1a12';
    return o;
  }
  const ARM = {
    lambai: k => k === 1 ? { ex: 24, ey: -58, hx: 29, hy: -76 } : null,
    sorak: k => ({ ex: k * 25, ey: -62, hx: k * 29, hy: -80 })
  };
  function render(sp, w, h, s, cx, cy, face) {
    const key = JSON.stringify([sp, w, h, s, cx, cy, face]); if (cache[key]) return cache[key];
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d');
    W.PPOrang.draw(c, cx, cy, s, opts(sp), 0, { arah: 'bawah', arm: ARM[sp.aksi], bicara: sp.mood === 'girang' ? 0.6 : false });
    return (cache[key] = cv.toDataURL('image/png'));
  }
  const TALL = { pendek: 1.65, sedang: 2.0, tinggi: 2.4 };
  W.PPOrangImg = {
    /* kepala + bahu */
    head(sp) { return `<img class="ps-ic ps-og" alt="" draggable="false" src="${render(sp || {}, 170, 170, 2.9, 85, 262, 1)}">`; },
    /* seluruh badan */
    bodyUrl(sp) { sp = sp || {}; const s = TALL[sp.tinggi] || 2.1; return render(sp, 130, 214, s, 65, 206, 0); },
    body(sp) { return `<img class="ps-ic ps-og" alt="" draggable="false" src="${this.bodyUrl(sp)}">`; }
  };
})();
