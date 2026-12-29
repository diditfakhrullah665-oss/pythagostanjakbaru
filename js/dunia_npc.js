/* =========================================================
   DUNIA NPC — layar utama (#menu) berupa desa pixel. Setiap NPC memegang satu fitur DI SAPA
   dan bernama sesuai fitur itu. Bicara -> "Ya, ke sana!" -> fitur aslinya terbuka.
   Tombol "Kembali ke Desa" (dan Beranda/tombol kembali aplikasi) membawa pulang ke desa.
   Game ada di dunia/ (iframe). Daftar NPC dan teks: dunia/js/data.js.
   Menu kartu lama tetap ada di #menu_klasik.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP) return;
  const S = () => window.PPStore;
  const ROUTES = ['pendahuluan', 'tujuan', 'absen', 'pengaturan', 'planning', 'papan', 'materi_hub', 'peta', 'jelajah', 'games', 'desa', 'petualangan', 'kuis', 'stasiun_hub', 'stasiun', 'scan_ar', 'presentasi', 'offline', 'nilai', 'refleksi', 'lomba', 'desa_rekap', 'menu_klasik'];
  const GURU = ['planning', 'desa_rekap'];
  const teacher = () => { try { return !!PP.isTeacher(); } catch (e) { return false; } };

  if (PP.screens.menu && !PP.screens.menu_klasik) PP.screens.menu_klasik = PP.screens.menu;

  const myKey = () => { const av = (S().data || {}).avatar || '', X = window.PPOX; if (X && X.is(av)) return av; return /girl|hijab|cewek|_p$/i.test(av) ? (teacher() ? 'oxg_gjilbab_P' : 'ox_sdjilbab_P') : (teacher() ? 'oxg_gbatik_L' : 'ox_sd_L'); };
  PP.screens.menu = function () {
    let onMsg = null, ifr = null, keyFwd = null;
    return {
      html: `<div class="dn-wrap" id="dnWrap"><iframe class="dn-frame" title="Dunia DI SAPA" src="dunia/index.html" allow="autoplay; fullscreen; camera" allowfullscreen></iframe></div>`,
      mount(root) {
        ifr = root.querySelector('.dn-frame');
        /* penutup "Memuat desa…" sampai dunia siap (atau maksimal 7 dtk) */
        try {
          const wrap = root.querySelector('.dn-wrap'), ld = document.createElement('div'); ld.className = 'dn-load';
          ld.innerHTML = '<div class="dn-ld-box"><i></i><i></i><i></i><b>Memuat Desa DI SAPA…</b></div>'; wrap.appendChild(ld);
          const rm = () => { ld.classList.add('out'); setTimeout(() => ld.remove(), 400); removeEventListener('message', rdy); };
          const rdy = () => { }, poll = setInterval(() => { try { const c = ifr.contentDocument.querySelector('canvas'); if (c && c.width) { const d = c.getContext('2d').getImageData(c.width / 2 | 0, c.height / 2 | 0, 1, 1).data; if (d[3] > 0) { clearInterval(poll); setTimeout(rm, 250); } } } catch (e) { } }, 200);
          setTimeout(() => { clearInterval(poll); rm(); }, 8000);
        } catch (e) { }
        document.body.classList.add('dn-on'); try { delete PP._dnBack; } catch (e) { } PP._dnBack = false; syncBack();
        const send = () => {
          try {
            const me = S().data;
            ifr.contentWindow.postMessage({ src: 'pp', type: 'identity', nama: me.name || 'Siswa', char: PP.Pix ? PP.Pix.char() : '', key: myKey(), guru: teacher() }, location.origin === 'null' ? '*' : location.origin);
          } catch (e) { }
        };
        onMsg = e => {
          if (!ifr || e.source !== ifr.contentWindow) return;
          if (location.origin !== 'null' && e.origin !== location.origin) return;
          const m = e.data; if (!m || m.src !== 'dunia') return;
          if (m.type === 'ready') send();
          else if (m.type === 'bgm') { try { window.PPBgmJeda && PPBgmJeda.hold(!!m.jeda); } catch (x) { } }
          else if (m.type === 'pilih') { if (window.PPOXPick) PPOXPick.open({ guru: teacher(), key: myKey(), nama: (S().data || {}).name }).then(r => { if (!r) return; S().data.avatar = r.key; try { S().save(); } catch (x) { } send(); }); }
          else if (m.type === 'keluar') { try { const b = document.querySelector('[data-act="exit-game"]'); if (b) b.click(); } catch (x) { } }
          else if (m.type === 'go') {
            const r = String(m.route || '');
            if (ROUTES.indexOf(r) < 0 || !PP.screens[r]) { try { PP.ui.toast('Fitur belum tersedia.'); } catch (x) { } return; }
            if (GURU.indexOf(r) >= 0 && !teacher()) { try { PP.ui.toast('Fitur ini khusus guru.'); } catch (x) { } return; }
            PP._dnBack = true; PP.go(r);
          }
        };
        addEventListener('message', onMsg);
        const focusIt = () => { try { ifr.focus(); ifr.contentWindow.focus(); } catch (x) { } };
        ifr.addEventListener('load', () => { setTimeout(send, 80); setTimeout(send, 700); focusIt(); setTimeout(focusIt, 300); });
        /* tombol keyboard dari halaman induk diteruskan ke game (tanpa perlu klik layar) */
        const KEYS = /^(arrow(up|down|left|right)| |enter|escape|[wasdf])$/i;
        keyFwd = e => {
          if (!ifr || !document.body.classList.contains('dn-on') || e.metaKey || e.ctrlKey || e.altKey) return;
          if (document.activeElement === ifr) return;            // iframe sudah fokus sendiri
          if (/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '')) return;
          if (!KEYS.test(e.key)) return;
          e.preventDefault();
          try { ifr.contentWindow.postMessage({ src: 'pp', type: 'key', down: e.type === 'keydown', key: e.key }, location.origin === 'null' ? '*' : location.origin); } catch (x) { }
        };
        addEventListener('keydown', keyFwd, true); addEventListener('keyup', keyFwd, true);
        focusIt(); setTimeout(focusIt, 600); setTimeout(focusIt, 1500);
      },
      unmount() {
        if (keyFwd) { removeEventListener('keydown', keyFwd, true); removeEventListener('keyup', keyFwd, true); keyFwd = null; }
        if (onMsg) removeEventListener('message', onMsg);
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
    const back = document.getElementById('hudBack');
    if (!back) return;
    if (!b) {
      b = document.createElement('button'); b.id = 'dnBack'; b.type = 'button'; b.className = 'dn-back nosfx';
      b.setAttribute('aria-label', 'Kembali ke Desa'); b.title = 'Kembali ke Desa';
      b.innerHTML = '<span class="dn-bi" aria-hidden="true">🏘️</span><span class="dn-bt">Desa</span>'; b.onclick = () => { PP._dnBack = false; b.remove(); PP.go('menu'); };
    }
    /* di dalam bilah atas (HUD), tepat di sebelah tombol kembali: tidak pernah menimpa isi layar */
    if (b.previousElementSibling !== back) back.after(b);
  }
  new MutationObserver(() => { clearTimeout(syncBack._t); syncBack._t = setTimeout(syncBack, 80); }).observe(document.body, { attributes: true, attributeFilter: ['data-screen'] });

  const st = document.createElement('style'); st.id = 'dn-css';
  st.textContent = `.dn-wrap{position:fixed;inset:0;z-index:800;background:#3f8a37}
  .dn-frame{width:100%;height:100%;border:0;display:block}
  .dn-back{flex:none;display:inline-flex;align-items:center;gap:5px;height:38px;padding:0 12px 0 8px;border-radius:12px;border:3px solid #2b1a12;background:linear-gradient(#ffe27a,#f2b81f);color:#2b1a12;font:900 .85rem/1 var(--display,inherit);box-shadow:0 3px 0 #2b1a12,inset 0 2px 0 rgba(255,255,255,.5);cursor:pointer;animation:dnBi .4s cubic-bezier(.2,1.4,.4,1) both,dnPulse 1.5s ease-in-out .6s infinite;transition:transform .12s,filter .12s}
  .dn-bi{font-size:1.15rem;line-height:1}
  .dn-back:hover{filter:brightness(1.07);transform:translateY(-1px)}
  .dn-back:active{transform:translateY(2px);box-shadow:0 1px 0 #2b1a12}
  @keyframes dnBi{from{opacity:0;transform:scale(.7)}}@keyframes dnPulse{0%,100%{transform:scale(1);box-shadow:0 3px 0 #2b1a12,0 0 0 0 rgba(255,210,63,.85)}50%{transform:scale(1.08);box-shadow:0 3px 0 #2b1a12,0 0 0 9px rgba(255,210,63,0)}}.dn-back:hover,.dn-back:active{animation:none}@media (prefers-reduced-motion:reduce){.dn-back{animation:none}}
  @media (max-width:560px){.dn-back{padding:0;width:38px;justify-content:center}.dn-bt{display:none}}
  body.dn-on #hud,body.dn-on #dock,body.dn-on #npcFloat,body.dn-on #calcDock,body.dn-on #jba-host,body.dn-on #audioBtn,body.dn-on #a11yRead,body.dn-on #wm,body.dn-on .x3-fw{display:none!important}
  @media (max-height:520px){.dn-back{height:34px}}`;
  document.head.appendChild(st);
})();
