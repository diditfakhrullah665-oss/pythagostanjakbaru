/* Tujuan Pembelajaran: tampilan baru (tema desa pixel).
   Hanya mengganti tampilan layar; data PP.TUJUAN tidak diubah.
   Tujuan no. 1 dan 2 lama tidak ditampilkan, tujuan 3-7 lama dinomori ulang menjadi 1-5. */
(function () {
  'use strict';
  if (!window.PP || !PP.screens || typeof PP.screens.tujuan !== 'function') return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IC = ['tj_sisi', 'tj_bukti', 'tj_hitung', 'tj_bangun', 'tj_masalah'];
  PP.screens.tujuan = function () {
    const list = (PP.TUJUAN || []).slice(2);
    const li = list.map((g, i) =>
      '<li class="tb-g tb-c' + (i + 1) + '" style="--i:' + i + '"><span class="tb-num"><b>' + (i + 1) + '</b></span>' +
      '<span class="tb-ic" style="background-image:url(assets/ui/ikon/' + IC[i % IC.length] + '.svg)"></span>' +
      '<div class="tb-tx"><h3>' + esc(g.t) + '</h3><p>' + esc(g.d) + '</p></div><i class="tb-sp"></i></li>').join('');
    return { html: '<div class="wrap tb-wrap"><div class="tb-board">' +
      '<span class="tb-nail n1"></span><span class="tb-nail n2"></span><span class="tb-nail n3"></span><span class="tb-nail n4"></span>' +
      '<div class="tb-head"><span class="tb-flag" aria-hidden="true"><i></i></span><div><h2>Tujuan Pembelajaran</h2><p>Setelah mengikuti pembelajaran ini, kamu diharapkan mampu:</p></div></div>' +
      '<ol class="tb-list">' + li + '</ol>' +
      '<div class="tb-btns"><button type="button" class="tb-btn go" data-go="peta">Ke Peta Petualangan</button><button type="button" class="tb-btn mat" data-go="materi_hub">Buka Materi</button></div>' +
      '</div></div>' };
  };
})();
