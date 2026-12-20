/* =========================================================
   DUNIA NPC — layar utama (#menu) berupa desa pixel. Setiap NPC memegang satu fitur ZAPIN
   dan bernama sesuai fitur itu. Bicara -> "Ya, ke sana!" -> fitur aslinya terbuka.
   Tombol "Kembali ke Desa" (dan Beranda/tombol kembali aplikasi) membawa pulang ke desa.
   Game ada di dunia/ (iframe). Daftar NPC dan teks: dunia/js/data.js.
   Menu kartu lama tetap ada di #menu_klasik.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP) return;
  const S = () => window.PPStore;
  const ROUTES = ['pendahuluan', 'tujuan', 'absen', 'pengaturan', 'planning', 'papan', 'materi_hub', 'peta', 'jelajah', 'games', 'desa', 'petualangan', 'kuis', 'stasiun_hub', 'stasiun', 'scan_ar', 'presentasi', 'offline', 'nilai', 'refleksi', 'lomba', 'desa_rekap'];
  const GURU = ['planning', 'desa_rekap'];
  const teacher = () => { try { return !!PP.isTeacher(); } catch (e) { return false; } };

  if (PP.screens.menu && !PP.screens.menu_klasik) PP.screens.menu_klasik = PP.screens.menu;

  PP.screens.menu = function () {
    let onMsg = null, ifr = null, fit = null;
    return {
      html: `<div class="dn-wrap" id="dnWrap"><iframe class="dn-frame" title="Dunia ZAPIN" src="dunia/index.html" allow="autoplay"></iframe></div>`,
      mount(root) {
        ifr = root.querySelector('.dn-frame');
        document.body.classList.add('dn-on'); try { delete PP._dnBack; } catch (e) { } PP._dnBack = false; syncBack();
        const place = () => {
          const w = document.getElementById('dnWrap'); if (!w) return;
          const h = document.getElementById('hud'), d = document.getElementById('dock');
          const top = h ? Math.max(0, h.getBoundingClientRect().bottom) : 0, bot = d ? Math.max(0, innerHeight - d.getBoundingClientRect().top) : 0;
          w.style.top = top + 'px'; w.style.bottom = bot + 'px';
        };
        fit = place; place(); addEventListener('resize', place); setTimeout(place, 300); setTimeout(place, 1200);
        const send = () => {
          try {
            const me = S().data;
            ifr.contentWindow.postMessage({ src: 'pp', type: 'identity', nama: me.name || 'Siswa', char: PP.Pix ? PP.Pix.char() : '', guru: teacher() }, location.origin === 'null' ? '*' : location.origin);
          } catch (e) { }
        };
        onMsg = e => {
          if (!ifr || e.source !== ifr.contentWindow) return;
          if (location.origin !== 'null' && e.origin !== location.origin) return;
          const m = e.data; if (!m || m.src !== 'dunia') return;
          if (m.type === 'ready') send();
          else if (m.type === 'go') {
            const r = String(m.route || '');
            if (ROUTES.indexOf(r) < 0 || !PP.screens[r]) { try { PP.ui.toast('Fitur belum tersedia.'); } catch (x) { } return; }
            if (GURU.indexOf(r) >= 0 && !teacher()) { try { PP.ui.toast('Fitur ini khusus guru.'); } catch (x) { } return; }
            PP._dnBack = true; PP.go(r);
          }
        };
        addEventListener('message', onMsg);
        ifr.addEventListener('load', () => { setTimeout(send, 80); setTimeout(send, 700); });
      },
      unmount() {
        if (onMsg) removeEventListener('message', onMsg);
        if (fit) removeEventListener('resize', fit);
        document.body.classList.remove('dn-on');
        try { if (ifr) ifr.src = 'about:blank'; } catch (e) { }
      }
    };
  };

  /* tombol "Kembali ke Desa" di semua layar fitur yang dibuka lewat NPC */
  function syncBack() {
    let b = document.getElementById('dnBack');
    const sc = document.body.dataset.screen;
    const show = PP._dnBack && sc && sc !== 'menu' && !document.body.classList.contains('dsa-on');
    if (!show) { if (b) b.remove(); if (sc === 'menu') PP._dnBack = false; return; }
    if (!b) {
      b = document.createElement('button'); b.id = 'dnBack'; b.type = 'button'; b.className = 'dn-back';
      b.innerHTML = '🏘️ Kembali ke Desa'; b.onclick = () => { PP._dnBack = false; b.remove(); PP.go('menu'); };
      document.body.appendChild(b);
    }
  }
  new MutationObserver(() => { clearTimeout(syncBack._t); syncBack._t = setTimeout(syncBack, 80); }).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });

  const st = document.createElement('style'); st.id = 'dn-css';
  st.textContent = `.dn-wrap{position:fixed;left:0;right:0;top:56px;bottom:72px;z-index:20;background:#1b1426}
  .dn-frame{width:100%;height:100%;border:0;display:block}
  .dn-back{position:fixed;right:calc(10px + env(safe-area-inset-right));bottom:86px;z-index:60;min-height:44px;padding:0 16px;border-radius:14px;border:3px solid #2b1a12;background:#ffd23d;color:#2b1a12;font:800 15px/1 inherit;box-shadow:0 3px 0 #2b1a12;cursor:pointer}
  .dn-back:active{transform:translateY(2px);box-shadow:0 1px 0 #2b1a12}
  body.dn-on #npcFloat,body.dn-on #calcDock{display:none!important}
  @media (max-height:520px){.dn-back{bottom:70px;min-height:40px}}`;
  document.head.appendChild(st);
})();
