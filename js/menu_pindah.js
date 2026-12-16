/* Menu Utama: hapus kartu Integrasi Platform + tombol "Scan QR" yang menempel di video tutor; ikon untuk tombol Jelajah Dunia / Peringkat.
   Kartu "Scan Kamera AR" di kisi menu tetap ada. Bekerja lewat pengamat DOM, tidak mengubah file lain. */
(function () {
  'use strict';
  function fix() {
    try {
      const hub = document.querySelector('.hub'); if (!hub) return;
      hub.querySelectorAll('.menu-card[data-go="integrasi"]').forEach(x => x.remove());
      // tombol Scan QR di sekitar video tutor (bukan kartu di kisi menu)
      document.querySelectorAll('button, a, div').forEach(el => {
        if (el.closest('.menu-card, .menu-grid, #dock, #hud')) return;
        if (el.children.length > 3) return;
        const tx = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (/^(📷\s*)?Scan QR$/i.test(tx) && (el.matches('.pp-scan-top') || el.closest('.pg-cell, .hub-vid, #ppTutor, .hub-side') || el.closest('.hub'))) el.remove();
      });
      const ik = { jelajah: 'jelajah_dunia', papan: 'dk_nilai' };
      hub.querySelectorAll('.pc-btns [data-go]').forEach(btn => {
        const f = ik[btn.dataset.go]; if (!f || btn.querySelector('.pb-ic')) return;
        const i = document.createElement('img'); i.className = 'pb-ic'; i.alt = ''; i.setAttribute('aria-hidden', 'true'); i.src = 'assets/ui/ikon/' + f + '.svg';
        btn.insertBefore(i, btn.firstChild);
      });
    } catch (e) { console.warn('[menu_pindah]', e); }
  }
  let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(fix, 60); }).observe(document.body, { childList: true, subtree: true });
  fix();
})();
