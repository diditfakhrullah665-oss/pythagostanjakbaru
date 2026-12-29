/* =========================================================
   PUZZLE SERU (rute #puzzle_bab) — 6 puzzle bergambar + Kenalan + Rapor nilai.
   Paket mandiri di folder /puzzle-bab/, dipasang dalam iframe supaya CSS dan nama global-nya
   (PPOrang, PPAdegan, dll) tidak bentrok dengan aplikasi. Tombol hub memberi pesan 'go' ke aplikasi.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP || !PP.screens) return;
  PP.screens.puzzle_bab = function () {
    let onMsg = null;
    return {
      html: '<div class="pzb-wrap"><iframe class="pzb-frame" title="Puzzle Seru" src="puzzle-bab/index.html" allow="autoplay"></iframe></div>',
      mount(root) {
        document.body.classList.add('pzb-on');
        const ifr = root.querySelector('.pzb-frame');
        onMsg = e => {
          if (!ifr || e.source !== ifr.contentWindow) return;
          if (location.origin !== 'null' && e.origin !== location.origin) return;
          const m = e.data; if (!m || m.src !== 'puzzle' || m.type !== 'go') return;
          const r = String(m.kode || 'menu'); PP.go(PP.screens[r] ? r : 'menu');
        };
        addEventListener('message', onMsg);
      },
      unmount() {
        if (onMsg) removeEventListener('message', onMsg); onMsg = null;
        document.body.classList.remove('pzb-on');
      }
    };
  };
  const st = document.createElement('style'); st.id = 'pzb-css';
  st.textContent = '.pzb-wrap{position:fixed;inset:0;z-index:800;background:#1b1426}.pzb-frame{width:100%;height:100%;border:0;display:block}body.pzb-on #hud,body.pzb-on #dock,body.pzb-on #npcFloat,body.pzb-on #calcDock,body.pzb-on #jba-host,body.pzb-on #audioBtn,body.pzb-on #a11yRead,body.pzb-on .x3-fw{display:none!important}';
  document.head.appendChild(st);
})();
