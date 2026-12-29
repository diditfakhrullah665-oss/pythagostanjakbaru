/* Paket tambahan Bab 3: Cerita Pilihan, Kartu Materi (adegan animasi), Opening.
   Semua dimuat di iframe (ekstra/...) supaya CSS/JS-nya tidak bentrok dengan aplikasi. */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || !PP.screens) return;
  function frameScreen(src, cls) {
    return function () {
      let onMsg = null;
      return {
        html: `<div class="wrap ek-wrap"><iframe class="ek-frame" src="${src}" title="Layar ${cls}" allow="autoplay; fullscreen"></iframe></div>`,
        mount(root) {
          document.body.classList.add('ek-on');
          const ifr = root.querySelector('iframe');
          onMsg = e => {
            if (!ifr || e.source !== ifr.contentWindow) return;
            const m = e.data; if (!m || m.src !== 'ekstra') return;
            if (m.type === 'go') { const r = String(m.route || 'menu'); PP.go(PP.screens[r] ? r : 'menu'); }
            else if (m.type === 'selesai') { try { const S = window.PPStore; if (S) { S.addXP(Math.max(1, +m.bintang || 1) * 5, true); S.checkBadges(); } } catch (x) { } }
          };
          addEventListener('message', onMsg);
        },
        unmount() { document.body.classList.remove('ek-on'); if (onMsg) removeEventListener('message', onMsg); }
      };
    };
  }
  PP.screens.cerita = frameScreen('ekstra/cerita/index.html', 'cerita');
  PP.screens.kartu_adegan = frameScreen('ekstra/kartu/index.html', 'kartu');
  PP.screens.opening = function () {
    let v = null;
    return {
      html: `<div class="ek-op"><video id="ekV" playsinline preload="auto"></video><button type="button" class="ek-skip" id="ekSkip" hidden>Lewati ▶▶</button>
        <div class="ek-start" id="ekStart"><h1>Aku &amp; Teman-Temanku</h1><p>Pendidikan Pancasila · Kelas II · Bab 3</p><button type="button" class="ek-btn" id="ekGo">▶ Putar Opening</button></div>
        <div class="ek-start" id="ekEnd" hidden><h1>Berbeda itu Indah!</h1><button type="button" class="ek-btn" id="ekNext">Mulai Petualangan ▶</button><button type="button" class="ek-btn alt" id="ekAgain">Putar ulang</button></div></div>`,
      mount(root) {
        document.body.classList.add('ek-on');
        v = root.querySelector('#ekV'); const $ = s => root.querySelector(s);
        v.src = innerHeight > innerWidth ? 'assets/opening/opening_v.mp4' : 'assets/opening/opening_h.mp4';
        const done = () => { try { v.pause(); } catch (x) { } $('#ekSkip').hidden = true; $('#ekEnd').hidden = false; };
        $('#ekGo').onclick = () => { $('#ekStart').hidden = true; $('#ekSkip').hidden = false; v.currentTime = 0; v.play().catch(() => { v.muted = true; v.play().catch(() => { }); }); };
        v.onended = done; $('#ekSkip').onclick = done;
        $('#ekNext').onclick = () => PP.go('menu');
        $('#ekAgain').onclick = () => { $('#ekEnd').hidden = true; $('#ekSkip').hidden = false; v.currentTime = 0; v.play().catch(() => { }); };
      },
      unmount() { document.body.classList.remove('ek-on'); try { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } } catch (x) { } }
    };
  };
  PP.screens.video_animasi = function () {
    let v = null;
    return {
      html: `<div class="va-wrap"><div class="va-bar"><button type="button" id="vaBack">◀ Kembali</button><b>Video Animasi · Hobi dan Ciri Fisik</b></div>
        <div class="va-stage"><video id="vaV" playsinline preload="auto" controls controlsList="nodownload" poster="assets/video/bab3/animasi_hobi_ciri_fisik.jpg" src="assets/video/bab3/animasi_hobi_ciri_fisik.mp4"></video>
        <button type="button" class="pd-vplay" id="vaPlay" aria-label="Putar video">▶</button>
        <div class="va-after" id="vaEnd" hidden><h2>Berbeda itu Indah!</h2><button type="button" class="ek-btn" id="vaKuis">Latihan Soal ▶</button><button type="button" class="ek-btn alt" id="vaAgain">Putar ulang</button></div></div></div>`,
      mount(root) {
        document.body.classList.add('ek-on'); const $ = x => root.querySelector(x); v = $('#vaV');
        const upd = () => { $('#vaPlay').hidden = !v.paused; };
        v.onplay = () => { $('#vaEnd').hidden = true; upd(); }; v.onpause = upd;
        v.onended = () => { upd(); $('#vaEnd').hidden = false; try { PPStore.data.k2 = PPStore.data.k2 || {}; PPStore.data.k2.videoAnimasi = true; PPStore.save(); } catch (e) { } };
        $('#vaPlay').onclick = () => v.play().catch(() => { v.muted = true; v.play().catch(() => { }); });
        $('#vaBack').onclick = () => PP.go('materi_hub');
        $('#vaKuis').onclick = () => PP.go('kuis');
        $('#vaAgain').onclick = () => { v.currentTime = 0; v.play().catch(() => { }); };
      },
      unmount() { document.body.classList.remove('ek-on'); try { if (v) { v.pause(); v.removeAttribute('src'); v.load(); } } catch (x) { } }
    };
  };
  /* Opening layar penuh: diputar SETELAH login (nama, sekolah, karakter), untuk guru maupun siswa, lalu masuk ke dunia NPC */
  (function () {
    const SRC = 'assets/video/bab3/opening_sinkron.mp4';
    function play(after) {
      if (document.getElementById('opSync')) return;
      let fin = false;
      const box = document.createElement('div'); box.id = 'opSync'; box.className = 'op-sync';
      box.innerHTML = '<video playsinline preload="auto" poster="assets/video/bab3/opening_sinkron.jpg"></video><button type="button" class="op-skip">Lewati ▶▶</button>';
      document.body.appendChild(box);
      const v = box.querySelector('video');
      const done = () => {
        if (fin) return; fin = true;
        try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) { }
        try { if (document.fullscreenElement) document.exitFullscreen(); else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen(); } catch (e) { }
        box.remove(); after();
      };
      try { const f = box.requestFullscreen || box.webkitRequestFullscreen; if (f) { const r = f.call(box); if (r && r.catch) r.catch(() => { }); } } catch (e) { }
      v.onended = done; v.onerror = done; box.querySelector('.op-skip').onclick = done;
      v.src = SRC;
      v.play().catch(() => { v.muted = true; v.play().catch(done); });
    }
    window.PPOpening = { play };
    const go0 = PP.go;
    PP.go = function (route) {
      const r = String(route || '');
      if (/^profil(-guru)?$/.test(r) && PP.registered && !PP.registered()) PP.ctx.openingDue = true;      // sedang login/daftar
      if (r === 'menu' && PP.ctx.openingDue) {
        PP.ctx.openingDue = false; const args = arguments, self = this;
        play(() => go0.apply(self, args)); return;
      }
      return go0.apply(this, arguments);
    };
  })();
})();
