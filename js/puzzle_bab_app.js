/* =========================================================
   PUZZLE SERU (rute #puzzle_bab) — 6 puzzle bergambar (Susun Gambar, Susun Huruf, Pasang Kartu,
   Hubungkan, Setuju/Tidak, Cari Kata). Paket mandiri di folder /puzzle-bab/.
   Aman: file dimuat HANYA saat layar dibuka; memakai PPOrang milik aplikasi; adegan memakai PPAdeganPZ
   (tidak menimpa PPAdegan milik Kartu Materi); tidak mengubah layar lain.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP || !PP.screens) return;
  const BASE = 'puzzle-bab/';
  let memuat = null;
  const muatCss = () => new Promise(res => {
    if (document.getElementById('pzbCss')) return res();
    const l = document.createElement('link'); l.id = 'pzbCss'; l.rel = 'stylesheet'; l.href = BASE + 'puzzle-bab.css';
    l.onload = l.onerror = () => res(); document.head.appendChild(l);
  });
  const muatJs = f => new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = BASE + f; s.onload = res; s.onerror = () => rej(new Error('gagal ' + f)); document.head.appendChild(s);
  });
  function muat() {
    if (window.PuzzleBab && window.DATA_PUZZLE) return Promise.resolve();
    if (!memuat) memuat = muatCss().then(() => muatJs('adegan.js')).then(() => muatJs('data-puzzle.js')).then(() => muatJs('puzzle-bab.js')).catch(e => { memuat = null; throw e; });
    return memuat;
  }
  PP.screens.puzzle_bab = function () {
    let hidup = true, jalan = false;
    return {
      html: '<div class="wrap"><div class="panel fill pad" style="display:flex;align-items:center;justify-content:center"><b>Menyiapkan puzzle…</b></div></div>',
      mount() {
        muat().then(() => {
          if (!hidup || !window.PuzzleBab) return;
          jalan = true;
          PuzzleBab.mulai({
            judul: 'Puzzle Seru', subjudul: 'Aku dan Teman-Temanku', maskot: 'bela', kunciPenyimpanan: 'pp_puzzle_bintang',
            hub: [['menu', '🏠', 'Menu'], ['materi_hub', '📖', 'Materi'], ['games', '🎮', 'Game'], ['kuis', '📝', 'Kuis']],
            navigasi: kode => { try { PuzzleBab.tutup(); } catch (e) { } jalan = false; PP.go(kode || 'menu'); }
          });
        }).catch(() => { if (hidup) PP.ui && PP.ui.toast && PP.ui.toast('Puzzle belum bisa dimuat. Periksa koneksi lalu coba lagi.'); });
      },
      unmount() { hidup = false; if (jalan) { try { PuzzleBab.tutup(); } catch (e) { } jalan = false; } }
    };
  };
})();
