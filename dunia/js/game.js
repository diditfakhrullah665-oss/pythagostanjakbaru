(()=>{
'use strict';
const $=s=>document.querySelector(s);
const TS=16,KEY='zapin_dunia_v1';
const IMG={};
let SAVE={};try{SAVE=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
SAVE.done=SAVE.done||{};SAVE.ans=SAVE.ans||{};SAVE.stars=SAVE.stars||0;
const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(SAVE))}catch(e){}try{if(window.parent!==window)parent.postMessage({src:'dunia',type:'progress',selesai:Object.keys(SAVE.done||{}).length,total:NPCS.length},location.origin==='null'?'*':location.origin)}catch(e){}};
const IDENT={got:false,guru:false,res:null};
window.addEventListener('message',e=>{const d=e.data;if(d&&d.src==='pp'&&d.type==='key'&&(location.origin==='null'||e.origin===location.origin)){window.dispatchEvent(new KeyboardEvent(d.down?'keydown':'keyup',{key:String(d.key||'')}));return}if(!d||d.src!=='pp'||d.type!=='identity')return;if(location.origin!=='null'&&e.origin!==location.origin)return;
 try{if(d.nama)SAVE.name=String(d.nama).slice(0,14);if(d.char&&CHARS.some(c=>c[0]===d.char))SAVE.char=d.char;if(d.key){IDENT.key=String(d.key);if(window.__setKey)__setKey(IDENT.key)}IDENT.guru=!!d.guru;IDENT.got=true;if(IDENT.res)IDENT.res()}catch(x){}});
function toHost(m){try{if(window.parent!==window){m.src='dunia';parent.postMessage(m,location.origin==='null'?'*':location.origin);return true}}catch(e){}return false}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fmt=s=>String(s).replace(/\{nama\}/g,SAVE.name||'Teman');
const md=s=>esc(fmt(s)).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const div=(c,h)=>{const e=document.createElement('div');if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const btn=(c,h)=>{const e=document.createElement('button');e.className=c;e.innerHTML=h;return e};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(arr,seed){const r=mulberry(seed),a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function loadAssets(){return Promise.all(ASSETS.map(k=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=(typeof ASSETDATA!=='undefined'&&ASSETDATA[k])||('assets/'+k+'.png');IMG[k]=i}))) }

/* ---------- audio ---------- */
let AC=null;
function beep(f,d,type,v,t0){if(SAVE.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(t0||0);o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
function sfx(k){if(k==='click')beep(640,.06);else if(k==='blip')beep(900+Math.random()*200,.03,'square',.025);else if(k==='ding'){beep(660,.12,'triangle',.08);beep(880,.12,'triangle',.08,.1);beep(1320,.25,'triangle',.08,.2)}else if(k==='buzz')beep(150,.2,'sawtooth',.05);else if(k==='unlock'){[440,550,660,880].forEach((f,i)=>beep(f,.15,'triangle',.08,i*.1))}else if(k==='flip')beep(300,.08,'triangle',.04)}

/* ---------- state ---------- */
const cv=$('#c'),ctx=cv.getContext('2d');
let S=3,VW=0,VH=0,dpr=1,camX=0,camY=0,T=0,mode='title';
const refokus=()=>{try{const ae=document.activeElement;if(ae&&ae!==document.body&&ae.blur)ae.blur();window.focus();try{parent.postMessage({src:'desa',type:'refocus'},'*')}catch(e){}}catch(e){}};
const setMode=m=>{mode=m;document.body.dataset.mode=m;if(m==='kj'||m==='mp'||m==='ts'||m==='as'||m==='tv'){try{toHost({type:'jejak',k:'akses',id:m})}catch(e){}}if(m==='play'){refokus();setTimeout(refokus,120);setTimeout(refokus,500)}};
const player={x:17*TS,y:30*TS-6,dir:'up',anim:0,moving:false};
let colliders=[],objs=[],npcs=[];const gates=[],ponds=[],fx=[];
let ground,g,SC=null,WW=34,WH=32;const SCN={};
const keys={};let joy={x:0,y:0};
let nearIbd=null,IBDS=[],IBD_NOW=null;
let near=null,nearTrophy=false,nearDoor=null,nearExit=false,talkNpc=null,talking=false,track=null,zone='pendahuluan';
const TROPHY={x:17*TS,y:20*TS+6},BASE=11*TS,HW=96,TVP={x:25*TS+8,y:21*TS};let nearTV=false,nearMP=false,nearKJ=false,nearTS=false,nearAS=false;const MPP={x:12*TS+8,y:21*TS},KJP={x:31*TS,y:25*TS+4},TSP={x:26*TS+8,y:34*TS+8},ASP={x:7*TS+8,y:34*TS+8};
const DESA={nama:'Desa DI SAPA',warna:'#7a5bd6'};
const houseOf=id=>RUMAH.find(h=>h.ids.includes(id));
const doorX=h=>h.tx*TS+48;
const subs=f=>NPCS.filter(n=>n.fase===f&&!n.head);
const doneCount=f=>subs(f).filter(n=>SAVE.done[n.id]).length;
const PPO=(()=>{try{return window.parent!==window?window.parent.PPOrang:null}catch(e){return null}})();
const PPX=(()=>{try{return window.parent!==window?window.parent.PPOX:null}catch(e){return null}})();
let PL_OPTS=null;
function setKey(k){if(!PPX||!PPO)return;k=String(k||'');if(!PPX.is(k))k=IDENT.guru?'oxg_gbatik_L':'ox_sd_L';PL_OPTS=PPX.opts(k);SAVE.key=k}
window.__setKey=setKey;
function lookOpts(id){if(!PPX||!PPO)return null;const [d,gd]=LOOK[id]||['sd','L'];
 for(const gg of [gd,gd==='L'?'P':'L'])for(const pre of ['ox_','oxg_']){const k=pre+d+'_'+gg;if(PPX.reg.info[k])return PPX.opts(k)}return null}
const AMBK=['sd_L','sunda_P','jawa_L','islam_P','batak_P','sdjilbab_P'];

/* ---------- dunia ---------- */
function tile(k,x,y){g.drawImage(IMG[k],x*TS,y*TS)}
const PATH=new Uint8Array(40*80);
function pathRect(x0,y0,x1,y1){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){tile('t_jalan',x,y);if(x>=0&&x<WW&&y>=0&&y<WH)PATH[y*40+x]=1}}
function addCol(x,y,w,h,extra){const c=Object.assign({x,y,w,h,on:true},extra||{});colliders.push(c);return c}
function addTree(px,py){g.fillStyle='rgba(18,50,20,.24)';g.beginPath();g.ellipse(px+16,py+34,14,5.5,0,0,7);g.fill();const ph=Math.abs((px*7+py*13)|0)%8,sw=IMG.sw_pohon;objs.push({y:py+38,draw:sw&&sw.width>=320?(c=>{const f=(Math.floor(T/190)+ph)%8;c.drawImage(sw,f*40,0,40,44,px-4,py-4,40,44)}):(c=>c.drawImage(IMG.t_pohon,px,py))});addCol(px+11,py+30,10,7)}
function addBuilding(k,tx,base){const im=IMG[k],w=im.width,h=im.height,x=tx*TS,y=base*TS-h;g.fillStyle='rgba(18,50,20,.22)';g.beginPath();g.ellipse(x+w/2+3,y+h-1,w/2,5,0,0,7);g.fill();objs.push({y:base*TS,draw:c=>c.drawImage(im,x,y)});addCol(x+2,y+h-16,w-4,14)}
function newScene(id,w,h,indoor){const s={id,WW:w,WH:h,indoor,colliders:[],objs:[],npcs:[]};s.ground=document.createElement('canvas');s.ground.width=w*TS;s.ground.height=h*TS;SCN[id]=s;return s}
function useScene(s){SC=s;WW=s.WW;WH=s.WH;ground=s.ground;g=ground.getContext('2d');g.imageSmoothingEnabled=false;colliders=s.colliders;objs=s.objs;npcs=s.npcs;if(cv.width)resize()}
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};

/* rumah (sprite piksel buatan kode) */
function houseSprite(h){
 const W=HW,H=96,cn=mkc(W,H),x=cn.getContext('2d'),F=FASE[h.fase],col=F.warna,dk=F.gelap;
 rect(x,66,0,12,16,'#8a5a3c');rect(x,66,0,12,3,'#5b3a26');rect(x,64,0,16,2,'#5b3a26');
 for(let r=0;r<36;r++){const ins=Math.round((36-r)*.5);rect(x,ins,10+r,W-ins*2,1,(r%7===6)?dk:(r%7<2?col:col))}
 for(let r=0;r<36;r+=7){const ins=Math.round((36-r)*.5);for(let k=ins+4;k<W-ins-4;k+=9){rect(x,k,10+r+1,1,5,dk)}}
 rect(x,0,44,W,3,dk);rect(x,0,47,W,2,'rgba(0,0,0,.25)');
 rect(x,5,49,W-10,H-49,'#fbeccb');rect(x,5,49,W-10,2,'#e6cf9e');
 rect(x,5,49,3,H-49,'#9a6b45');rect(x,W-8,49,3,H-49,'#9a6b45');rect(x,5,H-5,W-10,5,'#8a8a92');rect(x,5,H-5,W-10,1,'#b4b4bc');
 /* papan nama */
 rect(x,16,52,64,13,'#5b3a26');rect(x,17,53,62,11,'#a9783f');rect(x,18,54,60,9,'#c99655');
 x.font='bold 7px Trebuchet MS,Verdana,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#3a2410';x.fillText(h.pendek.toUpperCase(),W/2,59.5);
 /* jendela */
 [[11,68],[67,68]].forEach(([wx,wy])=>{rect(x,wx-2,wy-2,22,22,'#7a4e2c');rect(x,wx,wy,18,18,'#8fd4f2');rect(x,wx,wy,18,6,'#b9e8fb');rect(x,wx+8,wy,2,18,'#7a4e2c');rect(x,wy>0?wx:0,wy+8,18,2,'#7a4e2c');rect(x,wx+2,wy+2,4,4,'rgba(255,255,255,.7)');rect(x,wx-3,wy+19,24,3,'#7a4e2c');rect(x,wx-1,wy+22,20,2,col)});
 /* pintu */
 rect(x,36,62,24,H-62-5,'#5b3a26');rect(x,38,64,20,H-64-5,'#8a5a30');rect(x,38,64,20,3,'#a8743e');rect(x,47,64,2,H-64-5,'#5b3a26');rect(x,41,70,5,10,'#6e4624');rect(x,50,70,5,10,'#6e4624');rect(x,41,83,5,8,'#6e4624');rect(x,50,83,5,8,'#6e4624');rect(x,44,80,2,2,'#ffd23f');rect(x,50,80,2,2,'#ffd23f');
 rect(x,35,H-8,26,3,'#c8c8d0');rect(x,32,H-5,32,1,'#6a6a72');
 /* bunga di bawah jendela */
 [[14,H-9],[22,H-9],[70,H-9],[78,H-9]].forEach(([fx_,fy],i)=>{rect(x,fx_,fy,3,3,['#ff6fa0','#ffd23f','#ff6fa0','#fff'][i]);rect(x,fx_+1,fy+3,1,3,'#2f8a2f')});
 return cn}
function drawHouse(c,h){c.drawImage(h.sprite,h.tx*TS,BASE-96);
 const wx=doorX(h);for(let i=0;i<3;i++){const a=((T/1500+i/3)%1);c.fillStyle='rgba(255,255,255,'+(.6*(1-a))+')';c.beginPath();c.arc(h.tx*TS+72+Math.sin(T/400+i)*3,BASE-98-a*20,2+a*3,0,7);c.fill()}
 /* pintu terbuka bercahaya + panah "MASUK" supaya jelas rumah bisa dimasuki */
 const dx0=h.tx*TS+38,pul=.55+.45*Math.sin(T/380+h.tx);
 c.save();c.fillStyle='rgba(255,226,120,'+(.78+.2*pul)+')';c.fillRect(dx0,BASE-32,20,32);
 const gr=c.createLinearGradient(0,BASE-32,0,BASE);gr.addColorStop(0,'rgba(255,255,255,.65)');gr.addColorStop(1,'rgba(255,190,60,.25)');c.fillStyle=gr;c.fillRect(dx0+2,BASE-30,16,30);
 c.fillStyle='rgba(90,50,20,.85)';c.fillRect(dx0,BASE-32,3,32);c.fillRect(dx0+17,BASE-32,3,32);c.fillRect(dx0,BASE-34,20,3);
 c.globalAlpha=.35*pul+.15;c.fillStyle='#ffe27a';c.beginPath();c.moveTo(dx0,BASE);c.lineTo(dx0+20,BASE);c.lineTo(dx0+34,BASE+22);c.lineTo(dx0-14,BASE+22);c.closePath();c.fill();
 c.globalAlpha=.25*pul;c.beginPath();c.ellipse(wx,BASE-16,26,30,0,0,7);c.fill();c.restore();
 const bob=Math.sin(T/230+h.tx)*2.5,col=FASE[h.fase].warna;
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText('MASUK',wx,BASE+20);c.fillStyle='#ffe27a';c.fillText('MASUK',wx,BASE+20);
 c.fillStyle=col;c.strokeStyle='#2a1c2e';c.lineWidth=1.4;c.beginPath();c.moveTo(wx,BASE+3+bob);c.lineTo(wx-5,BASE+10+bob);c.lineTo(wx+5,BASE+10+bob);c.closePath();c.stroke();c.fill();c.restore();
 if(nearDoor===h){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(wx-12,BASE-36,24,36)}}

/* gedung ibadah yang bisa dimasuki */
function addIbd(b){const sp=IbadahBgn.sprite(b.id),base=29*TS,k=b.sc||1;b.sp=sp;b.base=base;b.w=sp.w*k;b.h=sp.h*k;b.doorW=sp.doorW*k;b.dx=b.x+sp.door*k;
 g.fillStyle='rgba(18,50,20,.26)';g.beginPath();g.ellipse(b.x+b.w/2+3,base-1,b.w/2+2,5,0,0,7);g.fill();
 objs.push({y:base,draw:c=>drawIbd(c,b)});addCol(b.x+3,base-Math.round(48*k)-4,b.w-6,Math.round(48*k))}
function drawIbd(c,b){const sp=Object.assign({},b.sp,{w:b.w,h:b.h,doorW:b.doorW}),x=b.x,y=b.base-b.h,wx=b.dx;
 c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(b.sp.cv,x,y,b.w,b.h);c.restore();
 const pul=.55+.45*Math.sin(T/380+x);
 /* cahaya pintu */
 c.save();c.globalAlpha=.3*pul+.12;c.fillStyle='#ffe27a';c.beginPath();c.moveTo(wx-sp.doorW/2,b.base-6);c.lineTo(wx+sp.doorW/2,b.base-6);c.lineTo(wx+sp.doorW/2+12,b.base+22);c.lineTo(wx-sp.doorW/2-12,b.base+22);c.closePath();c.fill();c.restore();
 /* papan nama melayang */
 const bob=Math.sin(T/260+x)*1.6;
 c.save();c.font='bold 7px Trebuchet MS,sans-serif';c.textAlign='center';c.lineWidth=2.6;c.strokeStyle='#2a1c2e';const tt=b.ikon+' '+b.nama;c.strokeText(tt,x+sp.w/2,y-4+bob);c.fillStyle='#fff6c9';c.fillText(tt,x+sp.w/2,y-4+bob);c.restore();
 /* panah MASUK */
 const ab=Math.sin(T/230+x)*2.5;
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText('MASUK',wx,b.base+21);c.fillStyle='#ffe27a';c.fillText('MASUK',wx,b.base+21);
 c.fillStyle=b.warna;c.strokeStyle='#2a1c2e';c.lineWidth=1.4;c.beginPath();c.moveTo(wx,b.base+3+ab);c.lineTo(wx-5,b.base+10+ab);c.lineTo(wx+5,b.base+10+ab);c.closePath();c.stroke();c.fill();c.restore();
 if(nearIbd===b){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(wx-sp.doorW/2-2,b.base-34,sp.doorW+4,34)}}
function openIbd(b){
 if(mode!=='play')return;setMode('ibd');player.moving=false;joy={x:0,y:0};
 try{window.GuruTutorial&&GuruTutorial.tutup()}catch(e){}
 try{sfx('unlock')}catch(e){}
 try{toHost({type:'jejak',k:'akses',id:'ibd',bid:b.id,nama:b.nama})}catch(e){}
 IBD_NOW=b;const w=$('#ibd'),f=$('#ibdF'),L=$('#ibdL');
 $('#ibdLi').textContent=b.ikon;$('#ibdLt').textContent='Memasuki '+b.nama+'…';L.classList.remove('hidden');w.classList.remove('hidden');
 f.onload=()=>{setTimeout(()=>L.classList.add('hidden'),700)};
 setTimeout(()=>L.classList.add('hidden'),4500);
 f.src=b.src+'?auto=1&t='+Date.now();
 try{SAVE.ibadah=SAVE.ibadah||{};SAVE.ibadah[b.id]=1;persist()}catch(e){}}
function closeIbd(){
 const w=$('#ibd'),f=$('#ibdF'),b=IBD_NOW;if(!b&&w.classList.contains('hidden'))return;
 try{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}catch(e){}
 w.classList.add('hidden');$('#ibdL').classList.add('hidden');f.onload=null;{const nf=f.cloneNode(false);nf.removeAttribute('src');f.replaceWith(nf)}IBD_NOW=null;
 if(mode==='ibd'){setMode('play');if(b){player.x=b.dx;player.y=b.base+16;player.dir='down'}try{toast('Kamu keluar dari '+(b?b.nama:'gedung'))}catch(e){}}}
$('#ibdX').onclick=closeIbd;
addEventListener('message',e=>{const f=document.getElementById('ibdF'),m=e.data;if(!f||!f.contentWindow||e.source!==f.contentWindow||!m||typeof m!=='object')return;
 if(m.type==='ibadah-keluar'||m.type==='masjid-keluar')closeIbd();
 else if(m.type==='ibadah-selesai'||m.type==='masjid-selesai'){try{toast('🌟 Ibadah selesai. Kamu belajar saling menghormati tempat ibadah teman.')}catch(e){}}});

function buildOutdoor(){
 const s=newScene('luar',34,60,false);useScene(s);
 
 const r=mulberry(11);
 for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const q=r();tile(q<.43?'t_rumput_1':q<.86?'t_rumput_2':'t_rumput_3',x,y)}
 pathRect(1,12,32,13);pathRect(16,14,17,31);pathRect(11,17,22,22);
 RUMAH.forEach(h=>{h.sprite=houseSprite(h);pathRect(h.tx+2,11,h.tx+3,11)});
 /* plaza: lingkaran bunga & panggung piala */
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(TROPHY.x,TROPHY.y-4,34,14,0,0,7);g.fill();g.strokeStyle='rgba(120,90,50,.5)';g.lineWidth=2;g.beginPath();g.ellipse(TROPHY.x,TROPHY.y-4,34,14,0,0,7);g.stroke();
 [[3,17,6,19],[1,17,4,19]].length;[[2,16,6,19],[27,16,31,19]].forEach(p=>{ponds.push(p);addCol(p[0]*TS,p[1]*TS,(p[2]-p[0]+1)*TS,(p[3]-p[1]+1)*TS)});drawPonds(0);
 RUMAH.forEach(h=>{objs.push({y:BASE,draw:c=>drawHouse(c,h)});addCol(h.tx*TS+2,BASE-62,HW-4,56)});
 objs.push({y:TVP.y,draw:drawTV});addCol(TVP.x-20,TVP.y-12,40,12);
 objs.push({y:MPP.y,draw:drawMP});addCol(MPP.x-22,MPP.y-10,44,10);
 objs.push({y:KJP.y,draw:drawKJ});addCol(KJP.x-18,KJP.y-10,36,10);
 objs.push({y:TSP.y,draw:drawTS});addCol(TSP.x-20,TSP.y-10,40,10);
 objs.push({y:ASP.y,draw:drawAS});addCol(ASP.x-20,ASP.y-10,40,10);
 [['bgn_vihara',7.4]].forEach(([k,tx])=>addBuilding(k,tx,29));
 /* masjid, gereja, klenteng: gedung besar yang bisa dimasuki (fitur ibadah) */
 IBDS=Object.values(IbadahBgn.data);IBDS.forEach(addIbd);
 /* papan "Tempat Ibadah" */
 [[524,'Tempat Ibadah']].forEach(([px])=>{const py=29*TS+4;objs.push({y:py+8,draw:c=>{rect(c,px-1,py,2,8,'#5b3a26');rect(c,px-24,py-8,48,9,'#a9783f');rect(c,px-24,py-8,48,1,'#5b3a26');rect(c,px-24,py,48,1,'#5b3a26');c.font='bold 5px sans-serif';c.textAlign='center';c.fillStyle='#3a2410';c.fillText('Tempat Ibadah',px,py-2)}})});
 /* pohon */
 for(let x=-1;x<WW;x+=2)addTree(x*TS-4,-6);
 for(let y=4;y<WH-1;y+=3){addTree(-10,y*TS);addTree(WW*TS-22,y*TS)}
 const rr=mulberry(5);let placed=0,tries=0;
 while(placed<34&&tries++<900){
  const tx=2+Math.floor(rr()*30),ty=3+Math.floor(rr()*24);
  if(ty>=5&&ty<=14)continue;                      // baris rumah & jalan
  if(tx>=10&&tx<=23&&ty>=14&&ty<=24)continue;      // plaza
  if(tx>=15&&tx<=18)continue;                      // jalan tengah
  if(ty>=25)continue;                              // tempat ibadah
  if(ty>=22&&(tx<=14||tx>=19))continue;            // atap gedung ibadah
  if(tx>=22&&tx<=29&&ty>=18&&ty<=25)continue;      // televisi
  if(tx>=26&&tx<=33&&ty>=21&&ty<=25)continue;      // kartu jawab gambar
  if(ponds.some(p=>tx>=p[0]-2&&tx<=p[2]+1&&ty>=p[1]-3&&ty<=p[3]+1))continue;
  addTree(tx*TS-8,ty*TS);placed++}
 for(let i=0;i<70;i++){const tx=1+Math.floor(rr()*32),ty=4+Math.floor(rr()*26);if(PATH[ty*40+tx])continue;if(ty>=5&&ty<=11)continue;if(ponds.some(p=>tx>=p[0]-1&&tx<=p[2]+1&&ty>=p[1]-1&&ty<=p[3]+1))continue;if(colliders.some(c=>tx*TS+8>c.x&&tx*TS+8<c.x+c.w&&ty*TS+8>c.y&&ty*TS+8<c.y+c.h))continue;g.drawImage(IMG.t_semak,tx*TS,ty*TS)}
 /* piala di plaza */
 objs.push({y:TROPHY.y,draw:c=>{c.drawImage(IMG.hobi_piala,0,0,32,32,TROPHY.x-32,TROPHY.y-62,64,64)}});addCol(TROPHY.x-10,TROPHY.y-6,20,8);
 /* warga desa yang berjalan-jalan */
 [[6,12.7],[27,13],[13,19.5],[21,20.5],[17,26],[8,22.5],[5.5,45.5],[14,49.5],[20,43.4],[22.5,54.5]].forEach(([tx,ty],i)=>{const o=makeActor('amb'+i,tx*TS,ty*TS,AMBK[i%AMBK.length]);o.R=[48,10];o.amb=true;npcs.push(o);objs.push({get y(){return o.py},draw:c=>drawNpc(c,o)})});
 /* hewan peliharaan desa: kucing dan kelinci (sedikit) */
 SC.fauna=[];
 [['cat','#e8943a',9,15.4],['cat','#8d8d96',24,15.8],['rab','#f4f0ea',5,21],['rab','#b98a5a',27,22.5],['rab','#f4f0ea',21,12.2],['rab','#f4f0ea',6,55],['cat','#d9a066',20,49.5],['rab','#b98a5a',3,58]].forEach(([k,col,tx,ty],i)=>{
  const o={px:tx*TS,py:ty*TS,hx:tx*TS,hy:ty*TS,dir:i%2?'left':'right',moving:false,wt:Math.random()*3,tx:null,ty:null,R:k==='cat'?[40,14]:[34,16],amb:true,sp:k==='cat'?14:22,kind:k,col,ph:Math.random()*6};
  SC.fauna.push(o);objs.push({get y(){return o.py},draw:c=>drawAnimal(c,o)})});
 DesaExt.build({g,TS,objs,addCol,addTree,ponds,PATH,WW,WH,pathRect,colliders,mulberry,drawPonds,SC:s,T:()=>T});
 npcs.forEach(o=>o.dist=null);
 SCN.luar=s;initFish();
}
function drawAnimal(c,o){
 const x=Math.round(o.px),y=Math.round(o.py),fl=o.dir==='left'?-1:1,mv=o.moving,ph=T/110+o.ph;
 c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.ellipse(x,y,5,2,0,0,7);c.fill();
 c.save();c.translate(x,y);c.scale(fl,1);c.lineJoin='round';
 if(o.kind==='cat'){
  const bob=mv?Math.sin(ph*1.6)*.6:0,tail=Math.sin(T/260+o.ph)*2.5;
  c.strokeStyle=o.col;c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(-5,-5+bob);c.quadraticCurveTo(-9,-8+tail,-8,-11+tail);c.stroke();
  c.fillStyle=o.col;c.beginPath();c.ellipse(0,-4.5+bob,6,3.3,0,0,7);c.fill();
  c.fillStyle='#2a1c2e';const lg=mv?Math.sin(ph*1.6)*1.4:0;c.fillRect(-4+lg,-2,1.6,2.2);c.fillRect(2-lg,-2,1.6,2.2);c.fillRect(-1-lg,-2,1.5,2.2);c.fillRect(4+lg,-2,1.5,2.2);
  c.fillStyle=o.col;c.beginPath();c.arc(5.5,-7+bob,3,0,7);c.fill();c.beginPath();c.moveTo(3.4,-9);c.lineTo(3.6,-12.2);c.lineTo(5.6,-9.6);c.fill();c.beginPath();c.moveTo(5.8,-9.6);c.lineTo(7.8,-12.2);c.lineTo(8.3,-8.8);c.fill();
  c.fillStyle='#2a1c2e';c.fillRect(6,-7.8+bob,1,1.4);c.fillRect(7.8,-7.8+bob,1,1.4);c.fillStyle='#ff8fa8';c.fillRect(8.4,-6+bob,1,.9);
 }else{
  const hop=mv?Math.abs(Math.sin(ph))*3.2:0,idle=!mv&&Math.sin(T/700+o.ph)>.8?1:0;
  c.translate(0,-hop);
  c.fillStyle=o.col;c.beginPath();c.ellipse(0,-4,4.6,3.4,0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(-4.6,-4.4,1.7,0,7);c.fill();
  c.fillStyle=o.col;c.beginPath();c.arc(4,-6.5,2.7,0,7);c.fill();
  c.beginPath();c.ellipse(3.2,-11.4-idle,1,3.4,-.15,0,7);c.fill();c.beginPath();c.ellipse(5.4,-11.2,1,3.2,.2,0,7);c.fill();
  c.fillStyle='#ffb3c4';c.beginPath();c.ellipse(3.2,-11.4-idle,.45,2.4,-.15,0,7);c.fill();
  c.fillStyle='#2a1c2e';c.fillRect(4.9,-7.2,1,1.1);c.fillStyle='#ff8fa8';c.fillRect(6.4,-6,.9,.8);
 }
 c.restore()}

/* ---------- kolam: ikan melompat + percikan ---------- */
const fish=[],ring=[],drop=[];
function initFish(){fish.length=0;ponds.forEach((p,i)=>{for(let k=0;k<2;k++)fish.push({p,st:0,wt:1+Math.random()*5+k*2,col:['#ff9a3c','#ffd23f','#e8e8f0','#ff6f6f'][(i*2+k)%4],t:0})})}
function splash(x,y,n){ring.push({x,y,r:1,life:1});for(let i=0;i<(n||6);i++){const a=-Math.PI/2+(Math.random()-.5)*1.6,v=22+Math.random()*26;drop.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1})}}
function updFish(dt){
 fish.forEach(f=>{
  if(f.st===0){f.wt-=dt;if(f.wt<=0){const p=f.p,x0=(p[0]+1.5)*TS+Math.random()*((p[2]-p[0]-2)*TS),y0=(p[1]+1.5)*TS+Math.random()*((p[3]-p[1]-2)*TS);f.x0=x0;f.y0=y0;f.dx=(Math.random()<.5?-1:1)*(14+Math.random()*10);f.dur=.8;f.t=0;f.st=1;splash(x0,y0,6)}}
  else{f.t+=dt;const u=Math.min(1,f.t/f.dur);f.x=f.x0+f.dx*u;f.h=Math.sin(u*Math.PI)*17;f.ang=Math.atan2(-Math.cos(u*Math.PI)*17*Math.PI/f.dur,f.dx/f.dur);if(u>=1){f.st=0;f.wt=2.5+Math.random()*6;splash(f.x,f.y0,7)}}});
 for(let i=ring.length-1;i>=0;i--){const r=ring[i];r.r+=dt*14;r.life-=dt*1.4;if(r.life<=0)ring.splice(i,1)}
 for(let i=drop.length-1;i>=0;i--){const d=drop[i];d.vy+=95*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.life-=dt*1.5;if(d.life<=0)drop.splice(i,1)}
 if(WX.a.hujan>.3&&ponds.length&&Math.random()<dt*14){const p=ponds[Math.floor(Math.random()*ponds.length)];ring.push({x:(p[0]+.5)*TS+Math.random()*(p[2]-p[0]+.5)*TS,y:(p[1]+.5)*TS+Math.random()*(p[3]-p[1]+.5)*TS,r:.5,life:.7,small:1})}}
function drawPondFx(c){
 c.save();
 ring.forEach(r=>{c.globalAlpha=Math.max(0,r.life)*.8;c.strokeStyle='#fff';c.lineWidth=r.small?.7:1;c.beginPath();c.ellipse(r.x,r.y,r.r*(r.small?.6:1),r.r*.45*(r.small?.6:1),0,0,7);c.stroke()});
 fish.forEach(f=>{if(f.st!==1)return;const y=f.y0-f.h;c.globalAlpha=.25;c.fillStyle='#0a2a4a';c.beginPath();c.ellipse(f.x,f.y0+1,4,1.6,0,0,7);c.fill();c.globalAlpha=1;
  c.save();c.translate(f.x,y);c.rotate(f.dx<0?f.ang+Math.PI:f.ang);if(f.dx<0)c.scale(1,-1);
  c.fillStyle=f.col;c.beginPath();c.ellipse(0,0,5,2.6,0,0,7);c.fill();c.beginPath();c.moveTo(-4,0);c.lineTo(-8,-3);c.lineTo(-8,3);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(.5,1,3.2,1,0,0,7);c.fill();c.fillStyle='#2a1c2e';c.fillRect(2.6,-1,1,1);c.restore()});
 drop.forEach(d=>{c.globalAlpha=Math.max(0,d.life);c.fillStyle='#e6f6ff';c.fillRect(d.x-.7,d.y-.7,1.6,1.6)});
 c.restore()}

/* ---------- cuaca: panas -> hujan -> malam ---------- */
const WXL=[['panas',46,'☀️ Siang yang panas dan cerah'],['hujan',34,'🌧️ Hujan turun'],['malam',40,'🌙 Malam tiba, lampu rumah menyala']];
const WX={i:0,t:0,a:{panas:1,hujan:0,malam:0}};
const RAIN=[];for(let i=0;i<140;i++)RAIN.push({x:Math.random(),y:Math.random(),v:.9+Math.random()*.7,l:.02+Math.random()*.02});
const FLY=[];for(let i=0;i<26;i++)FLY.push({x:Math.random(),y:.2+Math.random()*.75,p:Math.random()*6,s:.3+Math.random()*.7});
function setWx(i,silent){WX.i=i%WXL.length;WX.t=0;const el=$('#wxChip');if(el)el.textContent=WXL[WX.i][2].split(' ')[0]+' '+({panas:'Panas',hujan:'Hujan',malam:'Malam'})[WXL[WX.i][0]];if(!silent&&SC&&!SC.indoor&&mode==='play')toast(WXL[WX.i][2])}
function updWx(dt){WX.t+=dt;if(WX.t>WXL[WX.i][1])setWx(WX.i+1);WXL.forEach((w,i)=>{const k=w[0],tg=i===WX.i?1:0;WX.a[k]+=Math.sign(tg-WX.a[k])*Math.min(Math.abs(tg-WX.a[k]),dt/2.5)});
 RAIN.forEach(r=>{r.y+=r.v*dt*1.3;r.x-=r.v*dt*.18;if(r.y>1){r.y=-.05;r.x=Math.random()*1.2}if(r.x<-.05)r.x=1.05})}
function drawWx(c,W,H){
 const a=WX.a;
 if(a.panas>.01){c.fillStyle='rgba(255,210,90,'+(.10*a.panas)+')';c.fillRect(0,0,W,H);const g=c.createRadialGradient(W*.88,-H*.05,0,W*.88,-H*.05,W*.7);g.addColorStop(0,'rgba(255,245,170,'+(.28*a.panas)+')');g.addColorStop(1,'rgba(255,245,170,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 if(a.hujan>.01){c.fillStyle='rgba(38,52,82,'+(.34*a.hujan)+')';c.fillRect(0,0,W,H);c.strokeStyle='rgba(205,228,255,'+(.55*a.hujan)+')';c.lineWidth=Math.max(1,W/900);c.beginPath();RAIN.forEach(r=>{const x=r.x*W,y=r.y*H,L=r.l*H;c.moveTo(x,y);c.lineTo(x-L*.18,y+L)});c.stroke()}
 if(a.malam>.01){c.fillStyle='rgba(8,14,52,'+(.52*a.malam)+')';c.fillRect(0,0,W,H);
  c.fillStyle='rgba(255,240,150,'+(.9*a.malam)+')';FLY.forEach(f=>{const x=(f.x+Math.sin(T/1700*f.s+f.p)*.03)*W,y=(f.y+Math.cos(T/1300*f.s+f.p)*.03)*H,tw=.5+.5*Math.sin(T/260+f.p);c.globalAlpha=tw*a.malam;c.beginPath();c.arc(x,y,Math.max(1.5,W/500),0,7);c.fill()});c.globalAlpha=1}}
function drawNightLights(c){ /* cahaya lampu di dunia (koordinat dunia), hanya malam/hujan */
 const k=Math.max(WX.a.malam,WX.a.hujan*.35);if(k<.02)return;
 c.save();c.globalCompositeOperation='lighter';
 const spot=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col.replace('A',(.55*k).toFixed(2)));g.addColorStop(1,col.replace('A','0'));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
 RUMAH.forEach(h=>{spot(doorX(h),BASE-16,46,'rgba(255,210,100,A)');spot(h.tx*TS+20,BASE-18,24,'rgba(255,220,130,A)');spot(h.tx*TS+76,BASE-18,24,'rgba(255,220,130,A)')});
 (SC.lamps||[]).forEach(l=>spot(l[0],l[1],l[2],'rgba(255,222,140,A)'));spot(TROPHY.x,TROPHY.y-30,60,'rgba(255,230,120,A)');spot(TVP.x,TVP.y-18,52,'rgba(140,200,255,A)');
 c.restore()}

/* ---------- televisi desa ---------- */
function drawTV(c){
 const x=TVP.x,y=TVP.y;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y,22,5,0,0,7);c.fill();
 rect(c,x-18,y-12,36,12,'#8a5a30');rect(c,x-18,y-12,36,2,'#b57a42');rect(c,x-16,y-10,32,1,'rgba(0,0,0,.25)');rect(c,x-15,y,4,3,'#5b3a26');rect(c,x+11,y,4,3,'#5b3a26');
 rect(c,x-4,y-12,8,1,'#ffd23f');
 rect(c,x-20,y-40,40,28,'#2a2230');rect(c,x-19,y-39,38,26,'#4a3f58');
 const sx=x-17,sy=y-37,sw=34,sh=22;rect(c,sx,sy,sw,sh,'#101820');
 const on=nearTV||(Math.floor(T/3000)%2===0);
 if(on){const cols=['#f4f4f4','#ffd23f','#3fd0d0','#4fd04f','#d04fd0','#e04040','#4060e0'];const bw=sw/7;cols.forEach((cl,i)=>rect(c,sx+i*bw,sy,bw+.3,sh*.72,cl));rect(c,sx,sy+sh*.72,sw,sh*.28,'#202838');
  c.fillStyle='rgba(255,255,255,.12)';for(let k=0;k<sh;k+=2)c.fillRect(sx,sy+k,sw,1);const ky=(T/40)%sh;c.fillStyle='rgba(255,255,255,.18)';c.fillRect(sx,sy+ky,sw,2)}
 else{c.fillStyle='#222c3a';c.fillRect(sx,sy,sw,sh);for(let i=0;i<40;i++){c.fillStyle='rgba(255,255,255,'+(Math.random()*.35)+')';c.fillRect(sx+Math.random()*sw,sy+Math.random()*sh,1.5,1)}}
 /* segitiga putar */
 c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.arc(x,sy+sh/2,6,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(x-2,sy+sh/2-3.5);c.lineTo(x+3.5,sy+sh/2);c.lineTo(x-2,sy+sh/2+3.5);c.closePath();c.fill();
 rect(c,sx,sy,sw,5,'rgba(255,255,255,.14)');
 c.strokeStyle='#2a2230';c.lineWidth=1.2;c.beginPath();c.moveTo(x-3,y-40);c.lineTo(x-9,y-50);c.moveTo(x+3,y-40);c.lineTo(x+9,y-50);c.stroke();
 const bob=Math.sin(T/230)*2;
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText(TV_JUDUL,x,y-56+bob);c.fillStyle='#bfe6ff';c.fillText(TV_JUDUL,x,y-56+bob);
 c.font='bold 5px sans-serif';c.strokeText('Dekati untuk menonton',x,y-49+bob);c.fillStyle='#fff';c.fillText('Dekati untuk menonton',x,y-49+bob);c.restore();
 if(nearTV){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(x-22,y-42,44,46)}}
/* ---------- meja Monopoli Sahabat ---------- */
function drawMP(c){
 const x=MPP.x,y=MPP.y,t=T/1000;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,26,6,0,0,7);c.fill();
 /* meja + papan */
 rect(c,x-20,y-14,40,3,'#5b3a26');rect(c,x-18,y-11,3,11,'#5b3a26');rect(c,x+15,y-11,3,11,'#5b3a26');
 rect(c,x-19,y-24,38,11,'#f2a900');rect(c,x-18,y-23,36,9,'#1d4f95');
 const cl=['#F2994A','#B56BD6','#2D9CDB','#2FA95B'];
 for(let i=0;i<9;i++){rect(c,x-18+i*4,y-23,4,2,cl[i%4]);rect(c,x-18+i*4,y-16,4,2,cl[(i+2)%4])}
 rect(c,x-13,y-20,26,4,'#ffe58a');rect(c,x-11,y-19,4,2,'#F0525A');rect(c,x-5,y-19,4,2,'#2FA95B');rect(c,x+2,y-19,4,2,'#2D9CDB');
 /* dadu melompat */
 const ph=(t*1.2)%2,hop=ph<.5?Math.abs(Math.sin(ph*Math.PI*2))*5:0,dx=x+4,dy=y-26-hop;
 rect(c,dx,dy,6,6,'#fff');rect(c,dx,dy,6,1,'#dde7f2');
 const f=1+(Math.floor(t*1.2/2*3)%6);const pips=[[3,3],[1,1,5,5],[1,1,3,3,5,5],[1,1,5,1,1,5,5,5],[1,1,5,1,3,3,1,5,5,5],[1,1,1,3,1,5,5,1,5,3,5,5]][f-1];
 c.fillStyle='#0E2F5A';for(let i=0;i<pips.length;i+=2)c.fillRect(dx+pips[i]-.5,dy+pips[i+1]-.5,1.3,1.3);
 /* dua anak duduk berhadapan */
 [[-17,'#F0525A','#2B1B14'],[17,'#3A8DDE','#1F1F26']].forEach(([ox,sh,hr],k)=>{
  const bx=x+ox,b=Math.sin(t*3+k*2)*1;
  rect(c,bx-4,y-12,8,3,'#35405A');                       /* kaki */
  rect(c,bx-4,y-20+b,8,9,sh);                            /* badan */
  rect(c,bx-4.5,y-29+b,9,9,k?'#c98f5b':'#f3c9a5');       /* kepala */
  rect(c,bx-5,y-30+b,10,4,hr);rect(c,bx-5,y-27+b,2,3,hr);
  rect(c,bx+(k?-3:1),y-25+b,1.5,1.5,'#2B1B14');          /* mata */
  /* lengan ke papan, bergerak saat giliran */
  const go=(Math.floor(t/1.4)%2)===k;const ay=go?y-18+Math.sin(t*9)*1.5:y-17;
  rect(c,bx+(k?-9:4),ay,5,2,sh);rect(c,bx+(k?-10:9),ay,2,2,k?'#c98f5b':'#f3c9a5');
  /* gelembung bintang saat giliran */
  if(go&&Math.sin(t*3)>0){c.font='bold 6px sans-serif';c.textAlign='center';c.fillStyle='#ffd23f';c.fillText('★',bx,y-36-((t*8)%4))}
 });
 const bob=Math.sin(T/230)*2;
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText('Monopoli Sahabat',x,y-46+bob);c.fillStyle='#ffe58a';c.fillText('Monopoli Sahabat',x,y-46+bob);
 c.font='bold 5px sans-serif';c.strokeText('Dekati untuk bermain',x,y-39+bob);c.fillStyle='#fff';c.fillText('Dekati untuk bermain',x,y-39+bob);c.restore();
 if(nearMP){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(x-26,y-34,52,36)}}
function drawKJ(c){
 const x=KJP.x,y=KJP.y,t=T/1000;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,24,6,0,0,7);c.fill();
 /* meja kartu */
 rect(c,x-22,y-12,44,3,'#5b3a26');rect(c,x-20,y-9,3,9,'#5b3a26');rect(c,x+17,y-9,3,9,'#5b3a26');
 const cc=['#F0525A','#F2A900','#2FA95B','#2D9CDB','#B56BD6'];
 for(let i=0;i<5;i++){c.save();c.translate(x-14+i*5,y-13);c.rotate((i-2)*.18);rect(c,-3,-9,7,10,'#fff');rect(c,-2,-8,5,8,cc[i]);rect(c,-1,-6,3,3,'rgba(255,255,255,.7)');c.restore()}
 /* tablet berkamera di kiri */
 rect(c,x-23,y-34,13,19,'#2a2230');rect(c,x-22,y-33,11,15,'#101820');rect(c,x-17,y-15,2,4,'#5b3a26');
 const ok=Math.floor(t/1.4)%2===0;
 rect(c,x-21,y-32,9,12,ok?'#d9f5df':'#bfe6ff');
 c.fillStyle=ok?'#2FA95B':'#3b8fe0';c.beginPath();c.arc(x-16.5,y-26,3,0,7);c.fill();
 if(ok){c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.moveTo(x-18,y-26);c.lineTo(x-16.7,y-24.6);c.lineTo(x-14.5,y-27.6);c.stroke()}
 else{c.fillStyle='rgba(255,255,255,.8)';c.fillRect(x-20,y-32+((t*14)%10),7,1)}
 rect(c,x-17,y-34,1.5,1.5,'#4fd0ff');
 /* anak mengangkat kartu */
 const bx=x+10,b=Math.sin(t*3)*1,sh='#2FA95B',up=Math.sin(t*2.2)*1.5;
 rect(c,bx-4,y-12,8,3,'#35405A');rect(c,bx-4,y-21+b,8,9,sh);
 rect(c,bx-4.5,y-30+b,9,9,'#f0c29b');rect(c,bx-5,y-31+b,10,4,'#2B1B14');rect(c,bx-5,y-28+b,2,3,'#2B1B14');
 rect(c,bx-3,y-26+b,1.5,1.5,'#2B1B14');
 rect(c,bx-9,y-27+up,6,2,sh);rect(c,bx-12,y-28+up,3,3,'#f0c29b');
 const k=cc[Math.floor(t/1.4)%5];
 c.save();c.translate(bx-14,y-36+up);c.rotate(-.15);rect(c,-5,-7,10,13,'#fff');rect(c,-4,-6,8,11,k);rect(c,-2,-4,4,4,'rgba(255,255,255,.75)');c.restore();
 if(ok&&Math.sin(t*4)>0){c.font='bold 6px sans-serif';c.textAlign='center';c.fillStyle='#ffd23f';c.fillText('★',x-16,y-38-((t*8)%3))}
 const bob=Math.sin(T/230)*2;
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText('Kartu Jawab Gambar',x,y-53+bob);c.fillStyle='#ffd0d6';c.fillText('Kartu Jawab Gambar',x,y-53+bob);
 c.font='bold 5px sans-serif';c.strokeText('Dekati untuk bermain',x,y-46+bob);c.fillStyle='#fff';c.fillText('Dekati untuk bermain',x,y-46+bob);c.restore();
 if(nearKJ){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(x-26,y-40,52,44)}}
function openKJ(){
 if(mode!=='play')return;const w=$('#kj'),f=$('#kjF');setMode('kj');player.moving=false;
 try{window.GuruTutorial&&GuruTutorial.tutup()}catch(e){}
 const nm=(SAVE&&SAVE.name)?SAVE.name:'';
 f.src='../kartu-jawab/index.html'+(nm?'?nama='+encodeURIComponent(nm):'');w.classList.remove('hidden');
}
function stBoard(c,x,y,t1,t2,col,bob){
 c.save();c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.4;c.strokeStyle='#2a1c2e';c.strokeText(t1,x,y-53+bob);c.fillStyle=col;c.fillText(t1,x,y-53+bob);
 c.font='bold 5px sans-serif';c.strokeText(t2,x,y-46+bob);c.fillStyle='#fff';c.fillText(t2,x,y-46+bob);c.restore()}
function drawTS(c){
 const x=TSP.x,y=TSP.y,t=T/1000,bob=Math.sin(T/230)*2;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,24,6,0,0,7);c.fill();
 /* bilik tebak-tebakan: atap bergaris dan papan tanya */
 rect(c,x-21,y-10,3,10,'#5b3a26');rect(c,x+18,y-10,3,10,'#5b3a26');rect(c,x-22,y-12,44,3,'#7a4f26');
 rect(c,x-22,y-34,44,6,'#7B4FD0');for(let i=0;i<6;i++)rect(c,x-22+i*8,y-34,4,6,'#F4C84A');rect(c,x-22,y-28,44,1,'#4b2f86');
 rect(c,x-19,y-27,38,15,'#E9E0FF');rect(c,x-19,y-27,38,1,'#4b2f86');
 /* tanda tanya besar yang berdenyut */
 const pu=1+Math.sin(t*3)*.08;c.save();c.translate(x-8,y-19);c.scale(pu,pu);c.font='bold 16px sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=2.5;c.strokeStyle='#4b2f86';c.strokeText('?',0,0);c.fillStyle='#FFD23F';c.fillText('?',0,0);c.restore();
 /* siluet teman yang harus ditebak */
 c.fillStyle='#8b78c8';c.beginPath();c.arc(x+9,y-22,4,0,7);c.fill();rect(c,x+4,y-18,10,6,'#8b78c8');
 /* anak berpikir di samping bilik */
 const bx=x+27,b=Math.sin(t*2.4)*.8;
 rect(c,bx-4,y-11,8,3,'#35405A');rect(c,bx-4,y-20+b,8,9,'#E0525E');
 rect(c,bx-4.5,y-29+b,9,9,'#f0c29b');rect(c,bx-5,y-30+b,10,4,'#2B1B14');rect(c,bx-3,y-25+b,1.5,1.5,'#2B1B14');rect(c,bx+1,y-25+b,1.5,1.5,'#2B1B14');
 rect(c,bx-8,y-19+b,5,2,'#E0525E');rect(c,bx-9,y-23+b,3,3,'#f0c29b');
 if(Math.sin(t*2)>-.2){c.font='bold 7px sans-serif';c.textAlign='center';c.lineWidth=2;c.strokeStyle='#4b2f86';c.strokeText('?',bx+8,y-34+b);c.fillStyle='#fff';c.fillText('?',bx+8,y-34+b)}
 stBoard(c,x,y,'Tebak Siapa Aku','Dekati untuk bermain','#e6d6ff',bob);
 if(nearTS){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(x-26,y-40,60,44)}}
function drawAS(c){
 const x=ASP.x,y=ASP.y,t=T/1000,bob=Math.sin(T/230+1)*2;
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(x,y+2,24,6,0,0,7);c.fill();
 /* meja ujian dan lembar soal */
 rect(c,x-22,y-12,44,3,'#5b3a26');rect(c,x-20,y-9,3,9,'#5b3a26');rect(c,x+17,y-9,3,9,'#5b3a26');
 rect(c,x-15,y-18,16,6,'#fff');rect(c,x-15,y-18,16,1,'#c9d3df');for(let i=0;i<3;i++)rect(c,x-13,y-16+i*2,11,1,'#7a8fa8');
 rect(c,x+3,y-17,3,5,'#F2A900');rect(c,x+3,y-18,3,1,'#E0525E');
 /* papan tulis kecil bertuliskan A B C */
 rect(c,x-12,y-42,26,20,'#5b3a26');rect(c,x-11,y-41,24,18,'#1f6b4a');
 c.font='bold 6px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText('A  B  C',x+1,y-30);
 const ck=Math.floor(t/1.2)%3;rect(c,x-8+ck*8,y-28,5,1,'#FFD23F');
 /* jam dinding berdetak */
 c.fillStyle='#fff';c.beginPath();c.arc(x+20,y-36,5,0,7);c.fill();c.strokeStyle='#5b3a26';c.lineWidth=1;c.stroke();
 c.strokeStyle='#2a1c2e';c.lineWidth=.9;c.beginPath();c.moveTo(x+20,y-36);c.lineTo(x+20+Math.cos(t*2)*3.4,y-36+Math.sin(t*2)*3.4);c.stroke();c.beginPath();c.moveTo(x+20,y-36);c.lineTo(x+20,y-39);c.stroke();
 /* anak menulis */
 const bx=x-27,b=Math.sin(t*5)*.6;
 rect(c,bx-4,y-11,8,3,'#35405A');rect(c,bx-4,y-20,8,9,'#2D9CDB');
 rect(c,bx-4.5,y-29,9,9,'#f0c29b');rect(c,bx-5,y-30,10,4,'#2B1B14');rect(c,bx-3,y-25,1.5,1.5,'#2B1B14');rect(c,bx+1,y-25,1.5,1.5,'#2B1B14');
 rect(c,bx+4,y-17+b,6,2,'#2D9CDB');rect(c,bx+9,y-17+b,2,2,'#f0c29b');
 stBoard(c,x,y,'Asesmen Sumatif','Dekati untuk mengerjakan','#bff0ff',bob);
 if(nearAS){c.strokeStyle='#ffd23f';c.lineWidth=1.2;c.strokeRect(x-34,y-46,62,50)}}
function openFrame(id,src,hint){
 if(mode!=='play')return;const w=$('#'+id),f=$('#'+id+'F');setMode(id);player.moving=false;
 try{window.GuruTutorial&&GuruTutorial.tutup()}catch(e){}
 f.src=src;w.classList.remove('hidden');
 const nm=(SAVE&&SAVE.name)?SAVE.name:'';let guru=false;try{guru=!!(parent.PP&&parent.PP.isTeacher&&parent.PP.isTeacher())}catch(e){}
 f.onload=()=>{try{f.contentWindow.postMessage({type:'kj-siswa',nama:nm,peran:guru?'guru':'siswa'},'*')}catch(e){}};
}
function closeFrame(id){const w=$('#'+id),f=$('#'+id+'F');w.classList.add('hidden');f.onload=null;f.src='about:blank';f.removeAttribute('src');if(mode===id)setMode('play')}
function openTS(){const nm=(SAVE&&SAVE.name)?SAVE.name:'';openFrame('ts','../tebak-siapa-aku/index.html'+(nm?'?nama='+encodeURIComponent(nm):''))}
function openAS(){const nm=(SAVE&&SAVE.name)?SAVE.name:'';openFrame('as','../asesmen-sumatif/index.html'+(nm?'?nama='+encodeURIComponent(nm):''))}
$('#tsX').onclick=()=>closeFrame('ts');$('#asX').onclick=()=>closeFrame('as');
/* nilai dari game di dalam Desa diteruskan ke aplikasi induk agar masuk Rekap Nilai */
(function(){
 const Q='pp_hasil_q',W={kjF:'kj',tsF:'tb',asF:'asm',mpF:'ms'};
 function teruskan(j,d){
  let ok=false;try{if(window.parent!==window&&parent.PPHasil)ok=parent.PPHasil.catat(j,d)}catch(e){}
  if(!ok){try{const q=JSON.parse(localStorage.getItem(Q)||'[]');q.push({j,d});localStorage.setItem(Q,JSON.stringify(q.slice(-50)))}catch(e){}}
  try{toast('✅ Nilaimu tersimpan di Rekap Nilai')}catch(e){}
  try{let h=null;
   if(j==='kj')h={soal:d.jumlah,dijawab:(d.jumlah||0)-(d.kosong||0),benar:d.benar,skor:d.nilai,sel:1};
   else if(j==='tb')h={soal:d.jumlah||10,dijawab:d.jumlah||10,benar:d.benar,skor:d.nilai,sel:1};
   else if(j==='asm')h={paket:d.paket,skor:d.nilai,sel:1};
   else if(j==='ms')h={soal:d.soal,dijawab:d.soal,benar:d.benar,skor:d.nilai,sel:1};
   if(h)toHost({type:'jejak',k:'hasil',id:j,d:h})}catch(e){}
 }
 addEventListener('message',e=>{
  const m=e.data;if(!m||typeof m!=='object')return;
  for(const id in W){const f=document.getElementById(id);if(f&&f.contentWindow&&e.source===f.contentWindow){
   const j=W[id];
   if(m.type==='pp-progres'){try{toHost({type:'jejak',k:'hasil',id:j,d:m.d||{}})}catch(e){}return}
   if(j==='kj'&&m.tipe==='kartu-jawab-selesai'&&m.hasil)teruskan('kj',m.hasil);
   else if(j==='tb'&&m.type==='tsa-nilai')teruskan('tb',m);
   else if(j==='asm'&&m.type==='asesmen-nilai')teruskan('asm',m);
   else if(j==='ms'&&m.type==='ms-selesai')teruskan('ms',m);
   return}}
 });
})();
/* Catatan penilaian: dibacakan setelah video guru selesai (bukan saat dilewati atau ditutup) */
(function(){
 const BARIS=[
  'Catatan penilaian untuk guru dan juri.',
  'Pertama, nilai soal uraian di Asesmen Sumatif diberikan guru di dalam Asesmen itu sendiri, lewat menu Rekap Nilai. PIN guru ada di tombol Panduan PIN pada menu Asesmen.',
  'Nilai uraian itu tersimpan di perangkat tempat penilaian dilakukan. Karena itu, di Rekap Kelas siswa tetap tampil dengan status menunggu dinilai guru, dan nilainya masih sementara.',
  'Kedua, siswa harus sudah mendaftar atau masuk ke aplikasi, supaya nilai Kartu Jawab, Tebak Siapa Aku, Asesmen, dan Monopoli terkirim ke Rekap Nilai guru.',
  'Selamat belajar dan bermain!'];
 let box=null,gen=0;
 const TTS='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
 function henti(){gen++;try{TTS&&speechSynthesis.cancel()}catch(e){}}
 function tutupBox(){henti();if(box){box.remove();box=null}}
 function baca(){
  if(!TTS)return;henti();const g=gen,ps=box?[...box.querySelectorAll('p')]:[];
  const v=(speechSynthesis.getVoices()||[]).find(x=>/^id/i.test(x.lang));
  let mulaiOk=false;
  BARIS.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=.95;if(v)u.voice=v;
   u.onstart=()=>{if(g!==gen)return;mulaiOk=true;ps.forEach((x,k)=>x.classList.toggle('on',k===i));const b=box&&box.querySelector('.pn-play');if(b)b.hidden=true};
   u.onend=()=>{if(g===gen&&i===BARIS.length-1){ps.forEach(x=>x.classList.remove('on'));const b=box&&box.querySelector('.pn-play');if(b){b.hidden=false;b.textContent='🔊 Putar lagi'}}};
   speechSynthesis.speak(u)});
  /* bila peramban menahan suara otomatis, tampilkan tombol putar */
  setTimeout(()=>{if(g===gen&&!mulaiOk){const b=box&&box.querySelector('.pn-play');if(b){b.hidden=false;b.textContent='🔊 Ketuk untuk mendengarkan'}}},1600);
 }
 function tampil(){
  if(mode!=='play'||box)return;
  box=document.createElement('div');box.id='penilaianBox';box.setAttribute('role','dialog');box.setAttribute('aria-label','Catatan penilaian');
  box.innerHTML='<div class="pn-h"><b>📋 Catatan Penilaian</b><button type="button" class="pn-x" aria-label="Tutup">✕</button></div><div class="pn-t">'+BARIS.map(t=>'<p>'+t+'</p>').join('')+'</div><button type="button" class="pn-play" hidden>🔊 Ketuk untuk mendengarkan</button>';
  document.body.appendChild(box);
  box.querySelector('.pn-x').onclick=tutupBox;box.querySelector('.pn-play').onclick=baca;
  baca();
 }
 document.addEventListener('guru-selesai',e=>{const d=e.detail||{};const oto=window.__guruOtomatis;window.__guruOtomatis=0;if(oto&&(d.alasan==='akhir'||d.alasan==='gagal'))setTimeout(tampil,500);else tutupBox()});
 /* ikut tertutup bila pemain membuka game di Desa */
 setInterval(()=>{if(box&&mode!=='play')tutupBox()},500);
 window.__penilaian={tampil,tutup:tutupBox};
})();
function closeKJ(){const w=$('#kj'),f=$('#kjF');w.classList.add('hidden');f.src='about:blank';f.removeAttribute('src');if(mode==='kj')setMode('play')}
$('#kjX').onclick=closeKJ;
$('#guruBtn').onclick=()=>{if(mode!=='play')return;try{sfx('click')}catch(e){}if(window.GuruTutorial)GuruTutorial.mulai()};
function openMP(){
 if(mode!=='play')return;const w=$('#mp'),f=$('#mpF');setMode('mp');player.moving=false;try{window.GuruTutorial&&GuruTutorial.tutup()}catch(e){}
 f.src='../monopoli/index.html';w.classList.remove('hidden');
}
function closeMP(){const w=$('#mp'),f=$('#mpF');w.classList.add('hidden');f.removeAttribute('src');f.src='about:blank';f.removeAttribute('src');if(mode==='mp')setMode('play')}
$('#mpX').onclick=closeMP;
let tvIdx=0;
function openTV(){
 if(mode!=='play')return;const tv=$('#tv'),v=$('#tvVid'),msg=$('#tvMsg');
 const srcs=(typeof TV_SRC!=='undefined'&&TV_SRC.length)?TV_SRC:[];setMode('tv');player.moving=false;
 tv.classList.remove('hidden');msg.classList.add('hidden');v.classList.remove('hidden');
 const play=()=>{v.src=srcs[tvIdx%srcs.length];v.load();const p=v.play();if(p&&p.catch)p.catch(()=>{})};
 v.onerror=()=>{v.classList.add('hidden');msg.classList.remove('hidden')};
 v.onended=()=>{if(srcs.length>1){tvIdx++;play()}};
 if(!srcs.length)v.onerror();else play();
 try{if(tv.requestFullscreen)tv.requestFullscreen().catch(()=>{})}catch(e){}
 sfx('click')}
function closeTV(){const tv=$('#tv'),v=$('#tvVid');try{v.pause()}catch(e){}v.removeAttribute('src');v.load();tv.classList.add('hidden');try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}if(mode==='tv')setMode('play')}
$('#tvX').onclick=closeTV;
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&mode==='tv')closeTV()});
function makeActor(id,x,y,key){
 let opts=null;if(PPX&&PPO){const k=key.indexOf('_')>0?key.split('_'):null;if(k){const g_=k[1];const kk=(PPX.reg.info['ox_'+k[0]+'_'+g_]?'ox_':'oxg_')+k[0]+'_'+g_;opts=PPX.opts(kk)}}
 return {id,px:x,py:y,hx:x,hy:y,dir:'down',moving:false,off:Math.random()*4,wt:Math.random()*2,tx:null,ty:null,opts,R:[20,9],nama:''}}

/* interior rumah */
function buildHouse(h){
 const W=22,H=15,s=newScene(h.id,W,H,true);s.house=h;useScene(s);s.exit={x:11*TS,y:(H-1)*TS};
 const F=FASE[h.fase],pal={pendahuluan:['#e0c391','#d6b783','#bb9660','#cfe3f7','#8fb2d6'],inti:['#d6b98b','#cdb07f','#b0905f','#d5ecd0','#8fbf8a'],penutup:['#e2bf94','#d8b387','#bd9565','#f6dfc2','#d9a46a']}[h.fase];
 for(let ty=3;ty<H;ty++)for(let tx=0;tx<W;tx++){rect(g,tx*TS,ty*TS,TS,TS,(tx+ty)%2?pal[0]:pal[1]);rect(g,tx*TS,ty*TS+TS-1,TS,1,pal[2]);rect(g,tx*TS+((ty%2)?8:0),ty*TS,1,TS,pal[2]);rect(g,tx*TS+2,ty*TS+2,3,1,'rgba(255,255,255,.18)')}
 /* dinding belakang */
 rect(g,0,0,W*TS,3*TS,pal[3]);rect(g,0,2*TS,W*TS,TS,pal[4]);rect(g,0,2*TS,W*TS,2,'rgba(255,255,255,.5)');rect(g,0,3*TS-3,W*TS,3,'#5b3a26');rect(g,0,0,W*TS,4,'#5b3a26');
 for(let tx=0;tx<W;tx++){rect(g,tx*TS+7,2*TS+3,2,TS-7,'rgba(0,0,0,.08)')}
 [[2,'#8fd4f2'],[17,'#8fd4f2']].forEach(([tx])=>{const wx=tx*TS+4,wy=8;rect(g,wx-3,wy-3,TS*2+2,34,'#7a4e2c');rect(g,wx,wy,TS*2-4,28,'#8fd4f2');rect(g,wx,wy,TS*2-4,9,'#b9e8fb');rect(g,wx+TS-3,wy,2,28,'#7a4e2c');rect(g,wx,wy+13,TS*2-4,2,'#7a4e2c');rect(g,wx+3,wy+3,5,5,'rgba(255,255,255,.7)')});
 /* papan nama rumah + bendera segitiga */
 rect(g,W*TS/2-84,9,168,20,'#5b3a26');rect(g,W*TS/2-82,11,164,16,'#c99655');rect(g,W*TS/2-82,11,164,2,'#e0b36e');
 g.font='bold 9px Trebuchet MS,Verdana,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3a2410';g.fillText(h.nama,W*TS/2,19.5);
 for(let i=0;i<W*2;i++){const x0=i*8;g.fillStyle=i%3===0?F.warna:i%3===1?'#fff4d6':F.gelap;g.beginPath();g.moveTo(x0,4);g.lineTo(x0+8,4);g.lineTo(x0+4,10);g.closePath();g.fill()}
 /* dinding samping & bawah */
 rect(g,0,3*TS,10,(H-3)*TS,pal[4]);rect(g,W*TS-10,3*TS,10,(H-3)*TS,pal[4]);rect(g,9,3*TS,2,(H-3)*TS,'#5b3a26');rect(g,W*TS-11,3*TS,2,(H-3)*TS,'#5b3a26');
 rect(g,0,(H-1)*TS,W*TS,TS,pal[4]);rect(g,0,(H-1)*TS,W*TS,3,'#5b3a26');
 rect(g,10*TS,(H-1)*TS,2*TS,TS,'#6b4a2a');rect(g,10*TS+3,(H-1)*TS+2,2*TS-6,TS-2,'#2a1c2e');
 rect(g,10*TS-2,(H-2)*TS+4,2*TS+4,12,'#b8402f');rect(g,10*TS,(H-2)*TS+6,2*TS,8,'#d85a44');rect(g,10*TS+2,(H-2)*TS+8,2*TS-4,1,'#ffd23f');
 addCol(0,0,W*TS,3*TS+4);addCol(0,0,10,H*TS);addCol(W*TS-10,0,10,H*TS);addCol(0,(H-1)*TS,10*TS,TS);addCol(12*TS,(H-1)*TS,10*TS,TS);
 /* karpet tengah */
 g.save();g.globalAlpha=.32;g.fillStyle=F.warna;g.beginPath();g.roundRect?g.roundRect(3*TS,5*TS,16*TS,8*TS,14):g.rect(3*TS,5*TS,16*TS,8*TS);g.fill();g.restore();
 g.strokeStyle=F.gelap;g.globalAlpha=.55;g.setLineDash([5,4]);g.lineWidth=1.5;g.strokeRect(3*TS+5,5*TS+5,16*TS-10,8*TS-10);g.setLineDash([]);g.globalAlpha=1;
 /* tanaman */
 [[1.4,4.3],[W-2.4,4.3],[1.4,H-3.2],[W-2.4,H-3.2]].forEach(([a,b])=>{const px=a*TS+8,py=b*TS+14;objs.push({y:py,draw:c=>{rect(c,px-6,py-9,12,9,'#b8602f');rect(c,px-7,py-10,14,3,'#d77a3d');c.fillStyle='#2f9a3a';[[-5,-20,5],[0,-24,6],[5,-19,5],[-2,-16,5]].forEach(([dx,dy,r])=>{c.beginPath();c.arc(px+dx,py+dy,r,0,7);c.fill()});c.fillStyle='#46c04f';c.beginPath();c.arc(px-1,py-22,3,0,7);c.fill()}});addCol(px-6,py-8,12,8)});
 /* NPC */
 const list=h.ids.map(id=>NPCS.find(n=>n.id===id)).filter(Boolean),N=list.length,cols=N>4?3:2,rows=Math.ceil(N/cols);
 const xs=cols===3?[4.4,11,17.6]:[7,15],ys=rows===1?[8.5]:[7,11];
 list.forEach((n,i)=>{const row=Math.floor(i/cols),inRow=Math.min(cols,N-row*cols);let cx=xs[i%cols];if(inRow<cols){const sp=cols===3?6.6:8,mid=11;cx=mid+(i%cols-(inRow-1)/2)*sp}
  const px=Math.round(cx*TS),py=Math.round(ys[row]*TS)+6;
  g.fillStyle=F.warna;g.globalAlpha=.45;g.beginPath();g.ellipse(px,py+1,15,6,0,0,7);g.fill();g.globalAlpha=1;g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1;g.beginPath();g.ellipse(px,py+1,15,6,0,0,7);g.stroke();
  const o=Object.assign({},n,{px,py,hx:px,hy:py,dir:'down',moving:false,off:Math.random()*4,wt:Math.random()*2.5,tx:null,ty:null,R:[16,8],opts:lookOpts(n.id)});npcs.push(o);objs.push({get y(){return o.py},draw:c=>drawNpc(c,o)})});
}

function drawPonds(f){ponds.forEach(p=>{for(let y=p[1];y<=p[3];y++)for(let x=p[0];x<=p[2];x++)g.drawImage(IMG.t_air,f*16,0,16,16,x*TS,y*TS,16,16);g.strokeStyle='#244a7a';g.lineWidth=2;g.strokeRect(p[0]*TS+1,p[1]*TS+1,(p[2]-p[0]+1)*TS-2,(p[3]-p[1]+1)*TS-2)})}
let pondF=0;

/* ---------- gambar karakter ---------- */
const ARAH={down:'bawah',up:'atas',left:'kiri',right:'kanan'};
function chibi(c,x,y,o,dir,moving,talk,ph){
 if(!PPO||!o)return false;
 c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(x,y,8,3,0,0,7);c.fill();
 c.save();try{PPO.draw(c,x,y,.42,o,T/1000+ph,{arah:ARAH[dir]||'bawah',jalan:!!moving,bicara:!!talk})}catch(e){c.restore();return false}c.restore();return true}
function drawNpc(c,n){
 const x=Math.round(n.px),y=Math.round(n.py),talk=talkNpc===n&&talking;
 if(!chibi(c,x,y,n.opts,n.dir,n.moving,talk,n.off)){
  if(n.amb||!IMG['npc_'+n.id+'_diam'])return;
  const sheet=IMG['npc_'+n.id+(talk?'_bicara':'_diam')],f=Math.floor(T/260+n.off)%4;c.drawImage(sheet,f*32,0,32,50,x-16,y-47,32,50)}
 if(n.amb)return;
 const close=Math.hypot(player.x-n.px,player.y-n.py)<64;
 if(SC.indoor||close){c.font='bold 6px sans-serif';c.textAlign='center';c.lineWidth=2.2;c.strokeStyle='#2a1c2e';c.fillStyle=close?'#ffe27a':'#fff';c.strokeText(n.nama,x,y+9);c.fillText(n.nama,x,y+9)}
 if(!SAVE.done[n.id]){const m=Math.floor(T/150)%4;c.drawImage(IMG['mark_'+n.fase],m*14,0,14,18,x-7,y-62+Math.sin(T/250+n.off)*1.5,14,18)}
 else c.drawImage(IMG.ui_bintang,x-8,y-58,16,16);
}
function drawPlayer(c){
 const x=Math.round(player.x),y=Math.round(player.y);
 if(chibi(c,x,y,PL_OPTS,player.dir,player.moving,false,0))return;
 const row={down:0,left:1,right:2,up:3}[player.dir],f=player.moving?Math.floor(player.anim)%4:0;
 if(IMG['pc_'+SAVE.char])c.drawImage(IMG['pc_'+SAVE.char],f*32,row*32,32,32,x-16,y-29,32,32);
}
function refreshGates(){}

/* ---------- gerak ---------- */
function blockedAt(x,y){const r={x:x-5,y:y-5,w:10,h:5};for(const c of colliders){if(c.on&&r.x<c.x+c.w&&r.x+r.w>c.x&&r.y<c.y+c.h&&r.y+r.h>c.y)return true}return false}
function blocked(x,y){if(blockedAt(x,y))return true;for(const n of npcs){if(Math.hypot(x-n.px,(y-n.py)*1.5)<9)return true}return false}
function moveAxis(dx,dy){const nx=clamp(player.x+dx,10,WW*TS-10),ny=clamp(player.y+dy,SC.indoor?3*TS+6:3*TS,WH*TS-2);if(!blocked(nx,ny)){player.x=nx;player.y=ny}}
function wander(o,dt){
 if(mode==='dialog'||mode==='tutor'||mode==='book'){o.moving=false;return}
 const dp=Math.hypot(player.x-o.px,(player.y-o.py)*1.2);
 if(!o.amb&&dp<30){o.moving=false;o.tx=null;o.dir=Math.abs(player.x-o.px)>Math.abs(player.y-o.py)?(player.x<o.px?'left':'right'):(player.y<o.py?'up':'down');return}
 if(o.tx==null){o.moving=false;o.wt-=dt;if(o.wt>0)return;o.tx=o.hx+(Math.random()*2-1)*o.R[0];o.ty=o.hy+(Math.random()*2-1)*o.R[1];if(o.amb){o.ty=clamp(o.ty,12*TS+4,13*TS+10)==o.ty?o.ty:o.ty}}
 const dx=o.tx-o.px,dy=o.ty-o.py,d=Math.hypot(dx,dy);
 if(d<1.5){o.tx=null;o.wt=1.2+Math.random()*3.5;o.moving=false;return}
 const sp=o.sp||(o.amb?18:13),nx=o.px+dx/d*sp*dt,ny=o.py+dy/d*sp*dt;
 if(!blockedAt(nx,ny)&&Math.hypot(nx-player.x,(ny-player.y)*1.4)>10){o.px=nx;o.py=ny;o.moving=true;o.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down')}
 else{o.tx=null;o.wt=.4+Math.random();o.moving=false}
}
function update(dt){
 let vx=0,vy=0;
 if(keys.arrowleft||keys.a)vx--;if(keys.arrowright||keys.d)vx++;if(keys.arrowup||keys.w)vy--;if(keys.arrowdown||keys.s)vy++;
 vx+=joy.x;vy+=joy.y;const m=Math.hypot(vx,vy);if(m>1){vx/=m;vy/=m}
 player.moving=m>.2;
 if(player.moving){player.dir=Math.abs(vx)>Math.abs(vy)?(vx<0?'left':'right'):(vy<0?'up':'down');const sp=62;moveAxis(vx*sp*dt,0);moveAxis(0,vy*sp*dt);player.anim+=dt*8}
 else player.anim=0;
 npcs.forEach(o=>wander(o,dt)); if(SC.fauna)SC.fauna.forEach(o=>wander(o,dt));
 if(!SC.indoor)updFish(dt);
 let best=null,bd=30;npcs.forEach(n=>{if(n.amb)return;const d=Math.hypot(player.x-n.px,(player.y-n.py)*1.2);if(d<bd){bd=d;best=n}});
 near=best;nearTrophy=false;nearDoor=null;nearIbd=null;nearExit=false;nearTV=false;nearMP=false;nearKJ=false;nearTS=false;nearAS=false;
 if(!SC.indoor){
  if(!near&&Math.hypot(player.x-TROPHY.x,(player.y-TROPHY.y)*1.2)<32)nearTrophy=true;
  if(!near&&Math.hypot(player.x-TVP.x,(player.y-TVP.y-8)*1.1)<34){nearTV=true;if(!openTV.hint){openTV.hint=1;toast('📺 Televisi ini bisa ditonton! Tekan <b>F</b> atau tombol Bicara')}}
  if(!near&&!nearTV&&Math.hypot(player.x-MPP.x,(player.y-MPP.y-8)*1.1)<34){nearMP=true;if(!openMP.hint){openMP.hint=1;toast('🎲 Ada permainan Monopoli Sahabat! Tekan <b>F</b> atau tombol Bicara')}}
  if(!near&&!nearTV&&!nearMP&&Math.hypot(player.x-KJP.x,(player.y-KJP.y-8)*1.1)<34){nearKJ=true;if(!openKJ.hint){openKJ.hint=1;toast('🃏 Ada Kartu Jawab Gambar! Tekan <b>F</b> atau tombol Bicara')}}
  if(!near&&!nearTV&&!nearMP&&!nearKJ&&Math.hypot(player.x-TSP.x,(player.y-TSP.y-8)*1.1)<34){nearTS=true;if(!openTS.hint){openTS.hint=1;toast('❓ Ada permainan Tebak Siapa Aku! Tekan <b>F</b> atau tombol Bicara')}}
  if(!near&&!nearTV&&!nearMP&&!nearKJ&&!nearTS&&Math.hypot(player.x-ASP.x,(player.y-ASP.y-8)*1.1)<34){nearAS=true;if(!openAS.hint){openAS.hint=1;toast('📝 Ada Asesmen Sumatif! Tekan <b>F</b> atau tombol Bicara')}}
  for(const h of RUMAH){if(Math.abs(player.x-doorX(h))<24&&player.y>BASE-4&&player.y<BASE+24)nearDoor=h}
  if(nearDoor&&player.moving&&player.dir==='up'&&Math.abs(player.x-doorX(nearDoor))<11&&player.y<=BASE+4){enterHouse(nearDoor);return}
  if(!nearDoor)for(const b of IBDS){if(Math.abs(player.x-b.dx)<26&&player.y>b.base-4&&player.y<b.base+26)nearIbd=b}
  if(nearIbd&&player.moving&&player.dir==='up'&&Math.abs(player.x-nearIbd.dx)<12&&player.y<=nearIbd.base+4){openIbd(nearIbd);return}
 }else{
  if(Math.abs(player.x-SC.exit.x-0)<30&&player.y>(WH-1)*TS-22)nearExit=true;
  if(player.y>(WH-1)*TS+6){leaveHouse();return}
 }
 const pr=$('#prompt'),ac=$('#act');
 if(near||nearTrophy||nearDoor||nearIbd||nearExit||nearTV||nearMP||nearKJ||nearTS||nearAS){
  let tx,ty,tt;
  if(near){tx=near.px;ty=near.py-66;tt='Bicara: '+esc(near.nama)}
  else if(nearDoor){tx=doorX(nearDoor);ty=BASE-44;tt='Masuk: '+esc(nearDoor.pendek)}
  else if(nearIbd){tx=nearIbd.dx;ty=nearIbd.base-44;tt='Masuk '+nearIbd.nama}
  else if(nearExit){tx=SC.exit.x;ty=(WH-1)*TS-26;tt='Keluar rumah'}
  else if(nearTV){tx=TVP.x;ty=TVP.y-64;tt='Tonton '+TV_JUDUL}
  else if(nearMP){tx=MPP.x;ty=MPP.y-62;tt='Main Monopoli Sahabat'}
  else if(nearKJ){tx=KJP.x;ty=KJP.y-62;tt='Main Kartu Jawab Gambar'}
  else if(nearTS){tx=TSP.x;ty=TSP.y-62;tt='Main Tebak Siapa Aku'}
  else if(nearAS){tx=ASP.x;ty=ASP.y-62;tt='Kerjakan Asesmen Sumatif'}
  else{tx=TROPHY.x;ty=TROPHY.y-66;tt='Ambil piala'}
  pr.classList.remove('hidden');pr.style.left=((tx-camX)*S/dpr)+'px';pr.style.top=((ty-camY)*S/dpr)+'px';
  pr.innerHTML='<kbd>F</kbd> ▸ '+tt;ac.classList.add('ready');$('#act small').textContent=near?'Bicara':nearTV?'Tonton':nearMP||nearKJ||nearTS?'Main':nearAS?'Kerjakan':nearTrophy?'Piala':nearIbd?'Masuk':nearExit?'Keluar':'Masuk'}
 else{pr.classList.add('hidden');ac.classList.remove('ready');$('#act small').textContent='Bicara'}
}
/* pindah ruang (dengan layar memudar) */
function goScene(fn){if(mode==='trans')return;setMode('trans');player.moving=false;joy={x:0,y:0};const f=$('#fade');f.classList.add('on');
 setTimeout(()=>{try{fn()}catch(e){console.error(e)}near=null;updateHUD();setTimeout(()=>{f.classList.remove('on');setMode('play')},140)},260)}
function enterHouse(h){goScene(()=>{if(SCN[h.id])useScene(SCN[h.id]);else buildHouse(h);player.x=SC.exit.x;player.y=(WH-1)*TS-8;player.dir='up';SAVE.scene=h.id;SAVE.pos=[doorX(h),BASE+14];persist();banner(h.nama,FASE[h.fase].warna);sfx('unlock')})}
function leaveHouse(){const h=SC.house;goScene(()=>{useScene(SCN.luar);player.x=doorX(h);player.y=BASE+14;player.dir='down';SAVE.scene=null;banner(DESA.nama,DESA.warna);sfx('click')})}
function teleportTo(n){const h=houseOf(n.id);if(!h)return;
 const put=()=>{const o=npcs.find(x=>x.id===n.id);if(o){player.x=o.px;player.y=o.py+22}};
 if(SC.indoor&&SC.house===h){put();return}
 goScene(()=>{if(SCN[h.id])useScene(SCN[h.id]);else buildHouse(h);put();SAVE.scene=h.id;banner(h.nama,FASE[h.fase].warna)})}

/* ---------- gambar ---------- */
function resize(){dpr=Math.min(window.devicePixelRatio||1,3);const W=innerWidth,H=innerHeight;cv.width=Math.floor(W*dpr);cv.height=Math.floor(H*dpr);
 /* luar: lebar desa memenuhi layar bila bisa (min 2x, maks 3.6x). Dalam rumah: seluruh ruangan dimuat bila bisa */
 const css=(SC&&SC.indoor)?clamp(Math.min(W/(WW*TS),H/(WH*TS)),2,3.6):clamp(Math.max(W/(WW*TS),H/360),2,3.6);S=css*dpr;VW=cv.width/S;VH=cv.height/S}
function targetNpc(){if(track&&!SAVE.done[track])return NPCS.find(n=>n.id===track)||null;
 for(const f of ['pendahuluan','inti','penutup']){const l=NPCS.filter(n=>n.fase===f&&!SAVE.done[n.id]);if(l.length)return l[0]}return null}
function targetPt(tg){const h=houseOf(tg.id);if(!h||!SC)return null;
 if(!SC.indoor)return{x:doorX(h),y:BASE-2};
 if(SC.house===h){const o=npcs.find(n=>n.id===tg.id);return o?{x:o.px,y:o.py}:null}
 return{x:SC.exit.x,y:(WH-1)*TS-2}}
function render(){
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=SC.indoor?'#241a33':'#3f8a37';ctx.fillRect(0,0,cv.width,cv.height);
 camX=VW>=WW*TS?Math.round((WW*TS-VW)/2):Math.round(clamp(player.x-VW/2,0,WW*TS-VW));
 camY=VH>=WH*TS?Math.round((WH*TS-VH)/2):Math.round(clamp(player.y-VH/2-10,0,WH*TS-VH));
 ctx.setTransform(S,0,0,S,-camX*S,-camY*S);ctx.imageSmoothingEnabled=false;
 if(!SC.indoor){const pf=Math.floor(T/250)%4;if(pf!==pondF){pondF=pf;drawPonds(pf)}}
 ctx.drawImage(ground,0,0);
 if(!SC.indoor)drawPondFx(ctx);
 const list=objs.slice();list.push({y:player.y,draw:drawPlayer});list.sort((a,b)=>a.y-b.y);
 list.forEach(o=>{const yy=o.y;if(yy>=camY-60&&yy<=camY+VH+110)o.draw(ctx)});
 if(!SC.indoor&&window.DesaExt)DesaExt.overlay(ctx,T,WW*TS,WH*TS);
 /* panah petunjuk */
 const tg=mode==='play'?targetNpc():null,tp=tg?targetPt(tg):null;
 if(tp){const dx=tp.x-player.x,dy=tp.y-player.y,d=Math.hypot(dx,dy);if(d>56){const a=Math.atan2(dy,dx),r=30+Math.sin(T/200)*2,ax=player.x+Math.cos(a)*r,ay=player.y-14+Math.sin(a)*r;
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.fillStyle=FASE[tg.fase].warna;ctx.strokeStyle='#2a1c2e';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-4,-5);ctx.lineTo(-2,0);ctx.lineTo(-4,5);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  else{const bob=Math.sin(T/160)*3;ctx.fillStyle=FASE[tg.fase].warna;ctx.strokeStyle='#2a1c2e';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(tp.x,tp.y-(SC.indoor?70:50)+bob);ctx.lineTo(tp.x-5,tp.y-(SC.indoor?78:58)+bob);ctx.lineTo(tp.x+5,tp.y-(SC.indoor?78:58)+bob);ctx.closePath();ctx.fill();ctx.stroke()}}
 if(!SC.indoor)drawNightLights(ctx);
 for(let i=fx.length-1;i>=0;i--){const e=fx[i],age=T-e.t0;if(age<0)continue;if(age>520){fx.splice(i,1);continue}ctx.drawImage(IMG.fx_kilau,Math.min(3,Math.floor(age/130))*16,0,16,16,e.x-8,e.y-8-age/40,16,16)}
 if(!SC.indoor){ctx.setTransform(1,0,0,1,0,0);drawWx(ctx,cv.width,cv.height)}
}
function frame(ts){const dt=Math.min(.05,(ts-(frame.l||ts))/1000);frame.l=ts;T=ts;if(mode==='play'||mode==='dialog'||mode==='tv'||mode==='trans')updWx(dt);if(mode==='play')update(dt);if(mode!=='title'&&SC)render();requestAnimationFrame(frame)}

/* ---------- HUD ---------- */
function banner(t,col){const b=$('#banner');b.textContent=t;b.style.background=col;b.classList.remove('hidden');b.style.animation='none';void b.offsetWidth;b.style.animation='';clearTimeout(banner.t);banner.t=setTimeout(()=>b.classList.add('hidden'),2300)}
function toast(h){const t=$('#toast');t.innerHTML='<span>'+h+'</span>';t.classList.remove('hidden');t.style.animation='none';void t.offsetWidth;t.style.animation='';clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.add('hidden'),2600)}
function updateHUD(){
 const ind=SC&&SC.indoor,f=ind?FASE[SC.house.fase]:DESA;{const w=$('#wxChip');if(w)w.style.display=ind?'none':''}$('#faseNm').textContent=ind?SC.house.nama:DESA.nama;$('#faseChip').style.background=f.warna;$('#faseIco').src=(ind?IMG['fase_'+SC.house.fase]:IMG.bgn_rumah).src;$('#faseIco').style.width='24px';$('#faseIco').style.height='24px';
 const done=NPCS.filter(n=>SAVE.done[n.id]).length;$('#progBar i').style.width=(done/NPCS.length*100)+'%';$('#progTx').textContent=done+'/'+NPCS.length;$('#starN').textContent=SAVE.stars;
 const q=$('#quest'),tg=targetNpc();
 if(tg){const h=houseOf(tg.id);q.classList.remove('hidden');q.innerHTML='🎯 Pergi ke <b>'+esc(tg.nama)+'</b>'+(h?' di Rumah '+esc(h.pendek):'')+' · '+esc(tg.bagian)}
 else{q.classList.remove('hidden');q.innerHTML='🎯 Semua fitur sudah kamu kunjungi!'}
}

/* ---------- dialog ---------- */
let D=null;
function dportLoop(){if(!D)return;const n=D.n,cp=$('#dport'),c=cp.getContext('2d');c.imageSmoothingEnabled=false;c.clearRect(0,0,cp.width,cp.height);
 if(PPO&&n.opts){c.save();try{PPO.draw(c,64,196,2.2,n.opts,T/1000,{arah:'bawah',bicara:D.typing})}catch(e){}c.restore()}
 else{const sheet=IMG['npc_'+n.id+(D.typing?'_bicara':'_diam')],f=Math.floor(T/(D.typing?150:260))%4;if(sheet)c.drawImage(sheet,f*32,0,32,50,0,0,128,200)}
 requestAnimationFrame(dportLoop)}
function startDialog(n){
 setMode('dialog');sfx('click');talkNpc=n;
 const lines=(SAVE.done[n.id]?['Halo lagi, {nama}! Mau ke '+n.nama+' lagi?']:n.dialog).map(fmt);
 D={n,lines,i:0,ch:0,typing:true,iv:null};
 player.dir=player.x<n.px-4?'right':player.x>n.px+4?'left':player.y<n.py?'down':'up';
 $('#dlg').classList.remove('hidden');const nm=$('#dname');nm.textContent=n.nama;nm.style.background=FASE[n.fase].warna;
 $('#dchoices').innerHTML='';$('#dnext').classList.add('hidden');talking=true;typeLine();dportLoop()}
function typeLine(){clearInterval(D.iv);D.ch=0;D.typing=true;talking=true;$('#dchoices').innerHTML='';$('#dnext').classList.add('hidden');
 const line=D.lines[D.i];if(window.SUARA){SUARA.aktif=!SAVE.mute;SUARA.bicara(D.n.id,line,{})}
 D.iv=setInterval(()=>{D.ch++;$('#dtext').textContent=line.slice(0,D.ch);if(!window.SUARA&&D.ch%3===0)sfx('blip');if(D.ch>=line.length)endType()},window.SUARA&&SUARA.bisaBicara()?58:34)}
function endType(){clearInterval(D.iv);D.typing=false;talking=false;$('#dtext').textContent=D.lines[D.i];
 if(D.i<D.lines.length-1)$('#dnext').classList.remove('hidden');
 else{const c=$('#dchoices');c.innerHTML='';const b1=btn('pbtn','✅ Ya, ke sana!'),b2=btn('pbtn alt','Nanti dulu');
  b1.onclick=e=>{e.stopPropagation();const nn=closeDialog();if(!nn)return;if(window.TUTOR){setMode('tutor');TUTOR.buka(nn,ok=>{setMode('play');if(ok)goFeature(nn)})}else goFeature(nn)};b2.onclick=e=>{e.stopPropagation();closeDialog()};c.append(b1,b2)}}
function goFeature(n){try{toHost({type:'bgm',jeda:true})}catch(e){}SAVE.done[n.id]=1;SAVE.stars=Object.keys(SAVE.done).length;if(SC&&SC.indoor){const hh=SC.house;SAVE.pos=[doorX(hh),BASE+14];SAVE.ind={id:hh.id,x:Math.round(player.x),y:Math.round(player.y)}}else{SAVE.pos=[Math.round(player.x),Math.round(player.y)];SAVE.ind=null}persist();sfx('ding');updateHUD();
 if(!toHost({type:'go',route:n.route,nama:n.nama}))toast('Fitur: <b>'+esc(n.nama)+'</b> (buka lewat aplikasi DI SAPA)')}
function advance(){if(!D)return;if(D.typing){D.ch=D.lines[D.i].length;endType()}else if(D.i<D.lines.length-1){D.i++;typeLine()}}
function closeDialog(){if(window.SUARA)SUARA.henti();if(D){clearInterval(D.iv)}const n=D&&D.n;D=null;talking=false;talkNpc=null;$('#dlg').classList.add('hidden');setMode('play');return n}
$('#dbox').addEventListener('click',advance);
function interact(){
 if(mode==='dialog'){advance();return}
 if(mode!=='play')return;
 if(near)startDialog(near);
 else if(nearDoor)enterHouse(nearDoor);
 else if(nearIbd)openIbd(nearIbd);
 else if(nearExit)leaveHouse();
 else if(nearTV)openTV();
 else if(nearMP)openMP();
 else if(nearKJ)openKJ();
 else if(nearTS)openTS();
 else if(nearAS)openAS();
 else if(nearTrophy){ if(doneCount('penutup')>=subs('penutup').length)openFinal(); else{sfx('buzz');toast('🏆 Selesaikan 3 kegiatan Penutup dulu (Kak Latih, Bu Refleksi, Pak Jawab)')}}
}

/* ---------- lembaran buku ---------- */
let B=null;
function iconEl(k){if(k.startsWith('pc_')){const c=document.createElement('canvas');c.width=c.height=32;c.className='px';c.getContext('2d').drawImage(IMG[k],0,0,32,32,0,0,32,32);return c}const i=document.createElement('img');i.className='px';i.src=IMG[k].src;return i}
function fig(k,cap){const f=document.createElement('figure');f.append(iconEl(k));if(cap){const c=document.createElement('figcaption');c.textContent=cap;f.append(c)}return f}
const cell=x=>{if(x.startsWith('img:')){const d=div();d.append(iconEl(x.slice(4)));return d}return div('',md(x))};
function openBook(n){
 setMode('book');B={n,pi:0};const f=FASE[n.fase];
 $('#bhead').style.background=f.warna;$('#bico').src=IMG['btn_'+n.id].src;$('#book').classList.remove('hidden');renderPage();sfx('flip')}
function closeBook(){$('#book').classList.add('hidden');B=null;setMode('play')}
function renderPage(){
 const n=B.n,pg=n.pages[B.pi],box=$('#bcontent');
 $('#btitle').textContent=pg.judul;$('#bsub').textContent=FASE[n.fase].nama+' · '+n.nama+(pg.hal?' · Buku hal. '+pg.hal:'');
 box.innerHTML='';pg.blok.forEach((b,i)=>box.append(renderBlock(b,n.id+':'+B.pi+':'+i)));box.scrollTop=0;
 const last=B.pi===n.pages.length-1;$('#bprev').disabled=B.pi===0;
 $('#bnext').textContent=last?'Selesai ✓':'▶';
 $('#bdots').textContent='Halaman '+(B.pi+1)+' / '+n.pages.length}
function flip(d){const p=$('#page');sfx('flip');p.classList.add('fo');setTimeout(()=>{B.pi+=d;renderPage();p.classList.remove('fo');p.classList.add('fi');setTimeout(()=>p.classList.remove('fi'),230)},200)}
$('#bprev').onclick=()=>{if(B&&B.pi>0)flip(-1)};
$('#bnext').onclick=()=>{if(!B)return;if(B.pi<B.n.pages.length-1)flip(1);else finishBook()};
$('#bclose').onclick=()=>{sfx('click');closeBook()};
function finishBook(){
 const n=B.n,first=!SAVE.done[n.id];closeBook();
 if(first){SAVE.done[n.id]=1;SAVE.stars++;persist();sfx('ding');toast('<img class="px" src="'+IMG.ui_bintang.src+'" width="24" height="24"> Bintang +1 · '+esc(n.nama));
  for(let i=0;i<10;i++)fx.push({x:player.x-14+Math.random()*28,y:player.y-20+Math.random()*16,t0:T+i*50});
  refreshGates();updateHUD();
  if(NPCS.every(x=>SAVE.done[x.id]))setTimeout(()=>banner('Semua selesai! Ambil pialamu 🏆','#b5611a'),1200)}}
function renderBlock(b,key){
 const w=div('blk');
 switch(b.t){
 case 'p':w.innerHTML='<p>'+md(b.x)+'</p>';break;
 case 'list':w.innerHTML='<ul>'+b.i.map(x=>'<li>'+md(x)+'</li>').join('')+'</ul>';break;
 case 'tip':w.className='blk tip';w.innerHTML=md(b.x);break;
 case 'img':{const r=div('imgs');b.icons.forEach((k,i)=>r.append(fig(k,b.caps&&b.caps[i])));w.append(r);break}
 case 'kartu':{const gr=div('cards');b.items.forEach(([a,t])=>{const c=btn('card',md(a));let on=false;c.onclick=()=>{on=!on;c.classList.toggle('flip',on);c.innerHTML=on?md(t):md(a);sfx('flip')};gr.append(c)});w.append(gr);break}
 case 'yt':{b.items.forEach((s,i)=>{const r=div('ytrow'),k=key+':'+i,sp=document.createElement('span');sp.innerHTML=md(s);const y=btn('yb','Ya'),t=btn('yb','Tidak');
   const set=v=>{y.classList.toggle('on',v==='y');t.classList.toggle('on',v==='t');SAVE.ans[k]=v;persist()};
   y.onclick=()=>{set('y');sfx('click')};t.onclick=()=>{set('t');sfx('click')};if(SAVE.ans[k])set(SAVE.ans[k]);r.append(sp,y,t);w.append(r)});
  w.append(div('fb good','Terima kasih sudah menjawab dengan jujur 😊'));break}
 case 'setuju':b.items.forEach(([s,ok])=>{const r=div('ytrow'),sp=document.createElement('span');sp.innerHTML=md(s);const y=btn('yb','Setuju'),t=btn('yb','Tidak setuju');
   const pick=v=>{if(y.disabled)return;y.disabled=t.disabled=true;const good=v===ok;(v?y:t).classList.add(good?'ok':'bad');if(!good)(ok?y:t).classList.add('ok');sfx(good?'ding':'buzz')};
   y.onclick=()=>pick(true);t.onclick=()=>pick(false);r.append(sp,y,t);w.append(r)});break;
 case 'kuis':w.append(rKuis(b));break;
 case 'pasang':w.append(rPasang(b,key));break;
 case 'isian':w.append(rIsian(b.q,b.contoh,key));break;
 case 'bacaan':{const h=div('hold','<h4>📖 '+esc(b.judul)+'</h4>'+md(b.teks));w.append(h);b.qs.forEach(([q,c],i)=>{const x=div('blk');x.style.marginTop='10px';x.append(rIsian(q,c,key+':'+i));w.append(x)});break}
 case 'huruf':b.items.forEach(([a,j])=>{const r=div('blk'),tl=div('tiles');tl.innerHTML=a.split('').map(c=>'<span>'+c+'</span>').join('');
   const row=div('row'),inp=document.createElement('input');inp.className='t';inp.placeholder='Jawabanmu';inp.autocomplete='off';const go=btn('go','Cek'),fb=div('fb');
   go.onclick=()=>{const ok=inp.value.trim().toUpperCase()===j;fb.className='fb '+(ok?'good':'wrong');fb.textContent=ok?'✔ Benar! '+j:'✖ Coba lagi ya';sfx(ok?'ding':'buzz')};row.append(inp,go);r.append(tl,row,fb);w.append(r)});break;
 case 'tebak':b.items.forEach(([c,j,ok])=>{const r=div('blk');r.append(div('qq','🧩 '+esc(c)));const row=div('row'),inp=document.createElement('input');inp.className='t';inp.placeholder='Tebakanmu';inp.autocomplete='off';const go=btn('go','Cek'),fb=div('fb');
   go.onclick=()=>{const v=inp.value.trim().toLowerCase();const good=ok.some(x=>v===x);fb.className='fb '+(good?'good':'wrong');fb.textContent=good?'✔ Benar! '+j:'✖ Belum tepat, coba lagi';sfx(good?'ding':'buzz')};row.append(inp,go);r.append(row,fb);w.append(r)});break;
 case 'tabel':{const t=document.createElement('table');t.className='tb';t.innerHTML='<tr>'+b.kol.map(k=>'<th>'+esc(k)+'</th>').join('')+'</tr>';
   for(let r=0;r<b.n;r++){const tr=document.createElement('tr');b.jenis.forEach((j,c)=>{const td=document.createElement('td'),k=key+':'+r+':'+c,i=document.createElement('input');
     if(j==='cek'){i.type='checkbox';i.checked=!!SAVE.ans[k];i.onchange=()=>{SAVE.ans[k]=i.checked;persist()}}else{i.className='t';i.value=SAVE.ans[k]||'';i.oninput=()=>{SAVE.ans[k]=i.value;persist()}}td.append(i);tr.append(td)});t.append(tr)}
   const sc=div();sc.style.overflowX='auto';sc.append(t);w.append(sc);break}
 case 'hold':{const h=div('hold','<h4>🎼 '+esc(b.judul)+'</h4><div>Ada di <b>buku halaman '+esc(b.hal)+'</b>.</div><div style="margin-top:4px">'+esc(b.tema)+'</div>');
   if(b.link){const a=btn('lnk','🔗 Buka tautan di buku');a.onclick=()=>window.open(b.link,'_blank');h.append(a)}
   if(b.teks)h.append(div('','<pre style="white-space:pre-wrap;font:inherit">'+esc(b.teks)+'</pre>'));
   else{const ta=document.createElement('textarea');ta.rows=3;ta.placeholder='(Opsional) Tulis atau tempel teks dari buku halaman '+b.hal+' di sini';ta.value=SAVE.ans[key]||'';ta.oninput=()=>{SAVE.ans[key]=ta.value;persist()};h.append(ta)}
   w.append(h);break}
 case 'agama':w.append(wAgama());break;
 case 'ciri':w.append(wCiri(key));break;
 case 'hobi':w.append(wHobi());break;
 case 'emoji':w.append(wEmoji());break;
 case 'progres':w.append(wProgres());break;
 }
 return w}
function rKuis(b){
 const box=div(),sel=new Set();let locked=false;box.append(div('qq',md(b.q)));
 const wrap=div('opts'),fb=div('fb'),els=b.opts.map((t,i)=>{const e=btn('opt',md(t));e.onclick=()=>{if(locked)return;sfx('click');if(b.multi){sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle('sel')}else check([i])};wrap.append(e);return e});
 function check(a){locked=true;const ok=a.length===b.a.length&&a.every(x=>b.a.includes(x));els.forEach((e,i)=>{e.disabled=true;if(b.a.includes(i))e.classList.add('ok');else if(a.includes(i))e.classList.add('bad')});
  fb.className='fb '+(ok?'good':'wrong');fb.innerHTML=(ok?'✔ Benar! ':'✖ Belum tepat. ')+(b.e?md(b.e):'');sfx(ok?'ding':'buzz')}
 box.append(wrap);if(b.multi){const go=btn('go','Periksa jawaban');go.onclick=()=>{if(locked||!sel.size)return;go.disabled=true;check([...sel])};box.append(go)}box.append(fb);return box}
function rPasang(b,key){
 const box=div('pasang'),Lc=div('col'),Rc=div('col');let sl=null,done=0;
 const order=shuffle(b.pairs.map((_,i)=>i),key.length*7+b.pairs.length);
 const L=b.pairs.map((p,i)=>{const e=btn('pitem','');e.append(cell(p[0]));e.dataset.i=i;return e});
 const Rr=order.map(i=>{const e=btn('pitem','');e.append(cell(b.pairs[i][1]));e.dataset.i=i;return e});
 L.forEach(e=>{e.onclick=()=>{if(e.disabled)return;sfx('click');L.forEach(x=>x.classList.remove('on'));if(sl===e){sl=null;return}sl=e;e.classList.add('on')};Lc.append(e)});
 Rr.forEach(e=>{e.onclick=()=>{if(e.disabled)return;if(!sl){e.classList.add('shake');setTimeout(()=>e.classList.remove('shake'),300);return}
   if(sl.dataset.i===e.dataset.i){const c='m'+(done%5);sl.classList.remove('on');sl.classList.add(c);e.classList.add(c);sl.disabled=e.disabled=true;sl=null;done++;sfx('ding');if(done===b.pairs.length)toast('🎉 Semua pasangan benar!')}
   else{sfx('buzz');[sl,e].forEach(x=>{x.classList.add('shake');setTimeout(()=>x.classList.remove('shake'),300)});sl.classList.remove('on');sl=null}};Rc.append(e)});
 box.append(Lc,Rc);return box}
function rIsian(q,contoh,key){
 const b=div();b.append(div('qq',md(q)));const ta=document.createElement('textarea');ta.rows=2;ta.placeholder='Tulis jawabanmu di sini…';ta.value=SAVE.ans[key]||'';ta.oninput=()=>{SAVE.ans[key]=ta.value;persist()};b.append(ta);
 if(contoh){const bt=btn('lnk','👀 Lihat contoh jawaban'),ex=div('ex hidden',md(contoh));bt.onclick=()=>{ex.classList.toggle('hidden')};b.append(bt,ex)}return b}
function wAgama(){
 const box=div(),tabs=div('tabs'),card=div('agama');
 AGAMA.forEach((a,i)=>{const t=btn('',a.n);t.onclick=()=>{sfx('click');show(i)};tabs.append(t)});
 function show(i){[...tabs.children].forEach((t,j)=>t.classList.toggle('on',i===j));const a=AGAMA[i];card.innerHTML='';card.append(fig(a.bgn,a.tempat),fig(a.kt,a.kitab),fig(a.hi,'Hari raya'));
  card.append(div('tx','<b>'+esc(a.n)+'</b><br>Tempat ibadah: '+esc(a.tempat)+'<br>Kitab suci: '+esc(a.kitab)+'<br>Hari raya: '+esc(a.hr)+'<br>Salam: “'+esc(a.salam)+'”'))}
 show(0);box.append(tabs,card);return box}
function wCiri(key){
 const O={'Bentuk wajah':['bulat','lonjong/oval','persegi'],'Warna rambut':['hitam','cokelat','kemerahan','abu-abu/putih'],'Jenis rambut':['lurus','ikal','keriting','bergelombang'],'Warna kulit':['putih','kuning langsat','cokelat','gelap kehitaman'],'Bentuk mata':['bulat','sipit','besar'],'Bentuk hidung':['mancung','pesek','bengkok','besar','lurus'],'Bentuk telinga':['kecil','besar','sedang'],'Ukuran tubuh':['kecil','sedang','tinggi besar']};
 const box=div(),gr=div('sel2'),out=div('ex hidden'),vals={};
 Object.keys(O).forEach(k=>{const l=document.createElement('label'),s=document.createElement('select');l.append(k);s.innerHTML='<option value="">- pilih -</option>'+O[k].map(o=>'<option>'+o+'</option>').join('');s.onchange=()=>{vals[k]=s.value};l.append(s);gr.append(l)});
 const go=btn('go','Buat deskripsi');go.onclick=()=>{const f=Object.keys(O).filter(k=>vals[k]).map(k=>k.toLowerCase()+' '+vals[k]);sfx('ding');out.classList.remove('hidden');out.innerHTML=f.length?'Ciri-ciri fisik temanku: '+esc(f.join(', '))+'.<br><b>Kami berbeda, tetapi sama-sama berharga dan tetap bersama.</b>':'Pilih minimal satu ciri dulu ya.'};
 box.append(gr,go,out);return box}
function wHobi(){
 const box=div(),gr=div('hobis'),out=div('ex hidden'),sel=new Set();
 HOBI.forEach((h,i)=>{const b=btn('','');if(h.k)b.append(iconEl(h.k));else b.append(div('em',h.e));b.append(h.n);b.onclick=()=>{sfx('click');sel.has(i)?sel.delete(i):sel.add(i);b.classList.toggle('on');show()};gr.append(b)});
 function show(){if(!sel.size){out.classList.add('hidden');return}out.classList.remove('hidden');
  out.innerHTML=[...sel].map(i=>{const h=HOBI[i];return '<b>'+esc(h.n)+'</b>: '+(h.s.length?'sama dengan '+esc(h.s.join(' dan ')):'belum ada yang sama, kamu unik!')}).join('<br>')+'<br><br>Hobi kita berbeda-beda, tetapi ada juga yang sama. Keduanya indah!'}
 box.append(gr,out);return box}
function wEmoji(){
 const box=div(),r=div('faces'),out=div('fb good');const L={senang:'Senang',semangat:'Semangat',gembira:'Gembira',bingung:'Bingung',kecewa:'Kecewa',sedih:'Sedih'};
 const msg={bingung:'Tidak apa-apa bingung. Ayo ulangi materi bersama NPC yang kamu suka.',kecewa:'Terima kasih sudah jujur. Coba lagi, kamu pasti bisa!',sedih:'Terima kasih sudah jujur. Ceritakan perasaanmu kepada gurumu ya.'};
 Object.keys(L).forEach(k=>{const b=btn('','');b.append(iconEl('wajah_'+k));b.append(L[k]);if(SAVE.ans.emoji===k)b.classList.add('on');b.onclick=()=>{SAVE.ans.emoji=k;persist();sfx('click');[...r.children].forEach(x=>x.classList.remove('on'));b.classList.add('on');out.textContent=msg[k]||'Senang mendengarnya! Terus semangat belajar 🎉'};r.append(b)});
 box.append(r,out);return box}
function wProgres(){
 const box=div();Object.keys(FASE).forEach(f=>{const s=subs(f),d=doneCount(f);box.append(div('','<b>'+FASE[f].nama+'</b> — '+d+'/'+s.length));const bar=div('bar','<i style="width:'+(d/s.length*100)+'%;background:'+FASE[f].warna+'"></i>');box.append(bar)});
 box.append(div('fb good','⭐ Bintang: '+SAVE.stars+' dari '+NPCS.length));return box}

/* ---------- menu, layar judul, sertifikat ---------- */
function openMenu(tab){setMode('menu');$('#menu').classList.remove('hidden');menuTab(tab||'misi')}
function closeMenu(){$('#menu').classList.add('hidden');setMode('play')}
function menuTab(t){
 document.querySelectorAll('.mtabs button[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const m=$('#mbody');m.innerHTML='';
 if(t==='misi'){Object.keys(FASE).forEach(f=>{const h=div('mf',FASE[f].nama+' ('+NPCS.filter(n=>n.fase===f&&SAVE.done[n.id]).length+'/'+NPCS.filter(n=>n.fase===f).length+')');h.style.background=FASE[f].warna;m.append(h);
   NPCS.filter(n=>n.fase===f).forEach(n=>{const r=btn('mr'+(track===n.id?' tr':''),'');const im=iconEl('btn_'+n.id);im.style.width=im.style.height='24px';r.append(im,div('','<b>'+esc(n.nama)+'</b><small>'+esc(n.bagian)+'</small>'));const stt=div('',SAVE.done[n.id]?'✅':'⬜');stt.style.marginLeft='auto';r.append(stt);
    r.onclick=()=>{sfx('click');if(SAVE.bebas){closeMenu();teleportTo(n);return}track=n.id;toast('🎯 Misi diubah: '+esc(n.nama));closeMenu();updateHUD()};m.append(r)})});
  m.append(div('fb','Ketuk NPC untuk menjadikannya tujuan (panah petunjuk). Di Mode Bebas, ketukan akan memindahkanmu ke NPC.'))}
 else if(t==='set'){
  const mk=(txt,get,fn)=>{const b=btn('pbtn alt',txt+': <b>'+(get()?'AKTIF':'MATI')+'</b>');b.style.cssText='width:100%;margin:6px 0';b.onclick=()=>{fn();persist();menuTab('set')};m.append(b)};
  mk('🔊 Suara',()=>!SAVE.mute,()=>SAVE.mute=!SAVE.mute);
  mk('🔓 Mode Bebas (buka semua gerbang & teleport)',()=>SAVE.bebas,()=>{SAVE.bebas=!SAVE.bebas;refreshGates(true);updateHUD()});
  const a=btn('pbtn alt','🧑 Ganti karakter');a.style.cssText='width:100%;margin:6px 0';a.onclick=()=>{if(toHost({type:'pilih'})){closeMenu();return}const i=CHARS.findIndex(c=>c[0]===SAVE.char);SAVE.char=CHARS[(i+1)%CHARS.length][0];persist();toast('Karakter: '+CHARS.find(c=>c[0]===SAVE.char)[1]);menuTab('set')};m.append(a);
  const kk=btn('pbtn alt','🧰 Menu kartu (tampilan lama)');kk.style.cssText='width:100%;margin:6px 0';kk.onclick=()=>{closeMenu();toHost({type:'go',route:'menu_klasik'})};m.append(kk);
  const kx=btn('pbtn alt','🚪 Keluar dari aplikasi');kx.style.cssText='width:100%;margin:6px 0';kx.onclick=()=>{closeMenu();toHost({type:'keluar'})};m.append(kx);
  const r=btn('pbtn','🗑️ Mulai ulang dari awal');r.style.cssText='width:100%;margin:6px 0;background:#ff8a7a';r.onclick=()=>{if(!r.dataset.sure){r.dataset.sure=1;r.innerHTML='Yakin? Ketuk lagi untuk menghapus semua kemajuan';return}localStorage.removeItem(KEY);location.reload()};m.append(r)}
 else m.innerHTML='<div class="blk"><ul><li><b>Bergerak:</b> joystick di layar (HP) atau panah / WASD (komputer).</li><li><b>Bicara:</b> dekati NPC lalu tekan tombol <b>F ▸ Bicara</b> (atau Enter/Spasi).</li><li><b>Masuk fitur:</b> bicara dengan NPC, pilih <b>Ya, ke sana!</b>, lalu tekan tombol kembali untuk pulang ke desa.</li><li><b>Empat rumah:</b> Pendahuluan (biru), Belajar dan Stasiun (hijau), Penutup (oranye). Jalan ke pintu rumah lalu tekan Masuk. Di dalam ada NPC fitur yang berjalan-jalan.</li><li><b>Panah berwarna</b> di dekat karakter menunjuk NPC tujuan berikutnya.</li><li>Kemajuan tersimpan otomatis di perangkat ini.</li></ul></div>'}
$('#menuBtn').onclick=()=>{if(mode==='play'){sfx('click');openMenu()}};
$('#mclose').onclick=closeMenu;
document.querySelectorAll('.mtabs button[data-t]').forEach(b=>b.onclick=()=>menuTab(b.dataset.t));
function openFinal(){setMode('final');sfx('unlock');$('#cname').textContent=SAVE.name||'Teman';$('#cstars').textContent='⭐ '+SAVE.stars+' bintang dari '+NPCS.length;$('#final').classList.remove('hidden')}
$('#fclose').onclick=()=>{$('#final').classList.add('hidden');setMode('play')};

let selChar='ujang';
function setupTitle(){
 selChar=SAVE.char||'ujang';$('#pname').value=SAVE.name||'';
 const gr=$('#chars');CHARS.forEach(([id,nm])=>{const b=btn(id===selChar?'on':'','');const c=document.createElement('canvas');c.width=c.height=32;c.className='px';c.getContext('2d').drawImage(IMG['pc_'+id],0,0,32,32,0,0,32,32);b.append(c,nm);
  b.onclick=()=>{selChar=id;sfx('click');[...gr.children].forEach(x=>x.classList.remove('on'));b.classList.add('on')};gr.append(b)});
 if(SAVE.char&&SAVE.name){const c=$('#contBtn');c.classList.remove('hidden');c.textContent='▶ Lanjutkan sebagai '+SAVE.name;c.onclick=()=>startGame(true)}
 $('#startBtn').onclick=()=>{const sb=$('#startBtn');if(SAVE.char&&Object.keys(SAVE.done).length&&!sb.dataset.sure){sb.dataset.sure=1;sb.textContent='Kemajuan lama akan dihapus. Ketuk lagi untuk mulai baru';return}if(Object.keys(SAVE.done).length){SAVE.done={};SAVE.ans={};SAVE.stars=0;delete SAVE.pos}startGame(false)};
 $('#loadTx').textContent='Siap dimainkan!'}
function startGame(cont){
 if(!cont){SAVE.char=selChar;SAVE.name=($('#pname').value.trim()||CHARS.find(c=>c[0]===selChar)[1]).slice(0,14)}
 persist();$('#title').classList.add('hidden');$('#hud').classList.remove('hidden');
 if(!SAVE.v2){delete SAVE.pos;SAVE.v2=1}
 if(cont&&SAVE.pos){player.x=SAVE.pos[0];player.y=SAVE.pos[1]}
 SAVE.scene=null;const IND=cont&&SAVE.ind;SAVE.ind=null;
 if(blockedAt(player.x,player.y)||player.y<5*TS||RUMAH.some(h=>player.x>h.tx*TS-4&&player.x<h.tx*TS+HW+4&&player.y>BASE-100&&player.y<BASE+2)){const hh=RUMAH.find(h=>player.x>=h.tx*TS-4&&player.x<=h.tx*TS+HW+4);if(hh){player.x=doorX(hh);player.y=BASE+14}else{player.x=17*TS;player.y=14*TS}}

 /* kembali dari fitur yang dibuka lewat NPC di dalam rumah: tetap di rumah itu, di tempat yang sama */
 try{if(IND){const hh=RUMAH.find(h=>h.id===IND.id);if(hh){if(SCN[hh.id])useScene(SCN[hh.id]);else buildHouse(hh);let nx=clamp(IND.x,10,WW*TS-10),ny=clamp(IND.y,3*TS+6,WH*TS-2);if(blocked(nx,ny)){nx=SC.exit.x;ny=(WH-1)*TS-8}player.x=nx;player.y=ny;player.dir='down';SAVE.scene=hh.id;persist()}}}catch(e){}
 if(AC==null)beep(1,.01,'sine',.001);
 setMode('play');updateHUD();banner(DESA.nama,DESA.warna);sfx('unlock');setTimeout(()=>{try{toast('Jalan ke <b>pintu bercahaya</b> di tiap rumah untuk masuk')}catch(e){}},1800);
 setTimeout(()=>{if(!Object.keys(SAVE.done).length)toast('👋 Halo '+esc(SAVE.name)+'! Temui NPC, setiap NPC adalah satu fitur')},900)}
setInterval(()=>{if(mode==='play'&&SC&&!SC.indoor){SAVE.pos=[Math.round(player.x),Math.round(player.y)];persist()}},3000);

/* ---------- input ---------- */
const typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
addEventListener('keydown',e=>{
 if(typing(e))return;const k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();
 if(mode==='play'||mode==='dialog'){keys[k]=true}
 if(k==='f'||k==='enter'||k===' '){if(mode==='play'||mode==='dialog')interact()}
 else if(k==='escape'){if(mode==='play')openMenu();else if(mode==='menu')closeMenu();else if(mode==='book')closeBook();else if(mode==='dialog')closeDialog();else if(mode==='tv')closeTV();else if(mode==='mp')closeMP();else if(mode==='ts')closeFrame('ts');else if(mode==='as')closeFrame('as');else if(mode==='kj')closeKJ();else if(mode==='ibd')closeIbd()}
 else if(mode==='book'){if(k==='arrowright')$('#bnext').click();else if(k==='arrowleft')$('#bprev').click()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;joy={x:0,y:0}});
$('#act').addEventListener('click',interact);
$('#prompt').addEventListener('click',interact);
(()=>{const j=$('#joy'),kn=$('#knob');let id=null;
 const mv=e=>{const r=j.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=(e.clientX-cx)/(r.width/2),dy=(e.clientY-cy)/(r.height/2);const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}joy={x:dx,y:dy};kn.style.transform='translate('+dx*36+'px,'+dy*36+'px)'};
 j.addEventListener('pointerdown',e=>{id=e.pointerId;j.setPointerCapture(id);mv(e);e.preventDefault()});
 j.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
 const up=e=>{if(e.pointerId===id){id=null;joy={x:0,y:0};kn.style.transform=''}};j.addEventListener('pointerup',up);j.addEventListener('pointercancel',up)})();
document.addEventListener('touchmove',e=>{if(mode==='play'||mode==='title')e.preventDefault()},{passive:false});

/* ---------- mulai ---------- */
(async()=>{resize();addEventListener('resize',resize);try{window.focus()}catch(e){}toHost({type:'ready'});await loadAssets();
 await new Promise(r=>{IDENT.res=r;setTimeout(r,IDENT.got?0:1200)});
 if(!IDENT.guru){for(let i=NPCS.length-1;i>=0;i--)if(NPCS[i].guru)NPCS.splice(i,1)}
 SAVE.char=SAVE.char||'ujang';SAVE.name=SAVE.name||'Teman';
 if(IDENT.key)setKey(IDENT.key);else if(PPX)setKey('');buildOutdoor();(()=>{const w=document.createElement('div');w.id='wxChip';w.style.cssText='position:fixed;right:10px;top:54px;z-index:9;background:rgba(30,20,50,.78);color:#fff;font:800 12px Nunito,system-ui,sans-serif;padding:3px 10px;border-radius:999px;border:2px solid #ffd23f;pointer-events:none';document.body.appendChild(w);setWx(0,true)})();setupTitle();requestAnimationFrame(frame);
 startGame(true);
 /* musik latar: diam di dalam rumah / tempat ibadah / fitur, menyala lagi di luar */
let __jeda=null;setInterval(()=>{try{const j=!!((SC&&SC.indoor)||['kj','mp','ts','as','tv','ibd','book'].includes(mode));if(j!==__jeda){__jeda=j;toHost({type:'bgm',jeda:j})}}catch(e){}},300);
window.__game={goFeature,get colliders(){return colliders},blockedAt,MPP,KJP,TSP,ASP,get nearTS(){return nearTS},get nearAS(){return nearAS},get nearKJ(){return nearKJ},get nearMP(){return nearMP},setWx,player,SAVE,get mode(){return mode},NPCS,get npcs(){return npcs},enterHouse,leaveHouse,RUMAH,get scene(){return SC.id},get mode(){return mode},startDialog,interact,goFeature}})();
(()=>{/* video guru pemandu: tampil setiap desa dibuka (pojok kiri bawah), dicoba ulang sampai benar-benar jalan */
 let n=0,done=false;const iv=setInterval(()=>{if(done||++n>120){clearInterval(iv);return}
  if(mode==='play'&&window.GuruTutorial&&document.visibilityState!=='hidden'){done=true;clearInterval(iv);let c=0;try{c=+localStorage.getItem('disapa_guru_desa_x')||0}catch(e){}try{if(sessionStorage.getItem('disapa_guru_desa_s')){return}sessionStorage.setItem('disapa_guru_desa_s','1')}catch(e){}if(c>=2)return;setTimeout(()=>{try{if(mode==='play'&&!window.__guruOtomatis){window.__guruOtomatis=1;try{localStorage.setItem('disapa_guru_desa_x',String(c+1))}catch(e){}GuruTutorial.mulai()}}catch(e){}},900)}},500)})();
 addEventListener('pagehide',()=>{try{if(SC&&!SC.indoor)SAVE.pos=[Math.round(player.x),Math.round(player.y)];localStorage.setItem(KEY,JSON.stringify(SAVE))}catch(e){}});
})();
