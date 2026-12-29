/* =========================================================
   PILIH KARAKTER — layar penuh bergaya "Buat Petualang": daftar pakaian di kiri (tab Seragam/Adat/Agama),
   tokoh besar di atas panggung batu di tengah (panah ◀ ▶, tombol Laki-laki / Perempuan),
   keterangan di kanan, kolom nama, dan tombol hijau besar.
   PPOXPick.open({guru, key, nama}) -> Promise<{key, nama} | null>
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || !window.PPOX) return;
  const O = window.PPOrang, X = window.PPOX, esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const css = document.createElement('style'); css.id = 'oxp-css';
  css.textContent = `
  #oxp{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;color:#fff6dc;font-family:Nunito,system-ui,sans-serif;overflow:hidden;
    background:radial-gradient(ellipse at 50% 38%,#4a2a73 0,#2b1648 45%,#120a24 100%);animation:oxpIn .35s ease-out}
  @keyframes oxpIn{from{opacity:0;transform:scale(1.03)}to{opacity:1;transform:none}}
  #oxp .oxp-bg{position:absolute;inset:0;pointer-events:none;background:
    radial-gradient(circle at 12% 18%,rgba(255,190,90,.25) 0,transparent 22%),radial-gradient(circle at 88% 22%,rgba(255,120,150,.2) 0,transparent 24%),
    repeating-linear-gradient(115deg,rgba(255,255,255,.025) 0 2px,transparent 2px 26px)}
  #oxp .oxp-sp{position:absolute;color:#ffd86b;font-size:14px;animation:oxpTw 2.6s ease-in-out infinite;pointer-events:none}
  @keyframes oxpTw{0%,100%{opacity:.2;transform:scale(.6)}50%{opacity:1;transform:scale(1.3)}}
  #oxp .oxp-top{position:relative;z-index:2;display:flex;align-items:center;justify-content:center;padding:clamp(6px,1.6vh,14px) 12px 0}
  #oxp .oxp-ttl{font:900 clamp(1.1rem,3.4vh,1.7rem) Nunito,system-ui,sans-serif;letter-spacing:.5px;color:#ffe08a;text-shadow:0 2px 0 #7a3a0c,0 0 14px rgba(255,190,60,.5);padding:2px 26px;
    background:linear-gradient(90deg,transparent,rgba(255,200,80,.18),transparent)}
  #oxp .oxp-back{position:absolute;left:12px;top:clamp(6px,1.6vh,14px);padding:6px 14px;border-radius:12px;border:2px solid #e9b44c;background:linear-gradient(#5a3a1a,#3a2410);color:#ffe9b0;font:800 .9rem Nunito,sans-serif;cursor:pointer}
  #oxp .oxp-main{position:relative;z-index:2;flex:1;min-height:0;display:grid;grid-template-columns:minmax(190px,27%) 1fr minmax(210px,29%);gap:clamp(8px,1.6vw,20px);padding:clamp(6px,1.6vh,14px) clamp(8px,1.6vw,20px) clamp(8px,1.8vh,16px)}
  #oxp .oxp-card{min-width:0;display:flex;flex-direction:column;min-height:0;border-radius:18px;border:3px solid #d9a13b;padding:clamp(8px,1.6vh,14px);
    background:linear-gradient(rgba(54,30,84,.92),rgba(30,16,52,.94));box-shadow:0 0 0 2px #5a3a12,0 10px 24px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.18)}
  #oxp h3{margin:0 0 6px;font:900 clamp(.9rem,2.3vh,1.1rem) Nunito,sans-serif;color:#ffd86b;text-align:center}
  #oxp .oxp-tabs{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-bottom:8px}
  #oxp .oxp-tab{padding:4px 11px;border-radius:999px;border:2px solid #7a5a2a;background:#2a1a40;color:#ffe9b0;font:800 clamp(.72rem,1.9vh,.88rem) Nunito,sans-serif;cursor:pointer}
  #oxp .oxp-tab.on{background:linear-gradient(#ffcf4a,#e8961c);border-color:#fff1b0;color:#4a2406}
  #oxp .oxp-grid{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;align-content:start;padding:2px;scrollbar-width:thin}
  #oxp .oxp-th{position:relative;aspect-ratio:3/4;border-radius:12px;border:2px solid #6a4a8a;background:radial-gradient(circle at 50% 30%,#6b4a98,#2c1a48);cursor:pointer;padding:0;overflow:hidden;transition:transform .15s}
  #oxp .oxp-th img{position:absolute;left:50%;bottom:14%;height:78%;width:auto;transform:translateX(-50%)}
  #oxp .oxp-th b{position:absolute;left:0;right:0;bottom:0;padding:1px 2px;font:800 clamp(.56rem,1.5vh,.7rem) Nunito,sans-serif;background:rgba(0,0,0,.45);color:#ffe9b0;line-height:1.15}
  #oxp .oxp-th:hover{transform:translateY(-2px)}
  #oxp .oxp-th.on{border-color:#ffd24a;box-shadow:0 0 0 2px #ff9a1f,0 0 14px rgba(255,190,60,.9);background:radial-gradient(circle at 50% 30%,#a8782c,#4a2c10)}
  #oxp .oxp-mid{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;min-height:0}
  #oxp .oxp-stage{position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:flex-end;justify-content:center}
  #oxp .oxp-glow{position:absolute;left:50%;bottom:4%;width:min(64%,420px);aspect-ratio:1.9;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(255,210,100,.75) 0,rgba(255,150,60,.25) 45%,transparent 70%);animation:oxpGl 3s ease-in-out infinite}
  @keyframes oxpGl{50%{opacity:.6;transform:translateX(-50%) scale(1.08)}}
  #oxp .oxp-ped{position:absolute;left:50%;bottom:3%;width:min(52%,340px);aspect-ratio:2.6;transform:translateX(-50%);border-radius:50%;
    background:radial-gradient(ellipse at 50% 30%,#d7cdb8 0,#a59b86 55%,#6d6454 100%);box-shadow:0 8px 0 #4a4234,0 14px 18px rgba(0,0,0,.55),inset 0 3px 6px rgba(255,255,255,.5)}
  #oxp .oxp-ped::after{content:"";position:absolute;inset:14% 12%;border-radius:50%;border:3px solid rgba(255,255,255,.35)}
  #oxp canvas.oxp-cv{position:relative;z-index:2;height:94%;width:auto;max-width:100%;margin-bottom:5%;filter:drop-shadow(0 8px 6px rgba(0,0,0,.4))}
  #oxp .oxp-ar{position:absolute;top:44%;z-index:3;width:clamp(36px,8vh,52px);height:clamp(36px,8vh,52px);border-radius:50%;border:3px solid #ffe08a;background:linear-gradient(#ffb62e,#d9760a);color:#4a2406;font:900 1.3rem sans-serif;cursor:pointer;box-shadow:0 3px 0 #7a3a0c}
  #oxp .oxp-ar:active{transform:translateY(2px);box-shadow:none}#oxp .oxp-ar.l{left:2%}#oxp .oxp-ar.r{right:2%}
  #oxp .oxp-nm{margin-top:6px;padding:4px 26px;border-radius:12px;font:900 clamp(1rem,2.8vh,1.35rem) Nunito,sans-serif;color:#4a2406;background:linear-gradient(#ffe08a,#f0a82a);border:3px solid #fff2b8;box-shadow:0 3px 0 #7a3a0c}
  #oxp .oxp-gn{display:flex;gap:0;margin-top:8px;border-radius:999px;overflow:hidden;border:3px solid #e9b44c}
  #oxp .oxp-gn button{padding:6px clamp(12px,2.4vw,26px);border:0;background:#2a1a40;color:#ffe9b0;font:800 clamp(.8rem,2vh,.95rem) Nunito,sans-serif;cursor:pointer}
  #oxp .oxp-gn button.on{background:linear-gradient(#ffcf4a,#e8961c);color:#4a2406}#oxp .oxp-gn button:disabled{opacity:.35;cursor:not-allowed}
  #oxp .oxp-info{overflow:auto;scrollbar-width:thin;flex:1;min-height:0}
  #oxp .oxp-chip{display:inline-block;margin:0 4px 5px 0;padding:2px 10px;border-radius:999px;background:#4b2f70;border:1.5px solid #a37be0;font:800 clamp(.66rem,1.7vh,.8rem) Nunito,sans-serif;color:#e8d9ff}
  #oxp .oxp-ket{margin:6px 0;font:700 clamp(.76rem,2vh,.94rem)/1.4 Nunito,sans-serif;color:#fff1cc}
  #oxp .oxp-sal{margin:8px 0;padding:7px 10px;border-radius:12px;border:2px dashed #ffcf4a;background:rgba(255,200,70,.12);font:800 clamp(.8rem,2.1vh,1rem) Nunito,sans-serif;color:#ffe08a;text-align:center}
  #oxp label{display:block;font:800 clamp(.72rem,1.8vh,.85rem) Nunito,sans-serif;color:#ffd86b;margin:6px 0 3px}
  #oxp input.oxp-in{width:100%;box-sizing:border-box;padding:7px 10px;border-radius:10px;border:2px solid #e9b44c;background:#fff6dc;color:#3a1c06;font:800 1rem Nunito,sans-serif}
  #oxp .oxp-go{margin-top:8px;width:100%;padding:clamp(8px,1.8vh,13px);border-radius:14px;border:3px solid #d6ffb0;background:linear-gradient(#5fd66a,#1f9a3a);color:#fff;font:900 clamp(.95rem,2.6vh,1.2rem) Nunito,sans-serif;cursor:pointer;box-shadow:0 4px 0 #0e5a22;text-shadow:0 2px 0 rgba(0,0,0,.3)}
  #oxp .oxp-go:active{transform:translateY(3px);box-shadow:0 1px 0 #0e5a22}
  @media (max-width:760px) and (orientation:portrait){#oxp .oxp-main{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(230px,1fr) auto;overflow:auto}#oxp .oxp-grid{display:flex;gap:6px;overflow-x:auto;overflow-y:hidden;max-height:none;min-height:96px}#oxp .oxp-th{flex:0 0 64px;aspect-ratio:auto;height:92px}#oxp .oxp-top{justify-content:flex-end;padding-left:110px}#oxp .oxp-ttl{font-size:1.15rem;padding:2px 8px}#oxp .oxp-card:first-child{min-height:0}}
  @media (prefers-reduced-motion:reduce){#oxp,#oxp .oxp-glow,#oxp .oxp-sp{animation:none}}`;
  document.head.appendChild(css);

  const ARM = { lambai: k => k === 1 ? { ex: 24, ey: -58, hx: 29, hy: -78 } : null };

  function open(opt) {
    opt = opt || {};
    return new Promise(res => {
      const guru = !!opt.guru;
      let g = 'L', kat = 'semua', key = opt.key && X.info(opt.key) ? opt.key : (X.list(guru, 'semua', 'L')[0]);
      g = X.info(key).g;
      const ov = document.createElement('div'); ov.id = 'oxp'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Pilih karakter');
      const tabs = X.KAT.filter(k => guru ? k[0] !== 'seragam' : k[0] !== 'guru');
      let sp = ''; for (let i = 0; i < 14; i++) sp += `<i class="oxp-sp" style="left:${(Math.random() * 96).toFixed(1)}%;top:${(8 + Math.random() * 80).toFixed(1)}%;animation-delay:-${(Math.random() * 3).toFixed(2)}s">${i % 3 ? '✦' : '★'}</i>`;
      ov.innerHTML = `<div class="oxp-bg"></div>${sp}
        <div class="oxp-top"><button class="oxp-back" id="oxpBk">◀ Kembali</button><div class="oxp-ttl">Pilih Karakter</div></div>
        <div class="oxp-main">
          <section class="oxp-card"><h3>Pakaian</h3><div class="oxp-tabs">${tabs.map(t => `<button type="button" class="oxp-tab" data-k="${t[0]}">${t[1]}</button>`).join('')}</div><div class="oxp-grid" id="oxpGrid"></div></section>
          <section class="oxp-mid"><div class="oxp-stage"><div class="oxp-glow"></div><div class="oxp-ped"></div><canvas class="oxp-cv" id="oxpCv" width="300" height="420"></canvas>
            <button class="oxp-ar l" id="oxpL" aria-label="Sebelumnya">◀</button><button class="oxp-ar r" id="oxpR" aria-label="Berikutnya">▶</button></div>
            <div class="oxp-nm" id="oxpNm"></div>
            <div class="oxp-gn"><button type="button" data-g="L">♂ Laki-laki</button><button type="button" data-g="P">♀ Perempuan</button></div></section>
          <section class="oxp-card"><h3>Tentang Karakter</h3><div class="oxp-info" id="oxpInfo"></div>
            <label for="oxpName">Nama</label><input class="oxp-in" id="oxpName" maxlength="40" placeholder="Tulis namamu" value="${esc(opt.nama || '')}">
            <button type="button" class="oxp-go" id="oxpGo">✔ Pilih Karakter Ini</button></section>
        </div>`;
      document.body.appendChild(ov);
      const $ = s => ov.querySelector(s), cv = $('#oxpCv'), cx = cv.getContext('2d');
      let raf = 0, t0 = performance.now(), wave = 0;

      const filtered = () => X.list(guru, kat, g);
      function render() {
        const list = filtered();
        $('#oxpGrid').innerHTML = list.map(k => { const i = X.info(k); return `<button type="button" class="oxp-th ${k === key ? 'on' : ''}" data-key="${k}" aria-label="${esc(i.nama)}"><img alt="" src="${PP.imgSrc(k)}"><b>${esc(i.nama)}</b></button>`; }).join('');
        ov.querySelectorAll('.oxp-tab').forEach(b => b.classList.toggle('on', b.dataset.k === kat));
        ov.querySelectorAll('.oxp-gn button').forEach(b => { b.classList.toggle('on', b.dataset.g === g); b.disabled = !X.reg.info[X.keyOf(X.info(key).def.id, b.dataset.g, guru)]; });
        const i = X.info(key), d = i.def;
        $('#oxpNm').textContent = i.nama;
        const katNm = { seragam: 'Seragam Sekolah', adat: 'Pakaian Adat', agama: 'Agama dan Kepercayaan', guru: 'Guru' }[d.kat];
        $('#oxpInfo').innerHTML = `<span class="oxp-chip">${katNm}</span><span class="oxp-chip">${i.jk}</span><div class="oxp-ket">${esc(d.ket)}</div><div class="oxp-ket"><b>📍 ${esc(d.asal)}</b></div><div class="oxp-sal">“${esc(d.salam)}”</div>`;
        const on = $('.oxp-th.on'); if (on && on.scrollIntoView) { try { on.scrollIntoView({ block: 'nearest' }); } catch (e) { } }
      }
      function pick(k, silent) { key = k; g = X.info(k).g; wave = performance.now(); if (!silent) try { PPAudio.sfx('tick'); } catch (e) { } render(); }
      function step(d) { const l = filtered(); if (!l.length) return; pick(l[(l.indexOf(key) + d + l.length) % l.length]); }
      function loop(now) {
        const o = X.opts(key); cx.clearRect(0, 0, cv.width, cv.height);
        if (o) { const t = (now - t0) / 1000, w = now - wave < 1500; O.draw(cx, cv.width / 2, cv.height - 10, 3.05, o, t, { arah: 'bawah', arm: w ? ARM.lambai : null, bicara: false }); }
        raf = requestAnimationFrame(loop);
      }
      function close(v) { cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey, true); ov.remove(); res(v); }
      function onKey(e) { if (!ov.isConnected) return; if (e.key === 'Escape') { e.stopPropagation(); close(null); } else if (e.key === 'ArrowLeft' && e.target.tagName !== 'INPUT') step(-1); else if (e.key === 'ArrowRight' && e.target.tagName !== 'INPUT') step(1); }
      document.addEventListener('keydown', onKey, true);
      ov.addEventListener('click', e => {
        const th = e.target.closest('.oxp-th'); if (th) return pick(th.dataset.key);
        const tb = e.target.closest('.oxp-tab'); if (tb) { kat = tb.dataset.k; const l = filtered(); if (l.length && l.indexOf(key) < 0) pick(l[0]); else render(); return; }
        const gb = e.target.closest('.oxp-gn button'); if (gb && !gb.disabled) { const nk = X.keyOf(X.info(key).def.id, gb.dataset.g, guru); if (X.info(nk)) { g = gb.dataset.g; pick(nk); } return; }
      });
      $('#oxpL').onclick = () => step(-1); $('#oxpR').onclick = () => step(1);
      $('#oxpBk').onclick = () => close(null);
      $('#oxpGo').onclick = () => close({ key, nama: $('#oxpName').value.trim() });
      render(); raf = requestAnimationFrame(loop); setTimeout(() => { try { $('#oxpGo').focus({ preventScroll: true }); } catch (e) { } }, 60);
    });
  }
  window.PPOXPick = { open };
})();
