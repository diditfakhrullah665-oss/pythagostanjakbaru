/*! Puzzle Bab v2.0 - 6 puzzle landscape satu layar (SD kelas 2): hobi, ciri fisik, suku, budaya, agama.
 * Wajib dimuat lebih dulu: orang.js (PPOrang), adegan.js (PPAdegan), data-puzzle.js (DATA_PUZZLE).
 * Pakai: PuzzleBab.mulai({ data, wadah, judul, subjudul, hub, navigasi, saatSelesai, kunciPenyimpanan, maskot, tema })
 */
(function (global) {
'use strict';
const ICON = {
 logo:'<svg viewBox="0 0 64 64"><path d="M10 16h14a6 6 0 1 1 12 0h14v14a6 6 0 1 0 0 12v14H36a6 6 0 1 0-12 0H10V42a6 6 0 1 1 0-12z" fill="url(#pzGold)" stroke="#7a4a0a" stroke-width="3" stroke-linejoin="round"/><path d="M32 24l3.2 6.8 7.4.9-5.5 5.1 1.5 7.3-6.6-3.7-6.6 3.7 1.5-7.3-5.5-5.1 7.4-.9z" fill="#c0392b" stroke="#7a1f14" stroke-width="1.5" stroke-linejoin="round"/></svg>',
 bintang:'<svg viewBox="0 0 24 24"><path d="M12 2l3 6.9 7.4.7-5.6 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.6 9.6 9 8.9z" fill="url(#pzGoldS)" stroke="#a8720f" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 gambar:'<svg viewBox="0 0 64 64"><path d="M10 16h14a6 6 0 1 1 12 0h14v14a6 6 0 1 0 0 12v14H36a6 6 0 1 0-12 0H10V42a6 6 0 1 1 0-12z" fill="#fff" stroke="#065f56" stroke-width="3" stroke-linejoin="round"/><path d="M14 20h10a6 6 0 1 1 12 0h10v10a6 6 0 1 0 0 12v10H36a6 6 0 1 0-12 0H14V42a6 6 0 1 1 0-12z" fill="#2dd4bf"/><path d="M19 24h8M19 30h4" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></svg>',
 huruf:'<svg viewBox="0 0 64 64"><rect x="5" y="12" width="29" height="29" rx="7" fill="#ffd36b" stroke="#8f4504" stroke-width="3" transform="rotate(-8 20 26)"/><text x="19" y="35" font-family="Baloo 2,Trebuchet MS,sans-serif" font-weight="800" font-size="24" text-anchor="middle" fill="#8f4504" transform="rotate(-8 20 26)">A</text><rect x="29" y="26" width="30" height="30" rx="7" fill="#fff" stroke="#8f4504" stroke-width="3" transform="rotate(7 44 41)"/><text x="44" y="49" font-family="Baloo 2,Trebuchet MS,sans-serif" font-weight="800" font-size="25" text-anchor="middle" fill="#e8590c" transform="rotate(7 44 41)">B</text></svg>',
 kartu:'<svg viewBox="0 0 64 64"><rect x="6" y="12" width="32" height="42" rx="6" fill="#7c3aed" stroke="#3b0f7a" stroke-width="3" transform="rotate(-12 22 33)"/><rect x="26" y="10" width="32" height="42" rx="6" fill="#fff" stroke="#3b0f7a" stroke-width="3" transform="rotate(9 42 31)"/><path d="M42 20l3.3 7 7.5.9-5.6 5 1.6 7.4-6.8-3.8-6.8 3.8 1.6-7.4-5.6-5 7.5-.9z" fill="url(#pzGoldS)" stroke="#a8720f" stroke-width="1.5" stroke-linejoin="round" transform="rotate(9 42 31)"/></svg>',
 hubung:'<svg viewBox="0 0 64 64"><circle cx="13" cy="32" r="9" fill="#fff" stroke="#17407f" stroke-width="3"/><circle cx="13" cy="32" r="4" fill="#ff8a3d"/><circle cx="51" cy="32" r="9" fill="#fff" stroke="#17407f" stroke-width="3"/><circle cx="51" cy="32" r="4" fill="#34b25c"/><path d="M22 32C30 14 34 50 42 32" fill="none" stroke="#17407f" stroke-width="8" stroke-linecap="round"/><path d="M22 32C30 14 34 50 42 32" fill="none" stroke="#7dc0ff" stroke-width="4" stroke-linecap="round"/></svg>',
 sikap:'<svg viewBox="0 0 64 64"><circle cx="23" cy="25" r="17" fill="#34b25c" stroke="#145a2a" stroke-width="3"/><path d="M14 25l6 6 11-12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="43" cy="42" r="17" fill="#ef4d46" stroke="#7a1c18" stroke-width="3"/><path d="M36 35l14 14M50 35L36 49" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>',
 cari:'<svg viewBox="0 0 64 64"><circle cx="26" cy="26" r="18" fill="#cfeaff" stroke="#85194a" stroke-width="4"/><circle cx="26" cy="26" r="18" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="14 60" transform="rotate(-40 26 26)"/><path d="M39 39l18 18" stroke="#85194a" stroke-width="9" stroke-linecap="round"/><path d="M39 39l18 18" stroke="#ff9ec6" stroke-width="4" stroke-linecap="round"/><text x="26" y="33" font-family="Baloo 2,Trebuchet MS,sans-serif" font-weight="800" font-size="21" text-anchor="middle" fill="#85194a">Ab</text></svg>',
 kenal:'<svg viewBox="0 0 64 64"><circle cx="21" cy="20" r="10" fill="#ffd9b0" stroke="#7a3205" stroke-width="3"/><path d="M10 14q11-14 22 0z" fill="#e53935" stroke="#7a3205" stroke-width="3" stroke-linejoin="round"/><path d="M6 52q0-18 15-18t15 18z" fill="#f2c230" stroke="#7a3205" stroke-width="3" stroke-linejoin="round"/><circle cx="44" cy="24" r="9" fill="#e8b58a" stroke="#7a3205" stroke-width="3"/><path d="M34 22q10-16 20 0z" fill="#fff" stroke="#7a3205" stroke-width="3" stroke-linejoin="round"/><path d="M32 56q0-16 12-16t12 16z" fill="#2dd4bf" stroke="#7a3205" stroke-width="3" stroke-linejoin="round"/></svg>',
 acak:'<svg viewBox="0 0 64 64"><rect x="10" y="10" width="44" height="44" rx="10" fill="#fff" stroke="#5a2a8f" stroke-width="3.5" transform="rotate(10 32 32)"/><g fill="#7c3aed" transform="rotate(10 32 32)"><circle cx="22" cy="22" r="4.5"/><circle cx="42" cy="22" r="4.5"/><circle cx="32" cy="32" r="4.5"/><circle cx="22" cy="42" r="4.5"/><circle cx="42" cy="42" r="4.5"/></g></svg>',
 piala:'<svg viewBox="0 0 64 64"><path d="M18 8h28v18a14 14 0 0 1-28 0z" fill="url(#pzGold)" stroke="#7a4a0a" stroke-width="3" stroke-linejoin="round"/><path d="M18 14H8c0 10 4 15 11 16M46 14h10c0 10-4 15-11 16" fill="none" stroke="#7a4a0a" stroke-width="3.5"/><rect x="28" y="40" width="8" height="9" fill="#d99a1b" stroke="#7a4a0a" stroke-width="3"/><rect x="19" y="49" width="26" height="8" rx="3" fill="url(#pzGold)" stroke="#7a4a0a" stroke-width="3"/><path d="M32 15l2.4 5 5.4.7-4 3.7 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.7 5.4-.7z" fill="#fff" opacity=".9"/></svg>',
 menu:'<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" fill="#fff4cf" stroke="#7a4a0a" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 bulb:'<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-4 12.7V18h8v-3.3A7 7 0 0 0 12 2z" fill="#fff4a8" stroke="#7a4a0a" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 21h6M10 18v3m4-3v3" stroke="#7a4a0a" stroke-width="1.8" stroke-linecap="round"/></svg>',
 baca:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z" fill="#fff4cf" stroke="#7a4a0a" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#7a4a0a" stroke-width="1.8" stroke-linecap="round"/></svg>',
 suara:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z" fill="#fff4cf" stroke="#fff4cf" stroke-width="1.2" stroke-linejoin="round"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="#fff4cf" stroke-width="2" stroke-linecap="round"/></svg>',
 senyap:'<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 4V5L7 9z" fill="#fff4cf" stroke="#fff4cf" stroke-width="1.2" stroke-linejoin="round"/><path d="M16 9l6 6M22 9l-6 6" stroke="#ff8a80" stroke-width="2.2" stroke-linecap="round"/></svg>'
};
const ORN='<svg viewBox="0 0 40 40"><g transform="translate(20 20)"><g fill="url(#pzGold)" stroke="#7a4a0a" stroke-width="1.2"><ellipse cy="-10" rx="4.6" ry="8.4"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(45)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(90)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(135)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(180)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(225)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(270)"/><ellipse cy="-10" rx="4.6" ry="8.4" transform="rotate(315)"/></g><circle r="6" fill="#d6336c" stroke="#7a4a0a" stroke-width="1.4"/><circle r="2.2" fill="#fff0b3"/></g></svg>';
const BG='<svg class="bg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="pzSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc2ff"/><stop offset=".55" stop-color="#bfe9ff"/><stop offset="1" stop-color="#ffe9c9"/></linearGradient></defs><rect width="1600" height="900" fill="url(#pzSky)"/>'
 +'<g class="sinar" opacity=".16" fill="#fff"><polygon points="1230,150 1190,-500 1270,-500"/><polygon points="1230,150 1190,800 1270,800"/><polygon points="1230,150 -500,110 -500,190"/><polygon points="1230,150 1900,110 1900,190"/><polygon points="1230,150 560,-300 600,-340"/><polygon points="1230,150 1900,600 1880,640"/></g><circle cx="1230" cy="150" r="95" fill="#fff6b8" opacity=".45"/><circle cx="1230" cy="150" r="62" fill="#ffe66d"/>'
 +'<g class="awan a"><g transform="translate(0 130)" fill="#fff" opacity=".92"><circle cx="0" cy="0" r="40"/><circle cx="46" cy="-14" r="34"/><circle cx="90" cy="2" r="38"/><circle cx="44" cy="14" r="36"/></g></g><g class="awan b"><g transform="translate(0 260) scale(.8)" fill="#fff" opacity=".85"><circle cx="0" cy="0" r="40"/><circle cx="46" cy="-14" r="34"/><circle cx="90" cy="2" r="38"/><circle cx="44" cy="14" r="36"/></g></g><g class="awan c"><g transform="translate(0 70) scale(.6)" fill="#fff" opacity=".8"><circle cx="0" cy="0" r="40"/><circle cx="46" cy="-14" r="34"/><circle cx="90" cy="2" r="38"/><circle cx="44" cy="14" r="36"/></g></g>'
 +'<g class="burung" fill="none" stroke="#37506a" stroke-width="3" stroke-linecap="round"><path d="M0 200q8-9 16 0q8-9 16 0"/><path d="M50 225q7-8 14 0q7-8 14 0"/><path d="M-40 240q6-7 12 0q6-7 12 0"/></g>'
 +'<path d="M-50 640L180 420 330 520 520 330 700 500 880 380 1060 520 1250 400 1450 540 1650 450V700H-50z" fill="#8fb6d8" opacity=".85"/><path d="M880 640L1050 260 1110 230 1160 262 1330 640z" fill="#6f8fb3"/><path d="M1050 260l60-30 50 32-36 14-30-12z" fill="#ffd8a8" opacity=".7"/><g class="asap" fill="#fff" opacity=".7"><ellipse cx="1110" cy="205" rx="30" ry="16"/><ellipse cx="1135" cy="170" rx="24" ry="13"/></g>'
 +'<path d="M-50 700C100 560 300 600 480 640S850 560 1050 620 1450 580 1650 650V900H-50z" fill="#79c17b"/><path d="M-50 760C150 660 380 720 600 710S1000 650 1250 700 1500 690 1650 720V900H-50z" fill="#5fb064"/>'
 +'<g fill="none" stroke="#8ed08c" stroke-width="5" opacity=".8"><path d="M40 740q150-30 300 0M380 760q180-34 360 0M760 735q170-28 340 0M1120 755q160-30 320 0"/><path d="M0 790q200-32 420 0M480 800q220-34 440 0M940 790q210-30 420 0"/></g>'
 +'<g class="goyang"><path d="M120 880C130 780 128 700 150 600" fill="none" stroke="#6b4423" stroke-width="16" stroke-linecap="round"/><g fill="#2f9e44" stroke="#1b6b2c" stroke-width="3"><path d="M150 600q-70-30-130 20q70-14 130-20z"/><path d="M150 600q-40-70-110-70q60 30 110 70z"/><path d="M150 600q10-80 70-100q-30 50-70 100z"/><path d="M150 600q70-50 140-20q-70 0-140 20z"/><path d="M150 600q60 20 100 80q-60-40-100-80z"/></g></g>'
 +'<g class="goyang" style="animation-delay:-2s"><path d="M1500 890C1490 800 1496 720 1480 640" fill="none" stroke="#6b4423" stroke-width="14" stroke-linecap="round"/><g fill="#2f9e44" stroke="#1b6b2c" stroke-width="3"><path d="M1480 640q-70-26-125 24q70-18 125-24z"/><path d="M1480 640q-30-70-100-72q55 32 100 72z"/><path d="M1480 640q-6-80-66-104q28 52 66 104z"/><path d="M1480 640q66-54 136-30q-70 4-136 30z"/><path d="M1480 640q55 24 90 86q-52-44-90-86z"/></g></g>'
 +'<path d="M-50 860C200 820 500 850 800 835S1300 820 1650 850V900H-50z" fill="#3f9b4d"/></svg>';
const DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="pzGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#f4c24a"/><stop offset="1" stop-color="#b9780f"/></linearGradient><linearGradient id="pzGoldS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff59a"/><stop offset="1" stop-color="#ffb300"/></linearGradient></defs></svg>';
const MARKUP = BG + DEFS +
 '<div class="app"><div class="atas"><div class="logo">'+ICON.logo+'</div><h1><span id="pz_jd">Puzzle Seru</span><small id="pz_sub"></small></h1>'
 +'<div class="stat"><button class="rpbtn" id="pz_bRapor" type="button"><b id="pz_uNama">Rapor</b><i>Rapor</i></button><span class="chip">'+ICON.bintang+'<b id="pz_nBin">0</b></span><button class="ikbtn" id="pz_bSuara" type="button" aria-label="Suara" aria-pressed="true"></button></div></div>'
 +'<div class="tengah"><aside class="samping"><div class="bubble" id="pz_bub" aria-live="polite"></div><div class="mas"><canvas id="pz_cm" aria-hidden="true"></canvas><div class="ref" id="pz_ref"><canvas id="pz_cref"></canvas><i>Contoh gambar</i></div></div></aside>'
 +'<main class="area" id="pz_area"><span class="orn tl">'+ORN+'</span><span class="orn tr">'+ORN+'</span><span class="orn bl">'+ORN+'</span><span class="orn br">'+ORN+'</span>'
 +'<section class="vm on" id="pz_vMenu"><div class="tema" id="pz_tema"></div><div class="menu-grid" id="pz_mg"></div></section>'
 +'<section class="vm" id="pz_vGal"><div class="gal"><div class="sg"><div class="stage"><canvas class="st" id="pz_gSt"></canvas><div class="gtag" id="pz_gTag"></div></div><div class="mode" id="pz_gMode"></div></div><div class="sd"><div class="tabs" id="pz_gTabs"></div><div class="th" id="pz_gTh"></div><div class="info" id="pz_gInfo"></div></div></div></section><section class="vm" id="pz_vPz"><div class="kepala"><div class="ik" id="pz_pIk"></div><h2><span id="pz_pzJ"></span><small id="pz_pzR"></small><span class="tb" id="pz_tb"></span></h2><div class="seg" id="pz_dots" aria-label="Ronde"></div></div><div class="papan" id="pz_papan"></div></section></main></div>'
 +'<div class="bawah" id="pz_bwh"></div></div>'
 +'<div class="akhir" id="pz_akhir" role="dialog" aria-modal="true" aria-labelledby="pz_akT"><div class="kt"><div class="pita" id="pz_pita">Puzzle selesai</div><h2 id="pz_akT">Hebat!</h2><div class="bint" id="pz_akBin"></div><p id="pz_akP"></p><div class="rb"><button class="btn abu" id="pz_akUlang" type="button">↩ Main lagi</button><button class="btn bi" id="pz_akMenu" type="button">Puzzle lain</button><button class="btn" id="pz_akNext" type="button">Berikutnya ➜</button></div></div></div>'
 +'<div class="akhir" id="pz_nama" role="dialog" aria-modal="true"><div class="kt nm"><div class="pita">Halo!</div><h2>Siapa namamu?</h2><p>Nilai dan kesalahanmu akan dicatat atas nama ini.</p><input id="pz_inNama" maxlength="40" placeholder="Nama lengkap" autocomplete="off"><input id="pz_inKelas" maxlength="12" placeholder="Kelas (contoh: 2A)" autocomplete="off"><div class="rb"><button class="btn" id="pz_nmOk" type="button">Mulai ➜</button></div></div></div>'
 +'<div class="akhir" id="pz_rapor" role="dialog" aria-modal="true"><div class="kt rp"><div class="pita" id="pz_rpPita">Rapor</div><div class="rpTab" id="pz_rpTab"></div><div class="rpIsi" id="pz_rpIsi"></div><div class="rb"><button class="btn abu" id="pz_rpGanti" type="button">Ganti pengguna</button><button class="btn" id="pz_rpTutup" type="button">Tutup</button></div></div></div>'
 +'<div class="toast" id="pz_toast" role="status"></div><div class="putar"><div><b>📱</b>Putar layar ke mode landscape ya</div></div>';

const TEMA=[
 {id:'semua',n:'Semua',e:'🌈',c:'#9b6bff',c2:'#e0439c'},{id:'hobi',n:'Hobi',e:'🎨',c:'#ffa94d',c2:'#f0690c'},
 {id:'fisik',n:'Ciri Fisik',e:'🧍',c:'#4dabf7',c2:'#1971c2'},{id:'suku',n:'Suku',e:'🗺️',c:'#5fd06f',c2:'#2b8a3e'},
 {id:'budaya',n:'Budaya',e:'🎭',c:'#d77cf5',c2:'#9c36b5'},{id:'agama',n:'Agama',e:'🕊️',c:'#ff7e7e',c2:'#d9363e'}];
const TEMAID=TEMA.slice(1).map(t=>t.id);

const PuzzleBab={
 navigasi:function(kode,nama){PuzzleBab._toast('Tombol "'+nama+'" untuk pindah ke menu '+nama+' di aplikasi aslimu. Di demo ini belum ada tujuannya.')},
 saatSelesai:function(idPuzzle,bintang){},
 tutup:function(){},
 mulai:function(opts){
 opts=opts||{};
 const D=opts.data||global.DATA_PUZZLE;if(!D)throw new Error('PuzzleBab.mulai: data kosong (DATA_PUZZLE)');
 const HUB=opts.hub||[['beranda','🏠','Beranda'],['buku','📖','Buku'],['game','🎮','Game'],['kartu','🃏','Kartu']];
 const MASKOT=opts.maskot||'bela',KUNCI=opts.kunciPenyimpanan||'pz_bintang';
 if(opts.navigasi)PuzzleBab.navigasi=opts.navigasi;if(opts.saatSelesai)PuzzleBab.saatSelesai=opts.saatSelesai;
 const wadah=typeof opts.wadah==='string'?document.querySelector(opts.wadah):(opts.wadah||document.body);
 const root=document.createElement('div');root.id='pzRoot';root.setAttribute('data-pz','menu');root.innerHTML=MARKUP;wadah.appendChild(root);
 const $=id=>root.querySelector('#pz_'+id);
 const sn=Math.sin,PI=Math.PI,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
 const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
 const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const pilih=a=>a[Math.floor(Math.random()*a.length)];
 const AR=(ex,ey,hx,hy)=>({ex,ey,hx,hy});
 const uPx=()=>Math.min(root.clientWidth*.009,root.clientHeight*.017);
 PPRekap.config({kirimKe:opts.kirimKe||'',kirimFn:opts.kirimFn||null,saatCatat:opts.saatCatat||null,nama:{}});
 if(opts.pengguna){const u=typeof opts.pengguna==='function'?opts.pengguna():opts.pengguna;if(u)PPRekap.setPengguna(u)}
 const kb=()=>KUNCI+(PPRekap.pengguna()?'_'+PPRekap.pengguna().id:'');
 let bintang={};const muatBin=()=>{bintang={};try{bintang=JSON.parse(localStorage.getItem(kb())||'{}')}catch(e){}};muatBin();
 const simpan=()=>{try{localStorage.setItem(kb(),JSON.stringify(bintang))}catch(e){}};
 let suaraOn=true;try{suaraOn=localStorage.getItem(KUNCI+'_suara')!=='0'}catch(e){}
 let tema=opts.tema||'semua';
 const temaInfo=id=>TEMA.find(t=>t.id===id)||TEMA[0];
 PuzzleBab._toast=m=>toast(m);
 function toast(m){const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
 /* ---- suara ---- */
 let ac=null;
 function nada(f,d,t0,tp,v){if(!suaraOn||!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=tp||'sine';o.frequency.value=f;const s=ac.currentTime+t0;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.12,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d+.05)}
 function sfx(k){try{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C()}if(ac.state==='suspended')ac.resume();
  if(k==='klik')nada(660,.08,0,'triangle');if(k==='tukar')nada(440,.07,0,'triangle',.09);if(k==='ambil')nada(520,.06,0,'triangle',.08);
  if(k==='taruh'){nada(380,.08,0,'triangle',.1);nada(300,.1,.04,'sine',.08)}
  if(k==='benar'){[523,659,784,1047].forEach((f,i)=>nada(f,.25,i*.09,'triangle',.14))}
  if(k==='ok'){nada(784,.12,0,'triangle',.12);nada(1047,.18,.08,'triangle',.12)}
  if(k==='salah'){nada(260,.22,0,'sine',.12);nada(196,.3,.16,'sine',.12)}
  if(k==='bintang'){[880,1175,1568].forEach((f,i)=>nada(f,.2,i*.12,'sine',.1))}}catch(e){}}
 const ikSuara=()=>{$('bSuara').innerHTML=suaraOn?ICON.suara:ICON.senyap;$('bSuara').setAttribute('aria-pressed',suaraOn)};
 $('bSuara').onclick=()=>{suaraOn=!suaraOn;ikSuara();try{localStorage.setItem(KUNCI+'_suara',suaraOn?'1':'0')}catch(e){};if(!suaraOn)try{speechSynthesis.cancel()}catch(e){};sfx('klik')};ikSuara();
 function baca(t){if(!suaraOn)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/<[^>]+>/g,''));u.lang='id-ID';u.rate=.9;speechSynthesis.speak(u)}catch(e){}}
 function konfeti(n){if(reduce)return;for(let i=0;i<(n||26);i++){const s=el('span','cf emo',['🎉','⭐','✨','🎊','💛','🌸'][i%6]);s.style.left=Math.random()*100+'%';s.style.fontSize=(16+Math.random()*22)+'px';s.style.animationDuration=(1.8+Math.random()*1.6)+'s';s.style.animationDelay=Math.random()*.5+'s';root.appendChild(s);setTimeout(()=>s.remove(),4200)}}
 /* ---- helper seret (pointer events) ---- */
 function seret(elm,o){elm.addEventListener('pointerdown',e=>{if(e.button>0&&e.pointerType==='mouse')return;if(o.boleh&&!o.boleh())return;
   const sx=e.clientX,sy=e.clientY;let drag=false,dx=0,dy=0;const id=e.pointerId;try{elm.setPointerCapture(id)}catch(x){}
   const mv=ev=>{if(ev.pointerId!==id)return;dx=ev.clientX-sx;dy=ev.clientY-sy;if(!drag&&Math.hypot(dx,dy)>(o.ambang||7)){drag=true;o.mulai&&o.mulai(ev)}if(drag){ev.preventDefault();o.gerak&&o.gerak(ev,dx,dy)}};
   const up=ev=>{if(ev.pointerId!==id)return;elm.removeEventListener('pointermove',mv);elm.removeEventListener('pointerup',up);elm.removeEventListener('pointercancel',up);try{elm.releasePointerCapture(id)}catch(x){}
     if(drag)o.lepas&&o.lepas(ev,dx,dy,ev.type==='pointercancel');else if(ev.type==='pointerup')o.ketuk&&o.ketuk(ev)};
   elm.addEventListener('pointermove',mv);elm.addEventListener('pointerup',up);elm.addEventListener('pointercancel',up)})}
 const dalam=(r,x,y)=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
 /* ---- loop & maskot ---- */
 let ticks=[];const t0=performance.now();let hidup=true;
 const mas={pose:'idle',emo:null,until:0};
 const POSE={sapa:(k,t)=>k===1?AR(28,-58,33,-74+sn(t*8)*6):AR(-19,-38,-14,-32),senang:(k,t)=>AR(k*25,-62,k*29,-80+sn(t*9+k)*4),mikir:(k,t)=>k===1?AR(16,-46,5,-60):AR(-19,-38,-14,-32),sedih:(k,t)=>AR(k*15,-38,k*9,-26)};
 function maskot(pose,emo,dur){mas.pose=pose;mas.emo=emo||null;mas.until=dur?performance.now()+dur:0}
 const cm=$('cm'),mc=cm.getContext('2d');let bicara=0;
 function gambarMaskot(t){const r=cm.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(!w)return;if(cm.width!==w||cm.height!==h){cm.width=w;cm.height=h}
  if(mas.until&&performance.now()>mas.until){mas.pose='idle';mas.emo=null;mas.until=0}
  mc.clearRect(0,0,w,h);const s=Math.min(h*.82/86,w*.62/50),x=w/2,gy=h*.94;
  const pf=POSE[mas.pose];let dy=0;if(mas.pose==='senang')dy=-Math.abs(sn(t*6))*s*7;if(mas.pose==='sedih')dy=s;
  mc.save();mc.translate(x,gy+dy);PPOrang.draw(mc,0,0,s,PPOrang.CHARS[MASKOT].o,t,{jalan:false,arah:'bawah',bicara:bicara>performance.now()?.3+.5*Math.abs(sn(t*11)):0,arm:pf?(k=>pf(k,t)):null});mc.restore();
  if(mas.emo){mc.save();mc.fillStyle='#000';mc.font=(s*18)+'px "Noto Color Emoji","Apple Color Emoji",sans-serif';mc.textAlign='center';mc.textBaseline='middle';mc.fillText(mas.emo,x+s*28,gy-s*96+sn(t*3)*s*2);mc.restore()}}
 function frame(now){if(!root.isConnected){hidup=false;return}const t=(now-t0)/1000;gambarMaskot(t);for(let i=ticks.length-1;i>=0;i--){try{ticks[i](t)}catch(e){}}requestAnimationFrame(frame)}
 function bubble(h,mulut){$('bub').innerHTML=h;$('bub').style.animation='none';void $('bub').offsetWidth;$('bub').style.animation='';if(mulut!==false)bicara=performance.now()+Math.min(2600,300+h.length*45)}
 const PUJI=['Hebat!','Pintar sekali!','Bagus!','Mantap!','Betul!'],SALAH=['Ayo coba lagi!','Hampir benar!','Pelan-pelan ya.','Coba pikirkan lagi.'];
 function emj(x){const h=global.PPIkon&&PPIkon.html(x,128);return h?'<span class="e ikw">'+h+'</span>':'<span class="e emo">'+x+'</span>'}
 function kepala(cvs,id){const w=cvs.width=cvs.height=Math.round(80*Math.min(2,devicePixelRatio||1));const c=cvs.getContext('2d');const o=PPOrang.CHARS[id].o,k=!!o.kos;const s=w/(k?50:34);PPOrang.draw(c,w/2,k?w*.68+66*s:w*.5+73*s,s,o,0,{jalan:false,arah:'bawah',bicara:0})}
 /* ---- pool materi menurut tema ---- */
 const temaAktif=()=>tema==='semua'?TEMAID:[tema];
 const pool=jenis=>{const out=[];temaAktif().forEach(t=>(D[jenis][t]||[]).forEach(v=>out.push({v,t})));return out};
 function ambilBeda(arr,n,kunci){const a=acak(arr),out=[],ada=new Set();for(const x of a){const k=kunci?kunci(x):JSON.stringify(x.v);if(ada.has(k))continue;ada.add(k);out.push(x);if(out.length>=n)break}while(out.length<n&&arr.length)out.push(pilih(arr));return out}
 /* ============ KERANGKA ============ */
 let P=null;const bwh=$('bwh');
 const tombolDock=(ik,tx,fn,kls)=>{const b=el('button','bb'+(kls?' '+kls:''),ICON[ik]+tx);b.type='button';b.onclick=fn;bwh.appendChild(b);return b};
 function bar(mode){bwh.innerHTML='';
  if(mode==='menu'){HUB.forEach(([k,ic,nm])=>{const b=el('button','bb','<span class="emo" style="font-size:calc(var(--u)*2.6);line-height:1.1">'+ic+'</span>'+nm);b.type='button';b.onclick=()=>PuzzleBab.navigasi(k,nm);bwh.appendChild(b)});bwh.appendChild(el('p','bw','Pilih tema dan puzzle, lalu mainkan!'))}
  else if(mode==='gal'){tombolDock('menu','Menu',()=>{sfx('klik');keMenu()});tombolDock('baca','Baca',()=>baca($('bub').textContent),'pil');bwh.appendChild(el('p','bw','Ketuk teman untuk berkenalan!'))}
  else{tombolDock('menu','Menu',()=>{sfx('klik');keMenu()});tombolDock('bulb','Petunjuk',()=>{sfx('klik');P&&P.cur&&P.cur.petunjuk&&P.cur.petunjuk()},'pil');tombolDock('baca','Baca',()=>baca($('bub').textContent),'pil');
   bwh.appendChild(el('p','bw',''));const n=el('button','btn kedip','Lanjut ➜');n.type='button';n.id='pz_bNext';n.hidden=true;n.onclick=()=>{sfx('klik');ronde(P.r+1)};bwh.appendChild(n)}}
 const bintangSvg=(on)=>'<svg viewBox="0 0 24 24" class="'+(on?'':'kosong')+'"><path d="M12 2l3 6.9 7.4.7-5.6 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.6 9.6 9 8.9z" fill="url(#pzGoldS)" stroke="#a8720f" stroke-width="1.4" stroke-linejoin="round"/></svg>';
 function hitung(){let tot=0;DEF.forEach((d,i)=>{const n=bintang[d.id]||0;tot+=n;const c=$('mg').children[i];if(c&&c.querySelector('.bt'))c.querySelector('.bt').innerHTML=[1,2,3].map(k=>'<svg viewBox="0 0 24 24" style="opacity:'+(k<=n?1:.35)+';'+(k<=n?'':'filter:grayscale(1)')+'"><path d="M12 2l3 6.9 7.4.7-5.6 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.6 9.6 9 8.9z" fill="url(#pzGoldS)" stroke="#a8720f" stroke-width="1.4" stroke-linejoin="round"/></svg>').join('')});
  $('nBin').textContent=tot;const t=$('mgTot');if(t){t.textContent=tot+' / '+DEF.length*3;$('mgBar').style.width=tot/(DEF.length*3)*100+'%'}}
 function bangunTema(){const b=$('tema');b.innerHTML='<span>Tema:</span>';TEMA.forEach(t=>{const x=el('button','tm',emj(t.e)+t.n);x.type='button';x.style.setProperty('--tc',t.c);x.style.setProperty('--tc2',t.c2);x.setAttribute('aria-pressed',t.id===tema);x.onclick=()=>{sfx('klik');tema=t.id;[...b.querySelectorAll('.tm')].forEach((y,i)=>y.setAttribute('aria-pressed',TEMA[i].id===tema));bubble(tema==='semua'?'Semua tema dicampur. Seru!':'Tema <b>'+t.n+'</b> dipilih. Ayo pilih puzzle!')};b.appendChild(x)})}
 function bangunMenu(){const m=$('mg');m.innerHTML='';
  DEF.forEach((d,i)=>{const b=el('button','pc','<span class="ic">'+ICON[d.ikon]+'</span><b>'+d.judul+'</b><span class="s">'+d.sub+'</span><span class="bt"></span>');b.type='button';b.style.setProperty('--c1',d.c[0]);b.style.setProperty('--c2',d.c[1]);b.style.setProperty('--c3',d.c[2]);b.onclick=()=>{sfx('klik');mulai(i)};m.appendChild(b)});
  const kn=el('button','pc','<span class="ic">'+ICON.kenal+'</span><b>Kenalan</b><span class="s">Lihat pakaian adat dan busana ibadah</span>');kn.type='button';kn.style.setProperty('--c1','#ffb066');kn.style.setProperty('--c2','#e8590c');kn.style.setProperty('--c3','#8a3205');kn.onclick=()=>{sfx('klik');keGaleri()};m.appendChild(kn);
  const ra=el('button','pc','<span class="ic">'+ICON.acak+'</span><b>Acak!</b><span class="s">Biar Kak Bela yang memilih puzzle</span>');ra.type='button';ra.style.setProperty('--c1','#c39bf5');ra.style.setProperty('--c2','#8e4bd8');ra.style.setProperty('--c3','#53288f');ra.onclick=()=>{sfx('klik');mulai(Math.floor(Math.random()*DEF.length))};m.appendChild(ra);
  hitung()}
 function keMenu(){ticks=[];$('akhir').classList.remove('on');$('vMenu').classList.add('on');$('vPz').classList.remove('on');$('vGal').classList.remove('on');$('ref').classList.remove('on');P=null;root.setAttribute('data-pz','menu');$('jd').textContent='Puzzle Seru';$('sub').textContent=opts.subjudul||'Aku dan Teman-Temanku';bar('menu');hitung();maskot('sapa','🧩');bubble('Halo! Aku <b>Kak Bela</b>. Pilih tema, lalu pilih puzzle yang kamu suka!');try{speechSynthesis.cancel()}catch(e){}}
 function mulai(i){$('akhir').classList.remove('on');$('vGal').classList.remove('on');const d=DEF[i];P={i,d,r:0,salah:0,cur:null,spec:d.siapkan()};PPRekap.mulai(d.id,tema);root.setAttribute('data-pz',d.id);$('vMenu').classList.remove('on');$('vPz').classList.add('on');$('jd').textContent=d.judul;$('pIk').innerHTML=ICON[d.ikon];bar('pz');ronde(0)}
 function ronde(r){const d=P.d;if(r>=d.ronde)return akhir();
  ticks=[];$('ref').classList.remove('on');P.r=r;P.selesai=false;const n=$('bNext');if(n)n.hidden=true;$('papan').innerHTML='';const S=P.spec[r],ti=temaInfo(S.t||'semua');
  $('pzJ').textContent=d.judul;$('pzR').textContent='Ronde '+(r+1)+' dari '+d.ronde;
  const tb=$('tb');tb.style.setProperty('--tc',ti.c);tb.style.setProperty('--tc2',ti.c2);tb.innerHTML='<span class="emo">'+ti.e+'</span>'+ti.n;tb.style.display=S.t?'inline-flex':'none';
  $('dots').innerHTML=Array.from({length:d.ronde},(_,k)=>'<i class="'+(k<r?'on':k===r?'now':'')+'"></i>').join('');
  maskot('mikir','🤔',1800);
  P.rb=false;const api={papan:$('papan'),benar(msg,item){P.rb=true;PPRekap.catat('benar',{item,ronde:r+1});sfx('ok');maskot('senang','😊',1600);bubble(msg||'<b>'+pilih(PUJI)+'</b>')},salah(msg,item){P.salah++;PPRekap.catat('salah',{item,ronde:r+1});sfx('salah');maskot('sedih','😢',1500);bubble(msg||pilih(SALAH))},
   tick(f){ticks.push(f)},sfx,seret,dalam,
   tuntas(msg,item){if(P.selesai)return;P.selesai=true;if(!P.rb)PPRekap.catat('benar',{item:item||P.d.judul+' ronde '+(r+1),ronde:r+1});PPRekap.catat('ronde',{ronde:r+1});sfx('benar');konfeti();maskot('senang','🌟',2500);bubble(msg||'<b>'+pilih(PUJI)+'</b>');const nx=$('bNext');nx.textContent=r+1>=d.ronde?'Selesai ➜':'Lanjut ➜';nx.hidden=false;$('dots').children[r].className='on'}};
  P.cur=d.mulai(S,api);bubble(typeof d.petunjuk==='function'?d.petunjuk(S):d.petunjuk)}
 function akhir(){const m=P.salah,n=m<=1?3:m<=4?2:1,id=P.d.id;const rk=PPRekap.selesai(n);bintang[id]=Math.max(bintang[id]||0,n);simpan();hitung();try{PuzzleBab.saatSelesai(id,n)}catch(e){}
  $('akT').textContent=n===3?'Hebat sekali!':n===2?'Bagus!':'Yeay, selesai!';$('pita').textContent=P.d.judul;$('akBin').innerHTML=[1,2,3].map(i=>bintangSvg(i<=n).replace('<svg','<svg style="animation-delay:'+(.35+i*.25)+'s"')).join('');$('akP').textContent=(m===0?'Tanpa salah sama sekali!':'Kamu salah '+m+' kali. Ayo coba lagi untuk 3 bintang!')+(rk?'  Nilai: '+rk.skor:'');
  $('akNext').hidden=P.i>=DEF.length-1;$('akhir').classList.add('on');$('akMenu').focus();sfx('bintang');konfeti(40)}

 $('akMenu').onclick=()=>{sfx('klik');keMenu()};$('akUlang').onclick=()=>{sfx('klik');$('akhir').classList.remove('on');mulai(P.i)};$('akNext').onclick=()=>{sfx('klik');$('akhir').classList.remove('on');mulai(P.i+1)};

 /* ============ 1. SUSUN GAMBAR ============ */
 const GRID=[[2,2],[2,2],[3,2],[3,2],[3,3]];
 function siapJig(){return ambilBeda(pool('jigsaw'),5,x=>x.v.k+x.t).map((x,i)=>({k:x.v.k,n:x.v.n,t:x.t,c:GRID[i][0],r:GRID[i][1]}))}
 function latarAdegan(g,W,H){const q=g.createLinearGradient(0,0,0,H*.79);q.addColorStop(0,'#74c4f5');q.addColorStop(1,'#e8f8ff');g.fillStyle=q;g.fillRect(0,0,W,H*.79);g.fillStyle='#69c06a';g.fillRect(0,H*.79,W,H*.21);g.fillStyle='#fff';g.globalAlpha=.8;[[.2,.15],[.62,.1],[.85,.22]].forEach(([x,y])=>{g.beginPath();g.ellipse(W*x,H*y,W*.06,H*.04,0,0,7);g.fill();g.beginPath();g.ellipse(W*x+W*.04,H*y-H*.02,W*.04,H*.035,0,0,7);g.fill()});g.globalAlpha=1}
 function fotoAdegan(k){const c=document.createElement('canvas');c.width=720;c.height=480;const g=c.getContext('2d');latarAdegan(g,720,480);PPAdegan.draw(g,{k},1.7,720,480,1,true);return c}
 function jigsaw(R,api){const n=R.c*R.r,foto=fotoAdegan(R.k);
  const box=el('div','jig'),tl=el('div','tl'),dest=el('div','dest');box.appendChild(tl);box.appendChild(dest);api.papan.appendChild(box);
  const sw=foto.width/R.c,sh=foto.height/R.r;let sel=-1,selesai=false;
  let place=Array.from({length:n},(_,i)=>i);do{place=acak(place)}while(place.every((p,i)=>p===i)||place.filter((p,i)=>p===i).length>n/2);
  const tiles=[];for(let p=0;p<n;p++){const b=el('button','t');b.type='button';b.setAttribute('aria-label','Potongan gambar '+(p+1));const cv=document.createElement('canvas');cv.width=sw;cv.height=sh;cv.getContext('2d').drawImage(foto,(p%R.c)*sw,Math.floor(p/R.c)*sh,sw,sh,0,0,sw,sh);b.appendChild(cv);b.style.width=100/R.c+'%';b.style.height=100/R.r+'%';tl.appendChild(b);tiles.push(b)}
  const rf=$('cref');rf.width=240;rf.height=160;rf.getContext('2d').drawImage(foto,0,0,240,160);$('ref').classList.add('on');
  const slotOf=p=>place.indexOf(p);
  function pos(){place.forEach((p,s)=>{const t=tiles[p];t.style.left=(s%R.c)*100/R.c+'%';t.style.top=Math.floor(s/R.c)*100/R.r+'%';t.classList.toggle('pas',p===s);t.classList.toggle('sel',s===sel)})}
  function fit(){if(!box.isConnected){removeEventListener('resize',fit);return}const a=api.papan.getBoundingClientRect(),bw=parseFloat(getComputedStyle(box).borderLeftWidth)||0,iw=Math.min(a.width-2*bw-4,(a.height-2*bw-8)*1.5);box.style.width=iw+2*bw+'px';box.style.height=iw/1.5+2*bw+'px'}
  fit();addEventListener('resize',fit);
  const slotAt=e=>{const r=tl.getBoundingClientRect();return Math.floor(cl((e.clientY-r.top)/(r.height/R.r),0,R.r-.001))*R.c+Math.floor(cl((e.clientX-r.left)/(r.width/R.c),0,R.c-.001))};
  const tukar=(a,b)=>{[place[a],place[b]]=[place[b],place[a]]};
  function cek(){if(place.every((q,i)=>q===i)){pos();menang()}}
  tiles.forEach((t,p)=>seret(t,{boleh:()=>!selesai,
   mulai(){sfx('ambil');sel=-1;t.classList.add('drag');dest.style.display='block';pos()},
   gerak(e,dx,dy){t.style.transform='translate('+dx+'px,'+dy+'px) scale(1.05)';const s=slotAt(e);dest.style.left=(s%R.c)*100/R.c+'%';dest.style.top=Math.floor(s/R.c)*100/R.r+'%';dest.style.width=100/R.c+'%';dest.style.height=100/R.r+'%'},
   lepas(e){t.classList.remove('drag');t.style.transform='';dest.style.display='none';const s=slotAt(e),a=slotOf(p);if(s!==a){sfx('taruh');tukar(a,s)}pos();cek()},
   ketuk(){const s=slotOf(p);sfx('tukar');if(sel<0)sel=s;else if(sel===s)sel=-1;else{tukar(sel,s);sel=-1;pos();cek();return}pos()}}));
  function menang(){selesai=true;tl.querySelectorAll('.t').forEach(t=>t.classList.add('pas'));setTimeout(()=>{
   const lv=document.createElement('canvas');lv.className='live';box.appendChild(lv);box.appendChild(el('div','nama',R.n));
   api.tick(t=>{const w=lv.clientWidth,h=lv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(lv.width!==Math.round(w*d)){lv.width=Math.round(w*d);lv.height=Math.round(h*d)}const g=lv.getContext('2d');latarAdegan(g,lv.width,lv.height);PPAdegan.draw(g,{k:R.k},t,lv.width,lv.height,d,reduce)})},450);
   api.tuntas('<b>Gambar sudah utuh!</b> Ini: <b>'+R.n.toLowerCase()+'</b>.')}
  pos();
  return{petunjuk(){const h=box.querySelector('.hint')||(()=>{const d=el('div','hint');const c=document.createElement('canvas');c.width=foto.width;c.height=foto.height;c.getContext('2d').drawImage(foto,0,0);d.appendChild(c);box.appendChild(d);return d})();h.classList.add('on');setTimeout(()=>h.classList.remove('on'),1600)},solve(){place=place.map((_,i)=>i);pos();menang()}}}

 /* ============ 2. SUSUN HURUF ============ */
 function siapHuruf(){return ambilBeda(pool('kata'),6,x=>x.v[0]).sort((a,b)=>a.v[0].length-b.v[0].length).map(x=>({w:x.v[0],e:x.v[1],kat:x.v[2],t:x.t}))}
 function huruf(R,api){const w=R.w,L=w.length;
  const box=el('div','hr');box.style.setProperty('--n',L);api.papan.appendChild(box);
  const adaGb=!!(global.PPAdegan&&PPAdegan.kata&&PPAdegan.kata(w));box.innerHTML='<div class="kl">'+(adaGb?'<div class="pic"><canvas></canvas></div>':emj(R.e))+'<p>'+R.kat+'<br><span style="font-size:.7em;color:var(--ink2)">'+L+' huruf</span></p></div><div class="row"></div><div class="row"></div>';
  const [rs,rl]=box.querySelectorAll('.row');if(adaGb){const pc=box.querySelector('.pic canvas');api.tick(t=>{const r=pc.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*d),H=Math.round(r.height*d);if(!W)return;if(pc.width!==W||pc.height!==H){pc.width=W;pc.height=H}const g=pc.getContext('2d');g.clearRect(0,0,W,H);PPAdegan.gambarKata(g,w,t,W,H,d,reduce)})}let isi=Array(L).fill(-1),kunci=false;let ord=Array.from({length:L},(_,i)=>i);do{ord=acak(ord)}while(L>2&&ord.every((p,i)=>w[p]===w[i]));
  const slots=[],lts=[];
  const penuh=()=>isi.indexOf(-1)<0;
  function ref(){slots.forEach((s,i)=>{s.textContent=isi[i]>=0?w[isi[i]]:'';s.classList.toggle('isi',isi[i]>=0)})}
  function taruh(p,k){if(isi[k]>=0)lts[isi[k]].disabled=false;isi[k]=p;lts[p].disabled=true;ref();sfx('taruh');if(penuh())cek()}
  function pindah(j,k){const a=isi[j];isi[j]=isi[k];isi[k]=a;ref();sfx('taruh');if(penuh())cek()}
  function lepasHuruf(j){lts[isi[j]].disabled=false;isi[j]=-1;ref();sfx('tukar')}
  function hantu(txt,e){const g=el('div','ghost',txt);const lw=slots[0].getBoundingClientRect().width;g.style.setProperty('--w',lw+'px');g.style.setProperty('--n',L);root.appendChild(g);const m=ev=>{const r=root.getBoundingClientRect();g.style.left=ev.clientX-r.left+'px';g.style.top=ev.clientY-r.top+'px'};m(e);return{g,m}}
  const slotDi=e=>slots.findIndex(s=>dalam(s.getBoundingClientRect(),e.clientX,e.clientY));
  function tandai(e){slots.forEach((s,i)=>s.classList.toggle('target',dalam(s.getBoundingClientRect(),e.clientX,e.clientY)))}
  for(let i=0;i<L;i++){const s=el('button','sl','');s.type='button';rs.appendChild(s);slots.push(s);let gh=null;
   seret(s,{boleh:()=>!kunci&&isi[i]>=0,mulai(e){sfx('ambil');gh=hantu(w[isi[i]],e);s.style.opacity='.25'},gerak(e){gh.m(e);tandai(e)},lepas(e){gh.g.remove();s.style.opacity='';slots.forEach(x=>x.classList.remove('target'));const k=slotDi(e);if(k>=0&&k!==i)pindah(i,k);else if(k<0&&dalam(rl.getBoundingClientRect(),e.clientX,e.clientY+0)){lepasHuruf(i)}else if(k<0){const r=rl.getBoundingClientRect();if(e.clientY>r.top-20)lepasHuruf(i)}},
    ketuk(){if(isi[i]>=0)lepasHuruf(i)}})}
  ord.forEach(p=>{const b=el('button','lt',w[p]);b.type='button';b.setAttribute('aria-label','Huruf '+w[p]);rl.appendChild(b);lts[p]=b;let gh=null;
   seret(b,{boleh:()=>!kunci&&!b.disabled,mulai(e){sfx('ambil');gh=hantu(w[p],e);b.style.opacity='.3'},gerak(e){gh.m(e);tandai(e)},lepas(e){gh.g.remove();b.style.opacity='';slots.forEach(x=>x.classList.remove('target'));const k=slotDi(e);if(k>=0)taruh(p,k)},
    ketuk(){const k=isi.indexOf(-1);if(k>=0)taruh(p,k)}})});
  function cek(){const s=isi.map(p=>w[p]).join('');if(s===w){kunci=true;slots.forEach((x,i)=>{x.classList.add('benar');x.style.animationDelay=i*.07+'s'});api.tuntas('<b>'+w+'</b>! Betul sekali, kamu pintar!',w)}
   else{api.salah('Belum tepat. Huruf akan dikembalikan, coba lagi ya!',w);kunci=true;slots.forEach(x=>x.classList.add('salah'));setTimeout(()=>{isi.fill(-1);lts.forEach(b=>b.disabled=false);slots.forEach(x=>x.classList.remove('salah'));kunci=false;ref()},900)}}
  function onKey(e){if(!box.isConnected){removeEventListener('keydown',onKey);return}if(kunci||e.ctrlKey||e.metaKey)return;
   if(e.key==='Backspace'){for(let i=L-1;i>=0;i--)if(isi[i]>=0){lepasHuruf(i);break}return}
   const k=e.key.toUpperCase();if(k.length===1&&/[A-Z]/.test(k)){const p=lts.findIndex((b,j)=>!b.disabled&&w[j]===k);const s=isi.indexOf(-1);if(p>=0&&s>=0)taruh(p,s)}}
  addEventListener('keydown',onKey);
  return{petunjuk(){if(kunci)return;const k=isi.findIndex((p,i)=>p<0||w[p]!==w[i]);if(k<0)return;if(isi[k]>=0)lepasHuruf(k);const want=w[k];
    let p=lts.findIndex((b,j)=>!b.disabled&&w[j]===want);if(p<0){const j=isi.findIndex((q,ii)=>q>=0&&w[q]===want&&ii!==k);if(j>=0){lepasHuruf(j);p=lts.findIndex((b,jj)=>!b.disabled&&w[jj]===want)}}
    if(p>=0){taruh(p,k);bubble('Huruf berikutnya adalah <b>'+want+'</b>.')}},solve(){kunci=false;isi=Array.from({length:L},(_,i)=>i);lts.forEach(b=>b.disabled=true);ref();cek()}}}

 /* ============ 3. PASANG KARTU ============ */
 const JMLP=[3,4,5,6],KOLM=[3,4,5,4];
 function siapMemori(){const all=pool('memori');return JMLP.map((n,r)=>{const p=ambilBeda(all,n,x=>x.v[0]+'|'+x.v[1]);return{pairs:p.map(x=>x.v),c:KOLM[r],t:tema==='semua'?'':tema,ts:p.map(x=>x.t)}})}
 const isEmoji=s=>/^\p{Extended_Pictographic}/u.test(s);
 function memori(R,api){const cards=[];R.pairs.forEach(([a,b],i)=>{cards.push({i,t:0,x:a});cards.push({i,t:1,x:b})});const acd=acak(cards);
  const g=el('div','mem');g.style.gridTemplateColumns='repeat('+R.c+',minmax(0,1fr))';g.style.gridTemplateRows='repeat('+Math.ceil(acd.length/R.c)+',minmax(0,1fr))';api.papan.appendChild(g);
  if(acd.length<=8){g.style.maxWidth=acd.length<=6?'78%':'92%';g.style.maxHeight=acd.length<=6?'86%':'100%'}
  let b1=null,kunci=false,cocok=0;const els=[];
  const isi=x=>isEmoji(x)?emj(x):'<span class="w'+(x.length>10?' k':'')+'">'+x+'</span>';
  acd.forEach((c,idx)=>{const k=el('button','kd','<div class="in"><div class="f">'+ICON.bintang+'</div><div class="b">'+isi(c.x)+'</div></div>');k.type='button';k.setAttribute('aria-label','Kartu '+(idx+1));
   k.onclick=()=>{if(kunci||k.classList.contains('buka')||k.classList.contains('cocok'))return;sfx('tukar');k.classList.add('buka');
    if(!b1){b1={k,c};return}
    const a=b1;b1=null;
    if(a.c.i===c.i){a.k.classList.replace('buka','cocok');k.classList.replace('buka','cocok');cocok++;api.benar('<b>'+R.pairs[c.i].join(' = ')+'</b> cocok!',R.pairs[c.i].join(' = '));if(cocok===R.pairs.length)api.tuntas('<b>Semua pasangan ketemu!</b>')}
    else{kunci=true;a.k.classList.add('salah');k.classList.add('salah');api.salah('Belum cocok. Ingat posisi kartunya ya!',a.c.x+' / '+c.x);setTimeout(()=>{[a.k,k].forEach(x=>x.classList.remove('buka','salah'));kunci=false},900)}};
   g.appendChild(k);els.push(k)});
  return{petunjuk(){if(kunci)return;kunci=true;els.forEach(k=>k.classList.add('buka'));setTimeout(()=>{els.forEach(k=>{if(!k.classList.contains('cocok')&&k!==(b1&&b1.k))k.classList.remove('buka')});kunci=false},1300)},
   solve(){els.forEach(k=>k.classList.add('buka','cocok'));api.tuntas()}}}

 /* ============ 4. HUBUNGKAN ============ */
 function siapHubung(){const all=pool('hubung');const s=acak(all);const out=[];for(let i=0;i<4;i++){const x=s[i%s.length];const n=x.v.n||x.v.p.length;out.push({j:x.v.j,p:acak(x.v.p).slice(0,n),t:x.t})}return out}
 function hubung(R,api){const n=R.p.length;
  const box=el('div','hb');box.style.setProperty('--n',n);api.papan.appendChild(box);const kl=el('div','kol l'),kr=el('div','kol r');box.appendChild(kl);box.appendChild(kr);
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');box.appendChild(svg);
  const mk=o=>{const b=el('button','it'+(o.t.length>11?' kc':''),(o.c?'<canvas></canvas>':emj(o.e))+'<span>'+o.t+'</span>');b.type='button';if(o.c)kepala(b.querySelector('canvas'),o.c);return b};
  const L=R.p.map((p,i)=>{const b=mk(p[0]);b.dataset.i=i;kl.appendChild(b);return b}),RR=acak(R.p.map((p,i)=>i)).map(i=>{const b=mk(R.p[i][1]);b.dataset.i=i;kr.appendChild(b);return b});
  let sel=null,ok=0;const garis=[];
  const rel=e=>{const a=box.getBoundingClientRect();return[e.clientX-a.left,e.clientY-a.top]};
  function titik(b,sisi){const a=box.getBoundingClientRect(),c=b.getBoundingClientRect(),u=uPx();return[(sisi==='l'?c.right+u*.5:c.left-u*.5)-a.left,c.top+c.height/2-a.top]}
  function gambar(){svg.querySelectorAll('line:not(.tarik)').forEach(x=>x.remove());garis.forEach(([a,b])=>{const [x1,y1]=titik(a,'l'),[x2,y2]=titik(b,'r');const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',x1);l.setAttribute('y1',y1);l.setAttribute('x2',x2);l.setAttribute('y2',y2);l.style.setProperty('--len',Math.hypot(x2-x1,y2-y1));svg.appendChild(l)})}
  function onR(){if(!box.isConnected){removeEventListener('resize',onR);return}gambar()}addEventListener('resize',onR);
  function coba(l,rr){if(l.dataset.i===rr.dataset.i){[l,rr].forEach(x=>{x.classList.remove('sel');x.classList.add('ok');x.disabled=true});garis.push([l,rr]);gambar();ok++;api.benar('<b>'+R.p[+l.dataset.i][0].t+'</b> dan <b>'+R.p[+l.dataset.i][1].t.toLowerCase()+'</b>, cocok!',R.p[+l.dataset.i][0].t+' = '+R.p[+l.dataset.i][1].t);if(ok===n)api.tuntas('<b>Semua sudah berpasangan!</b>')}
   else{[l,rr].forEach(x=>{x.classList.remove('sel');x.classList.add('no');setTimeout(()=>x.classList.remove('no'),520)});api.salah(null,R.p[+(l.dataset.i)][0].t+' / '+R.p[+(rr.dataset.i)][1].t)}}
  function klik(b,sisi){if(b.disabled)return;sfx('tukar');
   if(!sel||sel.sisi===sisi){if(sel)sel.b.classList.remove('sel');sel={b,sisi};b.classList.add('sel');return}
   const a=sel;sel=null;a.b.classList.remove('sel');coba(a.sisi==='l'?a.b:b,a.sisi==='l'?b:a.b)}
  const semua=[...L.map(b=>[b,'l']),...RR.map(b=>[b,'r'])];
  semua.forEach(([b,sisi])=>{let tarik=null;seret(b,{boleh:()=>!b.disabled,ketuk:()=>klik(b,sisi),
   mulai(e){sfx('ambil');if(sel){sel.b.classList.remove('sel');sel=null}b.classList.add('sel');tarik=document.createElementNS('http://www.w3.org/2000/svg','line');tarik.setAttribute('class','tarik');const [x,y]=titik(b,sisi);tarik.setAttribute('x1',x);tarik.setAttribute('y1',y);tarik.setAttribute('x2',x);tarik.setAttribute('y2',y);svg.appendChild(tarik)},
   gerak(e){const [x,y]=rel(e);tarik.setAttribute('x2',x);tarik.setAttribute('y2',y);const lawan=(sisi==='l'?RR:L);lawan.forEach(o=>o.classList.toggle('over',!o.disabled&&dalam(o.getBoundingClientRect(),e.clientX,e.clientY)))},
   lepas(e){tarik.remove();b.classList.remove('sel');const lawan=(sisi==='l'?RR:L);lawan.forEach(o=>o.classList.remove('over'));const t=lawan.find(o=>!o.disabled&&dalam(o.getBoundingClientRect(),e.clientX,e.clientY));if(t)sisi==='l'?coba(b,t):coba(t,b)}})});
  return{petunjuk(){const i=L.findIndex(b=>!b.disabled);if(i<0)return;const pr=RR.find(b=>b.dataset.i===L[i].dataset.i);[L[i],pr].forEach(x=>{x.classList.add('sel');setTimeout(()=>x.classList.remove('sel'),1400)})},
   solve(){L.forEach(b=>{if(!b.disabled)coba(b,RR.find(x=>x.dataset.i===b.dataset.i))})}}}

 /* ============ 5. SETUJU ATAU TIDAK ============ */
 function siapSikap(){return ambilBeda(pool('sikap'),6,x=>x.v[0]).map(x=>({tx:x.v[0],em:x.v[1],ben:x.v[2],why:x.v[3],t:x.t}))}
 function sikap(R,api){const box=el('div','sj');api.papan.appendChild(box);
  box.innerHTML='<div class="zona l"><div><b class="ikw">'+PPIkon.html('👎',96)+'</b>Tidak setuju</div></div><div class="zona r"><div><b class="ikw">'+PPIkon.html('👍',96)+'</b>Setuju</div></div><div class="kt">'+emj(R.em)+'<p>'+R.tx+'</p></div><div class="jb"><button class="tdk" type="button"><b class="ikw">'+PPIkon.html('👎',96)+'</b>Tidak setuju</button><button class="ya" type="button"><b class="ikw">'+PPIkon.html('👍',96)+'</b>Setuju</button></div><div class="fb"></div><div class="tip">Geser kartu ke kanan (setuju) atau kiri (tidak setuju), atau ketuk tombol.</div>';
  const kt=box.querySelector('.kt'),fb=box.querySelector('.fb'),ya=box.querySelector('.ya'),tdk=box.querySelector('.tdk'),zl=box.querySelector('.zona.l'),zr=box.querySelector('.zona.r');let sel=false;
  function jawab(v){if(sel)return;sfx('klik');if(v===R.ben){sel=true;ya.disabled=tdk.disabled=true;kt.style.transform='';kt.classList.add('benar');fb.className='fb ok';fb.innerHTML='✅ '+R.why;api.tuntas('<b>Jawabanmu benar!</b> '+R.why,R.tx)}
   else{api.salah('Hmm, pikirkan lagi. Apakah itu sikap yang baik?',R.tx);kt.classList.remove('salah');void kt.offsetWidth;kt.classList.add('salah');(v?ya:tdk).disabled=true;fb.className='fb no';fb.textContent='Belum tepat, coba pilihan yang lain.'}}
  ya.onclick=()=>jawab(true);tdk.onclick=()=>jawab(false);
  seret(kt,{boleh:()=>!sel,ambang:6,mulai(){kt.classList.add('tarik')},
   gerak(e,dx){const th=box.clientWidth*.2;kt.style.transform='translateX('+dx+'px) rotate('+dx/22+'deg)';const p=cl(Math.abs(dx)/th);zr.style.opacity=dx>0?.25+.75*p:.25;zl.style.opacity=dx<0?.25+.75*p:.25;zr.style.transform=dx>0?'scale('+(1+.08*p)+')':'';zl.style.transform=dx<0?'scale('+(1+.08*p)+')':''},
   lepas(e,dx){kt.classList.remove('tarik');zl.style.opacity=zr.style.opacity='';zl.style.transform=zr.style.transform='';const th=box.clientWidth*.2;kt.style.transform='';if(Math.abs(dx)>th)jawab(dx>0)}});
  return{petunjuk(){bubble('Petunjuk: sikap yang baik adalah <b>menghormati</b> dan <b>tidak memaksa</b> teman.')},solve(){jawab(R.ben)}}}

 /* ============ 6. CARI KATA ============ */
 const NKAT=[3,4,4,5],CC=9,RR_=6,WARNA=['#ef5da8','#3b8fe0','#34b25c','#f08a24','#9b51e0','#d4a000'];
 function buatGrid(words,dirs){for(let u=0;u<60;u++){const g=Array.from({length:RR_},()=>Array(CC).fill(''));let ok=true;const pos=[];
   for(const w of words.slice().sort((a,b)=>b.length-a.length)){let done=false;for(let a=0;a<150&&!done;a++){const [dr,dc]=pilih(dirs),r=Math.floor(Math.random()*RR_),c=Math.floor(Math.random()*CC),er=r+dr*(w.length-1),ec=c+dc*(w.length-1);if(er<0||er>=RR_||ec<0||ec>=CC)continue;
     let fit=true;for(let i=0;i<w.length;i++){const x=g[r+dr*i][c+dc*i];if(x&&x!==w[i]){fit=false;break}}if(!fit)continue;for(let i=0;i<w.length;i++)g[r+dr*i][c+dc*i]=w[i];pos.push({w,r,c,dr,dc});done=true}if(!done){ok=false;break}}
   if(!ok)continue;const abc='ABCDEFGHIJKLMNOPRSTUW';for(let r=0;r<RR_;r++)for(let c=0;c<CC;c++)if(!g[r][c])g[r][c]=abc[Math.floor(Math.random()*abc.length)];return{g,pos}}
  return null}
 function siapCari(){const all=pool('cari');return NKAT.map((n,r)=>{const w=ambilBeda(all,n,x=>x.v).map(x=>x.v);return{words:w,dirs:r<2?[[0,1],[1,0]]:[[0,1],[1,0],[1,1]],t:tema==='semua'?'':tema}})}
 function cari(R,api){let hasil=null;for(let i=0;i<20&&!hasil;i++)hasil=buatGrid(R.words,R.dirs);if(!hasil){R.words=R.words.slice(0,2);hasil=buatGrid(R.words,R.dirs)}
  const {g}=hasil;const box=el('div','cr');api.papan.appendChild(box);
  const dft=el('div','dft','<h4>Cari kata ini</h4>');const grid=el('div','gr');box.appendChild(dft);box.appendChild(grid);
  const items=R.words.map((w,i)=>{const d=el('div','','<i>✓</i>'+w);d.style.setProperty('--wc',WARNA[i%WARNA.length]);dft.appendChild(d);return d});
  const cells=[];for(let r=0;r<RR_;r++)for(let c=0;c<CC;c++){const x=el('div','c',g[r][c]);x.dataset.r=r;x.dataset.c=c;grid.appendChild(x);cells.push(x)}
  grid.style.gridTemplateColumns='repeat('+CC+',1fr)';grid.style.gridTemplateRows='repeat('+RR_+',1fr)';
  function fit(){if(!box.isConnected){removeEventListener('resize',fit);return}const a=api.papan.getBoundingClientRect(),u=uPx(),dw=dft.getBoundingClientRect().width+u*2,pad=u*3;const w=Math.min(a.width-dw-pad,(a.height-pad)*CC/RR_);grid.style.width=w+'px';grid.style.height=w*RR_/CC+'px';grid.style.setProperty('--cs',w/CC+'px')}
  fit();addEventListener('resize',fit);
  const cell=(r,c)=>cells[r*CC+c];let dapat=0,mulaiC=null,garisC=[],tapAwal=null;const ketemu=new Set();
  function sel(r0,c0,e){const x=document.elementFromPoint(e.clientX,e.clientY);const t=x&&x.closest&&x.closest('.c');if(!t||!grid.contains(t))return garisC;return rute(r0,c0,+t.dataset.r,+t.dataset.c)}
  function rute(r0,c0,r1,c1){let dr=r1-r0,dc=c1-c0;const ar=Math.abs(dr),ac=Math.abs(dc);if(ar>=2*ac){dc=0}else if(ac>=2*ar){dr=0}else{const m=Math.min(ar,ac);dr=Math.sign(dr)*m;dc=Math.sign(dc)*m}
   const n=Math.max(Math.abs(dr),Math.abs(dc)),sr=Math.sign(dr),sc=Math.sign(dc),out=[];for(let i=0;i<=n;i++){const r=r0+sr*i,c=c0+sc*i;if(r<0||r>=RR_||c<0||c>=CC)break;out.push([r,c])}return out}
  function tandai(l){cells.forEach(x=>x.classList.remove('pil'));l.forEach(([r,c])=>cell(r,c).classList.add('pil'))}
  function periksa(l){tandai([]);if(l.length<2){return}const s=l.map(([r,c])=>g[r][c]).join(''),rev=l.map(([r,c])=>g[r][c]).reverse().join('');
   const k=R.words.findIndex(w=>!ketemu.has(w)&&(w===s||w===rev));
   if(k>=0){ketemu.add(R.words[k]);l.forEach(([r,c])=>{const x=cell(r,c);x.classList.add('dpt');x.style.setProperty('--wc',WARNA[k%WARNA.length])});items[k].classList.add('dapat');dapat++;api.benar('Kamu menemukan <b>'+R.words[k]+'</b>!',R.words[k]);if(dapat===R.words.length)api.tuntas('<b>Semua kata ketemu!</b>')}
   else if(l.length>1){l.forEach(([r,c])=>cell(r,c).classList.add('gagal'));setTimeout(()=>l.forEach(([r,c])=>cell(r,c).classList.remove('gagal')),420);api.salah('Itu bukan kata yang dicari. Coba lagi!','sorot '+s)}}
  /* seret kustom (butuh titik awal sel) */
  grid.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('.c');if(!t||dapat>=R.words.length)return;e.preventDefault();const r0=+t.dataset.r,c0=+t.dataset.c;mulaiC=[r0,c0];garisC=[[r0,c0]];tandai(garisC);let bergerak=false;try{grid.setPointerCapture(e.pointerId)}catch(x){}
   const mv=ev=>{const x=document.elementFromPoint(ev.clientX,ev.clientY),c=x&&x.closest&&x.closest('.c');if(!c||!grid.contains(c))return;const l=rute(r0,c0,+c.dataset.r,+c.dataset.c);if(l.length>1)bergerak=true;garisC=l;tandai(l)};
   const up=ev=>{grid.removeEventListener('pointermove',mv);grid.removeEventListener('pointerup',up);grid.removeEventListener('pointercancel',up);try{grid.releasePointerCapture(e.pointerId)}catch(x){}
    if(bergerak){tapAwal=null;sfx('taruh');periksa(garisC)}
    else{if(tapAwal){const l=rute(tapAwal[0],tapAwal[1],r0,c0);const a=tapAwal;tapAwal=null;if(l.length>1){periksa(l)}else{tandai([[r0,c0]]);tapAwal=[r0,c0]}}else{tapAwal=[r0,c0];sfx('tukar');tandai([[r0,c0]])}}};
   grid.addEventListener('pointermove',mv);grid.addEventListener('pointerup',up);grid.addEventListener('pointercancel',up)});
  return{petunjuk(){const w=hasil.pos.find(p=>!ketemu.has(p.w));if(!w)return;const x=cell(w.r,w.c);x.classList.add('pil');setTimeout(()=>x.classList.remove('pil'),1500);bubble('Kata <b>'+w.w+'</b> dimulai dari huruf yang menyala.')},
   solve(){hasil.pos.forEach(p=>{if(ketemu.has(p.w))return;const l=[];for(let i=0;i<p.w.length;i++)l.push([p.r+p.dr*i,p.c+p.dc*i]);periksa(l)})}}}


 /* ============ KENALAN: galeri karakter berpakaian adat dan busana ibadah ============ */
 let gal={grup:'suku',i:0,mode:'adegan',t0:0};
 const GRUP={suku:{n:'Adat',e:'👘',c:['#ffb066','#e8590c']},agama:{n:'Ibadah',e:'🙏',c:['#7fd6c2','#12a594']},siswa:{n:'Seragam',e:'🎒',c:['#6db3f5','#3b8fe0']}};
 const AGM={Islam:'Beragama Islam',Kristen:'Beragama Kristen',Katolik:'Beragama Katolik',Hindu:'Beragama Hindu',Buddha:'Beragama Buddha',Konghucu:'Beragama Konghucu'};
 if(PPOrang.SISWA)D.kenalan.siswa=PPOrang.SISWA.map(x=>({id:'sr_'+x.id,k:null,n:x.nama,judul:AGM[x.agama]||x.agama,asal:'Siswa kelas 2 SD'}));
 const SERA=()=>PPOrang.SERAGAM[PPOrang.hari]||PPOrang.SERAGAM.senin;
 function keGaleri(){ticks=[];$('akhir').classList.remove('on');$('vMenu').classList.remove('on');$('vPz').classList.remove('on');$('vGal').classList.add('on');P=null;root.setAttribute('data-pz','kenalan');$('jd').textContent='Kenalan';$('sub').textContent='Adat, ibadah, dan seragam';bar('gal');galPilih(gal.grup,gal.i);ticks.push(galGambar);maskot('sapa','👋');}
 function galItem(){return D.kenalan[gal.grup][gal.i]}
 function galPilih(g,i){try{const _it=D.kenalan[g][i];PPRekap.lihat('kenalan',_it&&_it.n)}catch(e){}gal.grup=g;gal.i=i;gal.t0=performance.now();const it=galItem();
  $('gTabs').innerHTML='';Object.keys(GRUP).forEach(k=>{const b=el('button','tab',GRUP[k].e+' '+GRUP[k].n);b.type='button';b.setAttribute('aria-pressed',k===g);b.onclick=()=>{sfx('klik');galPilih(k,0)};$('gTabs').appendChild(b)});
  $('gTh').innerHTML='';D.kenalan[g].forEach((x,n)=>{const b=el('button','tb2','<canvas></canvas><span>'+x.n+'</span>');b.type='button';b.setAttribute('aria-pressed',n===i);b.setAttribute('aria-label',x.n+', '+x.judul);kepala(b.querySelector('canvas'),x.id);b.onclick=()=>{sfx('tukar');galPilih(g,n)};$('gTh').appendChild(b)});
  if(g==='siswa'){const q=SERA(),sw=PPOrang.CHARS[it.id],cew=PPOrang.SISWA[i].cew,hij=PPOrang.SISWA[i].hs==='hijab';it.baju=['Hari '+q.nama+': seragam '+q.ket.toLowerCase(),(cew?(hij?'Berhijab dengan rok panjang':'Memakai rok'):'Memakai celana panjang')+', dengan sepatu sekolah'];it.fakta=it.n+' '+(hij?'berhijab sebagai tanda ia seorang muslimah. ':it.judul==='Beragama Islam'?'seorang muslim. ':'berteman baik dengan semua temannya. ')+'Kita berbeda-beda, tetapi tetap satu: teman sekelas!'}
  $('gInfo').innerHTML='<h3>'+it.n+' <small>'+it.judul+'</small></h3><p class="as">'+it.asal+'</p><ul>'+it.baju.map(x=>'<li>'+x+'</li>').join('')+'</ul><p class="fk">'+it.fakta+'</p>';
  $('gTag').textContent=it.judul;
  const md=$('gMode');md.innerHTML='';if(g==='siswa'&&gal.mode==='adegan')gal.mode='salam';if(g!=='siswa'&&gal.mode==='salam')gal.mode='adegan';
  if(g==='siswa'){const dr=el('div','hari','');PPOrang.HARI.forEach(h=>{const q=PPOrang.SERAGAM[h],b=el('button','hr2',q.nama.slice(0,3));b.type='button';b.title=q.nama+': '+q.ket;b.style.setProperty('--hc',q.warna);b.setAttribute('aria-pressed',h===PPOrang.hari);b.onclick=()=>{sfx('klik');PPOrang.hari=h;galPilih(gal.grup,gal.i)};dr.appendChild(b)});md.appendChild(dr)}
  [g==='siswa'?['salam','👋 Salam']:['adegan',g==='agama'?'🙏 Beribadah':'💃 Menari'],['putar','🔄 Putar'],['jalan','🚶 Jalan']].forEach(([k,tx])=>{const b=el('button','mb',tx);b.type='button';b.setAttribute('aria-pressed',k===gal.mode);b.onclick=()=>{sfx('klik');gal.mode=k;galPilih(gal.grup,gal.i)};md.appendChild(b)});
  bubble('Ini <b>'+it.n+'</b>, '+(g==='siswa'?it.judul:it.judul.toLowerCase())+'. '+it.baju[0]+'.');}
 function galGambar(t){const cv=$('gSt'),r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*d),h=Math.round(r.height*d);if(!w)return;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  const g=cv.getContext('2d'),it=galItem();g.clearRect(0,0,w,h);
  if(gal.mode==='adegan'&&it.k){PPAdegan.draw(g,{k:it.k},t,w,h,d,reduce);return}
  const gr=GRUP[gal.grup],q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,gr.c[0]+'55');q.addColorStop(1,'#fff6dc');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle=gr.c[0]+'66';for(let i=0;i<9;i++){g.save();g.translate(w*(i+.5)/9,h*(.14+(i%2)*.1));g.rotate(Math.PI/4);g.fillRect(-h*.03,-h*.03,h*.06,h*.06);g.restore()}
  g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,h*.84,w,h*.16);
  const s=Math.min(h*.66/86,w*.4/50),gy=h*.84,o=PPOrang.CHARS[it.id].o,tt=(performance.now()-gal.t0)/1000;
  g.fillStyle='rgba(0,0,0,.14)';g.beginPath();g.ellipse(w/2,gy+2,s*26,s*6,0,0,7);g.fill();
  if(gal.mode==='salam'){PPOrang.draw(g,w/2,gy,s,o,t,{arah:'bawah',jalan:false,bicara:Math.max(0,Math.sin(tt*5))*.5,arm:k=>k>0?{ex:21,ey:-58,hx:24+Math.sin(tt*9)*5,hy:-76}:null})}
  else if(gal.mode==='putar'){const ar=['bawah','kanan','atas','kiri'];PPOrang.draw(g,w/2,gy,s,o,t,{arah:ar[Math.floor(tt/1.3)%4],jalan:false})}
  else{const x=w/2+Math.sin(tt*.9)*w*.18,dir=Math.cos(tt*.9)>0?'kanan':'kiri';PPOrang.draw(g,x,gy,s,o,t,{arah:dir,jalan:true})}}
 /* ============ DAFTAR PUZZLE ============ */
 const DEF=[
  {id:'gambar',judul:'Susun Gambar',ikon:'gambar',sub:'Geser potongan sampai gambar utuh',c:['#34d1bf','#12a594','#0b6f64'],ronde:5,petunjuk:()=>'Seret potongan ke tempat lain untuk bertukar. Lihat gambar contoh di kanan atas!',siapkan:siapJig,mulai:jigsaw},
  {id:'huruf',judul:'Susun Huruf',ikon:'huruf',sub:'Seret huruf menjadi kata',c:['#ffb04d','#f08a24','#a35a09'],ronde:6,petunjuk:()=>'Seret atau ketuk huruf sesuai gambar. Ketuk kotak untuk mengembalikan huruf.',siapkan:siapHuruf,mulai:huruf},
  {id:'kartu',judul:'Pasang Kartu',ikon:'kartu',sub:'Cari gambar dan nama yang cocok',c:['#c39bf5','#8e4bd8','#53288f'],ronde:4,petunjuk:()=>'Buka dua kartu. Cari pasangan yang cocok!',siapkan:siapMemori,mulai:memori},
  {id:'hubung',judul:'Hubungkan',ikon:'hubung',sub:'Tarik garis ke pasangannya',c:['#6db3f5','#3b8fe0','#1c4f95'],ronde:4,petunjuk:R=>'Pasangkan: <b>'+R.j+'</b>. Tarik dari satu kartu ke pasangannya, atau ketuk keduanya.',siapkan:siapHubung,mulai:hubung},
  {id:'sikap',judul:'Setuju atau Tidak?',ikon:'sikap',sub:'Geser kartu ke kiri atau kanan',c:['#6fdc8c','#34b25c','#1b6a36'],ronde:6,petunjuk:()=>'Baca kalimatnya. Geser kartu ke kanan jika setuju, ke kiri jika tidak setuju.',siapkan:siapSikap,mulai:sikap},
  {id:'cari',judul:'Cari Kata',ikon:'cari',sub:'Geser jari menyorot kata',c:['#ff8fb8','#ea4c89','#9a2556'],ronde:4,petunjuk:()=>'Geser jarimu di atas huruf-huruf untuk menyorot kata. Bisa mendatar, menurun, atau miring.',siapkan:siapCari,mulai:cari}];
 Object.assign(PuzzleBab,{tutup:function(){root.remove()}});
 $('sub').textContent=opts.subjudul||'Aku dan Teman-Temanku';$('jd').textContent=opts.judul||'Puzzle Seru';

 /* ============ REKAP NILAI / RAPOR ============ */
 const NF={};DEF.forEach(d=>NF[d.id]=d.judul);NF.kenalan='Kenalan (dilihat)';
 const esc=x=>String(x==null?'':x).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
 let rpTab='saya',rpLihat=null;
 function namaChip(){const u=PPRekap.pengguna();$('uNama').textContent=u?u.nama.split(' ')[0]:'Rapor'}
 function tabelUser(r){
  if(!r)return '<p class="kos">Belum ada data. Mainkan puzzle dulu ya!</p>';
  const ids=DEF.map(d=>d.id).concat(['kenalan']);
  const baris=ids.filter(k=>r.fitur[k]).map(k=>{const f=r.fitur[k];return k==='kenalan'?'<tr><td>'+NF[k]+'</td><td>'+f.main+'x</td><td colspan="7">'+Object.keys(f.item).length+' karakter dibuka</td></tr>':'<tr><td>'+NF[k]+'</td><td>'+f.main+'</td><td>'+f.selesai+'</td><td class="ok">'+f.benar+'</td><td class="no">'+f.salah+'</td><td>'+(f.benar+f.salah?Math.round(100*f.benar/(f.benar+f.salah))+'%':'-')+'</td><td><b>'+(f.selesai?f.skorTerakhir:'-')+'</b></td><td>'+(f.selesai?f.skorTerbaik:'-')+'</td><td>'+'★'.repeat(f.bintang)+'<s>'+'★'.repeat(3-f.bintang)+'</s></td></tr>'});
  const sering=r.sering.length?'<h3>Paling sering salah</h3><ol class="srg">'+r.sering.map(x=>'<li><b>'+esc(x.item)+'</b> <small>'+esc(NF[x.puzzle]||x.puzzle)+'</small> <span class="no">'+x.salah+'x salah</span></li>').join('')+'</ol>':'<p class="kos">Belum ada kesalahan. Hebat!</p>';
  return '<div class="rpHead"><div><b>'+esc(r.nama)+'</b><small>'+(r.kelas?'Kelas '+esc(r.kelas):'')+'</small></div><div class="rpK"><span><b>'+r.nilai+'</b>Nilai rata-rata</span><span><b class="ok">'+r.benar+'</b>Benar</span><span><b class="no">'+r.salah+'</b>Salah</span><span><b>'+r.bintang+'</b>Bintang</span></div></div>'
   +'<table class="rpT"><thead><tr><th>Fitur</th><th>Main</th><th>Selesai</th><th>Benar</th><th>Salah</th><th>Ketepatan</th><th>Nilai terakhir</th><th>Terbaik</th><th>Bintang</th></tr></thead><tbody>'+baris.join('')+'</tbody></table>'+sering+'<p class="kos">Nilai = benar ÷ (benar + salah) × 100. Setiap salah dihitung, walau akhirnya benar.</p>'}
 function tabelGuru(){
  const L=PPRekap.semua();if(!L.length)return '<p class="kos">Belum ada siswa yang mengerjakan.</p>';
  return '<table class="rpT"><thead><tr><th>Nama</th><th>Kelas</th><th>Nilai</th><th>Benar</th><th>Salah</th><th>Fitur selesai</th></tr></thead><tbody>'+L.map(r=>'<tr class="klk" data-id="'+esc(r.id)+'"><td>'+esc(r.nama)+'</td><td>'+esc(r.kelas)+'</td><td><b>'+r.nilai+'</b></td><td class="ok">'+r.benar+'</td><td class="no">'+r.salah+'</td><td>'+r.fiturSelesai+'/'+DEF.length+'</td></tr>').join('')+'</tbody></table><div class="rb"><button class="btn abu" id="pz_rpCsv" type="button">⬇ Unduh Excel (CSV)</button></div><p class="kos">Ketuk nama untuk melihat rincian siswa.</p>'}
 function gambarRapor(){
  const guru=!!opts.guru;$('rpTab').innerHTML=guru?'<button class="'+(rpTab==='saya'?'on':'')+'" data-t="saya" type="button">Rapor saya</button><button class="'+(rpTab==='semua'?'on':'')+'" data-t="semua" type="button">Semua siswa</button>':'';
  let h;if(guru&&rpTab==='semua')h=rpLihat?'<button class="btn abu kmb" id="pz_rpBack" type="button">⬅ Daftar siswa</button>'+tabelUser(PPRekap.ringkas(rpLihat)):tabelGuru();else h=tabelUser(PPRekap.ringkas());
  $('rpIsi').innerHTML=h;$('rpPita').textContent=guru&&rpTab==='semua'?'Rekap Nilai Semua Siswa':'Rapor Puzzle';
  $('rpTab').querySelectorAll('button').forEach(b=>b.onclick=()=>{rpTab=b.dataset.t;rpLihat=null;sfx('klik');gambarRapor()});
  $('rpIsi').querySelectorAll('tr.klk').forEach(t=>t.onclick=()=>{rpLihat=t.dataset.id;sfx('klik');gambarRapor()});
  const bk=$('rpBack');if(bk)bk.onclick=()=>{rpLihat=null;gambarRapor()};
  const cs=$('rpCsv');if(cs)cs.onclick=()=>{try{const b=new Blob([PPRekap.csv(NF)],{type:'text/csv;charset=utf-8'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='rekap-puzzle.csv';root.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},500)}catch(e){toast('Gagal mengunduh')}}}
 function bukaRapor(){if(!PPRekap.pengguna())return bukaNama();rpTab='saya';rpLihat=null;gambarRapor();$('rapor').classList.add('on');$('rpTutup').focus()}
 $('bRapor').onclick=()=>{sfx('klik');bukaRapor()};$('rpTutup').onclick=()=>{sfx('klik');$('rapor').classList.remove('on')};
 function bukaNama(){const u=PPRekap.pengguna();$('inNama').value=u?u.nama:'';$('inKelas').value=u?u.kelas:'';$('rapor').classList.remove('on');$('nama').classList.add('on');setTimeout(()=>$('inNama').focus(),50)}
 $('rpGanti').onclick=()=>{sfx('klik');bukaNama()};
 $('nmOk').onclick=()=>{const n=$('inNama').value.trim();if(!n){$('inNama').focus();toast('Tulis namamu dulu ya');return}sfx('klik');PPRekap.setPengguna({nama:n,kelas:$('inKelas').value.trim()});$('nama').classList.remove('on');muatBin();namaChip();hitung()};
 $('inNama').onkeydown=$('inKelas').onkeydown=e=>{if(e.key==='Enter')$('nmOk').click()};
 namaChip();if(!PPRekap.pengguna()&&opts.tanyaNama!==false)setTimeout(bukaNama,200);
 bangunTema();bangunMenu();bar('menu');maskot('sapa','🧩');bubble('Halo! Aku <b>Kak Bela</b>. Pilih tema, lalu pilih puzzle yang kamu suka!');
 requestAnimationFrame(frame);addEventListener('pointerdown',()=>sfx('x'),{once:true});
 addEventListener('keydown',e=>{if(!root.isConnected)return;if(e.key==='Escape'&&P&&!$('akhir').classList.contains('on'))keMenu()});
 global.__pz={galeri:()=>keGaleri(),gal:(g,i,m)=>{gal.mode=m||'adegan';galPilih(g,i)},mulai:i=>mulai(i),solve:()=>P&&P.cur&&P.cur.solve&&P.cur.solve(),lanjut:()=>{const n=$('bNext');if(n&&!n.hidden)n.click()},tema:t=>{tema=t;bangunTema()},get P(){return P}};
 }
};
global.PuzzleBab=PuzzleBab;
})(window);
