/* =========================================================
   LAYAR LOADING — DI SAPA
   ---------------------------------------------------------
   Tujuan: sebelum masuk aplikasi, semua suara, musik, dan video tutor sudah
   dimuat (dan disimpan di cache), jadi tidak ada lagi lag saat diputar.

   Cara kerja:
   1. Membaca daftar aset dari pp-assets.json.
   2. Memuat SEMUA aset (suara, video, gambar, model 3D, dokumen) ke cache, yang penting dulu.
   3. Tahap "Fitur": gambar kecil didekode & avatar digambar lebih dulu supaya layar langsung mulus.
   4. Setelah semua siap muncul tombol "Mulai Belajar". Ketukan itu juga membuka kunci suara.
      Hemat Data / 2G: hanya aset penting yang ditunggu.
   5. Berkas yang sudah tersimpan tidak diunduh lagi, jadi kunjungan berikutnya sangat cepat.
   Tombol "Lewati loading" muncul setelah beberapa detik; sisa aset tetap dimuat di latar belakang.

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
  const MSG = {
    start: ['Menyalakan matahari…', 'Mengundang teman-teman…', 'Membuka gerbang sekolah…'],
    audio: ['Menyetel musik & suara riang…', 'Menyiapkan tepuk tangan…'],
    video: ['Memanggil Pak Guru di layar…', 'Menyiapkan video belajar…', 'Memutar film pembuka…'],
    img: ['Mewarnai gambar-gambar…', 'Merapikan taman bunga…', 'Menggambar teman-teman baru…'],
    misc: ['Menyiapkan model 3D…', 'Menjilid buku & lembar kerja…'],
    warm: ['Menyisir rambut para karakter…', 'Memanaskan semua fitur…', 'Sedikit lagi, hampir selesai!']
  };
  const TIPS = [
    'Tahukah kamu? Di Indonesia ada enam agama, dan kita belajar saling menghormati.',
    'Setiap teman punya ciri fisik yang berbeda, dan semuanya sama berharga.',
    'Teman yang berbeda hobi bisa saling belajar hal baru.',
    'Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu.',
    'Belajar Bersama, Berteman Tanpa Membeda-bedakan!',
    'Hobi setiap orang boleh berbeda, dan itu tidak apa-apa!'
  ];

  /* ---------- tampilan ---------- */
  const css = `
  @property --pa{syntax:'<angle>';initial-value:0deg;inherits:false}
  #ppLoad{position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;overflow:hidden;
    background:#4aa8f0 url(assets/img/bg_disapa.svg) center bottom/cover no-repeat;font-family:Nunito,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
    padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);transition:opacity .55s ease,transform .55s ease}
  #ppLoad.pl-out{opacity:0;transform:scale(1.04);pointer-events:none}
  #ppLoad::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 45%,rgba(255,255,255,.28),rgba(10,40,110,.30) 100%)}
  .pl-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}
  .pl-band{position:absolute;left:0;right:0;height:18px;z-index:3;pointer-events:none;background:url(assets/img/pita_disapa.svg) repeat-x left center/auto 100%}
  .pl-band.t{top:0}.pl-band.b{bottom:0;transform:scaleY(-1)}
  /* balon naik */
  .pl-bl{position:absolute;bottom:-90px;width:34px;height:42px;border-radius:50% 50% 48% 48%;background:radial-gradient(circle at 32% 28%,#fff9 0 12%,transparent 13%),var(--c);box-shadow:inset -5px -6px 0 rgba(0,0,0,.14);animation:plBl var(--d) linear infinite;animation-delay:var(--de)}
  .pl-bl::after{content:"";position:absolute;left:50%;top:100%;width:2px;height:36px;margin-left:-1px;background:rgba(255,255,255,.7)}
  .pl-bl::before{content:"";position:absolute;left:50%;top:97%;width:10px;height:8px;margin-left:-5px;background:var(--c);clip-path:polygon(50% 0,100% 100%,0 100%)}
  @keyframes plBl{0%{transform:translate(0,0) rotate(-4deg)}25%{transform:translate(18px,-28vh) rotate(5deg)}50%{transform:translate(-14px,-58vh) rotate(-5deg)}75%{transform:translate(16px,-88vh) rotate(4deg)}100%{transform:translate(0,-125vh) rotate(-3deg)}}
  /* ikon melayang */
  .pl-ic{position:absolute;bottom:-50px;font-size:clamp(20px,4vh,34px);filter:drop-shadow(0 3px 3px rgba(0,0,0,.25));animation:plIc var(--d) ease-in infinite;animation-delay:var(--de);opacity:0}
  @keyframes plIc{0%{transform:translateY(0) rotate(0) scale(.6);opacity:0}12%{opacity:1}100%{transform:translateY(-112vh) rotate(var(--r)) scale(1.15);opacity:.9}}
  /* confetti saat siap */
  .pl-cf{position:absolute;top:-14px;width:9px;height:14px;background:var(--c);animation:plCf var(--d) linear forwards}
  @keyframes plCf{to{transform:translate(var(--x),105vh) rotate(720deg)}}
  /* kartu */
  .pl-box{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:clamp(6px,1.4vh,12px);width:min(92vw,600px);text-align:center;
    padding:clamp(10px,2vh,20px) clamp(14px,3vw,30px) clamp(12px,2.2vh,22px);border-radius:30px;border:4px solid transparent;
    background:linear-gradient(165deg,rgba(255,255,255,.93),rgba(222,243,255,.9)) padding-box,conic-gradient(from var(--pa),#ff5252,#ffb02e,#ffe14d,#5fd068,#38b6ff,#7b61d9,#ff5ca8,#ff5252) border-box;
    animation:plSpin 5s linear infinite;box-shadow:0 18px 50px rgba(8,36,100,.45),0 0 60px rgba(255,214,80,.35)}
  @keyframes plSpin{to{--pa:360deg}}
  /* logo + orbit ikon */
  .pl-orb{position:relative;margin:clamp(8px,2vh,16px) 0 clamp(2px,.8vh,8px);width:var(--orb);height:var(--orb);flex:none}
  .pl-logo{position:absolute;inset:19%;width:62%;height:62%;object-fit:contain;filter:drop-shadow(0 5px 6px rgba(14,47,90,.35));animation:plBeat 2.4s ease-in-out infinite;z-index:2}
  @keyframes plBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
  .pl-glow{position:absolute;inset:14%;border-radius:50%;background:radial-gradient(circle,#fff6b0,rgba(255,224,90,0) 70%);animation:plBeat 2.4s ease-in-out infinite reverse}
  .pl-ring{position:absolute;inset:0;border-radius:50%;border:3px dashed rgba(27,95,176,.35);animation:plRot 22s linear infinite}
  .pl-ring i{position:absolute;left:50%;top:50%;width:17%;height:17%;margin:-8.5% 0 0 -8.5%;display:flex;align-items:center;justify-content:center;border-radius:50%;
    font-style:normal;font-size:clamp(14px,3.1vh,24px);background:var(--c);box-shadow:0 3px 0 rgba(0,0,0,.2),inset 0 -3px 0 rgba(0,0,0,.12);transform:rotate(var(--a)) translateY(calc(var(--orb) / -2)) rotate(calc(var(--a) * -1))}
  .pl-ring i b{font-weight:400;display:block;animation:plRotR 22s linear infinite}
  @keyframes plRot{to{transform:rotate(360deg)}}@keyframes plRotR{to{transform:rotate(-360deg)}}
  /* judul */
  .pl-tag{margin:0;display:flex;flex-direction:column;align-items:center;gap:2px}
  .pl-title{display:flex;gap:2px;align-items:center;font-weight:900;font-size:clamp(1.5rem,5.2vh,2.5rem);line-height:1;letter-spacing:1px}
  .pl-title span{display:inline-block;color:var(--c);-webkit-text-stroke:2px #fff;paint-order:stroke fill;text-shadow:0 4px 0 rgba(14,47,90,.28);animation:plWave 1.8s ease-in-out infinite;animation-delay:var(--de)}
  .pl-title .gap{width:.28em}
  @keyframes plWave{0%,100%{transform:translateY(0)}35%{transform:translateY(-.22em) rotate(-4deg)}70%{transform:translateY(0)}}
  .pl-t2{font-weight:800;font-size:clamp(.68rem,1.7vh,.9rem);line-height:1.3;color:#0E2F5A}
  /* bar + anak berlari */
  .pl-track{position:relative;width:100%;margin-top:clamp(36px,7.4vh,58px)}
  .pl-bar{position:relative;width:100%;height:clamp(16px,3vh,24px);padding:3px;border-radius:99px;background:rgba(27,95,176,.16);border:3px solid #1B5FB0;box-sizing:border-box;box-shadow:inset 0 2px 4px rgba(14,47,90,.3)}
  .pl-fill{position:relative;display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#ff5252,#ffb02e,#ffe14d,#5fd068,#38b6ff,#7b61d9,#ff5ca8,#ff5252);background-size:300% 100%;animation:plFlow 3s linear infinite;box-shadow:0 0 14px rgba(255,190,60,.8);overflow:hidden}
  .pl-fill::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-45%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);animation:plShine 1.4s linear infinite}
  @keyframes plFlow{to{background-position:300% 0}}@keyframes plShine{to{left:110%}}
  .pl-run{position:absolute;left:0;bottom:calc(100% - 8px);height:clamp(34px,7.4vh,54px);display:flex;align-items:flex-end;gap:0;transform:translateX(-86%);pointer-events:none;z-index:2;will-change:left}
  .pl-run svg{height:100%;width:auto;margin-left:-5px;overflow:visible;animation:plHop .46s ease-in-out infinite;animation-delay:var(--de)}
  .pl-run svg .lg1{transform-box:fill-box;transform-origin:50% 0;animation:plLeg .46s ease-in-out infinite alternate}.pl-run svg .lg2{transform-box:fill-box;transform-origin:50% 0;animation:plLeg .46s ease-in-out infinite alternate-reverse}
  @keyframes plHop{50%{transform:translateY(-14%)}}@keyframes plLeg{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}
  .pl-pct{position:absolute;right:0;top:calc(100% + 3px);font-weight:900;font-size:.8rem;color:#1B5FB0;letter-spacing:1px}
  /* chip tahap */
  .pl-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:4px}
  .pl-chip{display:flex;align-items:center;gap:5px;padding:3px 10px 3px 7px;border-radius:99px;font-weight:800;font-size:clamp(.66rem,1.6vh,.8rem);color:#0E2F5A;background:#fff;border:2px solid var(--c);opacity:.6;transition:all .35s}
  .pl-chip em{font-style:normal;font-size:1.15em}
  .pl-chip.on{opacity:1;box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 30%,transparent);animation:plPulse 1s ease-in-out infinite}
  .pl-chip.ok{opacity:1;background:var(--c);color:#fff}
  .pl-chip.ok::after{content:"✓";font-weight:900}
  .pl-msg{margin:0;min-height:1.5em;font-weight:900;font-size:clamp(.86rem,2.1vw,1.05rem);color:#0E2F5A}
  .pl-tip{margin:0;max-width:92%;min-height:2.2em;font-weight:700;font-size:clamp(.66rem,1.55vh,.78rem);line-height:1.3;color:#2a4a7a;transition:opacity .35s}
  .pl-go{display:none;position:relative;overflow:hidden;margin-top:2px;padding:12px 34px;border:3px solid #0E2F5A;border-radius:99px;cursor:pointer;color:#0E2F5A;font:900 clamp(1rem,2.8vh,1.3rem) Nunito,system-ui,sans-serif;
    background:linear-gradient(#FFF0A0,#FFD23F 55%,#F2A900);box-shadow:0 6px 0 #0E2F5A,0 0 28px rgba(255,200,60,.8);animation:plPulse 1.1s ease-in-out infinite}
  .pl-go::after{content:"";position:absolute;top:0;bottom:0;width:30%;left:-40%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent);transform:skewX(-20deg);animation:plShine 1.8s linear infinite}
  .pl-go:active{transform:translateY(3px);box-shadow:0 3px 0 #0E2F5A}
  @keyframes plPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
  .pl-skip{display:none;padding:5px 14px;border-radius:999px;border:2px solid #fff;background:rgba(14,47,90,.82);color:#fff;font:800 .8rem Nunito,system-ui,sans-serif;cursor:pointer}
  #ppLoad.pl-ready .pl-go{display:inline-block}
  #ppLoad.pl-ready .pl-skip,#ppLoad.pl-ready .pl-track,#ppLoad.pl-ready .pl-chips{display:none!important}
  #ppLoad.pl-canskip:not(.pl-ready) .pl-skip{display:inline-block}
  @media (max-height:520px){.pl-tip{display:none}.pl-orb{width:var(--orb);height:var(--orb)}.pl-ring i{transform:rotate(var(--a)) translateY(calc(var(--orb) / -2)) rotate(calc(var(--a) * -1))}.pl-box{flex-direction:row;flex-wrap:wrap;justify-content:center;width:min(94vw,720px);gap:4px 14px}.pl-tag{flex:1 1 55%}.pl-track,.pl-chips,.pl-msg{flex:1 1 100%}.pl-track{margin-top:44px}}

  /* video sambutan: kecil di pojok kiri bawah (latar transparan, tidak menutupi fitur lain) */
  #ppLoad{--vh:min(27vh,215px);--orb:min(24vh,170px)}
  .pl-vid{position:absolute;z-index:4;bottom:16px;left:calc(14px - var(--vh) * .187);height:var(--vh);width:calc(var(--vh) * 16 / 9);object-fit:contain;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(8,36,100,.35));opacity:0;transition:opacity .6s}
  .pl-vid.on{opacity:1}
  .pl-vid.mp4{left:12px;width:min(34vw,220px);height:auto;aspect-ratio:16/9;border-radius:14px;border:3px solid #fff;object-fit:cover}
  .pl-box{margin-bottom:clamp(44px,8vh,64px)}
  @media (max-aspect-ratio:1/1){#ppLoad{--vh:min(18vh,150px);--orb:min(22vh,160px)}.pl-box{margin-bottom:calc(var(--vh) + 8px)}.pl-cap{left:auto!important;right:8px;transform:none!important;width:calc(100vw - var(--vh) * .85 - 52px)!important;text-align:left;bottom:22px!important}.pl-cap div{padding:5px 9px}.pl-cap b{font-size:.7rem!important}.pl-cap i{font-size:.6rem!important}}
  @media (max-height:520px){#ppLoad{--vh:28vh;--orb:min(30vh,120px)}.pl-box{margin-bottom:8px;width:min(640px,calc(100vw - var(--vh) * 3.1 - 48px))}.pl-cap{left:auto!important;right:8px;transform:none!important;width:calc(100vw - var(--vh) * .9 - 50px)!important;bottom:20px!important}.pl-cap div{padding:4px 10px}.pl-cap i{display:none!important}.pl-cap b{font-size:.74rem!important}}
  .pl-cap{position:absolute;z-index:6;left:50%;bottom:clamp(24px,4.6vh,40px);transform:translateX(-50%);width:min(94vw,560px);text-align:center;pointer-events:none;opacity:0;transition:opacity .3s}
  .pl-cap.on{opacity:1}
  .pl-cap div{display:inline-block;max-width:100%;padding:7px 16px 8px;border-radius:14px;background:rgba(14,47,90,.88);box-shadow:0 4px 14px rgba(0,0,0,.3)}
  .pl-cap b{display:block;font-weight:800;font-size:clamp(.78rem,2.1vh,1.02rem);line-height:1.3;color:#fff}
  .pl-cap i{display:block;margin-top:2px;font-size:clamp(.66rem,1.7vh,.84rem);line-height:1.25;color:#ffe27a}
  .pl-snd{position:absolute;z-index:6;left:10px;bottom:calc(var(--vh) + 24px);display:none;align-items:center;gap:6px;padding:7px 13px;border-radius:99px;border:2px solid #fff;background:#ff7043;color:#fff;font:900 .8rem Nunito,system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.25);animation:plPulse 1.1s ease-in-out infinite}
  .pl-snd.show{display:flex}

  /* bar bergaya 3D (tabung kaca) */
  .pl-bar{border:0;background:linear-gradient(#8fb6de,#dff0ff 55%,#b7d3ee);box-shadow:inset 0 5px 7px rgba(14,47,90,.5),inset 0 -3px 4px rgba(255,255,255,.9),0 0 0 3px #1B5FB0,0 7px 0 3px #0E2F5A,0 14px 16px rgba(8,36,100,.4)}
  .pl-fill{box-shadow:inset 0 -6px 7px rgba(0,0,0,.28),inset 0 3px 3px rgba(255,255,255,.55),0 0 12px rgba(255,190,60,.8)}
  .pl-fill::before{content:"";position:absolute;left:4px;right:4px;top:2px;height:42%;border-radius:99px;background:linear-gradient(rgba(255,255,255,.85),rgba(255,255,255,.08))}
  .pl-box{box-shadow:inset 0 3px 0 #fff,inset 0 -4px 0 rgba(27,95,176,.18),0 9px 0 rgba(14,47,90,.38),0 24px 38px rgba(8,36,100,.45)}
  .pl-go{box-shadow:0 7px 0 #0E2F5A,0 12px 20px rgba(8,36,100,.4),inset 0 3px 0 rgba(255,255,255,.7)}
  .pl-box{margin-top:clamp(50px,9vh,64px);margin-bottom:clamp(26px,4.5vh,40px)}
  .pl-pct{top:calc(100% + 13px)}
  @media (max-aspect-ratio:1/1){#ppLoad{--orb:min(17vh,125px)}.pl-box{margin-top:64px;margin-bottom:calc(var(--vh) + 8px)}.pl-cap i{display:none!important}}
  /* transkrip di atas layar, tidak menutupi kartu */
  .pl-cap{top:30px!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:min(92vw,620px)!important;text-align:center!important}
  .pl-cap div{padding:5px 14px 6px}
  .pl-cap b{font-size:clamp(.7rem,1.9vh,.9rem)!important}.pl-cap i{font-size:clamp(.6rem,1.5vh,.76rem)!important}
  .pl-snd{left:10px!important;bottom:calc(var(--vh) + 24px)!important}
  @media (max-aspect-ratio:1/1){.pl-cap{top:26px!important}}
  @media (max-height:520px){.pl-cap i{display:none!important}.pl-chips,.pl-tip{display:none!important}.pl-box{margin-top:50px}.pl-t2{font-size:.62rem}}
  @media (prefers-reduced-motion:reduce){#ppLoad *{animation:none!important}}`;
  const st = D.createElement('style'); st.id = 'pp-load-css'; st.textContent = css; D.head.appendChild(st);

  /* ---------- bagian-bagian tampilan ---------- */
  const rnd = (a, b) => a + Math.random() * (b - a);
  const COL = ['#ff5252', '#ffb02e', '#ffe14d', '#5fd068', '#38b6ff', '#7b61d9', '#ff5ca8'];
  function fxHTML() {
    let h = '<div class="pl-fx" aria-hidden="true">';
    for (let i = 0; i < 9; i++) h += `<i class="pl-bl" style="left:${(4 + i * 11 + rnd(-3, 3)).toFixed(1)}%;--c:${COL[i % 7]};--d:${rnd(14, 24).toFixed(1)}s;--de:-${rnd(0, 18).toFixed(1)}s;transform:scale(${rnd(.8, 1.3).toFixed(2)})"></i>`;
    const IC = ['📚', '✏️', '🌈', '❤️', '⭐', '🤝', '🎨', '🌍', '🎵', '🧩', '🔔', '🌻'];
    for (let i = 0; i < 12; i++) h += `<i class="pl-ic" style="left:${(3 + i * 8 + rnd(-2, 2)).toFixed(1)}%;--d:${rnd(9, 15).toFixed(1)}s;--de:-${rnd(0, 12).toFixed(1)}s;--r:${rnd(-40, 40) | 0}deg">${IC[i]}</i>`;
    return h + '</div>';
  }
  function kid(skin, hair, shirt, pants, hijab, de) {
    const top = hijab
      ? `<path d="M7 20 Q7 4 20 4 Q33 4 33 20 Q33 32 27 34 L13 34 Q7 32 7 20Z" fill="${hijab}"/><ellipse cx="20" cy="19" rx="9.5" ry="10.5" fill="${skin}"/>`
      : `<circle cx="20" cy="19" r="10.5" fill="${skin}"/><path d="M9 18 Q10 6 20 6 Q31 6 31 18 Q26 11 20 12 Q14 11 9 18Z" fill="${hair}"/>`;
    return `<svg viewBox="0 0 40 62" style="--de:${de}s"><g class="lg1"><rect x="12" y="46" width="7" height="14" rx="3.5" fill="${pants}"/></g><g class="lg2"><rect x="21" y="46" width="7" height="14" rx="3.5" fill="${pants}"/></g><rect x="9" y="31" width="22" height="19" rx="8" fill="${shirt}"/>${top}<circle cx="16.5" cy="20" r="1.6" fill="#222"/><circle cx="23.5" cy="20" r="1.6" fill="#222"/><path d="M16 24.5 Q20 28 24 24.5" fill="none" stroke="#a33" stroke-width="1.6" stroke-linecap="round"/><circle cx="13" cy="24" r="2" fill="#ff8a8a" opacity=".5"/><circle cx="27" cy="24" r="2" fill="#ff8a8a" opacity=".5"/></svg>`;
  }
  const KIDS = kid('#f2c9a0', '#2b1a10', '#e53935', '#2d3a7a', 0, 0) + kid('#8d5524', '#1a1a1a', '#2f6fd0', '#444', 0, -.1) + kid('#e0ac69', '#7a4a24', '#ffd23f', '#2d3a7a', '#e91e8c', -.2) + kid('#6b4226', '#111', '#3dbe6a', '#2d3a7a', 0, -.3) + kid('#c68642', '#2b1a10', '#7b61d9', '#444', '#fff', -.4);
  const ORB = [['📚', '#ff8a65'], ['✏️', '#ffd54f'], ['❤️', '#f06292'], ['🌍', '#4fc3f7'], ['🤝', '#81c784'], ['⭐', '#ba68c8']]
    .map((o, i) => `<i style="--a:${i * 60}deg;--c:${o[1]}"><b>${o[0]}</b></i>`).join('');
  const TITLE = [['D', '#1B5FB0'], ['I', '#1B5FB0'], [' ', ''], ['S', '#e53935'], ['A', '#ff9800'], ['P', '#3dbe6a'], ['A', '#2f8fe0']]
    .map((c, i) => c[1] ? `<span style="--c:${c[1]};--de:${(i * .12).toFixed(2)}s">${c[0]}</span>` : '<span class="gap"></span>').join('');
  const CHIPS = [['audio', '🔊', 'Suara', '#ff7043'], ['video', '🎬', 'Video', '#7b61d9'], ['img', '🖼️', 'Gambar', '#29b6f6'], ['misc', '📘', 'Buku & 3D', '#43a047'], ['warm', '🧩', 'Fitur', '#ec407a']]
    .map(c => `<span class="pl-chip" data-k="${c[0]}" style="--c:${c[3]}"><em>${c[1]}</em>${c[2]}</span>`).join('');

  const ov = D.createElement('div');
  ov.id = 'ppLoad'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Memuat aplikasi');
  ov.innerHTML = `${fxHTML()}<div class="pl-band t"></div><div class="pl-band b"></div><div class="pl-cap" aria-live="off"><div><b></b><i></i></div></div><button type="button" class="pl-snd">🔊 Nyalakan suara</button><div class="pl-box">
    <div class="pl-orb"><div class="pl-glow"></div><div class="pl-ring">${ORB}</div>
      <img class="pl-logo" src="assets/img/disapa_lambang.svg" alt="DI SAPA" draggable="false" onerror="this.onerror=null;this.src='assets/img/disapa_lambang.png'"></div>
    <p class="pl-tag"><span class="pl-title">${TITLE}</span><span class="pl-t2">Digital Interaktif Sahabat Pancasila<br>Belajar Bersama, Berteman Tanpa Membeda-bedakan!</span></p>
    <div class="pl-track"><div class="pl-run" aria-hidden="true">${KIDS}</div><div class="pl-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="pl-fill"></span></div><span class="pl-pct">0%</span></div>
    <div class="pl-chips">${CHIPS}</div>
    <p class="pl-msg" aria-live="polite"></p><p class="pl-tip" aria-live="off"></p>
    <button type="button" class="pl-go">▶ Mulai Belajar</button>
    <button type="button" class="pl-skip">Lewati loading</button>
  </div>`;
  D.body.appendChild(ov);
  const $ = s => ov.querySelector(s);
  const run = $('.pl-run'), tipEl = $('.pl-tip'), fill = $('.pl-fill'), bar = $('.pl-bar'), msg = $('.pl-msg'), pct = $('.pl-pct'), go = $('.pl-go'), skip = $('.pl-skip');
  const chip = k => ov.querySelector('.pl-chip[data-k="' + k + '"]');
  const setChip = (k, s) => { const c = chip(k); if (c) { c.classList.toggle('on', s === 'on'); c.classList.toggle('ok', s === 'ok'); } };


  /* ---------- video sambutan (langsung diputar, latar transparan) ---------- */
  const CUES = [[2.37, 7.9399999999999995, "Halo teman-teman, selamat datang. Hari ini kita akan menjelajahi pengalaman belajar yang seru bersama DI SAPA.", "Hello friends, welcome! Today we will explore a fun learning experience together with DI SAPA."], [8.55, 12.74, "DI SAPA adalah singkatan dari Digital Interaktif Sahabat Pancasila.", "DI SAPA stands for Digital Interaktif Sahabat Pancasila (Interactive Digital Friend of Pancasila)."], [13.13, 15.78, "Teman belajar digital yang siap menemani kalian.", "A digital learning buddy ready to keep you company."], [16.07, 20.6, "Di dalamnya, kalian bisa menemukan materi pembelajaran, video menarik,", "Inside, you can find learning materials, engaging videos,"], [20.71, 23.9, "permainan interaktif, dan berbagai aktivitas seru.", "interactive games, and all kinds of fun activities."], [24.74, 26.95, "Kalian tinggal memilih menu yang tersedia.", "Just choose from the menu."], [27.27, 31.53, "Lalu mulai menjelajahi berbagai kegiatan belajar yang sudah disiapkan.", "Then start exploring the learning activities prepared for you."], [32.07, 35.81, "Melalui DI SAPA, kita juga akan belajar mengenal nilai-nilai Pancasila,", "Through DI SAPA, we will also learn about the values of Pancasila,"], [36.04, 40.0, "menghargai perbedaan, dan membiasakan sikap baik dalam kehidupan sehari-hari.", "respect differences, and build good habits in everyday life."]];
  const vidSafari = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Android|CriOS|FxiOS|Edg/.test(navigator.userAgent));
  const vid = D.createElement('video');
  vid.className = 'pl-vid' + (vidSafari ? ' mp4' : ''); vid.playsInline = true; vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', ''); vid.preload = 'auto'; vid.loop = true; vid.disablePictureInPicture = true;
  vid.setAttribute('aria-label', 'Pak Guru menyambut: selamat datang di DI SAPA');
  vid.src = vidSafari ? 'assets/video/disapa/disapa_sambutan.mp4' : 'assets/video/disapa/disapa_sambutan.webm';
  ov.insertBefore(vid, ov.querySelector('.pl-box'));
  const cap = $('.pl-cap'), capId = cap.querySelector('b'), capEn = cap.querySelector('i'), snd = $('.pl-snd');
  let capI = -2;
  vid.addEventListener('timeupdate', () => {
    if (vidSafari) return;                                   // mp4 sudah memuat teks sendiri
    const t = vid.currentTime; let k = -1;
    for (let i = 0; i < CUES.length; i++) if (t >= CUES[i][0] && t <= CUES[i][1]) { k = i; break; }
    if (k === capI) return; capI = k;
    if (k < 0) { cap.classList.remove('on'); return; }
    capId.textContent = CUES[k][2]; capEn.textContent = CUES[k][3]; cap.classList.add('on');
  });
  let vidOk = false; const vidReady = new Promise(ok => { vid.addEventListener('canplay', () => ok(), { once: true }); setTimeout(ok, 3500); });
  const showVid = () => { if (vidOk) return; vidOk = true; vid.classList.add('on'); };
  vid.addEventListener('playing', showVid);
  vid.addEventListener('error', () => { vid.remove(); cap.remove(); snd.remove(); });
  /* coba langsung dengan suara; bila diblokir peramban → jalan tanpa suara + tombol "Nyalakan suara" (atau sentuh layar) */
  const unmute = () => { try { vid.muted = false; vid.volume = 1; if (vid.paused) vid.play().catch(() => { }); } catch (e) { } snd.classList.remove('show'); };
  const startVid = () => {
    vid.muted = false;
    const pr = vid.play();
    if (pr && pr.catch) pr.catch(() => { vid.muted = true; vid.play().then(() => { snd.classList.add('show'); }).catch(() => { }); });
  };
  snd.addEventListener('click', e => { e.stopPropagation(); unmute(); });
  addEventListener('pointerdown', function h() { if (!D.body.contains(vid)) { removeEventListener('pointerdown', h, true); return; } if (vid.muted && !vid.paused) unmute(); else if (vid.paused) startVid(); }, true);
  startVid();

  /* pesan sesuai tahap yang sedang berjalan */
  let phase = 'start', pi = 0, msgTimer = 0;
  const say = t => { msg.textContent = t; };
  const nextMsg = () => { const a = MSG[phase] || MSG.start; say(a[pi++ % a.length]); };
  const setPhase = p => { if (phase !== p) { phase = p; pi = Math.floor(Math.random() * 3); nextMsg(); } };
  nextMsg(); msgTimer = setInterval(nextMsg, 2400);
  { let ti = Math.floor(Math.random() * TIPS.length); tipEl.textContent = TIPS[ti]; const tid = setInterval(() => { if (!D.body.contains(tipEl)) { clearInterval(tid); return; } tipEl.style.opacity = 0; setTimeout(() => { ti = (ti + 1) % TIPS.length; tipEl.textContent = TIPS[ti]; tipEl.style.opacity = 1; }, 350); }, 5200); }

  /* progres halus: angka yang tampil mengejar angka sebenarnya */
  let target = 0, shown = 0, raf = 0, finished = false;
  const tick = () => {
    if (!isFinite(target)) target = 0; if (!isFinite(shown)) shown = 0;
    shown += (target - shown) * 0.1; if (target - shown < 0.12) shown = target;
    const p = Math.max(0, Math.min(100, shown));
    fill.style.width = p + '%'; run.style.left = p + '%'; pct.textContent = Math.round(p) + '%'; bar.setAttribute('aria-valuenow', String(Math.round(p)));
    if (!finished || shown < 100) raf = requestAnimationFrame(tick);
  };
  raf = requestAnimationFrame(tick);

  function confetti() {
    const f = D.createElement('div'); f.className = 'pl-fx'; f.style.zIndex = 4;
    for (let i = 0; i < 70; i++) f.insertAdjacentHTML('beforeend', `<i class="pl-cf" style="left:${rnd(0, 100).toFixed(1)}%;--c:${COL[i % 7]};--d:${rnd(2.2, 4.2).toFixed(1)}s;--x:${rnd(-120, 120) | 0}px;animation-delay:${rnd(0, .9).toFixed(2)}s"></i>`);
    ov.appendChild(f); setTimeout(() => f.remove(), 5500);
  }

  /* ---------- selesai → tombol Mulai ---------- */
  let entered = false;
  /* aplikasi dianggap siap bila semua skrip sudah jalan dan layar pertama sudah tergambar */
  const appUp = () => D.readyState !== 'loading' && !D.querySelector('#app > .loading') && !!D.querySelector('#app > *');
  function whenApp(fn) {
    const t0 = Date.now();
    (function chk() { if (appUp() || Date.now() - t0 > 8000) fn(); else setTimeout(chk, 80); })();
  }
  let skipWait = false, forced = false;
  function enter() {
    if (entered) return;
    if (!appUp() && !forced) {                      // jangan buka layar kosong: tunggu aplikasi selesai dimuat
      if (skipWait) return; skipWait = true; say('Menyiapkan petualangan…');
      whenApp(() => { skipWait = false; enter(); }); setTimeout(() => { forced = true; skipWait = false; enter(); }, 6000); return;
    }
    entered = true;
    clearInterval(msgTimer); finished = true; target = 100;
    try { window.PPAudio && PPAudio.unlock && PPAudio.unlock(); } catch (e) { }   // ketukan ini membuka kunci suara
    try { const el = D.documentElement; if (!D.fullscreenElement && el.requestFullscreen && !(window.matchMedia && matchMedia('(display-mode: standalone)').matches)) el.requestFullscreen({ navigationUI: 'hide' }).catch(() => { }); } catch (e) { }
    try { vid.pause(); vid.muted = true; } catch (e) { }
    ov.classList.add('pl-out');
    window.PPLoadActive = false;
    try { D.dispatchEvent(new Event('pp-ready')); } catch (e) { }
    setTimeout(() => { cancelAnimationFrame(raf); ov.remove(); st.remove(); }, 650);
    /* pemberitahuan di layar kosong setelah "Mulai Belajar": hilang otomatis saat isi layar pembuka muncul */
    try {
      const n = D.createElement('div'); n.id = 'ppMemuat'; n.setAttribute('role', 'status');
      n.innerHTML = '<div class="pm-b"><i></i><b>Sedang memuat petualangan…</b><small>Tunggu sebentar ya</small></div>';
      const sty = D.createElement('style');
      sty.textContent = '#ppMemuat{position:fixed;inset:0;z-index:99990;display:flex;align-items:center;justify-content:center;pointer-events:none;transition:opacity .35s}#ppMemuat.pm-off{opacity:0}.pm-b{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 26px;border:3px solid #0E2F5A;border-radius:22px;background:rgba(255,255,255,.93);box-shadow:0 6px 0 #0E2F5A,0 12px 24px rgba(0,0,0,.25);font-family:Nunito,system-ui,sans-serif;color:#0E2F5A;text-align:center}.pm-b b{font-size:clamp(1rem,4.2vw,1.35rem);font-weight:900}.pm-b small{font-size:.8rem;font-weight:700;opacity:.75}.pm-b i{width:34px;height:34px;border-radius:50%;border:5px solid #bfe3ff;border-top-color:#F4A91C;animation:pmSpin .8s linear infinite}@keyframes pmSpin{to{transform:rotate(360deg)}}';
      D.head.appendChild(sty); D.body.appendChild(n);
      let t0 = Date.now(), iv = setInterval(() => {
        const sp = D.querySelector('.sp-btns,.logo-img,.menu-grid,.cards');
        if ((sp && Date.now() - t0 > 600) || Date.now() - t0 > 20000) { clearInterval(iv); n.classList.add('pm-off'); setTimeout(() => { n.remove(); sty.remove(); }, 400); }
      }, 250);
    } catch (e) { }
  }
  function ready() {
    if (entered || ov.classList.contains('pl-ready')) return;
    clearInterval(msgTimer); say('Siap berpetualang! 🎉');
    ['audio', 'video', 'img', 'misc', 'warm'].forEach(k => setChip(k, 'ok'));
    target = 100; shown = 100; finished = true; cancelAnimationFrame(raf); tick();      // bar langsung penuh
    ov.classList.add('pl-ready'); confetti(); try { go.focus({ preventScroll: true }); } catch (e) { }
  }
  go.addEventListener('click', enter);
  skip.addEventListener('click', enter);
  setTimeout(() => ov.classList.add('pl-canskip'), 8000);

  /* ---------- daftar aset ---------- */
  const enc = p => encodeURI(p);
  let cacheP = null;
  const openCache = () => cacheP || (cacheP = (window.caches ? caches.open(MEDIA).catch(() => null) : Promise.resolve(null)));
  let lastByte = Date.now();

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
  async function runQueue(list, conc, onBytes, onDone) {
    let i = 0;
    const worker = async () => { while (i < list.length) { const a = list[i++]; await getOne(a[0], a[1], n => { lastByte = Date.now(); onBytes(n, a); }); if (onDone) onDone(a); } };
    await Promise.all(Array.from({ length: conc }, worker));
  }
  const kind = p => /^assets\/audio\//.test(p) || /\.(mp3|wav|ogg|m4a)$/i.test(p) ? 'audio' : /\.(mp4|webm)$/i.test(p) ? 'video' : /\.(png|jpe?g|webp|svg|gif)$/i.test(p) ? 'img' : 'misc';

  /* tahap "Fitur": dekode gambar kecil & gambar avatar lebih dulu supaya layar berikutnya langsung mulus */
  async function warm(all) {
    const imgs = all.filter(a => kind(a[0]) === 'img' && (a[1] || 0) <= 350000 && !/\.gif$/i.test(a[0])).slice(0, 260);
    let i = 0;
    const w = async () => { while (i < imgs.length) { const a = imgs[i++]; try { const im = new Image(); im.decoding = 'async'; im.src = enc(a[0]); await im.decode(); } catch (e) { } } };
    await Promise.all([w(), w(), w(), w()]);
    try { await fetch('js/harvest_scene.js').catch(() => { }); } catch (e) { }   // Desa tidak lagi dipanaskan di bingkai tersembunyi (dulu memutar video guru diam-diam)
    const t0 = Date.now(); while (!(window.PPOX && PPOX.list) && Date.now() - t0 < 3500) await new Promise(ok => setTimeout(ok, 100));
    try {
      const keys = [].concat(PPOX.list(false, 'semua') || [], PPOX.list(true, 'semua') || []).filter(k => typeof k === 'string');
      for (let j = 0; j < keys.length; j++) { try { PPOX.url(keys[j]); } catch (e) { } if (j % 4 === 3) await new Promise(ok => setTimeout(ok, 0)); }
    } catch (e) { }
  }

  (async function main() {
    const t0 = Date.now(), MINMS = 1800;
    let list = null;
    try { const r = await fetch('pp-assets.json', { cache: 'no-store' }); if (r.ok) list = await r.json(); } catch (e) { }
    if (!list) { await new Promise(ok => setTimeout(ok, 900)); whenApp(ready); return; }      // tanpa daftar: langsung siap

    /* daftar aset: pastikan tiap entri berbentuk [path, ukuran] (beberapa entri lama hanya berupa teks → dulu menyebabkan NaN%) */
    const all = (list.assets || []).concat(list.bgm || [])
      .map(a => Array.isArray(a) ? [String(a[0]), +a[1] || 0] : [String(a), 0]).filter(a => a[0].length > 3);
    /* TAHAP 1 (ditunggu): hanya yang dibutuhkan layar pertama: suara klik, musik utama, 3 video guru awal, avatar, logo (±9 MB).
       TAHAP 2 (di latar belakang, tidak ditunggu): semua sisanya tetap ditarik & disimpan supaya fitur berikutnya langsung tampil. */
    const isA = p =>
      /^assets\/audio\/sfx\//.test(p) || p === 'assets/audio/bgm/bgm_main_theme.mp3' ||
      /^assets\/video\/tutor\/tutor1\.webm$/.test(p) ||
      /^dunia\/assets\//.test(p) || /^ibadah\/.+\.(png|jpg|webp|svg)$/.test(p) ||     // gambar Desa (±0,1 MB): layar setelah tombol Mulai langsung tampil
      /^assets\/img\/(boy\d?_|girl\d?_|hijab\d?_|guru_|logo\.png|disapa_lambang\.|disapa_logo|bg_disapa\.svg|bg_village\.svg)/.test(p);
    const cn0 = navigator.connection || {};
    const hemat = !!cn0.saveData || /^(slow-2g|2g)$/.test(cn0.effectiveType || '');
    const rank = p => /^assets\/video\/tutor\//.test(p) ? -2 : /^assets\/video\/bab3\//.test(p) ? -1 : /^assets\/audio\//.test(p) ? 0 : /^assets\/video\//.test(p) ? 1 : /^assets\/img\//.test(p) ? 2 : 3;
    const A = all.filter(a => isA(a[0])).sort((x, y) => (x[1] || 0) - (y[1] || 0));
    const rest = all.filter(a => !isA(a[0])).sort((x, y) => rank(x[0]) - rank(y[0]));

    await vidReady;                                          // video sambutan dapat jatah unduhan pertama
    const tot = {}, dn = {}; let total = 0, got = 0;
    A.forEach(a => { const k = kind(a[0]); tot[k] = (tot[k] || 0) + 1; dn[k] = 0; total += a[1] || 0; });
    total = total || 1;
    Object.keys(tot).forEach(k => setChip(k, 'on'));
    setPhase('video');
    const onPhase = () => { const o = ['audio', 'video', 'img', 'misc'].find(k => tot[k] && dn[k] < tot[k]); if (o) setPhase(o); };
    onPhase();
    const stall = setInterval(() => { if (Date.now() - lastByte > 12000) { clearInterval(stall); whenApp(ready); } }, 2000);   // koneksi macet: jangan terjebak
    await runQueue(A, 8, n => { got += n; const t = got / total * 96; if (isFinite(t)) target = Math.max(target, Math.min(96, t)); },
      a => { const k = kind(a[0]); if (++dn[k] >= tot[k]) { setChip(k, 'ok'); } onPhase(); });
    clearInterval(stall);
    const w2 = MINMS - (Date.now() - t0); if (w2 > 0) await new Promise(ok => setTimeout(ok, w2));
    if (!appUp()) say('Menyiapkan petualangan…');
    whenApp(ready);                                          // tombol Mulai langsung aktif

    /* video guru berikutnya (tutor2, tutor3): langsung ditarik begitu tahap 1 selesai, supaya siap sebelum diputar */
    runQueue(rest.filter(a => /^assets\/video\/tutor\/tutor[23]\.webm$/.test(a[0])), 2, () => { }).catch(() => { });
    /* TAHAP 2 di latar belakang (pelan, 3 unduhan sekaligus, tidak mengganggu permainan) */
    if (!hemat) {
      /* jangan berebut jaringan dengan layar Desa yang sedang dibuka: mulai sekitar 10 detik SETELAH pemain menekan Mulai */
      await new Promise(ok => { if (entered) return ok(); D.addEventListener('pp-ready', ok, { once: true }); setTimeout(ok, 90000); });
      await new Promise(ok => setTimeout(ok, 10000));
      await runQueue(rest, 2, () => { });
      const idle = window.requestIdleCallback || (fn => setTimeout(fn, 1500));
      idle(() => { warm(all).catch(() => { }); });
    }
  })().catch(() => whenApp(ready));
})();
