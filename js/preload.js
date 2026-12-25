/* =========================================================
   LAYAR LOADING — DI SAPA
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
    'Memanggil teman-temanmu…', 'Menyiapkan desa hobi…', 'Mengajak teman bermain…', 'Menyapa teman-teman baru…',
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
  .pl-ship svg,.pl-ship img{display:block;width:100%;height:auto}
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
  .pl-svg .rays{transform-origin:1250px 300px;animation:plRay 90s linear infinite}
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
  const css3 = `
  #ppLoad{background:#8FD8F5}
  #ppLoad::after{background:radial-gradient(ellipse at 50% 46%,rgba(255,255,255,0) 55%,rgba(14,47,90,.22) 100%)}
  .pl-band{height:18px;opacity:1;background:url(assets/img/pita_disapa.svg) repeat-x left center/auto 100%;box-shadow:0 2px 0 rgba(14,47,90,.3)}
  .pl-band.b{box-shadow:0 -2px 0 rgba(14,47,90,.3)}
  .pl-box{background:linear-gradient(160deg,rgba(255,255,255,.92),rgba(224,244,255,.9));border:3px solid #fff;box-shadow:0 10px 0 rgba(14,47,90,.18),0 18px 40px rgba(14,47,90,.28)}
  .pl-logo{filter:drop-shadow(0 4px 0 rgba(14,47,90,.2))}
  .pl-tag b{color:#1B5FB0;text-shadow:0 2px 0 #FFD23F;letter-spacing:1px}
  .pl-t2{color:#0E2F5A;opacity:1;text-shadow:none}
  .pl-tag{text-shadow:none}
  .pl-bar{background:rgba(27,95,176,.14);border:2px solid #1B5FB0;box-shadow:inset 0 1px 3px rgba(14,47,90,.25)}
  .pl-fill{background:linear-gradient(90deg,#2F8FE0,#3DBE6A,#FFC21F,#F0525A,#2F8FE0);background-size:200% 100%;box-shadow:none}
  .pl-msg{color:#0E2F5A;text-shadow:none}
  .pl-tip{color:#2a4a7a;font-weight:700}
  .pl-pct{color:#1B5FB0}
  .pl-go{border:3px solid #0E2F5A;color:#0E2F5A;background:linear-gradient(#FFE98A,#FFD23F 55%,#F2A900);box-shadow:0 5px 0 #0E2F5A,0 0 18px rgba(255,210,63,.6);animation:plPulse2b 1.8s ease-in-out infinite}
  .pl-go:active{box-shadow:0 2px 0 #0E2F5A}
  @keyframes plPulse2b{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
  .pl-skip{background:rgba(14,47,90,.82);border-color:#fff}
  .pl-spark i{background:radial-gradient(circle,#fff,#FFE27A 55%,rgba(255,226,122,0) 72%)}`;
  css += css3;
  const st = D.createElement('style'); st.id = 'pp-load-css'; st.textContent = css; D.head.appendChild(st);


  /* ---------- latar baru: senja di Sungai Siak, Lancang Kuning berlayar (vektor, sinematik) ---------- */
  function sceneSVG() {
    let seed = 7; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let rays = ''; for (let i = 0; i < 20; i++) rays += `<path d="M1250 300 L1215 -900 L1285 -900Z" transform="rotate(${i * 360 / 20} 1250 300)"/>`;
    let fl = ''; const cols = ['#FF8FB1', '#FFE27A', '#fff', '#F0525A'];
    for (let k = 0; k < 40; k++) { fl += `<circle cx="${(r() * 1600) | 0}" cy="${(700 + r() * 190) | 0}" r="${(4 + r() * 4).toFixed(1)}" fill="${cols[k % 4]}"/>`; }
    const cloud = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" fill="#fff"><ellipse cx="0" cy="0" rx="120" ry="42"/><ellipse cx="70" cy="-34" rx="70" ry="48"/><ellipse cx="-50" cy="-28" rx="56" ry="38"/></g>`;
    return `<svg class="pl-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="plSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2D9CDB"/><stop offset=".6" stop-color="#8FD8F5"/><stop offset="1" stop-color="#E4F7FF"/></linearGradient>
      <radialGradient id="plGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFBD0"/><stop offset="1" stop-color="#FFFBD0" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1600" height="900" fill="url(#plSky)"/>
    <circle cx="1250" cy="300" r="320" fill="url(#plGlow)"/>
    <g class="rays" fill="#fff" opacity=".28">${rays}</g>
    <circle cx="1250" cy="300" r="62" fill="#FFE27A" stroke="#F2A900" stroke-width="8"/>
    <g class="cl1">${cloud(260, 170, 1)}${cloud(760, 110, .7)}</g><g class="cl2">${cloud(1050, 250, .8)}${cloud(120, 330, .6)}</g>
    <path class="w1" d="M-120 690 Q250 610 620 680 T1400 660 T1720 680 V920 H-120Z" fill="#7ED36B"/>
    <path class="w2" d="M-120 760 Q300 710 700 760 T1500 750 T1720 760 V920 H-120Z" fill="#4CB85A"/>
    ${fl}
  </svg>`;
  }
  function sparkHTML() { let h = '<div class="pl-spark" aria-hidden="true">'; for (let i = 0; i < 18; i++) { const l = (Math.random() * 100).toFixed(1), d = (7 + Math.random() * 8).toFixed(1), de = (-Math.random() * 14).toFixed(1), dx = ((Math.random() - .5) * 120).toFixed(0), z = (3 + Math.random() * 5).toFixed(1); h += `<i style="left:${l}%;animation-duration:${d}s;animation-delay:${de}s;--dx:${dx}px;width:${z}px;height:${z}px"></i>`; } return h + '</div>'; }
  const ov = D.createElement('div');
  ov.id = 'ppLoad'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Memuat aplikasi');
  ov.innerHTML = `<div class="pl-scene">${sceneSVG()}${sparkHTML()}</div><div class="pl-band t"></div><div class="pl-band b"></div><div class="pl-box">
    <img class="pl-logo" src="assets/img/disapa_lambang.svg" alt="DI SAPA — Digital Interaktif Sahabat Pancasila" draggable="false" onerror="this.onerror=null;this.src='assets/img/disapa_lambang.png'">
    <p class="pl-tag"><b>DI SAPA</b><span class="pl-t2">Digital Interaktif Sahabat Pancasila<br>Belajar Bersama, Berteman Tanpa Membeda-bedakan!</span></p>
    <div class="pl-track"><div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="pl-fill"></span></div><span class="pl-ship" aria-hidden="true"><i><img src="assets/img/lambang_mini_disapa.svg" alt="" width="58" height="55" draggable="false"></i></span></div>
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
    'Setiap teman punya ciri fisik yang berbeda, dan semuanya sama berharga.',
    'Teman yang berbeda hobi bisa saling belajar hal baru.',
    'Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu.',
    'Belajar Bersama, Berteman Tanpa Membeda-bedakan!',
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
    /* HANYA yang dibutuhkan agar layar pertama terasa mulus (kira-kira 19 MB); sisanya dimuat di latar belakang */
    const isA = p =>
      /^assets\/audio\/sfx\//.test(p) || p === 'assets/audio/bgm/bgm_main_theme.mp3' || p === 'assets/video/bab3/opening_sinkron.mp4' ||
      /^assets\/video\/tutor\/.+\.webm$/.test(p) ||
      /^assets\/img\/(boy\d?_|girl\d?_|hijab\d?_|guru_|logo\.png|disapa_lambang\.|disapa_logo|bg_disapa\.svg|bg_village\.svg)/.test(p);
    const cn0 = navigator.connection || {};
    const lambat = !!cn0.saveData || /^(slow-2g|2g|3g)$/.test(cn0.effectiveType || '');
    const A = all.filter(a => isA(a[0]));
    const rest = all.filter(a => !isA(a[0]));
    /* urutan: berkas kecil dulu (cepat terlihat maju), video besar berjalan paralel */
    A.sort((x, y) => (x[1] || 0) - (y[1] || 0));
    const rank = p => /^assets\/video\/bab3\//.test(p) ? -1 : /^assets\/audio\//.test(p) ? 0 : /^assets\/video\//.test(p) ? 1 : /^assets\/img\//.test(p) ? 2 : 3;
    tierB = rest.slice().sort((x, y) => rank(x[0]) - rank(y[0]));

    const total = A.reduce((s, a) => s + (a[1] || 0), 0) || 1;
    let got = 0;
    setTimeout(() => whenApp(ready), 9000);      // batas tunggu: maksimal 9 detik, sisanya lanjut di latar
    await runQueue(A, 8, n => { got += n; target = Math.min(99, got / total * 100); });
    const wait = MINMS - (Date.now() - t0); if (wait > 0) await new Promise(ok => setTimeout(ok, wait));
    if (!appUp()) { { clearInterval(msgTimer); say('Menyiapkan petualangan…'); } target = 99; }
    whenApp(ready);
  })().catch(() => whenApp(ready));
})();
