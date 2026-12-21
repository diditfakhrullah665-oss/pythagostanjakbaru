/* Tujuan Pembelajaran: tampilan baru (tema desa pixel), kartu bisa diketuk -> penjelasan bergambar.
   Hanya mengganti tampilan layar; data PP.TUJUAN tidak diubah. Sama untuk guru dan siswa.
   Semua tujuan di PP.TUJUAN ditampilkan (Bab 3 Aku dan Teman-Temanku). */
(function () {
  'use strict';
  if (!window.PP || !PP.screens || typeof PP.screens.tujuan !== 'function') return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const EM = ['palet', 'teman', 'masjid', 'buku', 'hati'].map(n => '<img src="assets/ikon/' + n + '.svg" alt="" draggable="false" style="width:1em;height:1em;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))">'); /* emoji ikon tujuan (menggantikan ikon matematika lama) */
  const IC = ['tj_sisi', 'tj_bukti', 'tj_hitung', 'tj_bangun', 'tj_masalah']; /* nama berkas ikon (aset), dibiarkan */
  const DK = '#3a2012';
    const T = (x, y, t, o) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Pixelify Sans,Nunito,sans-serif" font-weight="700" font-size="' + ((o && o.s) || 15) + '" fill="' + ((o && o.c) || DK) + '"' + (o && o.st ? ' stroke="#fff" stroke-width="3" paint-order="stroke"' : '') + '>' + t + '</text>';
  /* ilustrasi sederhana tiap tujuan: deretan emoji besar dalam SVG */
  const E = (list, cap) => '<svg viewBox="0 0 280 190" role="img" aria-label="' + cap + '"><rect x="6" y="6" width="268" height="178" rx="18" fill="#fff6dc" stroke="' + DK + '" stroke-width="4"/>' +
    list.map((e, k) => '<text x="' + (list.length === 1 ? 140 : 140 + (k - (list.length - 1) / 2) * 78) + '" y="' + (list.length > 4 ? 100 : 108) + '" text-anchor="middle" font-size="' + (list.length > 3 ? 48 : 58) + '">' + e + '</text>').join('') +
    T(140, 168, cap, { s: 15 }) + '</svg>';
  const VIS = [
    E(['⚽', '🚲', '🎨', '📖'], 'Hobi setiap anak berbeda'),
    E(['👧', '🧒', '👦'], 'Ciri fisik boleh berbeda'),
    E(['🕌', '⛪', '🛕', '☸️', '🏮'], 'Enam agama di Indonesia'),
    E(['📖', '🏛️', '🎉', '🙏'], 'Kitab suci, tempat ibadah, hari raya'),
    E(['🤝', '🇮🇩', '❤️'], 'Berbeda tetap bersama')
  ];
  const POIN = [
    ['Hobi adalah kegiatan yang kita sukai dan senang kita lakukan.', 'Hobi bisa dilakukan di rumah dan di sekolah.', 'Hobi setiap teman boleh berbeda.', 'Kita boleh mengajak teman, tetapi tidak memaksa.'],
    ['Ciri fisik ada pada tubuh: rambut, kulit, mata, hidung.', 'Ukuran tubuh juga ciri fisik, ada yang tinggi dan ada yang pendek.', 'Ciri fisik berasal dari suku dan keturunan.', 'Kita tidak boleh mengejek ciri fisik teman.'],
    ['Di Indonesia ada enam agama: Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.', 'Kepercayaan juga dilindungi oleh negara.', 'Setiap orang menjalankan ajaran agama dan kepercayaannya.', 'Kita tidak memaksakan agama kepada orang lain.'],
    ['Setiap agama punya kitab suci, tempat ibadah, dan hari raya.', 'Setiap agama juga punya salam yang berbeda.', 'Simbol agama ada di sekitar kita.', 'Kita menjaga dan tidak mengganggu simbol agama lain.'],
    ['Berbeda-beda tetapi tetap satu: Bhinneka Tunggal Ika.', 'Kita saling menghormati dan saling menghargai.', 'Kita berteman dengan semua teman.', 'Sikap ini sesuai dengan Pancasila.']
  ];
  const detail = (g, i, list) => '<div class="tb-dlg tb-c' + (i + 1) + '" role="dialog" aria-modal="true" aria-labelledby="tbdT">' +
    '<button type="button" class="tb-x" aria-label="Tutup">✕</button>' +
    '<div class="tb-dh"><span class="tb-num big"><b>' + (i + 1) + '</b></span><span class="tb-ic big" style="background:none;display:grid;place-items:center;font-size:56px;line-height:1">' + EM[i % EM.length] + '</span><div><div class="tb-kick">Tujuan ' + (i + 1) + '</div><h3 id="tbdT">' + esc(g.t) + '</h3></div></div>' +
    '<div class="tb-db"><div class="tb-vis">' + VIS[i % VIS.length] + '</div><div class="tb-pt"><p class="tb-lead">' + esc(g.d) + '</p><ul>' + POIN[i % POIN.length].map(p => '<li>' + esc(p) + '</li>').join('') + '</ul></div></div>' +
    '<div class="tb-nav"><button type="button" class="tb-btn prev" ' + (i === 0 ? 'disabled' : '') + '>◀ Sebelumnya</button><span class="tb-dots">' + list.map((_, k) => '<i class="' + (k === i ? 'on' : '') + '"></i>').join('') + '</span><button type="button" class="tb-btn next" ' + (i === list.length - 1 ? 'disabled' : '') + '>Berikutnya ▶</button></div></div>';

  PP.screens.tujuan = function () {
    const list = (PP.TUJUAN || []);
    const cards = list.map((g, i) =>
      '<li style="--i:' + i + '"><button type="button" class="tb-g tb-c' + (i + 1) + '" data-i="' + i + '" aria-label="Tujuan ' + (i + 1) + ': ' + esc(g.t) + '. Ketuk untuk melihat penjelasan">' +
      '<span class="tb-num"><b>' + (i + 1) + '</b></span><span class="tb-ic" style="background:none;display:grid;place-items:center;font-size:44px;line-height:1">' + EM[i % EM.length] + '</span>' +
      '<h3>' + esc(g.t) + '</h3><span class="tb-more">Lihat penjelasan ▸</span><i class="tb-sp"></i></button></li>').join('');
    return {
      html: '<div class="wrap tb-wrap"><div class="tb-board">' +
        '<span class="tb-nail n1"></span><span class="tb-nail n2"></span><span class="tb-nail n3"></span><span class="tb-nail n4"></span>' +
        '<div class="tb-head"><span class="tb-flag" aria-hidden="true"><i></i></span><div><h2>Tujuan Pembelajaran</h2><p>Setelah belajar ini kamu mampu: <b>ketuk kartu</b> untuk melihat penjelasannya.</p></div></div>' +
        '<ol class="tb-list">' + cards + '</ol>' +
        '<div class="tb-btns"><button type="button" class="tb-btn go" data-go="peta">Ke Peta Petualangan</button><button type="button" class="tb-btn mat" data-go="materi_hub">Buka Materi</button></div>' +
        '</div></div>',
      mount(root) {
        let cur = -1, box = null, last = null;
        const close = () => { if (box) { box.remove(); box = null; document.removeEventListener('keydown', key); if (last && last.focus) last.focus(); } };
        const key = e => { if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') go(cur + 1); else if (e.key === 'ArrowLeft') go(cur - 1); };
        const go = i => {
          if (i < 0 || i > list.length - 1) return; cur = i;
          if (box) box.remove();
          box = document.createElement('div'); box.className = 'tb-modal'; box.innerHTML = detail(list[i], i, list);
          (root || document.body).appendChild(box);
          box.addEventListener('click', e => { if (e.target === box) close(); });
          box.querySelector('.tb-x').onclick = close;
          const pv = box.querySelector('.prev'), nx = box.querySelector('.next');
          if (pv) pv.onclick = () => go(cur - 1); if (nx) nx.onclick = () => go(cur + 1);
          const f = box.querySelector('.tb-x'); if (f) f.focus();
          document.removeEventListener('keydown', key); document.addEventListener('keydown', key);
        };
        (root || document).querySelectorAll('.tb-g').forEach(b => b.addEventListener('click', () => { last = b; go(+b.dataset.i); }));
      },
      unmount() { document.querySelectorAll('.tb-modal').forEach(n => n.remove()); }
    };
  };
})();
