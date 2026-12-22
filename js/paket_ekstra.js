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
})();
