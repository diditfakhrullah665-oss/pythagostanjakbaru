/* =========================================================
   LATAR TEMA — latar belakang setiap fitur diganti pemandangan beranimasi bertema pembelajaran
   (langit, awan, bukit, pohon bergoyang, rumah berasap, kupu-kupu, lampion, bola, nada, hati, kembang api,
   ikon hobi/kitab/piala). Semua dari aset piksel buatan sendiri. Hanya CSS animation (ringan),
   berhenti saat tab tersembunyi, dan mati bila perangkat memilih "kurangi gerakan".
   Tema per layar ada di THEME_OF. Layar game/kanvas/desa tidak dipasangi.
   Matikan: window.PP_LATAR_OFF = true.
   ========================================================= */
(function () {
  'use strict';
  if (window.PP_LATAR_OFF) return;
  const D = document, DN = 'dunia/assets/', EF = 'assets/pixel/efek/', HB = 'assets/pixel/hobi/', AG = 'assets/pixel/agama/';
  const THEME_OF = {
    pendahuluan: 'buku', absen: 'buku', tujuan: 'buku', planning: 'buku', papan: 'buku', presentasi: 'buku', pengaturan: 'tenang', offline: 'tenang', scan_ar: 'tenang',
    materi_hub: 'buku', materi: 'buku', peta: 'buku', jelajah: 'buku', stasiun_hub: 'buku', stasiun: 'buku',
    games: 'buku', kuis: 'buku', lomba: 'buku', game: 'buku', 'game-A': 'buku', 'game-B': 'buku', 'game-C': 'buku', 'game-D': 'buku', nilai: 'hasil', refleksi: 'hasil', desa_rekap: 'tenang'
  };
  const auto = () => { const h = new Date().getHours(); return (h >= 18 || h < 5) ? 'malam' : 'desa'; };
  const SKY = {
    kelas: ['#6ec6ff', '#d6f1ff'], tenang: ['#7fd8c8', '#e4fbf3'], materi: ['#ffb27a', '#ffe9c2'],
    buku: ['#7fcfd6', '#e6f6ef'], main: ['#4b3fa8', '#c06ad8'], hasil: ['#ff7a59', '#ffd88a'], desa: ['#59b8ff', '#e3f6ff'], malam: ['#0e1445', '#3b3a8c']
  };
  const css = `
  #ppTemaBg{position:fixed;inset:0;z-index:0;display:none}
  .pptm{overflow:hidden;pointer-events:none}
  .pptm{position:absolute;inset:0}#ppTemaBg.pptm{position:fixed}
  body.tema-on #ppTemaBg{display:block}
  body.tema-on[data-screen=splash] .splash .d-char{bottom:2.5%!important;height:clamp(90px,19vh,170px)!important;z-index:2}
  body.tema-on[data-screen=splash] .splash .d-teacher{left:13%!important}body.tema-on[data-screen=splash] .splash .d-player{right:13%!important}
  body.tema-on[data-screen=splash] .splash>.sp-bg,body.tema-on[data-screen=splash] .splash>.cloud,body.tema-on[data-screen=splash] .splash>.sp-deco:not(.d-char){display:none!important}
  body.tema-on #ppSceneApp{display:none!important}
  body.tema-on #app,body.tema-on .sp-bg{background:transparent!important}
  body.tema-on #app::before,body.tema-on #app::after,body.tema-on #game::before,body.tema-on #game::after{display:none!important}
  body.tema-on #game{z-index:1}
  .pptm .sk{position:absolute;inset:0;transition:background .6s}
  .pptm .gr{position:absolute;left:0;right:0;bottom:0;height:19%;background:linear-gradient(#5ec04a 0 6px,#49a63a 6px 12px,#3f8a37 12px);border-top:4px solid #2f6f2b}
  .pptm .gr::before{content:"";position:absolute;left:0;right:0;top:-14px;height:10px;background:repeating-linear-gradient(90deg,#5ec04a 0 6px,transparent 6px 14px);opacity:.9}
  .pptm .hl{position:absolute;bottom:17%;border-radius:50% 50% 0 0;opacity:.95}
  .pptm .cl{position:absolute;left:-220px;width:120px;height:36px;background:#fff;box-shadow:24px -14px 0 4px #fff,60px -8px 0 2px #fff,-18px 6px 0 -4px #fff,90px 4px 0 -6px #fff;border-radius:18px;opacity:.9;animation:tm-cloud linear infinite}
  #ppTemaBg.mala .cl{opacity:.25}
  @keyframes tm-cloud{to{transform:translateX(calc(100vw + 480px))}}
  .pptm .sp{position:absolute;image-rendering:pixelated;background-repeat:no-repeat;animation:tm-sprite var(--ms) steps(var(--n)) infinite}
  @keyframes tm-sprite{to{background-position-x:var(--end)}}
  .pptm img{position:absolute;image-rendering:pixelated}
  .pptm .bob{animation:tm-bob var(--d,3s) ease-in-out infinite alternate}
  @keyframes tm-bob{from{transform:translateY(0) rotate(-4deg)}to{transform:translateY(-14px) rotate(4deg)}}
  .pptm .fly{animation:tm-fly var(--d,16s) linear infinite}
  @keyframes tm-fly{0%{transform:translate(0,0)}25%{transform:translate(18vw,-40px)}50%{transform:translate(34vw,10px)}75%{transform:translate(52vw,-50px)}100%{transform:translate(70vw,0)}}
  .pptm .sun{position:absolute;border-radius:50%;box-shadow:0 0 0 8px rgba(255,255,255,.18),0 0 60px 20px rgba(255,240,150,.5);animation:tm-sun 6s ease-in-out infinite alternate}
  @keyframes tm-sun{to{transform:scale(1.06)}}
  .pptm .st{position:absolute;width:4px;height:4px;background:#fff;box-shadow:0 0 6px 2px rgba(255,255,255,.7);animation:tm-tw 2.4s ease-in-out infinite alternate}
  @keyframes tm-tw{from{opacity:.15}to{opacity:1}}
  .pptm .fl{position:absolute;top:-20px;width:8px;height:6px;background:#ffc1dc;animation:tm-fall linear infinite}
  .pptm .ff{position:absolute;width:5px;height:5px;border-radius:50%;background:#fff6a0;box-shadow:0 0 8px 3px rgba(255,240,120,.8);animation:tm-ff ease-in-out infinite alternate}
  @keyframes tm-ff{from{transform:translate(0,0);opacity:.2}to{transform:translate(30px,-26px);opacity:1}}
  @keyframes tm-fall{to{transform:translate(-120px,110vh) rotate(260deg)}}
  .pptm .bk-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
  .pptm .bk-svg .bk-sw{animation:bk-sw 26s ease-in-out infinite alternate}.pptm .bk-svg .bk-sw.s1{animation-duration:32s}.pptm .bk-svg .bk-sw.s2{animation-duration:38s}.pptm .bk-svg .bk-sw.s3{animation-duration:44s}
  @keyframes bk-sw{from{transform:translateX(-60px)}to{transform:translateX(60px)}}
  .pptm .bk-svg .bk-cl1{animation:bk-cl 70s linear infinite alternate}.pptm .bk-svg .bk-cl2{animation:bk-cl 95s linear infinite alternate-reverse}
  @keyframes bk-cl{from{transform:translateX(-90px)}to{transform:translateX(110px)}}
  .pptm .bk-svg .bk-lf{transform-origin:50% 100%;animation:bk-lf 6s ease-in-out infinite alternate}
  @keyframes bk-lf{from{transform:skewX(-.8deg)}to{transform:skewX(.8deg)}}
  body.tema-paused .pptm *{animation-play-state:paused!important}
  @media (prefers-reduced-motion:reduce){  .pptm *{animation:none!important}}
  @media (max-width:640px){.pptm .hide-s{display:none}}`;
  const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

  let layer = null, cur = '';
  const el = (tag, cls, style, html) => { const e = D.createElement(tag); if (cls) e.className = cls; if (style) e.style.cssText = style; if (html) e.innerHTML = html; return e; };
  /* sprite sheet beranimasi: frame fw x fh, n frame, diperbesar sc kali */
  const spr = (sheet, fw, fh, n, sc, ms, pos, extra) => el('div', 'sp ' + (extra || ''), `background-image:url(${DN}${sheet}.png);width:${fw * sc}px;height:${fh * sc}px;background-size:${fw * n * sc}px ${fh * sc}px;--n:${n};--end:-${fw * n * sc}px;--ms:${ms}ms;${pos}`);
  const gif = (src, w, pos, cls) => { const i = el('img', cls || '', `width:${w}px;${pos}`); i.src = src; i.alt = ''; return i; };

  /* teman berjalan: lembar sprite sisi kanan/kiri (tanpa dibalik/ditarik), kaki menapak jalan di bawah */
  const CH = ['ujang', 'bela', 'mario', 'rizal', 'marta', 'chen', 'made', 'fatia'];
  function walker(c, dir, bottom, dur, delay, sc) {
    const w = 32 * sc, d = el('div', 'wk hide-s', `width:${w}px;height:${w}px;bottom:${bottom}%;${dir > 0 ? 'left' : 'right'}:${-w - 10}px;background-image:url(assets/pixel/jalan/${c}/jalan_bawah_4f_32x32.png);background-size:${w * 4}px ${w}px;--n:4;--end:-${w * 4}px;--ms:640ms;--tx:calc(${dir > 0 ? 1 : -1} * (100vw + ${w * 2 + 20}px));animation:tm-sprite 640ms steps(4) infinite,tm-walk ${dur}s linear infinite;animation-delay:0s,-${delay}s`);
    return d;
  }
  function trees(L, ys, n, bottom, sc, tint) {
    for (let i = 0; i < n; i++) { const x = (i + .3 + (i % 2) * .2) / n * 100; const t = spr('sw_pohon', 40, 44, 8, sc, 1300 + i * 90, `left:${x}%;bottom:${bottom}%;animation-delay:-${i * .37}s;${tint ? 'filter:' + tint[i % tint.length] : ''}`); L.appendChild(t); }
  }
  function build(theme, T0) {
    const layer = T0 || window.__tmLayer; layer.className = 'pptm'; layer.innerHTML = '';
    if (theme === 'buku' && window.PPBuku) {
      layer.innerHTML = window.PPBuku.svg();
      CH.forEach((c, i) => layer.appendChild(walker(c, i % 2 ? -1 : 1, 1 + (i % 3) * 2.2, 36 + i * 6, i * 7, 2.6)));
      const cols = ['#ff9db0', '#ffd23f', '#9be0c8', '#b9a6ff', '#ffb27a'];
      for (let i = 0; i < 9; i++) layer.appendChild(el('i', 'fl', `left:${(i * 13 + 8) % 100}%;animation-duration:${10 + (i % 5) * 2}s;animation-delay:-${i * 1.7}s;background:${cols[i % 5]}`));
      return;
    }
    const [c1, c2] = SKY[theme];
    const sky = el('div', 'sk', `background:linear-gradient(${c1},${c2} 78%)`); layer.appendChild(sky);
    if (theme === 'main' || theme === 'malam') { for (let i = 0; i < 40; i++) layer.appendChild(el('i', 'st', `left:${(i * 37) % 100}%;top:${(i * 53) % 55}%;animation-delay:-${(i % 7) * .4}s`)); }
    else if (theme === 'malam') layer.appendChild(el('div', 'sun', 'width:96px;height:96px;right:10%;top:10%;background:#fff7d6;box-shadow:0 0 0 8px rgba(255,255,255,.12),0 0 70px 24px rgba(255,247,200,.35)'));
    else layer.appendChild(el('div', 'sun', `width:90px;height:90px;right:9%;top:12%;background:${theme === 'hasil' ? '#ff6a3d' : theme === 'materi' ? '#ffd23f' : '#fff3a8'}`));
    for (let i = 0; i < 4; i++) layer.appendChild(el('div', 'cl', `top:${6 + i * 11}%;animation-duration:${60 + i * 25}s;animation-delay:-${i * 21}s;transform:scale(${.8 + i * .2})`));
    const hill = { kelas: ['#7fcf6a', '#5fb85a'], tenang: ['#6ccfa0', '#4eb88a'], materi: ['#9bd45a', '#78bf4e'], main: ['#5a4aa0', '#3e3282'], desa: ['#8ddc6b', '#62c257'], malam: ['#2c2a78', '#1f1d5c'], hasil: ['#e89a4a', '#c97a3a'] }[theme];
    layer.appendChild(el('div', 'hl', `left:-10%;width:60%;height:30%;background:${hill[0]}`));
    layer.appendChild(el('div', 'hl', `left:38%;width:75%;height:24%;background:${hill[1]}`));
    layer.appendChild(el('div', 'gr', (theme === 'main' || theme === 'malam') ? 'background:linear-gradient(#6a58c0 0 6px,#4e3fa0 6px 12px,#3a2f80 12px);border-top-color:#2a2166' : ''));
    const tint = { kelas: null, tenang: ['hue-rotate(40deg)'], materi: ['none', 'hue-rotate(-60deg) saturate(1.3)', 'none'], main: ['hue-rotate(160deg) saturate(.8)'], desa: ['none', 'hue-rotate(-70deg) saturate(1.3)', 'none', 'hue-rotate(-160deg) saturate(1.2)'], malam: ['brightness(.7)', 'hue-rotate(-70deg) brightness(.75)'], hasil: ['hue-rotate(-50deg) saturate(1.2)', 'none'] }[theme];
    trees(layer, 0, (theme === 'desa' || theme === 'malam') ? 13 : 9, 14, 2.6, tint);
    const house = spr('sw_rumah', 48, 56, 8, 3, 1400, 'left:6%;bottom:15%;'); house.classList.add('hide-s'); layer.appendChild(house);
    if (theme !== 'main') { const h2 = spr('sw_rumah', 48, 56, 8, 2.4, 1500, 'right:5%;bottom:15%;animation-delay:-.4s'); h2.classList.add('hide-s'); layer.appendChild(h2); }
    /* tema khusus */
    if (theme === 'kelas') {
      [['buku', 8, 20, 4.2], ['palet_lukis', 86, 30, 3.6], ['bola', 4, 58, 3.1], ['piala', 90, 62, 3.8], ['musik', 80, 12, 4.6]].forEach(([n, x, y, d], i) => layer.appendChild(gif(HB + n + '.png', 54, `left:${x}%;top:${y}%;--d:${d}s;animation-delay:-${i}s`, 'bob hide-s')));
      layer.appendChild(spr('sw_bintang', 16, 16, 4, 3, 900, 'left:22%;top:18%')); layer.appendChild(spr('sw_bintang', 16, 16, 4, 3, 1100, 'left:74%;top:26%;animation-delay:-.3s'));
    }
    if (theme === 'tenang') {
      layer.appendChild(gif(EF + 'kilau.gif', 56, 'left:8%;top:22%', 'bob')); layer.appendChild(gif(EF + 'kilau.gif', 56, 'right:12%;top:44%;--d:4s', 'bob'));
      layer.appendChild(gif(EF + 'bintang_berkedip.gif', 48, 'left:30%;top:10%', 'bob hide-s'));
    }
    if (theme === 'materi') {
      ['kitab_alquran', 'kitab_alkitab', 'kitab_tripitaka', 'kitab_weda', 'kitab_sishu_wujing'].forEach((n, i) => layer.appendChild(gif(AG + n + '.png', 44, `left:${6 + i * 20}%;top:${14 + (i % 2) * 22}%;--d:${3 + i * .5}s;animation-delay:-${i * .6}s`, 'bob hide-s')));
      for (let i = 0; i < 3; i++) layer.appendChild(el('div', 'fly', `position:absolute;left:${4 + i * 12}%;top:${46 + i * 8}%;--d:${15 + i * 5}s;animation-delay:-${i * 4}s`, '<i style="display:block;width:10px;height:8px;background:#ff8a3d;box-shadow:12px 0 0 #ff8a3d,6px 2px 0 #3b2a20"></i>'));
    }
    if (theme === 'main') {
      for (let i = 0; i < 5; i++) layer.appendChild(spr('sw_lampion', 40, 44, 8, 2, 1300, `left:${8 + i * 21}%;top:2%;animation-delay:-${i * .3}s`));
      layer.appendChild(spr('sw_bola', 24, 32, 8, 3, 1100, 'left:5%;bottom:19%')); layer.appendChild(spr('sw_nada', 32, 32, 8, 3, 1500, 'right:7%;top:38%'));
      layer.appendChild(spr('sw_api', 48, 48, 12, 4, 1800, 'left:18%;top:20%', 'hide-s')); layer.appendChild(spr('sw_api', 48, 48, 12, 4, 2100, 'right:20%;top:14%;animation-delay:-.7s', 'hide-s'));
    }
    if (theme === 'hasil') {
      layer.appendChild(spr('sw_api', 48, 48, 12, 4, 1800, 'left:12%;top:14%')); layer.appendChild(spr('sw_api', 48, 48, 12, 4, 2000, 'right:14%;top:10%;animation-delay:-.9s'));
      layer.appendChild(spr('sw_api', 48, 48, 12, 4, 2300, 'left:44%;top:6%;animation-delay:-.4s', 'hide-s'));
      layer.appendChild(spr('sw_hati', 16, 16, 3, 3, 700, 'left:6%;top:50%')); layer.appendChild(spr('sw_hati', 16, 16, 3, 3, 800, 'right:7%;top:55%;animation-delay:-.3s'));
      layer.appendChild(gif(HB + 'piala.png', 70, 'left:3%;bottom:20%', 'bob hide-s')); layer.appendChild(gif(EF + 'bendera_merah_putih.gif', 70, 'right:3%;bottom:20%', 'hide-s'));
      layer.appendChild(gif(EF + 'koin_berputar.gif', 36, 'left:30%;top:30%', 'bob'));
    }
    if (theme === 'desa' || theme === 'malam') {
      const night = theme === 'malam';
      layer.appendChild(spr('sw_rumah', 48, 56, 8, 2.2, 1450, 'left:26%;bottom:15.5%;animation-delay:-.2s', 'hide-s'));
      layer.appendChild(spr('sw_rumah', 48, 56, 8, 2.6, 1350, 'right:24%;bottom:15.5%;animation-delay:-.6s', 'hide-s'));
      const side = (i, j) => (i % 2 ? `right:${3 + (j % 4) * 5.5}%` : `left:${3 + (j % 4) * 5.5}%`);
      for (let i = 0; i < 6; i++) layer.appendChild(spr('sw_lampion', 40, 44, 8, 2, 1300, `left:${4 + i * 18}%;top:0;animation-delay:-${i * .25}s`, night ? '' : 'hide-s'));
      if (night) { for (let i = 0; i < 14; i++) layer.appendChild(el('i', 'ff', `left:${(i * 29 + 7) % 100}%;bottom:${16 + (i * 11) % 24}%;animation-delay:-${i * .6}s;animation-duration:${4 + (i % 4)}s`)); }
      else for (let i = 0; i < 5; i++) layer.appendChild(el('div', 'fly', `position:absolute;left:${3 + i * 9}%;top:${48 + (i % 3) * 7}%;--d:${14 + i * 4}s;animation-delay:-${i * 3}s`, '<i style="display:block;width:10px;height:8px;background:' + ['#ff8a3d', '#b388ff', '#ff5c8a', '#ffd23f', '#5ec8ff'][i] + ';box-shadow:12px 0 0 ' + ['#ff8a3d', '#b388ff', '#ff5c8a', '#ffd23f', '#5ec8ff'][i] + ',6px 2px 0 #3b2a20"></i>'));
      layer.appendChild(gif(EF + 'bendera_merah_putih.gif', 64, 'left:17%;bottom:19%', 'hide-s'));
      /* rombongan teman berjalan di jalan desa */
      CH.forEach((c, i) => layer.appendChild(walker(c, i % 2 ? -1 : 1, 1 + (i % 3) * 2.2, 36 + i * 6, i * 7, 2.6)));
    }
    /* kelopak jatuh (semua tema, sedikit) */
    for (let i = 0; i < 9; i++) layer.appendChild(el('i', 'fl', `left:${(i * 13 + 8) % 100}%;animation-duration:${9 + (i % 5) * 2}s;animation-delay:-${i * 1.7}s;background:${theme === 'main' ? '#ffe066' : theme === 'hasil' ? '#fff3a8' : '#ffc1dc'}`));
    /* hewan/kupu di tanah */
    if (theme === 'desa' || theme === 'malam') return;
    layer.appendChild(walker(CH[(Math.random() * 8) | 0], 1, 1.5, 38, 0, 2.2));
  }
  const kf = D.createElement('style'); kf.textContent = '@keyframes tm-walk{to{transform:translateX(var(--tx))}}.pptm .wk{position:absolute;image-rendering:pixelated;background-repeat:no-repeat;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))}'; D.head.appendChild(kf);

  function ensure() {
    if (layer) return;
    layer = D.createElement('div'); layer.id = 'ppTemaBg'; layer.setAttribute('aria-hidden', 'true');
    const game = D.getElementById('game'); (game && game.parentNode ? game.parentNode : D.body).insertBefore(layer, game || null);
  }
  function apply() {
    const s = D.body.dataset.screen || ''; const t = s === 'splash' ? (window.PPBuku ? 'buku' : auto()) : THEME_OF[s];
    if (!t || D.body.classList.contains('dn-on') || D.body.classList.contains('dsa-on')) { if (D.body.classList.contains('tema-on')) D.body.classList.remove('tema-on'); cur = ''; return; }
    ensure(); window.__tmLayer = layer; if (cur !== t) { build(t); cur = t; layer.id = 'ppTemaBg'; layer.classList.add('pptm'); } if (!D.body.classList.contains('tema-on')) D.body.classList.add('tema-on');
  }
  function start() {
    new MutationObserver(apply).observe(D.body, { attributes: true, attributeFilter: ['data-screen', 'class'] });
    D.addEventListener('visibilitychange', () => { if (layer) D.body.classList.toggle('tema-paused', D.hidden); });
    apply();
  }
  window.PPTema = { mount(el, theme) { build(theme || auto(), el); return el; }, auto };
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
})();
