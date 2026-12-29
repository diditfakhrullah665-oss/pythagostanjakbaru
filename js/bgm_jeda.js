/* Jeda musik latar: dipakai Desa saat pemain masuk rumah / tempat ibadah / fitur.
   Selama ditahan, semua permintaan musik dicatat tetapi tidak diputar; saat dilepas musik terakhir menyala lagi. */
(function () {
  'use strict';
  const A = window.PPAudio; if (!A || !A.playBgm) return;
  const orig = A.playBgm; let held = false, want = null;
  A.playBgm = function (id) { want = id; return orig.call(A, held ? null : id); };
  window.PPBgmJeda = {
    hold(on) { on = !!on; if (on === held) return; held = on; orig.call(A, on ? null : want); },
    get held() { return held; }
  };
  /* Desa (layar menu) mengirim status baru setiap kali dibuka, jadi tidak perlu pelepasan otomatis di sini */
})();
