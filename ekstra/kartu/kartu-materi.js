/*! Kartu Materi v1.0
 * Layar kartu belajar landscape, satu halaman tanpa scroll.
 * Wajib dimuat lebih dulu: orang.js (PPOrang) dan adegan.js (PPAdegan).
 * Pakai: KartuMateri.mulai({ data, wadah, judul, subjudul, hub, navigasi, saatSelesai })
 */
(function(global){
'use strict';
const MARKUP="<svg class=\"bg\" viewBox=\"0 0 1600 900\" preserveAspectRatio=\"xMidYMid slice\" aria-hidden=\"true\">\n <defs><linearGradient id=\"lang\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"var(--sky1)\"/><stop offset=\"1\" stop-color=\"var(--sky2)\"/></linearGradient></defs>\n <rect width=\"1600\" height=\"900\" fill=\"url(#lang)\"/>\n <g class=\"awan\" fill=\"var(--cloud)\" opacity=\".85\"><ellipse cx=\"200\" cy=\"130\" rx=\"90\" ry=\"28\"/><ellipse cx=\"260\" cy=\"115\" rx=\"60\" ry=\"30\"/><ellipse cx=\"150\" cy=\"120\" rx=\"50\" ry=\"22\"/></g>\n <g class=\"awan b\" fill=\"var(--cloud)\" opacity=\".7\"><ellipse cx=\"500\" cy=\"230\" rx=\"110\" ry=\"30\"/><ellipse cx=\"570\" cy=\"212\" rx=\"70\" ry=\"32\"/></g>\n <path d=\"M0 560 Q200 430 420 520 T820 500 T1220 520 T1600 470 V900 H0Z\" fill=\"var(--h1)\"/>\n <g transform=\"translate(980 470)\"><rect x=\"0\" y=\"0\" width=\"70\" height=\"48\" fill=\"var(--wall)\"/><path d=\"M-8 2 L35 -34 L78 2Z\" fill=\"var(--roof)\"/><rect x=\"28\" y=\"18\" width=\"14\" height=\"30\" fill=\"var(--trunk)\"/></g>\n <g transform=\"translate(1100 485)\"><rect width=\"56\" height=\"40\" fill=\"var(--wall)\"/><path d=\"M-6 2 L28 -28 L62 2Z\" fill=\"var(--roof)\"/></g>\n <g transform=\"translate(340 500)\"><rect width=\"60\" height=\"42\" fill=\"var(--wall)\"/><path d=\"M-7 2 L30 -30 L67 2Z\" fill=\"var(--roof)\"/></g>\n <path d=\"M0 640 Q260 540 540 620 T1100 600 T1600 590 V900 H0Z\" fill=\"var(--h2)\"/>\n <path d=\"M0 760 Q300 690 640 750 T1300 730 T1600 740 V900 H0Z\" fill=\"var(--h3)\"/>\n <g><rect x=\"90\" y=\"600\" width=\"18\" height=\"90\" fill=\"var(--trunk)\"/><circle cx=\"99\" cy=\"580\" r=\"62\" fill=\"var(--tree)\"/><circle cx=\"62\" cy=\"615\" r=\"42\" fill=\"var(--tree2)\"/><circle cx=\"138\" cy=\"612\" r=\"46\" fill=\"var(--tree2)\"/></g>\n <g><rect x=\"1470\" y=\"590\" width=\"20\" height=\"100\" fill=\"var(--trunk)\"/><circle cx=\"1480\" cy=\"565\" r=\"70\" fill=\"var(--tree)\"/><circle cx=\"1435\" cy=\"605\" r=\"46\" fill=\"var(--tree2)\"/><circle cx=\"1530\" cy=\"605\" r=\"48\" fill=\"var(--tree2)\"/></g>\n <g><rect x=\"1300\" y=\"640\" width=\"12\" height=\"60\" fill=\"var(--trunk)\"/><circle cx=\"1306\" cy=\"625\" r=\"40\" fill=\"var(--tree)\"/></g>\n <g><rect x=\"250\" y=\"650\" width=\"12\" height=\"60\" fill=\"var(--trunk)\"/><circle cx=\"256\" cy=\"635\" r=\"38\" fill=\"var(--tree2)\"/></g>\n</svg>\n\n<div id=\"app\">\n <div class=\"atas\"><h1><span id=\"kmJudul\">Kartu Materi</span> <small id=\"kmSub\"></small></h1><div class=\"stat\" aria-live=\"polite\"><span>Dibuka <b id=\"nBuka\">0</b>/<b id=\"nTot\">0</b></span><span>\u2b50 <b id=\"nBintang\">0</b></span></div></div>\n <div class=\"tengah\">\n  <section class=\"panel\" aria-labelledby=\"hBab\"><h2 id=\"hBab\">Pilih bab</h2><div class=\"babs\" id=\"babs\"></div><div class=\"prog\" title=\"Kemajuan\"><b id=\"prog\"></b></div></section>\n  <div class=\"panggung\" id=\"panggung\"></div>\n  <section class=\"panel\" aria-labelledby=\"hTk\"><h2 id=\"hTk\">Tokoh</h2><div class=\"tokoh\" id=\"tokoh\"></div></section>\n </div>\n <div class=\"bawah\">\n  <div class=\"hub\" id=\"hub\"></div>\n  <div class=\"petunjuk\" id=\"petunjuk\">Ketuk kartu untuk membalik</div>\n  <div class=\"nav\"><button class=\"btn abu\" id=\"prev\" type=\"button\">\u25c0</button><button class=\"btn\" id=\"next\" type=\"button\">Berikutnya \u279c</button></div>\n </div>\n</div>\n<div class=\"toast\" id=\"toast\" role=\"status\"></div>\n<div class=\"putar\"><div><b>\ud83d\udcf1</b>Putar layar ke mode landscape ya</div></div>";
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),1800)}
const KartuMateri={
  navigasi:function(kode,nama){toast('Menuju fitur: '+nama)},
  mulai:function(opts){
    opts=opts||{};
    const DATA=opts.data;if(!Array.isArray(DATA)||!DATA.length)throw new Error('KartuMateri.mulai: opts.data kosong');
    const HUB=opts.hub||[['beranda','🏠','Beranda'],['buku','📖','Buku'],['game','🎮','Game'],['kuis','❓','Kuis']];
    const GRUPDEF=opts.grup||[['g1','A','Apa itu hobi'],['g2','A','Hobi seni'],['g3','A','Hobi bergerak'],['g4','A','Hobi di rumah'],['g5','B','Ciri fisik'],['g6','C','Simbol agama'],['g7','C','Cara beribadah'],['g8','C','Saling menghormati']];
    if(opts.navigasi)KartuMateri.navigasi=opts.navigasi;
    const wadah=typeof opts.wadah==='string'?document.querySelector(opts.wadah):(opts.wadah||document.body);
    const root=document.createElement('div');root.id='kmRoot';root.innerHTML=MARKUP;wadah.appendChild(root);
    document.getElementById('kmJudul').textContent=opts.judul||'Kartu Materi';
    document.getElementById('kmSub').textContent=opts.subjudul||'';
    KartuMateri.tutup=function(){root.remove();delete global.__kartu};
(function(){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const $=id=>document.getElementById(id);
 const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
 const lum=hex=>{const n=parseInt(hex.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
 const kal=s=>s.split(/(?<=[.!?])\s+/).filter(Boolean);
 const EMO='"Noto Color Emoji","Apple Color Emoji","Segoe UI Emoji",sans-serif';
 const GRUP=GRUPDEF;
 $('nTot').textContent=DATA.length;
 let grupAktif=null,idx=0,balik=false;const buka=new Set();let bintang=0;const benar=new Set();
 const st=$('panggung');
 HUB.forEach(([k,ic,nm])=>{const b=el('button',null,'<b>'+ic+'</b>'+nm);b.type='button';b.onclick=()=>KartuMateri.navigasi(k,nm);$('hub').appendChild(b)});
 const gBtns=[];
 GRUP.forEach(([id,bab,nama])=>{const n=DATA.filter(d=>d.grup===id).length;const x=el('button','bab','<i>'+bab+'</i><span>'+nama+'<em>'+n+' kartu</em></span>');x.type='button';x.onclick=()=>pilihGrup(id);$('babs').appendChild(x);gBtns.push(x)});
 const tkBtns={};
 DATA.forEach((d,i)=>{const b=el('button','tk','<canvas width="120" height="120"></canvas><span class="nm">'+d.nama+'</span><span class="cek">✓</span>');b.type='button';b.style.setProperty('--c',d.warna);b.setAttribute('aria-label','Kartu '+d.nama);b.onclick=()=>tampil(i);tkBtns[i]=b;$('tokoh').appendChild(b)});
 function avatar(g,w,d,t){g.clearRect(0,0,w,w);g.save();g.beginPath();g.arc(w/2,w/2,w/2,0,7);g.clip();
  if(d.ikon){g.font=(w*.52)+'px '+EMO;g.textAlign='center';g.textBaseline='middle';g.fillText(d.ikon,w/2,w*.52)}
  else PPOrang.draw(g,w/2,w*1.5,w/86*1.45,PPOrang.CHARS[d.id].o,0,{jalan:false,arah:'bawah'});g.restore()}
 function gambarAvatar(i){const cv=tkBtns[i].querySelector('canvas'),r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.max(40,Math.round(r.width*dpr));if(cv.width!==w){cv.width=w;cv.height=w}avatar(cv.getContext('2d'),w,DATA[i])}
 function segarkanGrid(){requestAnimationFrame(()=>DATA.forEach((q,k)=>{if(!tkBtns[k].hidden)gambarAvatar(k)}))}
 function setGrup(g){grupAktif=g;gBtns.forEach((x,i)=>x.setAttribute('aria-pressed',GRUP[i][0]===g));DATA.forEach((q,k)=>{tkBtns[k].hidden=q.grup!==g});$('hTk').textContent=GRUP.find(x=>x[0]===g)[2];segarkanGrid()}
 function pilihGrup(g){setGrup(g);tampil(DATA.findIndex(d=>d.grup===g))}
 let K=null,cvF,cvM;
 function tampil(i){
  idx=i;balik=false;const d=DATA[i];if(d.grup!==grupAktif)setGrup(d.grup);
  Object.keys(tkBtns).forEach(k=>tkBtns[k].setAttribute('aria-pressed',+k===i));
  st.innerHTML='';const on=lum(d.warna)>.33?'#2a2233':'#fff';
  K=el('div','kartu'+(reduce?'':' masuk'));K.style.setProperty('--c',d.warna);K.style.setProperty('--on',on);
  const dalam=el('div','dalam');K.appendChild(dalam);
  const muka=el('div','muka');const dp=el('button','depan');dp.type='button';dp.setAttribute('aria-label','Balik kartu '+d.nama+': '+d.topik);
  cvF=document.createElement('canvas');dp.appendChild(cvF);
  dp.insertAdjacentHTML('beforeend','<span class="pill">'+d.nama+'</span><span class="babtag">'+d.bab.replace(/^[A-C]\.\s*/,'')+'</span><div class="ribbon"><h3>'+d.topik+'</h3><span>Ketuk untuk membalik ↻</span></div>');
  muka.appendChild(dp);dalam.appendChild(muka);
  const bl=el('div','muka belakang');
  const head=el('div','head','<canvas width="96" height="96"></canvas><div><small>'+d.bab+'</small><h3>'+d.topik+'</h3></div>');cvM=head.querySelector('canvas');avatar(cvM.getContext('2d'),96,d);
  const bk=el('button','btn abu','↩ Balik');bk.type='button';head.appendChild(bk);
  const body=el('div','badan');const k1=el('div','kol','<h4>INGAT YA!</h4>');const ul=el('ul');kal(d.ringkas).forEach(s=>ul.appendChild(el('li',null,s)));k1.appendChild(ul);body.appendChild(k1);
  if(d.kuis){const k2=el('div','kol q','<h4>COBA JAWAB</h4><p>'+d.kuis.q+'</p>');const um=el('div','umpan');um.setAttribute('aria-live','polite');let sdh=benar.has(d.id);
   const ord=d.kuis.opsi.map((o,j)=>[o,j]);const seed=[...d.id].reduce((a,c)=>a+c.charCodeAt(0),0);ord.sort((a,b)=>((a[1]*7+seed)%5)-((b[1]*7+seed)%5));
   ord.forEach(([o,j])=>{const b=el('button','opsi',o);b.type='button';b.onclick=()=>{if(sdh)return;if(j===d.kuis.benar){sdh=true;benar.add(d.id);b.classList.add('ok');um.className='umpan ok';um.textContent='Benar! '+(d.kuis.jelas||'');bintang++;$('nBintang').textContent=bintang;[...k2.querySelectorAll('.opsi')].forEach(x=>x.disabled=true)}else{b.classList.add('salah');b.disabled=true;um.className='umpan salah';um.textContent='Belum tepat, coba lagi ya.'}};k2.appendChild(b)});k2.appendChild(um);body.appendChild(k2)}
  bl.append(head,body);dalam.appendChild(bl);st.appendChild(K);
  const set=f=>{balik=f;K.classList.toggle('balik',f);bl.inert=!f;muka.inert=f;bl.setAttribute('aria-hidden',!f);muka.setAttribute('aria-hidden',f);$('petunjuk').textContent=f?'Baca penjelasannya, lalu jawab soalnya':'Ketuk kartu untuk membalik';if(f){buka.add(d.id);tkBtns[i].classList.add('sudah');$('nBuka').textContent=buka.size;$('prog').style.width=buka.size/DATA.length*100+'%'}};
  set(false);dp.onclick=()=>set(true);bk.onclick=()=>set(false);K.set=set;
 }
 const urut=()=>DATA.map((d,i)=>i);
 $('next').onclick=()=>{tampil((idx+1)%DATA.length)};
 $('prev').onclick=()=>{tampil((idx-1+DATA.length)%DATA.length)};
 addEventListener('keydown',e=>{if(!root.isConnected)return;if(e.key==='ArrowRight')$('next').click();else if(e.key==='ArrowLeft')$('prev').click();else if(e.key==='Escape'&&balik)K.set(false)});
 addEventListener('resize',segarkanGrid);
 const t0=performance.now();
 function frame(now){if(!root.isConnected)return;const t=(now-t0)/1000;
  if(K&&cvF&&!balik){const r=cvF.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1),w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);if(w&&(cvF.width!==w||cvF.height!==h)){cvF.width=w;cvF.height=h}
   const g=cvF.getContext('2d'),W=cvF.width,H=cvF.height;g.clearRect(0,0,W,H);const d=DATA[idx];
   if(d.scene&&window.PPAdegan){PPAdegan.draw(g,d.scene,t,W,H,dpr,reduce)}
   else{const cx=W/2,gy=H*.84,s=Math.min(H*.66/86,W*.4/50);
    g.fillStyle='rgba(0,0,0,.22)';g.beginPath();g.ellipse(cx,gy+2*dpr,s*26,s*6.5,0,0,7);g.fill();
    for(let i=0;i<6;i++){const a=t*.5+i*1.05,x=cx+Math.cos(a)*W*.4,y=H*.4+Math.sin(a*1.3)*H*.22;g.fillStyle='rgba(255,255,255,'+(.25+.2*Math.sin(t*2+i))+')';g.beginPath();g.arc(x,y,(3+i%2)*dpr,0,7);g.fill()}
    const bic=(t%7)<2.4;PPOrang.draw(g,cx,gy,s,PPOrang.CHARS[d.id].o,reduce?0:t,{jalan:!reduce,arah:'bawah',bicara:bic&&!reduce?(.35+.35*Math.abs(Math.sin(t*9))):0})}}
  requestAnimationFrame(frame)}
 pilihGrup(GRUP[0][0]);requestAnimationFrame(frame);
 window.__kartu={tampil:i=>tampil(i),n:DATA.length,flip:()=>K.set(true)};
})();
  }
};
global.KartuMateri=KartuMateri;
})(window);
