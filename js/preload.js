/* =========================================================
   LAYAR LOADING — ZAPIN
   ---------------------------------------------------------
   Tujuan: sebelum masuk aplikasi, semua suara, musik, dan video tutor sudah
   dimuat (dan disimpan di cache), jadi tidak ada lagi lag saat diputar.

   Cara kerja:
   1. Membaca daftar aset dari pp-assets.json.
   2. TAHAP A (wajib, ditunggu): efek suara, musik utama, semua video tutor, gambar karakter.
   3. Setelah tahap A selesai muncul tombol "Mulai Petualangan". Ketukan itu juga membuka
      kunci suara di browser, sehingga video tutor bisa langsung berbunyi.
   4. TAHAP B (latar belakang, tanpa menunggu): sisa musik, video, dan gambar.
      Dilewati bila pengguna menyalakan Penghemat Data atau koneksinya lambat (2G/3G).
   5. Berkas yang sudah tersimpan tidak diunduh lagi, jadi kunjungan berikutnya cepat.
   Tombol "Lewati loading" muncul setelah beberapa detik agar tidak pernah terjebak.

   Sinyal ke bagian lain:
     window.PPLoadActive   true selama layar loading tampil
     event 'pp-ready'      dikirim ke document saat layar loading selesai (video tutor mulai)
   ========================================================= */
(function () {
  'use strict';
  const D = document;
  if (!D.body || window.PPLoadActive !== undefined) return;
  window.PPLoadActive = true;

  const MEDIA = 'pp-media';                       // nama gudang yang sama dengan sw.js
  const MSG = [
    'Menghamparkan layar songket…', 'Menyalakan lampu Lancang Kuning…', 'Mengajak teman bermain…', 'Menyapa teman-teman baru…',
    'Membuka gerbang hobi…', 'Menyiapkan papan tulis digital…', 'Belajar menghargai perbedaan…', 'Memanggil para penjelajah…'
  ];

  /* ---------- tampilan ---------- */
  let css = `
  #ppLoad{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;
    background:#7ec8f0 url(assets/img/bg_village.svg) center bottom/cover no-repeat;font-family:Nunito,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);transition:opacity .5s ease}
  #ppLoad.pl-out{opacity:0;pointer-events:none}
  .pl-scene{position:absolute;inset:0}
.pl-track{position:relative;width:100%;margin-top:34px}
  .pl-ship{position:absolute;top:-33px;left:3%;width:58px;transform:translateX(-55%);pointer-events:none;z-index:2}
  .pl-ship i{display:block;animation:plBob 1.6s ease-in-out infinite;filter:drop-shadow(0 3px 0 rgba(0,0,0,.28)) drop-shadow(0 0 10px rgba(255,214,70,.85))}
  .pl-ship svg{display:block;width:100%;height:auto}
  @keyframes plBob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-4px) rotate(-2deg)}}
  .pl-tip{margin:2px 0 0;max-width:min(88vw,560px);min-height:2.3em;padding:4px 12px;border-radius:12px;background:rgba(42,11,20,.5);color:#fff3c4;font-weight:700;font-size:.76rem;line-height:1.3;text-align:center;text-shadow:0 1px 0 rgba(0,0,0,.4);transition:opacity .35s}
  .pl-band{position:absolute;left:0;right:0;height:26px;z-index:3;pointer-events:none;background:url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='44' height='26' viewBox='0 0 44 26'%3E%3Crect width='44' height='26' fill='%236d0f26'/%3E%3Cpath d='M0 26 L11 6 L22 26 M22 26 L33 6 L44 26Z' fill='%23ffd23f'/%3E%3Cpath d='M11 26 L11 14 M33 26 L33 14' stroke='%236d0f26' stroke-width='3'/%3E%3Ccircle cx='22' cy='5' r='2.4' fill='%2325b79c'/%3E%3Crect y='0' width='44' height='3' fill='%23ffd23f'/%3E%3C/svg%3E") repeat-x;background-size:44px 26px;box-shadow:0 3px 0 #2a0b14}
  .pl-band.t{top:0}.pl-band.b{bottom:0;transform:scaleY(-1);box-shadow:0 -3px 0 #2a0b14}
  #ppLoad::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 52%,rgba(0,0,0,0) 40%,rgba(20,12,40,.38) 100%)}
  .pl-box{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:12px;width:min(86vw,560px);text-align:center}
  .pl-logo{width:min(60vw,300px,27vh * .917);height:auto;filter:drop-shadow(0 0 20px rgba(255,214,70,.65)) drop-shadow(0 6px 0 rgba(0,0,0,.22));animation:plSway 4.6s ease-in-out infinite;transform-origin:50% 88%}
  .pl-bar{position:relative;width:100%;height:26px;padding:3px;border-radius:15px;background:#4a0c1c;border:3px solid #2a0b14;box-shadow:0 4px 0 rgba(0,0,0,.32);overflow:hidden;box-sizing:border-box}
  .pl-fill{display:block;height:100%;width:0;border-radius:11px;background:linear-gradient(90deg,#f2a900,#ffe27a,#f2a900,#ffe27a,#f2a900);background-size:200% 100%;animation:plFlow 3.5s linear infinite;box-shadow:inset 0 -4px 0 rgba(0,0,0,.14);position:relative;overflow:hidden}
  .pl-fill::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);animation:plShine 1.5s linear infinite}
  .pl-msg{margin:0;min-height:1.7em;padding:3px 16px;border-radius:999px;background:rgba(20,16,60,.34);color:#fff;font-weight:800;font-size:clamp(.9rem,2.2vw,1.1rem);text-shadow:0 2px 0 rgba(0,0,0,.55),0 0 10px rgba(0,0,0,.45)}
  .pl-pct{margin:-6px 0 0;color:#fff;font-weight:800;font-size:.85rem;opacity:.9;text-shadow:0 1px 0 rgba(0,0,0,.5)}
  .pl-go{display:none;margin-top:4px;padding:13px 30px;border:4px solid #2a0b14;border-radius:18px;cursor:pointer;color:#4a0c1c;font:900 clamp(1.1rem,3.4vw,1.45rem) Nunito,system-ui,sans-serif;
    background:linear-gradient(#fff0a6,#ffd23f 45%,#e79a00);box-shadow:0 6px 0 #2a0b14,0 10px 18px rgba(0,0,0,.3);text-shadow:0 1px 0 rgba(255,255,255,.55);animation:plPulse 1.3s ease-in-out infinite}
  .pl-go:active{transform:translateY(3px);box-shadow:0 3px 0 #2a0b14}
  .pl-skip{display:none;padding:6px 14px;border-radius:999px;border:2px solid rgba(255,255,255,.45);background:rgba(58,36,24,.78);color:#fff;font:800 .85rem Nunito,system-ui,sans-serif;cursor:pointer}
  #ppLoad.pl-ready .pl-go{display:inline-block}
  #ppLoad.pl-ready .pl-skip{display:none!important}
  #ppLoad.pl-canskip:not(.pl-ready) .pl-skip{display:inline-block}
  @keyframes plFlow{to{background-position:200% 0}}
  @keyframes plBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  @keyframes plShine{to{left:110%}}
  @keyframes plPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
  .pl-tag{margin:0;max-width:min(92vw,680px);display:flex;flex-direction:column;align-items:center;gap:1px;text-align:center;font-family:Nunito,system-ui,sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.55),0 0 10px rgba(0,0,0,.4)}
  .pl-tag b{font-weight:900;font-size:clamp(1.25rem,4.2vh,2rem);letter-spacing:.4px;color:#FFD34D;-webkit-text-stroke:.6px #4A0A18;text-shadow:0 3px 0 #7a0f24,0 0 14px rgba(255,200,61,.55)}
  .pl-jawi{font-family:'Noto Naskh Arabic','Amiri','Scheherazade New','Traditional Arabic',serif;font-weight:700;font-size:clamp(1.05rem,3vh,1.5rem);line-height:1.3;color:#fff3c0;text-shadow:0 2px 0 rgba(74,10,24,.8)}
  .pl-t2{font-weight:800;font-size:clamp(.72rem,1.9vh,.98rem);line-height:1.3;color:#fff}
  .pl-tag b{color:#ffd34d;font-weight:900}
  .pl-hal{position:absolute;z-index:2;width:clamp(80px,14vw,190px);height:auto;pointer-events:none;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35))}
  .pl-hal.a{left:8px;bottom:30px}.pl-hal.c{right:8px;top:30px;transform:rotate(180deg)}
  @keyframes plSway{0%,100%{transform:rotate(-2.4deg) translateY(0)}25%,75%{transform:rotate(0) translateY(-4px)}50%{transform:rotate(2.4deg) translateY(0)}}
  @media (max-height:480px),(max-width:560px){.pl-hal{width:64px}.pl-tag{font-size:.7rem}}
  @media (max-height:480px){.pl-tip{display:none}.pl-track{margin-top:26px}.pl-ship{width:46px;top:-26px}.pl-pct{display:none}.pl-box{gap:7px}.pl-msg{font-size:.95rem}.pl-go{padding:9px 24px}}
  @media (prefers-reduced-motion:reduce){.pl-ship i,.pl-logo,.pl-fill,.pl-fill::after,.pl-go{animation:none}#ppLoad{transition:none}}`;

  const css2 = `
  #ppLoad{background:#1b0b2e}
  #ppLoad::after{background:radial-gradient(ellipse at 50% 46%,rgba(0,0,0,0) 45%,rgba(14,4,24,.55) 100%)}
  .pl-scene{overflow:hidden}
  .pl-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
  .pl-svg .tw{animation:plTw 3.4s ease-in-out infinite}
  @keyframes plTw{0%,100%{opacity:.25}50%{opacity:1}}
  .pl-svg .rays{transform-origin:1250px 585px;animation:plRay 90s linear infinite}
  @keyframes plRay{to{transform:rotate(360deg)}}
  .pl-svg .cl1{animation:plDrift 70s linear infinite alternate}.pl-svg .cl2{animation:plDrift 95s linear infinite alternate-reverse}
  @keyframes plDrift{from{transform:translateX(-70px)}to{transform:translateX(90px)}}
  .pl-svg .w1{animation:plWave 9s ease-in-out infinite alternate}.pl-svg .w2{animation:plWave 6.5s ease-in-out infinite alternate-reverse}.pl-svg .w3{animation:plWave 5s ease-in-out infinite alternate}
  @keyframes plWave{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
  .pl-svg .boat{animation:plBoat 7s ease-in-out infinite alternate;transform-origin:1180px 640px}
  @keyframes plBoat{from{transform:translate(-26px,2px) rotate(-.7deg)}to{transform:translate(22px,-3px) rotate(.8deg)}}
  .pl-svg .glint rect{animation:plGl 2.6s ease-in-out infinite alternate}
  .pl-svg .glint rect:nth-child(2n){animation-duration:3.3s;animation-delay:-1s}.pl-svg .glint rect:nth-child(3n){animation-duration:4s;animation-delay:-2s}
  @keyframes plGl{from{opacity:.25;transform:scaleX(.55)}to{opacity:.95;transform:scaleX(1.1)}}
  .pl-spark{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .pl-spark i{position:absolute;bottom:-12px;width:6px;height:6px;border-radius:50%;background:radial-gradient(circle,#fff6c8,#ffc93c 55%,rgba(255,201,60,0) 72%);opacity:0;animation:plUp linear infinite}
  @keyframes plUp{0%{transform:translateY(0) translateX(0);opacity:0}10%{opacity:.9}100%{transform:translateY(-105vh) translateX(var(--dx));opacity:0}}
  .pl-band{height:14px;opacity:.9}
  .pl-hal{display:none}
  .pl-box{width:min(88vw,520px);gap:9px;padding:clamp(10px,2.2vh,20px) clamp(14px,3vw,26px) clamp(10px,2vh,18px);border-radius:24px;background:linear-gradient(160deg,rgba(40,10,40,.52),rgba(20,6,30,.62));border:1.5px solid rgba(255,214,110,.42);box-shadow:0 18px 50px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.18);-webkit-backdrop-filter:blur(7px);backdrop-filter:blur(7px)}
  .pl-logo{width:min(46vw,210px,21vh * .917)}
  .pl-tag b{font-size:clamp(1.05rem,3.4vh,1.5rem);letter-spacing:.8px;-webkit-text-stroke:0;text-shadow:0 2px 10px rgba(255,190,50,.45)}
  .pl-jawi{font-size:clamp(.95rem,2.6vh,1.25rem)}
  .pl-t2{font-size:clamp(.66rem,1.6vh,.84rem);opacity:.9;letter-spacing:.3px}
  .pl-bar{height:12px;padding:2px;border-radius:99px;background:rgba(10,3,16,.6);border:1.5px solid rgba(255,214,110,.55);box-shadow:inset 0 1px 3px rgba(0,0,0,.6),0 0 14px rgba(255,190,50,.25)}
  .pl-fill{border-radius:99px;box-shadow:0 0 12px rgba(255,200,60,.7)}
  .pl-track{margin-top:30px}
  .pl-msg{background:none;padding:0;font-size:clamp(.8rem,1.9vw,.95rem);font-weight:700;letter-spacing:.3px;color:#fff1c6;text-shadow:0 1px 6px rgba(0,0,0,.7)}
  .pl-tip{background:none;color:rgba(255,243,196,.78);font-weight:600;font-size:.72rem;padding:0 6px}
  .pl-pct{margin:-4px 0 0;font-size:.74rem;letter-spacing:1.5px;color:#ffd96b}
  .pl-go{margin-top:2px;padding:8px 26px;border:2px solid #fff3b0;border-radius:99px;font:900 clamp(.86rem,2.1vw,1rem) Nunito,system-ui,sans-serif;letter-spacing:.6px;color:#3a0a16;
    background:linear-gradient(#ffe98a,#ffc42e 55%,#f0a000);box-shadow:0 4px 0 #8a5200,0 0 22px rgba(255,200,60,.55);animation:plPulse2 1.8s ease-in-out infinite}
  .pl-go:active{transform:translateY(2px);box-shadow:0 2px 0 #8a5200}
  @keyframes plPulse2{0%,100%{box-shadow:0 4px 0 #8a5200,0 0 14px rgba(255,200,60,.35)}50%{box-shadow:0 4px 0 #8a5200,0 0 30px rgba(255,200,60,.8)}}
  @media (max-height:480px){.pl-logo{width:min(30vw,120px)}.pl-box{padding:8px 16px;gap:5px}.pl-go{padding:6px 20px}}
  @media (prefers-reduced-motion:reduce){.pl-svg *,.pl-spark i{animation:none!important}}`;
  css += css2;
  const st = D.createElement('style'); st.id = 'pp-load-css'; st.textContent = css; D.head.appendChild(st);


  /* ---------- latar baru: senja di Sungai Siak, Lancang Kuning berlayar (vektor, sinematik) ---------- */
  function sceneSVG() {
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let stars = ''; for (let i = 0; i < 70; i++) { const y = r() * 360; stars += `<circle class="tw" cx="${(r() * 1600) | 0}" cy="${y | 0}" r="${(0.6 + r() * 1.5).toFixed(1)}" fill="#fff6dc" style="animation-delay:${(r() * 3.4).toFixed(2)}s"/>`; }
    let rays = ''; for (let i = 0; i < 28; i++) rays += `<path d="M1250 585 L${(1250 - 30).toFixed(0)} -900 L${(1250 + 30).toFixed(0)} -900Z" transform="rotate(${i * 360 / 28} 1250 585)"/>`;
    let glint = ''; for (let i = 0; i < 16; i++) { const w = 220 - i * 11; glint += `<rect x="${1250 - w / 2}" y="${618 + i * 15}" width="${w}" height="4" rx="2" fill="#ffe08a" style="transform-origin:1250px ${620 + i * 15}px"/>`; }
    const wave = (y, a, f) => { let d = `M-120 ${y}`; for (let x = -120; x <= 1720; x += f) d += ` q${f / 4} ${-a} ${f / 2} 0 t${f / 2} 0`; return d + ` V920 H-120Z`; };
    return `<svg class="pl-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="plSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a2c"/><stop offset=".34" stop-color="#4a1346"/><stop offset=".56" stop-color="#b53a45"/><stop offset=".7" stop-color="#f08a3c"/><stop offset=".78" stop-color="#ffd27a"/></linearGradient>
      <radialGradient id="plSun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffb43a" stop-opacity="0"/></radialGradient>
      <radialGradient id="plGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".85"/><stop offset=".5" stop-color="#ff9a4a" stop-opacity=".28"/><stop offset="1" stop-color="#ff7a3a" stop-opacity="0"/></radialGradient>
      <linearGradient id="plWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f08a3c"/><stop offset=".18" stop-color="#8f2e4a"/><stop offset=".6" stop-color="#3a1240"/><stop offset="1" stop-color="#170a28"/></linearGradient>
      <linearGradient id="plCloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc58a" stop-opacity=".75"/><stop offset="1" stop-color="#e0507a" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#plSky)"/>
    ${stars}
    <g class="rays" fill="#ffe3a0" opacity=".07">${rays}</g>
    <circle cx="1250" cy="585" r="430" fill="url(#plGlow)"/>
    <circle cx="1250" cy="585" r="96" fill="url(#plSun)"/>
    <g class="cl1"><ellipse cx="300" cy="300" rx="260" ry="22" fill="url(#plCloud)"/><ellipse cx="460" cy="334" rx="190" ry="14" fill="url(#plCloud)"/></g>
    <g class="cl2"><ellipse cx="1260" cy="250" rx="300" ry="24" fill="url(#plCloud)"/><ellipse cx="1120" cy="290" rx="200" ry="14" fill="url(#plCloud)"/></g>
    <path d="M-10 610 L0 566 Q120 520 240 560 T470 548 T700 590 V630 H-10Z" fill="#5a1a46" opacity=".85"/>
    <path d="M900 620 Q1060 540 1210 575 T1460 552 T1610 580 V640 H900Z" fill="#4a1440" opacity=".9"/>
    <g fill="#240a26">
      <path d="M110 612 h4 v-22 h-4z M168 612 h4 v-22 h-4z M226 612 h4 v-22 h-4z M105 590 h130 l-16 -22 h-98z M132 568 q35 -34 70 0z"/>
      <path d="M1330 618 h4 v-22 h-4z M1388 618 h4 v-22 h-4z M1446 618 h4 v-22 h-4z M1322 596 h140 l-18 -24 h-104z M1352 572 q35 -36 70 0z"/>
      <path d="M520 600 q22 -58 44 0z M541 556 v-22 M541 534 q0 -10 6 -14 q-8 -2 -12 4z" />
    </g>
    <rect x="0" y="606" width="1600" height="300" fill="url(#plWater)"/>
    <g class="glint">${glint}</g>
    <g transform="translate(-935 0)"><g class="boat">
      <g fill="#150616" stroke="#ffd27a" stroke-width="1.6" stroke-linejoin="round">
        <path d="M980 648 Q1010 664 1100 666 L1280 666 Q1360 662 1392 640 Q1368 650 1346 646 L1318 618 L1306 646 L1010 646 L996 616 L990 640 Q984 646 980 648Z"/>
        <path d="M1150 646 V556 M1230 646 V570" stroke="#150616" stroke-width="5" fill="none"/>
        <path d="M1154 560 Q1214 588 1154 640Z M1234 574 Q1288 600 1234 640Z" fill="#a3193a" stroke="#ffd27a"/>
        <path d="M1150 556 l22 -10 l-22 -2z" fill="#ffd23f" stroke="none"/>
      </g>
      <path d="M996 612 q-6 -16 10 -24 M1318 614 q6 -16 -10 -24" stroke="#ffd27a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M1020 654 H1300" stroke="#ffd27a" stroke-width="2" opacity=".7"/>
      <ellipse cx="1180" cy="692" rx="200" ry="8" fill="#ffd27a" opacity=".13"/>
    </g></g>
    <path class="w1" d="${wave(668, 9, 160)}" fill="#3a1240" opacity=".55"/>
    <path class="w2" d="${wave(720, 12, 190)}" fill="#2a0e38" opacity=".7"/>
    <path class="w3" d="${wave(790, 14, 220)}" fill="#190a2a" opacity=".85"/>
  </svg>`;
  }
  function sparkHTML() { let h = '<div class="pl-spark" aria-hidden="true">'; for (let i = 0; i < 18; i++) { const l = (Math.random() * 100).toFixed(1), d = (7 + Math.random() * 8).toFixed(1), de = (-Math.random() * 14).toFixed(1), dx = ((Math.random() - .5) * 120).toFixed(0), z = (3 + Math.random() * 5).toFixed(1); h += `<i style="left:${l}%;animation-duration:${d}s;animation-delay:${de}s;--dx:${dx}px;width:${z}px;height:${z}px"></i>`; } return h + '</div>'; }
  const ov = D.createElement('div');
  ov.id = 'ppLoad'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Memuat aplikasi');
  ov.innerHTML = `<div class="pl-scene">${sceneSVG()}${sparkHTML()}</div><div class="pl-band t"></div><div class="pl-band b"></div><div class="pl-box">
    <img class="pl-logo" src="assets/img/zapin_lambang.svg" alt="ZAPIN — Zona Belajar Mandiri Pancasila" draggable="false" onerror="this.onerror=null;this.src='assets/img/zapin_lambang.png'">
    <p class="pl-tag"><b>Zona Belajar Mandiri</b><span class="pl-jawi" lang="ms-Arab" dir="rtl">زونا بلاجر ماندیري</span><span class="pl-t2">Aplikasi Digital Pendidikan Pancasila<br>Interaktif</span></p>
    <div class="pl-track"><div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="pl-fill"></span></div><span class="pl-ship" aria-hidden="true"><i><svg viewBox="0 0 64 46" aria-hidden="true"><g stroke="#10181c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path d="M17 3V28" fill="none"/><path d="M19 6V27H49Z" fill="#a3193a"/><path d="M17 3Q24 0 30 3Q24 6 17 6Z" fill="#e63950" stroke-width="2.2"/><path d="M5 28Q3 21 8 17Q8 25 15 28H52Q57 26 59 19Q63 30 53 37Q47 41 40 41H21Q10 41 5 28Z" fill="#ffd23f"/><path d="M13 31H55" fill="none" stroke="#a3193a" stroke-width="3.4"/></g><path d="M27 21l4-4 4 4-4 4z" fill="#ffd23f"/><path d="M36 22l3-3 3 3-3 3z" fill="#ffd23f"/><circle cx="9" cy="24" r="3.2" fill="#fff6c0" stroke="#10181c" stroke-width="1.8"/></svg></i></span></div>
    <p class="pl-msg" aria-live="polite"></p><p class="pl-tip" aria-live="off"></p>
    <p class="pl-pct">0%</p>
    <button type="button" class="pl-go">▶ Mulai Belajar</button>
    <button type="button" class="pl-skip">Lewati loading</button>
  </div>`;
  D.body.appendChild(ov);
  const $ = s => ov.querySelector(s);
  /* latar sudah digambar sendiri (sceneSVG) */      // latar bergambar & beranimasi (suasana mengikuti jam)
  const ship = $('.pl-ship'), tipEl = $('.pl-tip'), fill = $('.pl-fill'), bar = $('.pl-bar'), msg = $('.pl-msg'), pct = $('.pl-pct'), go = $('.pl-go'), skip = $('.pl-skip');

  /* pesan berganti-ganti (tanpa mengulang berturut-turut) */
  let mi = Math.floor(Math.random() * MSG.length), msgTimer = 0;
  const say = t => { msg.textContent = t; };
  say(MSG[mi]);
  msgTimer = setInterval(() => { mi = (mi + 1 + Math.floor(Math.random() * (MSG.length - 1))) % MSG.length; say(MSG[mi]); }, 2300);

  const TIPS = [
    'Tahukah kamu? Di Indonesia ada enam agama, dan kita belajar saling menghormati.',
    'Songket adalah kain tenun Melayu bertabur benang emas atau perak.',
    'Pucuk rebung: motif segitiga khas Melayu yang melambangkan pertumbuhan.',
    'Lancang Kuning: perahu legenda dari cerita rakyat dan lagu daerah Riau.',
    'Zapin: tari tradisional Melayu yang diiringi gambus dan marwas.',
    'Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu.',
    'Hobi setiap orang boleh berbeda, dan itu tidak apa-apa!'
  ];
  { let ti = Math.floor(Math.random() * TIPS.length); const showTip = () => { if (!document.body.contains(tipEl)) { clearInterval(tid); return; } tipEl.style.opacity = 0; setTimeout(() => { tipEl.textContent = TIPS[ti]; tipEl.style.opacity = 1; ti = (ti + 1) % TIPS.length; }, 300); }; const tid = setInterval(showTip, 4200); tipEl.textContent = TIPS[ti]; ti = (ti + 1) % TIPS.length; }
  /* progres halus: angka yang tampil mengejar angka sebenarnya */
  let target = 0, shown = 0, raf = 0, finished = false;
  const tick = () => {
    shown += (target - shown) * 0.12; if (target - shown < 0.15) shown = target;
    const p = Math.max(0, Math.min(100, shown));
    fill.style.width = p + '%'; ship.style.left = (3 + 0.94 * p) + '%'; pct.textContent = Math.round(p) + '%'; bar.setAttribute('aria-valuenow', String(Math.round(p)));
    if (!finished || shown < 100) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  /* ---------- selesai → tombol Mulai ---------- */
  let entered = false;
  /* aplikasi dianggap siap bila semua skrip sudah jalan dan layar pertama sudah tergambar */
  const appUp = () => D.readyState !== 'loading' && !D.querySelector('#app > .loading') && !!D.querySelector('#app > *');
  function whenApp(fn) {
    const t0 = Date.now();
    (function chk() { if (appUp() || Date.now() - t0 > 8000) fn(); else setTimeout(chk, 80); })();
  }
  let skipWait = false;
  let forced = false;
  function enter() {
    if (entered) return;
    if (!appUp() && !forced) {                      // jangan buka layar kosong: tunggu aplikasi selesai dimuat
      if (skipWait) return; skipWait = true; { clearInterval(msgTimer); say('Menyiapkan petualangan…'); }
      whenApp(() => { skipWait = false; enter(); }); setTimeout(() => { forced = true; skipWait = false; enter(); }, 6000); return;
    }
    entered = true;
    clearInterval(msgTimer); finished = true; target = 100;
    try { window.PPAudio && PPAudio.unlock && PPAudio.unlock(); } catch (e) { }   // ketukan ini membuka kunci suara
    try { const el = D.documentElement; if (!D.fullscreenElement && el.requestFullscreen && !(window.matchMedia && matchMedia('(display-mode: standalone)').matches)) el.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }); } catch (e) { }
    ov.classList.add('pl-out');
    window.PPLoadActive = false;
    try { D.dispatchEvent(new Event('pp-ready')); } catch (e) { }
    setTimeout(() => { cancelAnimationFrame(raf); ov.remove(); st.remove(); }, 600);
    startBackground();
  }
  function ready() {
    if (entered || ov.classList.contains('pl-ready')) return;
    clearInterval(msgTimer); say('Siap berpetualang! 🎉');
    target = 100; shown = 100; finished = true; cancelAnimationFrame(raf); tick();      // bar langsung penuh
    ov.classList.add('pl-ready'); try { go.focus({ preventScroll: true }); } catch (e) { }
  }
  go.addEventListener('click', enter);
  skip.addEventListener('click', enter);
  setTimeout(() => ov.classList.add('pl-canskip'), 6000);

  /* ---------- daftar aset ---------- */
  const enc = p => encodeURI(p);
  let cacheP = null;
  const openCache = () => cacheP || (cacheP = (window.caches ? caches.open(MEDIA).catch(() => null) : Promise.resolve(null)));
  let tierB = [];

  /* unduh satu berkas → simpan ke gudang 'pp-media'; kembalikan jumlah byte yang diterima */
  async function getOne(p, size, onBytes) {
    const u = enc(p), c = await openCache();
    try {
      if (c && await c.match(u, { ignoreSearch: true, ignoreVary: true })) { onBytes(size || 0); return; }   // sudah tersimpan
      const r = await fetch(u);
      if (!r.ok) { onBytes(size || 0); return; }
      const put = c && r.status === 200 ? c.put(u, r.clone()).catch(() => { }) : null;
      const rd = r.body && r.body.getReader ? r.body.getReader() : null;
      if (rd) { for (; ;) { const x = await rd.read(); if (x.done) break; onBytes(x.value.length); } }
      else { const b = await r.arrayBuffer(); onBytes(b.byteLength); }
      if (put) await put;
    } catch (e) { onBytes(size || 0); }      // gagal satu berkas tidak menghentikan yang lain
  }
  async function runQueue(list, conc, onBytes) {
    let i = 0;
    const worker = async () => { while (i < list.length) { const a = list[i++]; await getOne(a[0], a[1], onBytes); } };
    await Promise.all(Array.from({ length: conc }, worker));
  }
  function startBackground() {
    const cn = navigator.connection || {};
    if (cn.saveData || /^(slow-2g|2g)$/.test(cn.effectiveType || '') || !tierB.length) return;
    const go2 = () => runQueue(tierB, 3, () => { });
    if (window.requestIdleCallback) requestIdleCallback(go2, { timeout: 4000 }); else setTimeout(go2, 1500);
  }

  (async function main() {
    const t0 = Date.now(), MINMS = 1200;
    let list = null;
    try { const r = await fetch('pp-assets.json', { cache: 'no-store' }); if (r.ok) list = await r.json(); } catch (e) { }
    if (!list) { await new Promise(ok => setTimeout(ok, 600)); whenApp(ready); return; }      // tanpa daftar: langsung siap

    const all = (list.assets || []).concat(list.bgm || []);
    const isA = p =>
      /^assets\/audio\/sfx\//.test(p) || p === 'assets/audio/bgm/bgm_main_theme.mp3' ||
      /^assets\/video\/tutor\/.+\.webm$/.test(p) ||
      /^assets\/img\/(boy\d?_|girl\d?_|hijab\d?_|guru_|logo\.png|zapin_lambang\.|motif_songket_siku\.svg|bg_village\.svg)/.test(p);
    const cn0 = navigator.connection || {};
    const lambat = !!cn0.saveData || /^(slow-2g|2g|3g)$/.test(cn0.effectiveType || '');
    const pasti = p => /^assets\/video\/bab3\//.test(p) && !/animasi_hobi/.test(p);      // video opening & apersepsi harus siap sebelum masuk
    /* berat & jarang dipakai di awal: dimuat DI LATAR setelah aplikasi terbuka (tidak membuat pengguna menunggu) */
    const berat = p => /^assets\/(ar\/|opening\/opening_[hv]\.|video\/petualangan-mengenal|video\/panduan_planning|video\/tv_belajar|video\/bab3\/animasi_hobi)/.test(p);
    const A = lambat ? all.filter(a => isA(a[0]) || pasti(a[0])) : all.filter(a => !berat(a[0]) || pasti(a[0]));
    const rest = lambat ? all.filter(a => !(isA(a[0]) || pasti(a[0]))) : all.filter(a => berat(a[0]) && !pasti(a[0]));
    /* urutan: berkas kecil dulu (cepat terlihat maju), video besar berjalan paralel */
    A.sort((x, y) => (x[1] || 0) - (y[1] || 0));
    const rank = p => /^assets\/audio\//.test(p) ? 0 : /^assets\/video\//.test(p) ? 1 : /^assets\/img\//.test(p) ? 2 : 3;
    tierB = rest.slice().sort((x, y) => rank(x[0]) - rank(y[0]));

    const total = A.reduce((s, a) => s + (a[1] || 0), 0) || 1;
    let got = 0;
    await runQueue(A, 8, n => { got += n; target = Math.min(99, got / total * 100); });
    const wait = MINMS - (Date.now() - t0); if (wait > 0) await new Promise(ok => setTimeout(ok, wait));
    if (!appUp()) { { clearInterval(msgTimer); say('Menyiapkan petualangan…'); } target = 99; }
    whenApp(ready);
  })().catch(() => whenApp(ready));
})();
