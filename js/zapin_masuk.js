/* =====================================================
   LAYAR MASUK DI SAPA — setelah siswa/guru selesai mengisi data (nama, sekolah, kelas, karakter, kode ruangan),
   tampil loading beberapa detik dengan Lembar Identitas DI SAPA sebesar layar, baru masuk ke Menu Utama.
   Hanya menyela perpindahan layar SEKALI, tepat setelah pendaftaran pertama selesai. Tidak mengubah fitur lain.
   Atur lama tampil: DURASI (milidetik).
   ===================================================== */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || typeof PP.go !== 'function') return;
  const DURASI = 6000, BISA_LEWATI = 3000;
  const PESAN = ['Menyiapkan desa teman-temanmu…', 'Memanggil para NPC penjaga…', 'Membuka pos hobi dan ciri fisik…', 'Menyusun lembaran agama dan kepercayaan…', 'Siap bertualang!'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const css = `
  #zpMasuk{position:fixed;inset:0;z-index:9700;display:flex;flex-direction:column;overflow:hidden;font-family:Nunito,system-ui,sans-serif;color:#0E2F5A;
    background:radial-gradient(ellipse at 28% 40%,#fffbe0 0,#ffe9a8 38%,#ffcf5e 100%);opacity:0;transition:opacity .35s ease}
  #zpMasuk.on{opacity:1}#zpMasuk.out{opacity:0}
  #zpMasuk .zm-pita{flex:none;height:clamp(18px,4vh,28px);background:url(assets/img/pita_disapa.svg) repeat-x left center/auto 100%;box-shadow:0 3px 0 rgba(74,10,24,.35);position:relative;z-index:2}
  #zpMasuk .zm-pita.b{box-shadow:0 -3px 0 rgba(74,10,24,.35)}
  #zpMasuk .zm-sheet{flex:1 1 auto;min-height:0;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.25fr);gap:clamp(10px,3vw,40px);align-items:center;padding:clamp(8px,2.5vh,26px) clamp(14px,4vw,56px)}
  #zpMasuk .zm-logo{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:0;height:100%}
  #zpMasuk .zm-logo img{max-width:100%;max-height:calc(100% - 3.4rem);width:auto;height:auto;object-fit:contain;filter:drop-shadow(0 6px 0 rgba(74,10,24,.2)) drop-shadow(0 0 22px rgba(255,200,61,.6));animation:zmBob 3.4s ease-in-out infinite}
  @keyframes zmBob{50%{transform:translateY(-8px)}}
  #zpMasuk .zm-eq{margin-top:1vh;padding:3px 16px;border:3px solid #0E2F5A;border-radius:12px;background:#fff6d8;font-weight:900;font-size:clamp(.9rem,2.6vh,1.35rem);box-shadow:0 3px 0 #0E2F5A;white-space:nowrap}
  #zpMasuk .zm-txt{min-width:0;display:flex;flex-direction:column;gap:clamp(4px,1.2vh,12px);min-height:0}
  #zpMasuk .zm-hi{margin:0;font-weight:900;font-size:clamp(.85rem,2.4vh,1.2rem);color:#1B5FB0}
  #zpMasuk h2{margin:0;font:900 clamp(2rem,9vh,4.4rem)/.95 Nunito,sans-serif;color:#1B5FB0;letter-spacing:2px;text-shadow:0 3px 0 rgba(255,226,122,.9)}
  #zpMasuk .zm-full{margin:0;font-weight:800;color:#2a4a7a;font-size:clamp(.72rem,2.1vh,1.1rem);line-height:1.3}
  #zpMasuk .zm-full b{color:#1B5FB0;font-size:1.12em}
  #zpMasuk .zm-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(5px,1.2vh,12px)}
  #zpMasuk .zm-c{padding:clamp(5px,1.2vh,11px) clamp(8px,1.4vw,14px);border:3px solid #e9c46a;border-radius:12px;background:#fffaf0;box-shadow:0 2px 0 rgba(74,10,24,.25)}
  #zpMasuk .zm-c b{display:block;font-size:clamp(.74rem,2vh,1.05rem)}
  #zpMasuk .zm-c p{margin:2px 0 0;font-size:clamp(.62rem,1.7vh,.9rem);line-height:1.25;font-weight:700;color:#5a3a1a}
  #zpMasuk .zm-pal{display:flex;gap:clamp(4px,.8vw,9px)}
  #zpMasuk .zm-sw{flex:1;border:3px solid #0E2F5A;border-radius:9px;overflow:hidden;background:#fff;font-size:clamp(.5rem,1.4vh,.7rem);font-weight:800;line-height:1.15}
  #zpMasuk .zm-sw i{display:block;height:clamp(14px,3.4vh,30px)}#zpMasuk .zm-sw span{display:block;padding:2px 5px}
  #zpMasuk .zm-load{flex:none;padding:clamp(6px,1.6vh,14px) clamp(14px,4vw,56px) clamp(8px,2vh,18px);display:flex;flex-direction:column;gap:5px;align-items:center;background:linear-gradient(rgba(74,10,24,0),rgba(74,10,24,.12))}
  #zpMasuk .zm-msg{margin:0;font-weight:900;font-size:clamp(.8rem,2.3vh,1.1rem);color:#0E2F5A;min-height:1.3em}
  #zpMasuk .zm-bar{position:relative;width:min(760px,100%);height:clamp(16px,3.4vh,26px);padding:3px;border-radius:15px;background:#0E2F5A;border:3px solid #FFE27A;box-shadow:0 4px 0 rgba(0,0,0,.3);box-sizing:border-box}
  #zpMasuk .zm-fill{display:block;height:100%;width:0;border-radius:11px;background:linear-gradient(90deg,#E39A0A,#FFC83D,#FFF0A0,#FFC83D,#E39A0A);background-size:200% 100%;animation:zmFlow 2.4s linear infinite;box-shadow:inset 0 -4px 0 rgba(120,60,0,.3)}
  @keyframes zmFlow{to{background-position:-200% 0}}
  #zpMasuk .zm-ship{position:absolute;top:-24px;left:0;width:34px;transform:translateX(-50%);transition:left .2s linear;pointer-events:none}
  #zpMasuk .zm-ship svg{display:block;width:100%;height:auto;filter:drop-shadow(0 2px 0 rgba(0,0,0,.3))}
  #zpMasuk .zm-go{display:none;margin-top:2px;padding:8px 26px;border:4px solid #0E2F5A;border-radius:16px;cursor:pointer;color:#0E2F5A;font:900 clamp(.95rem,2.6vh,1.25rem) Nunito,sans-serif;background:linear-gradient(#FFF0A0,#FFC83D 55%,#E39A0A);box-shadow:0 5px 0 #0E2F5A}
  #zpMasuk .zm-go.on{display:block}#zpMasuk .zm-go:active{transform:translateY(3px);box-shadow:0 2px 0 #0E2F5A}
  @media (max-aspect-ratio:1/1),(max-width:700px){
    #zpMasuk .zm-sheet{grid-template-columns:1fr;grid-template-rows:minmax(0,.9fr) auto;align-content:center;gap:6px;padding:8px 14px}
    #zpMasuk .zm-logo{height:100%}#zpMasuk .zm-txt{align-items:center;text-align:center}
    #zpMasuk h2{font-size:clamp(1.6rem,6.5vh,3rem)}#zpMasuk .zm-grid{text-align:left}
    #zpMasuk .zm-c p{display:none}#zpMasuk .zm-pal{display:none}#zpMasuk .zm-full{font-size:clamp(.66rem,1.7vh,.9rem)}}
  #zpMasuk .zm-scene{position:absolute;inset:0;z-index:0}
  #zpMasuk .zm-pita,#zpMasuk .zm-sheet,#zpMasuk .zm-load{position:relative;z-index:2}
  #zpMasuk .zm-txt{background:rgba(255,250,235,.84);border:3px solid #e9c46a;border-radius:18px;padding:clamp(8px,1.6vh,16px) clamp(10px,1.6vw,20px);box-shadow:0 4px 0 rgba(74,10,24,.25)}
  #zpMasuk .zm-c{display:flex;align-items:center;gap:10px}
  #zpMasuk .zm-ic{width:clamp(30px,6.5vh,52px);height:clamp(30px,6.5vh,52px);object-fit:contain;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35));flex:none;animation:zmBob 1.8s ease-in-out infinite alternate}
  #zpMasuk .zm-strip{display:flex;justify-content:space-between;gap:4px}
  #zpMasuk .zm-strip img{width:clamp(22px,4.6vh,40px);height:clamp(22px,4.6vh,40px);object-fit:contain;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35));animation:zmBob 1.4s ease-in-out infinite alternate}
  @keyframes zmBob{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-7px) rotate(4deg)}}
  #zpMasuk .zm-load{background:linear-gradient(rgba(255,244,200,0),rgba(255,244,200,.85) 40%)}
  #zpMasuk .zm-pl{--s:clamp(42px,9.6vh,70px);flex:none;width:var(--s);height:var(--s);border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;
    background:radial-gradient(circle at 32% 26%,#fff 0,var(--c1) 38%,var(--c2) 100%);border:3px solid #fff;box-shadow:0 0 0 2px rgba(74,10,24,.55),0 5px 8px rgba(74,10,24,.35),inset 0 -5px 8px rgba(0,0,0,.14);animation:zmBob 2s ease-in-out infinite alternate}
  #zpMasuk .zm-pl::after{content:"";position:absolute;left:16%;top:10%;width:38%;height:22%;border-radius:50%;background:rgba(255,255,255,.65);transform:rotate(-25deg);filter:blur(1px)}
  #zpMasuk .zm-pl img{width:74%;height:74%;object-fit:contain;filter:drop-shadow(0 2px 1px rgba(0,0,0,.3));position:relative;z-index:1}
  #zpMasuk .zm-pl.sm{--s:clamp(30px,6.4vh,50px)}
  @media (prefers-reduced-motion:reduce){#zpMasuk .zm-pl,#zpMasuk .zm-ic,#zpMasuk .zm-strip img{animation:none}}
  @media (prefers-reduced-motion:reduce){#zpMasuk .zm-logo img,#zpMasuk .zm-fill{animation:none}}
  /* HP tegak: semua isi muat lebar layar, tidak ada yang keluar */
  @media (max-aspect-ratio:1/1),(max-width:700px){
    #zpMasuk .zm-sheet{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);align-content:start;overflow:hidden;padding:8px 12px}
    #zpMasuk .zm-logo{height:auto}#zpMasuk .zm-logo img{max-height:15vh}
    #zpMasuk .zm-txt{width:100%;box-sizing:border-box;min-width:0;overflow:hidden}
    #zpMasuk .zm-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    #zpMasuk .zm-c{min-width:0;gap:6px;padding:5px 7px;overflow:hidden}#zpMasuk .zm-c>div{min-width:0}
    #zpMasuk .zm-c b{font-size:clamp(.7rem,3.2vw,.9rem);line-height:1.15;overflow-wrap:anywhere}
    #zpMasuk .zm-c .zm-pl{--s:clamp(34px,10vw,48px)}
    #zpMasuk .zm-strip{display:flex;flex-wrap:nowrap;gap:2px;padding:7px 0 3px}#zpMasuk .zm-msg{text-shadow:0 0 6px #fff,0 0 3px #fff}
    #zpMasuk .zm-strip .zm-pl.sm{--s:auto;flex:1 1 0;min-width:0;width:auto;height:auto;aspect-ratio:1}
    #zpMasuk .zm-strip .zm-pl.sm img{width:78%;height:78%}
    #zpMasuk .zm-bar{width:100%}
  }`;
  const SHIP = '<svg viewBox="0 0 64 46" aria-hidden="true"><path d="M30 3v26" stroke="#0E2F5A" stroke-width="3" stroke-linecap="round"/><path d="M33 5l18 22H33z" fill="#1B5FB0" stroke="#0E2F5A" stroke-width="2.5" stroke-linejoin="round"/><path d="M6 31h52l-7 11H14z" fill="#FFC83D" stroke="#0E2F5A" stroke-width="3" stroke-linejoin="round"/></svg>';
  const HB = 'assets/pixel/hobi/', AG = 'assets/pixel/agama/';
  const KARTU = [
    ['assets/hobi/gambar.svg', 'Hobiku, Hobimu', 'Melukis, bermusik, olahraga: setiap teman punya hobi sendiri, dan itu tidak apa-apa.', '#ffd6e0,#ff8fab'],
    ['@kid', 'Ciri Fisik Kita', 'Tinggi, warna kulit, bentuk rambut: kita berbeda-beda, tetapi sama berharganya.', '#d9f0ff,#6cc3f5'],
    ['assets/ikon/masjid.svg', 'Agama dan Kepercayaan', 'Mengenal kitab suci, tempat ibadah, dan hari raya teman-temanmu.', '#d8f5d0,#7fd36b'],
    ['assets/ikon/hati.svg', 'Saling Menghormati', 'Berbeda-beda tetapi tetap satu. Ayo berteman dengan siapa saja!', '#ffe3c2,#ffae52']];
  const STRIP = [['assets/hobi/baca.svg', '#ffe9a8,#ffc83d'], ['@a', '#ffd6e0,#ff8fab'], ['assets/hobi/bola.svg', '#d8f5d0,#7fd36b'], ['assets/hobi/musik.svg', '#e5dcff,#a78bfa'], ['@b', '#d9f0ff,#6cc3f5'], ['assets/hobi/menari.svg', '#ffe3c2,#ffae52'], ['assets/ikon/piala.svg', '#fff0a0,#f5c518'], ['assets/hobi/layang.svg', '#d9f0ff,#6cc3f5']];
  function kid(k) {
    const sp = { '@kid': { kulit: 'kuning', rambut: 'lurus' }, '@a': { kulit: 'sawo', rambut: 'ikal' }, '@b': { kulit: 'terang', rambut: 'kuncir' } }[k] || {};
    try { const h = window.PPOrangImg && PPOrangImg.head(sp); const m = h && /src="([^"]+)"/.exec(h); if (m) return m[1]; } catch (e) { }
    return 'assets/ikon/teman.svg';
  }
  const pic = (u, g) => { const c = g.split(','); return `<span class="zm-pl" style="--c1:${c[0]};--c2:${c[1]}"><img src="${u[0] === '@' ? kid(u) : u}" alt="" draggable="false"></span>`; };
  let aktif = false;

  function tampil(selesai) {
    aktif = true;
    if (!document.getElementById('zpMasukCss')) { const s = document.createElement('style'); s.id = 'zpMasukCss'; s.textContent = css; document.head.appendChild(s); }
        let nama = ''; try { nama = PP.nm ? PP.nm() : (PPStore.data.name || ''); } catch (e) { }
    const el = document.createElement('div'); el.id = 'zpMasuk'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Lembar identitas DI SAPA');
    el.innerHTML = `<div class="zm-scene"></div><div class="zm-pita"></div>
      <div class="zm-sheet"><div class="zm-logo"><img src="assets/img/disapa_lambang.svg" alt="Lambang DI SAPA" draggable="false" onerror="this.onerror=null;this.src='assets/img/disapa_lambang.png'"><div class="zm-eq">Bhinneka Tunggal Ika</div></div>
      <div class="zm-txt"><p class="zm-hi">${nama ? 'Selamat datang, ' + esc(nama) + '!' : 'Selamat datang!'}</p><h2>DI SAPA</h2>
      <p class="zm-full"><b>D</b>igital <b>I</b>nteraktif <b>SA</b>habat <b>PA</b>ncasila</p>
      <div class="zm-grid">${KARTU.map(k => `<div class="zm-c">${pic(k[0], k[3])}<div><b>${esc(k[1])}</b><p>${esc(k[2])}</p></div></div>`).join('')}</div>
      <div class="zm-strip" aria-hidden="true">${STRIP.map((u, i) => pic(u[0], u[1]).replace('class="zm-pl"', 'class="zm-pl sm" style="animation-delay:-' + (i * .27).toFixed(2) + 's;--c1:' + u[1].split(',')[0] + ';--c2:' + u[1].split(',')[1] + '"').replace(/ style="--c1[^"]*"/, '')).join('')}</div></div></div>
      <div class="zm-load"><p class="zm-msg" aria-live="polite"></p><div class="zm-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="zm-fill"></span><span class="zm-ship">${SHIP}</span></div>
      <button type="button" class="zm-go">▶ Mulai Petualangan</button></div><div class="zm-pita b"></div>`;
    document.body.appendChild(el);
    if (window.PPTema) { try { PPTema.mount(el.querySelector('.zm-scene')); } catch (e) { } }
    requestAnimationFrame(() => el.classList.add('on'));
    const fill = el.querySelector('.zm-fill'), ship = el.querySelector('.zm-ship'), msg = el.querySelector('.zm-msg'), bar = el.querySelector('.zm-bar'), go = el.querySelector('.zm-go');
    const t0 = performance.now(); let fin = false, raf = 0;
    const tutup = () => { if (fin) return; fin = true; cancelAnimationFrame(raf); el.classList.add('out'); setTimeout(() => { el.remove(); aktif = false; selesai(); }, 350); };
    const tik = now => {
      const p = Math.min(1, (now - t0) / DURASI), pct = Math.round(p * 100);
      fill.style.width = pct + '%'; ship.style.left = pct + '%'; bar.setAttribute('aria-valuenow', pct);
      msg.textContent = PESAN[Math.min(PESAN.length - 1, Math.floor(p * PESAN.length))];
      if (now - t0 >= BISA_LEWATI) go.classList.add('on');
      if (p >= 1) { setTimeout(tutup, 500); return; }
      raf = requestAnimationFrame(tik);
    };
    raf = requestAnimationFrame(tik);
    go.addEventListener('click', tutup);
  }

  /* sela PP.go: hanya saat pendaftaran BARU selesai (dari layar profil siswa/guru) */
  const asli = PP.go; let reg = false; try { reg = !!PP.registered(); } catch (e) { }
  PP.go = function (route) {
    const args = arguments; let now = reg;
    try { now = !!PP.registered(); } catch (e) { }
    const dari = document.body.dataset.screen;
    const baru = !aktif && (dari === 'profil' || dari === 'profil-guru') && now && !reg && route && !/^profil/.test(route) && route !== 'splash';
    reg = now;
    if (baru) { tampil(() => asli.apply(PP, args)); return; }
    return asli.apply(PP, args);
  };
  PP.zapinMasuk = tampil;
})();
