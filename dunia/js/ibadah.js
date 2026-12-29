/* Gedung ibadah di Desa DI SAPA: Masjid, Gereja, Klenteng.
   Digambar dengan kode (kanvas) pada resolusi 3x supaya tajam dan terlihat seperti bangunan sungguhan
   (dinding berbayang, kubah, menara, lonceng, atap melengkung, lampion, kaca patri).
   Tiap gedung punya pintu. Karakter yang masuk lewat pintu langsung melihat animasi ibadahnya.
   Ubah ukuran/posisi di IBD (data.x = px dari kiri desa). */
(function(){
'use strict';
const R=3;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*R);c.height=Math.ceil(h*R);const x=c.getContext('2d');x.scale(R,R);x.lineJoin='round';x.lineCap='round';return {c,x}};
const lg=(x,y0,y1,a,b)=>{const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const lgx=(x,x0,x1,a,b,m)=>{const g=x.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);if(m)g.addColorStop(.5,m);g.addColorStop(1,b);return g};
const rr=(x,a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
const line=(x,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.stroke()};
const GOLD1='#ffe58a',GOLD2='#d9a21b',GOLD3='#8a5d08';

/* batu bata / plester bertekstur */
function bata(x,a,b,w,h,base,ln,bw,bh){x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.fillStyle=base;x.fillRect(a,b,w,h);x.strokeStyle=ln;x.lineWidth=.35;
 for(let yy=b,r=0;yy<b+h;yy+=bh,r++){x.beginPath();x.moveTo(a,yy);x.lineTo(a+w,yy);x.stroke();for(let xx=a+(r%2)*bw/2;xx<a+w;xx+=bw){x.beginPath();x.moveTo(xx,yy);x.lineTo(xx,yy+bh);x.stroke()}}x.restore()}
function sinar(x,a,b,w,h){const g=lgx(x,a,a+w,'rgba(255,255,255,.22)','rgba(0,0,0,.2)');x.fillStyle=g;x.fillRect(a,b,w,h)}
function jendelaLengkung(x,cx,y,w,h,kaca,bingkai){
 x.beginPath();x.moveTo(cx-w/2,y+h);x.lineTo(cx-w/2,y+w/2);x.arc(cx,y+w/2,w/2,Math.PI,0);x.lineTo(cx+w/2,y+h);x.closePath();
 x.fillStyle=lg(x,y,y+h,kaca[0],kaca[1]);x.fill();line(x,bingkai,.9);
 x.save();x.clip();x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=.45;x.beginPath();x.moveTo(cx,y);x.lineTo(cx,y+h);x.moveTo(cx-w/2,y+h*.55);x.lineTo(cx+w/2,y+h*.55);x.stroke();
 x.fillStyle='rgba(255,255,255,.28)';x.fillRect(cx-w/2,y,w*.28,h);x.restore();
 x.fillStyle=bingkai;x.fillRect(cx-w/2-1,y+h,w+2,1.6)}

/* ================= MASJID (118 x 108) ================= */
function masjid(){
 const W=118,H=108,{c,x}=mk(W,H),D=59;
 const kubah=(cx,by,r,hh,col1,col2,col3)=>{x.beginPath();x.moveTo(cx-r,by);x.bezierCurveTo(cx-r,by-hh*.95,cx-r*.45,by-hh*1.02,cx,by-hh);x.bezierCurveTo(cx+r*.45,by-hh*1.02,cx+r,by-hh*.95,cx+r,by);x.closePath();
  const g=x.createRadialGradient(cx-r*.35,by-hh*.7,r*.1,cx,by-hh*.4,r*1.25);g.addColorStop(0,col1);g.addColorStop(.55,col2);g.addColorStop(1,col3);x.fillStyle=g;x.fill();line(x,'rgba(10,60,50,.8)',.7);
  x.save();x.clip();x.strokeStyle='rgba(255,255,255,.17)';x.lineWidth=.5;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(cx+i*r/4.3,by);x.quadraticCurveTo(cx+i*r/8,by-hh*.6,cx,by-hh);x.stroke()}
  x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(cx-r*.36,by-hh*.58,r*.14,hh*.28,-.5,0,7);x.fill();x.restore();
  /* tiang dan bulan sabit */
  x.strokeStyle=GOLD2;x.lineWidth=1;x.beginPath();x.moveTo(cx,by-hh);x.lineTo(cx,by-hh-7);x.stroke();
  x.fillStyle=GOLD1;x.beginPath();x.arc(cx,by-hh-9,3,.55*Math.PI,2.45*Math.PI);x.arc(cx+1.1,by-hh-9,2.3,2.45*Math.PI,.55*Math.PI,true);x.closePath();x.fill();line(x,GOLD3,.35);
  x.fillStyle=GOLD1;x.beginPath();x.arc(cx,by-hh-4.5,1.1,0,7);x.fill()};
 const menara=(cx)=>{const w=11;
  x.fillStyle=lgx(x,cx-w/2,cx+w/2,'#e9e1cf','#bfb59c','#fbf6e8');x.fillRect(cx-w/2,28,w,H-28);line(x,'rgba(70,60,40,.55)',.6);x.strokeRect(cx-w/2,28,w,H-28);
  for(const yy of [40,62,82]){x.fillStyle='#1f8f7a';x.fillRect(cx-w/2-.6,yy,w+1.2,2.4);x.fillStyle=GOLD2;x.fillRect(cx-w/2-.6,yy+2.4,w+1.2,.7)}
  for(const yy of [47,69]){jendelaLengkung(x,cx,yy,3.6,9,['#1b3d6e','#4a7bc0'],'#7a6a48')}
  /* balkon */
  x.fillStyle=lg(x,22,30,'#cdbf9d','#8f8264');rr(x,cx-w/2-3,23,w+6,5,1.2);x.fill();line(x,'#4d4128',.5);
  x.strokeStyle='#6b5d3f';x.lineWidth=.4;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(cx+i*1.3,23);x.lineTo(cx+i*1.3,20.5);x.stroke()}
  x.fillStyle='#e9e1cf';x.fillRect(cx-w/2+1,12,w-2,11);x.strokeStyle='#8b7f62';x.lineWidth=.5;x.strokeRect(cx-w/2+1,12,w-2,11);
  jendelaLengkung(x,cx,14,3,7,['#0e1d33','#2d5a9c'],'#8b7f62');
  kubah(cx,12,w/2,10,'#46d1b4','#1f9f87','#0b5a4c');
  sinar(x,cx-w/2,28,w,H-28)};
 /* tanah dasar + tangga */
 x.fillStyle=lg(x,H-9,H,'#d6cdb8','#9a8f76');x.fillRect(4,H-7,W-8,7);line(x,'#5d5340',.5);x.strokeRect(4,H-7,W-8,7);
 x.fillStyle='#bfb49b';x.fillRect(D-17,H-4,34,4);x.fillStyle='#d8cfb9';x.fillRect(D-19,H-6,38,2.4);
 /* sayap kiri-kanan */
 for(const s of [-1,1]){const a=s<0?19:D+22;
  bata(x,a,66,W-2*19-(W-2*19)/2-14,H-7-66,'#f1e9d6','rgba(160,140,100,.0)',10,6);
  x.fillStyle=lgx(x,a,a+40,'#f5eedb','#d9cfb5');x.fillRect(a,64,37,H-7-64);line(x,'rgba(90,75,45,.6)',.6);x.strokeRect(a,64,37,H-7-64);
  x.fillStyle='#1f8f7a';x.fillRect(a,64,37,3);x.fillStyle=GOLD2;x.fillRect(a,67,37,.9);
  x.fillStyle='#1f8f7a';x.fillRect(a,H-16,37,2.4);
  for(let i=0;i<2;i++)jendelaLengkung(x,a+10+i*17,72,8,20,['#25518f','#7fb4ec'],'#7a6a48');
  sinar(x,a,64,37,H-7-64);
  kubah(a+18.5,64,15,12,'#4fd8bb','#23a58c','#0b5a4c')}
 /* bangunan tengah */
 x.fillStyle=lgx(x,D-22,D+22,'#f7f0de','#d5cbb0','#fffaf0');x.fillRect(D-22,48,44,H-7-48);line(x,'rgba(90,75,45,.65)',.7);x.strokeRect(D-22,48,44,H-7-48);
 x.fillStyle='#1f8f7a';x.fillRect(D-22,48,44,3);x.fillStyle=GOLD2;x.fillRect(D-22,51,44,1);
 /* tiang dan lengkungan serambi */
 for(const px of [D-22,D-9.5,D+9.5,D+22]){x.fillStyle=lgx(x,px-2,px+2,'#cfc4a8','#fff8e6','#efe6cf');x.fillRect(px-2,54,4,H-7-54);line(x,'rgba(80,65,40,.55)',.4);x.strokeRect(px-2,54,4,H-7-54);
  x.fillStyle='#e0b43a';x.fillRect(px-2.6,54,5.2,2);x.fillRect(px-2.6,H-11,5.2,2.6)}
 /* lengkung serambi */
 for(const [a,b] of [[D-20,D-11.5],[D+11.5,D+20]]){jendelaLengkung(x,(a+b)/2,66,b-a-1,26,['#25518f','#8cc2f2'],'#7a6a48')}
 /* pintu utama */
 x.beginPath();x.moveTo(D-9.6,H-7);x.lineTo(D-9.6,76);x.bezierCurveTo(D-9.6,60,D,56,D,52);x.bezierCurveTo(D,56,D+9.6,60,D+9.6,76);x.lineTo(D+9.6,H-7);x.closePath();
 x.fillStyle='#2a8f78';x.fill();line(x,GOLD2,1.1);
 x.beginPath();x.moveTo(D-7,H-7);x.lineTo(D-7,78);x.bezierCurveTo(D-7,66,D,62,D,59);x.bezierCurveTo(D,62,D+7,66,D+7,78);x.lineTo(D+7,H-7);x.closePath();
 const gd=x.createLinearGradient(0,60,0,H-7);gd.addColorStop(0,'#fff6c9');gd.addColorStop(1,'#f0b947');x.fillStyle=gd;x.fill();line(x,'#8a5d08',.6);
 x.strokeStyle='rgba(120,80,10,.65)';x.lineWidth=.5;x.beginPath();x.moveTo(D,59);x.lineTo(D,H-7);x.stroke();
 x.fillStyle='#8a5d08';for(let i=0;i<6;i++){x.fillRect(D-5.6,84+i*3,3,1.6);x.fillRect(D+2.6,84+i*3,3,1.6)}
 /* kaligrafi di atas pintu */
 x.fillStyle=GOLD2;x.beginPath();x.arc(D,47,2.6,0,7);x.fill();x.fillStyle='#1f8f7a';x.beginPath();x.arc(D,47,1.6,0,7);x.fill();
 /* drum + kubah utama */
 x.fillStyle=lgx(x,D-18,D+18,'#e9e1cf','#bcb299','#fbf6e8');x.fillRect(D-18,34,36,15);line(x,'rgba(70,60,40,.6)',.6);x.strokeRect(D-18,34,36,15);
 for(let i=0;i<4;i++)jendelaLengkung(x,D-13.5+i*9,37,4.6,10,['#1b3d6e','#6aa3e0'],'#7a6a48');
 x.fillStyle=GOLD2;x.fillRect(D-19.5,33,39,2);
 kubah(D,33,24,28,'#58e2c3','#22a88e','#0a5a4a');
 /* menara */
 menara(8);menara(W-8);
 return {cv:c,w:W,h:H,door:D,doorW:19}}

/* ================= GEREJA (96 x 110) ================= */
function gereja(){
 const W=96,H=110,{c,x}=mk(W,H),D=48;
 const atapGenteng=(pts,base,dk)=>{x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fillStyle=base;x.fill();line(x,dk,.7)};
 /* dasar batu */
 x.fillStyle=lg(x,H-8,H,'#cfc6b6','#8f8574');x.fillRect(3,H-7,W-6,7);line(x,'#4d4638',.5);x.strokeRect(3,H-7,W-6,7);
 /* tangga */
 x.fillStyle='#ddd5c4';x.fillRect(D-15,H-4,30,4);x.fillStyle='#ece5d6';x.fillRect(D-17,H-6.4,34,2.4);
 /* sayap */
 for(const s of [-1,1]){const a=s<0?4:W-38;
  x.fillStyle=lgx(x,a,a+34,'#fbf7ee','#d9d0bc');x.fillRect(a,70,34,H-7-70);line(x,'rgba(90,75,50,.6)',.6);x.strokeRect(a,70,34,H-7-70);
  bata(x,a,H-22,34,15,'rgba(150,140,125,.35)','rgba(90,80,60,.45)',8,5);x.strokeStyle='rgba(90,75,50,.6)';x.lineWidth=.5;x.strokeRect(a,H-22,34,15);
  /* atap sayap miring */
  const px=s<0?[[a-3,72],[a+37,56],[a+37,60],[a-3,76]]:[[a-3,56],[a+37,72],[a+37,76],[a-3,60]];
  if(s<0)atapGenteng([[a-4,74],[a+34,53],[a+34,70],[a-4,74]],'#b3322a','#5a1410');else atapGenteng([[a+38,74],[a,53],[a,70],[a+38,74]],'#b3322a','#5a1410');
  x.save();x.beginPath();if(s<0){x.moveTo(a-4,74);x.lineTo(a+34,53);x.lineTo(a+34,70)}else{x.moveTo(a+38,74);x.lineTo(a,53);x.lineTo(a,70)}x.closePath();x.clip();
  x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=.4;for(let i=0;i<9;i++){x.beginPath();x.moveTo(a-6,56+i*2.6);x.lineTo(a+40,56+i*2.6-(s<0?10:-10));x.stroke()}x.restore();
  for(let i=0;i<2;i++){const jx=a+9+i*16;
   x.beginPath();x.moveTo(jx-4,H-26);x.lineTo(jx-4,82);x.arc(jx,82,4,Math.PI,0);x.lineTo(jx+4,H-26);x.closePath();
   x.fillStyle=lg(x,78,H-26,'#2b4fa8','#d94a3f');x.fill();line(x,'#5a4a30',.8);
   x.save();x.clip();const cols=['#e8b520','#2f9a58','#d94a3f','#2b6fd0'];for(let r=0;r<5;r++)for(let q=0;q<2;q++){x.fillStyle=cols[(r*2+q+(i?1:0))%4];x.globalAlpha=.8;x.fillRect(jx-4+q*4,78+r*4.6,4,4.6)}x.globalAlpha=1;
   x.strokeStyle='rgba(40,30,20,.6)';x.lineWidth=.4;x.beginPath();x.moveTo(jx,76);x.lineTo(jx,H-26);x.stroke();x.restore()}
  sinar(x,a,70,34,H-7-70)}
 /* badan utama (fasad gable) */
 x.fillStyle=lgx(x,D-26,D+26,'#fffaf0','#ddd3be','#fffdf6');x.fillRect(D-26,60,52,H-7-60);line(x,'rgba(90,75,50,.65)',.7);x.strokeRect(D-26,60,52,H-7-60);
 bata(x,D-26,H-24,52,17,'rgba(150,140,125,.35)','rgba(90,80,60,.45)',9,5);
 /* menara lonceng */
 x.fillStyle=lgx(x,D-14,D+14,'#f4ecd9','#c9bea6','#fffaf0');x.fillRect(D-14,26,28,40);line(x,'rgba(90,75,50,.7)',.7);x.strokeRect(D-14,26,28,40);
 x.fillStyle='#b3322a';x.fillRect(D-15.5,26,31,2.6);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(D-15.5,28.6,31,.9);
 /* lubang lonceng */
 x.beginPath();x.moveTo(D-6,50);x.lineTo(D-6,35);x.arc(D,35,6,Math.PI,0);x.lineTo(D+6,50);x.closePath();x.fillStyle='#2a1c18';x.fill();line(x,'#6b5d3f',.9);
 x.fillStyle=GOLD2;x.beginPath();x.moveTo(D-3.2,40);x.quadraticCurveTo(D-4.2,46,D-4.8,47);x.lineTo(D+4.8,47);x.quadraticCurveTo(D+4.2,46,D+3.2,40);x.quadraticCurveTo(D,37.6,D-3.2,40);x.fill();line(x,GOLD3,.4);
 x.beginPath();x.arc(D,47.6,1,0,7);x.fillStyle=GOLD3;x.fill();
 /* jam/mawar */
 x.beginPath();x.arc(D,55.5,3.6,0,7);x.fillStyle='#fff';x.fill();line(x,'#4d4128',.7);x.strokeStyle='#2a1c18';x.lineWidth=.5;x.beginPath();x.moveTo(D,55.5);x.lineTo(D,53.2);x.moveTo(D,55.5);x.lineTo(D+1.7,56.2);x.stroke();
 /* puncak menara (spire) */
 x.beginPath();x.moveTo(D-16,26);x.lineTo(D,-0+4);x.lineTo(D+16,26);x.closePath();x.fillStyle=lgx(x,D-16,D+16,'#8a2a22','#5a1814','#c8473c');x.fill();line(x,'#3a0e0a',.7);
 x.save();x.clip();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=.4;for(let i=0;i<10;i++){x.beginPath();x.moveTo(D-18,26-i*2.4);x.lineTo(D+18,26-i*2.4);x.stroke()}x.restore();
 /* salib emas */
 x.fillStyle=GOLD1;x.fillRect(D-.9,-4,1.8,10);x.fillRect(D-3.4,-1.5,6.8,1.7);line(x,GOLD3,.35);
 /* atap gable fasad */
 x.beginPath();x.moveTo(D-30,62);x.lineTo(D-14,48);x.lineTo(D-14,62);x.closePath();x.fillStyle='#b3322a';x.fill();line(x,'#5a1410',.6);
 x.beginPath();x.moveTo(D+30,62);x.lineTo(D+14,48);x.lineTo(D+14,62);x.closePath();x.fill();line(x,'#5a1410',.6);
 /* jendela mawar besar */
 x.beginPath();x.arc(D,70,6.4,0,7);x.fillStyle='#fff';x.fill();line(x,'#5a4a30',.9);
 for(let i=0;i<8;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(D,70);x.arc(D,70,5.4,a,a+Math.PI/4);x.closePath();x.fillStyle=['#d94a3f','#e8b520','#2b6fd0','#2f9a58'][i%4];x.globalAlpha=.9;x.fill()}x.globalAlpha=1;
 x.beginPath();x.arc(D,70,1.3,0,7);x.fillStyle='#fffaf0';x.fill();
 /* pintu gotik */
 x.beginPath();x.moveTo(D-10.5,H-7);x.lineTo(D-10.5,90);x.quadraticCurveTo(D-10.5,80,D,75);x.quadraticCurveTo(D+10.5,80,D+10.5,90);x.lineTo(D+10.5,H-7);x.closePath();
 x.fillStyle='#e8dfc9';x.fill();line(x,'#7a6a48',1.2);
 x.beginPath();x.moveTo(D-8,H-7);x.lineTo(D-8,91);x.quadraticCurveTo(D-8,83,D,79);x.quadraticCurveTo(D+8,83,D+8,91);x.lineTo(D+8,H-7);x.closePath();
 const gp=x.createLinearGradient(0,80,0,H-7);gp.addColorStop(0,'#fff4c0');gp.addColorStop(1,'#f2b84a');x.fillStyle=gp;x.fill();line(x,'#5a3a14',.7);
 x.strokeStyle='#7a4a1c';x.lineWidth=.8;x.beginPath();x.moveTo(D,79);x.lineTo(D,H-7);x.stroke();
 x.fillStyle='#8a5d08';x.fillRect(D-2.6,98,1.1,3);x.fillRect(D+1.5,98,1.1,3);
 /* lampu dinding */
 for(const s of [-1,1]){x.fillStyle='#2a1c18';x.fillRect(D+s*14-.7,92,1.4,3);x.fillStyle='#ffe9a0';x.beginPath();x.arc(D+s*14,90.5,1.8,0,7);x.fill()}
 sinar(x,D-26,60,52,H-7-60);
 return {cv:c,w:W,h:H,door:D,doorW:19}}

/* ================= KLENTENG (116 x 96) ================= */
function klenteng(){
 const W=116,H=96,{c,x}=mk(W,H),D=58;
 const MERAH=['#e04a3a','#a8201c'],GENT='#c2561f';
 const atap=(l,r,y,tipH,th,base,hi)=>{ /* atap melengkung dengan ujung terangkat */
  x.beginPath();x.moveTo(l-7,y-tipH);x.quadraticCurveTo(l+8,y+4,l+22,y);x.lineTo(r-22,y);x.quadraticCurveTo(r-8,y+4,r+7,y-tipH);
  x.lineTo(r+3,y-tipH+3);x.quadraticCurveTo(r-8,y-th+3,r-20,y-th);x.lineTo(l+20,y-th);x.quadraticCurveTo(l+8,y-th+3,l-3,y-tipH+3);x.closePath();
  x.fillStyle=lg(x,y-th,y+2,hi,base);x.fill();line(x,'#4a1a08',.8);
  x.save();x.clip();x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.45;for(let xx=l-8;xx<r+8;xx+=3.4){x.beginPath();x.moveTo(xx,y-th-2);x.lineTo(xx+(xx<W/2?-2:2),y+3);x.stroke()}
  x.strokeStyle='rgba(255,230,160,.35)';x.lineWidth=.4;for(let i=1;i<4;i++){x.beginPath();x.moveTo(l-6,y-tipH+i*3);x.quadraticCurveTo(W/2,y-th+i*2.5+3,r+6,y-tipH+i*3);x.stroke()}x.restore();
  /* lis emas di bawah atap */
  x.fillStyle=lg(x,y,y+3,GOLD1,GOLD2);x.fillRect(l+16,y,r-l-32,3);line(x,GOLD3,.4);x.strokeRect(l+16,y,r-l-32,3)};
 const naga=(cx,y)=>{x.fillStyle=lg(x,y-9,y,GOLD1,GOLD2);x.beginPath();x.moveTo(cx-11,y);x.quadraticCurveTo(cx-9,y-8,cx-4,y-5);x.quadraticCurveTo(cx,y-12,cx+4,y-5);x.quadraticCurveTo(cx+9,y-8,cx+11,y);x.closePath();x.fill();line(x,GOLD3,.5);
  x.fillStyle=GOLD1;x.beginPath();x.arc(cx,y-11,2.2,0,7);x.fill();line(x,GOLD3,.4)};
 const lampion=(lx,ly,s)=>{x.strokeStyle='#5a1a10';x.lineWidth=.5;x.beginPath();x.moveTo(lx,ly-3);x.lineTo(lx,ly);x.stroke();
  const g=x.createRadialGradient(lx-1.4,ly+4,.5,lx,ly+5,5.6*s);g.addColorStop(0,'#ff8a6a');g.addColorStop(1,'#b81c1c');x.fillStyle=g;x.beginPath();x.ellipse(lx,ly+5,4.4*s,5.4*s,0,0,7);x.fill();line(x,'#6a0f0f',.5);
  x.strokeStyle='rgba(255,210,150,.55)';x.lineWidth=.35;for(const k of [-2,0,2]){x.beginPath();x.moveTo(lx,ly+.2);x.quadraticCurveTo(lx+k*1.8*s,ly+5,lx,ly+10.2*s);x.stroke()}
  x.fillStyle=GOLD2;x.fillRect(lx-1.6,ly-.4,3.2,1.2);x.fillRect(lx-1.6,ly+9.8*s,3.2,1.1);
  x.strokeStyle=GOLD2;x.lineWidth=.5;x.beginPath();x.moveTo(lx,ly+10.8*s);x.lineTo(lx,ly+15*s);x.stroke();x.fillStyle=GOLD1;x.fillRect(lx-.9,ly+14*s,1.8,2.6)};
 const singa=(sx,s)=>{x.save();x.translate(sx,H-7);x.scale(s,1);
  x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,0,8,2,0,0,7);x.fill();
  x.fillStyle=lgx(x,-7,7,'#a9a39a','#d9d3c8','#8f897f');x.fillRect(-6,-4,12,4);line(x,'#4a463e',.5);x.strokeRect(-6,-4,12,4);
  x.fillStyle=lgx(x,-6,6,'#c4beb2','#8f897f','#e4dfd3');x.beginPath();x.moveTo(-4,-4);x.quadraticCurveTo(-6,-12,-3,-15);x.lineTo(3,-15);x.quadraticCurveTo(5,-10,4,-4);x.closePath();x.fill();line(x,'#4a463e',.5);
  x.beginPath();x.arc(0,-17,4.2,0,7);x.fillStyle='#d4cec2';x.fill();line(x,'#4a463e',.5);
  x.fillStyle='#2a1c18';x.beginPath();x.arc(-1.4,-17.4,.6,0,7);x.arc(1.4,-17.4,.6,0,7);x.fill();x.fillStyle='#b81c1c';x.beginPath();x.ellipse(0,-15.6,1.4,.8,0,0,7);x.fill();
  x.fillStyle='#bdb7aa';x.beginPath();x.arc(-4,-20.5,1.6,0,7);x.arc(4,-20.5,1.6,0,7);x.fill();x.restore()};
 /* lantai batu */
 x.fillStyle=lg(x,H-8,H,'#d9cfbc','#9b8f78');x.fillRect(2,H-7,W-4,7);line(x,'#51472f',.5);x.strokeRect(2,H-7,W-4,7);
 x.fillStyle='#e6dcc8';x.fillRect(D-17,H-10,34,3.4);x.fillStyle='#f0e8d6';x.fillRect(D-19,H-7.5,38,1.8);
 /* dinding merah */
 x.fillStyle=lg(x,50,H-7,MERAH[0],MERAH[1]);x.fillRect(12,50,W-24,H-57);line(x,'#5a0f0f',.8);x.strokeRect(12,50,W-24,H-57);
 x.strokeStyle='rgba(255,190,120,.28)';x.lineWidth=.4;for(let yy=56;yy<H-8;yy+=6){x.beginPath();x.moveTo(12,yy);x.lineTo(W-12,yy);x.stroke()}
 /* jendela bulat kiri-kanan */
 for(const s of [-1,1]){const cx=D+s*34;x.beginPath();x.arc(cx,70,9,0,7);x.fillStyle='#3a0a0a';x.fill();line(x,GOLD2,1.4);
  x.beginPath();x.arc(cx,70,6.8,0,7);x.fillStyle=lg(x,63,77,'#ffd36b','#c96a1a');x.fill();line(x,GOLD3,.5);
  x.strokeStyle='#5a2a08';x.lineWidth=.6;for(let i=0;i<4;i++){const a=i*Math.PI/4;x.beginPath();x.moveTo(cx+Math.cos(a)*6.8,70+Math.sin(a)*6.8);x.lineTo(cx-Math.cos(a)*6.8,70-Math.sin(a)*6.8);x.stroke()}
  x.fillStyle=GOLD1;x.beginPath();x.arc(cx,70,1.6,0,7);x.fill()}
 /* pilar merah-emas */
 for(const px of [14,D-17,D+17,W-14]){x.fillStyle=lgx(x,px-3,px+3,'#8c1414','#e24a3a','#ff7a5a');x.fillRect(px-3,46,6,H-7-46);line(x,'#4a0808',.5);x.strokeRect(px-3,46,6,H-7-46);
  x.fillStyle=lg(x,0,1,GOLD1,GOLD2);x.fillRect(px-4.2,46,8.4,3);x.fillRect(px-4.2,H-14,8.4,3.4);x.fillStyle='rgba(255,224,140,.8)';x.fillRect(px-.6,52,1.2,H-69)}
 /* pintu utama merah */
 x.fillStyle='#3a0808';x.fillRect(D-12,56,24,H-7-56);line(x,GOLD2,1.4);x.strokeRect(D-12,56,24,H-7-56);
 for(const s of [-1,1]){const a=s<0?D-11:D+.4;x.fillStyle=lgx(x,a,a+10.6,'#b61e1e','#e8483c');x.fillRect(a,58,10.6,H-7-58);line(x,'#5a0808',.5);x.strokeRect(a,58,10.6,H-7-58);
  x.fillStyle=GOLD1;for(let r=0;r<5;r++)for(let q=0;q<3;q++){x.beginPath();x.arc(a+2+q*3.2,63+r*5.6,.85,0,7);x.fill()}
  x.beginPath();x.arc(a+(s<0?8:2.6),H-26,1.5,0,7);x.fillStyle=GOLD1;x.fill();line(x,GOLD3,.35)}
 x.fillStyle=lg(x,H-18,H-7,'rgba(255,230,140,.0)','rgba(255,222,120,.5)');x.fillRect(D-12,H-30,24,23);
 /* papan nama emas */
 x.fillStyle=lg(x,34,46,'#3a0808','#6a0f0f');rr(x,D-19,38,38,10,1.6);x.fill();line(x,GOLD1,1.1);
 x.fillStyle=GOLD1;x.font='700 6.2px Trebuchet MS,Verdana,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('KLENTENG',D,43.4);
 /* atap bawah dan atas */
 atap(6,W-6,50,6,10,GENT,'#e88a3a');
 /* tingkat dua */
 x.fillStyle=lg(x,22,38,MERAH[0],MERAH[1]);x.fillRect(26,26,W-52,14);line(x,'#5a0f0f',.7);x.strokeRect(26,26,W-52,14);
 for(let i=0;i<5;i++){x.fillStyle='#3a0808';x.fillRect(32+i*13.4,28,6,10);x.strokeStyle=GOLD2;x.lineWidth=.5;x.strokeRect(32+i*13.4,28,6,10);x.fillStyle=GOLD2;x.fillRect(33+i*13.4,30,4,.6);x.fillRect(33+i*13.4,33,4,.6)}
 atap(18,W-18,26,12,13,GENT,'#f09a48');
 /* hiasan puncak */
 naga(D,15);x.fillStyle=GOLD1;x.beginPath();x.moveTo(D,-2);x.lineTo(D+2.4,5);x.lineTo(D-2.4,5);x.closePath();x.fill();line(x,GOLD3,.4);
 x.fillStyle=GOLD2;x.beginPath();x.arc(D-31,10,1.8,0,7);x.arc(D+31,10,1.8,0,7);x.fill();
 /* lampion */
 for(const [lx,ly,s] of [[16,50,1],[D-24,50,1.05],[D+24,50,1.05],[W-16,50,1]])lampion(lx,ly,s);
 /* singa penjaga */
 singa(D-28,1);singa(D+28,-1);
 /* hiolo kecil di depan */
 x.fillStyle='#6a1b0c';x.fillRect(D-4,H-13,8,3);x.fillStyle=lg(x,H-18,H-12,GOLD1,GOLD2);x.beginPath();x.moveTo(D-5.2,H-15);x.lineTo(D-3.6,H-11.4);x.lineTo(D+3.6,H-11.4);x.lineTo(D+5.2,H-15);x.closePath();x.fill();line(x,GOLD3,.4);
 sinar(x,12,50,W-24,H-57);
 return {cv:c,w:W,h:H,door:D,doorW:22}}

/* ================= PURA BALI / KORI AGUNG (112 x 106) ================= */
function pura(){
 const W=112,H=106,{c,x}=mk(W,H),D=56;
 const BT=['#b9ad98','#8d8068'],BT2='#a29682';
 const ijuk=(cx,y,w,h,k)=>{ /* atap ijuk hitam bertingkat */
  x.beginPath();x.moveTo(cx-w/2-3,y);x.quadraticCurveTo(cx-w/2+2,y-2,cx-w*.22,y-h);x.lineTo(cx+w*.22,y-h);x.quadraticCurveTo(cx+w/2-2,y-2,cx+w/2+3,y);x.closePath();
  x.fillStyle=lg(x,y-h,y,'#4a4036','#1c1712');x.fill();line(x,'#0c0907',.6);
  x.save();x.clip();x.strokeStyle='rgba(180,160,120,.28)';x.lineWidth=.35;for(let xx=cx-w/2-2;xx<cx+w/2+3;xx+=1.9){x.beginPath();x.moveTo(cx+(xx-cx)*.45,y-h);x.lineTo(xx,y+1);x.stroke()}x.restore();
  x.fillStyle=lg(x,y,y+2.4,'#caa24a','#8a6420');x.fillRect(cx-w/2-3,y,w+6,2.4);line(x,'#4a3008',.35);x.strokeRect(cx-w/2-3,y,w+6,2.4)};
 const hiasanBatu=(cx,y,w,h)=>{ /* pahatan ukiran */
  x.strokeStyle='rgba(60,48,30,.5)';x.lineWidth=.4;for(let i=0;i<4;i++){const xx=cx-w/2+3+i*(w-6)/3;x.beginPath();x.arc(xx,y+h/2,Math.min(3,h/3),0,7);x.stroke();x.beginPath();x.moveTo(xx+2.6,y+h/2);x.quadraticCurveTo(xx+4.4,y+h*.2,xx+6,y+h/2);x.stroke()}};
 const poleng=(cx,y,w,h)=>{x.save();x.beginPath();x.rect(cx-w/2,y,w,h);x.clip();for(let r=0;r<Math.ceil(h/2.2);r++)for(let q=0;q<Math.ceil(w/2.2);q++){x.fillStyle=(r+q)%2?'#f4f1e8':'#1c1a18';x.fillRect(cx-w/2+q*2.2,y+r*2.2,2.2,2.2)}x.restore();line(x,'#2a1c10',.4);x.strokeRect(cx-w/2,y,w,h)};
 const arca=(sx,s)=>{x.save();x.translate(sx,H-8);x.scale(s,1);
  x.fillStyle='rgba(0,0,0,.2)';x.beginPath();x.ellipse(0,0,7,1.8,0,0,7);x.fill();
  x.fillStyle=lgx(x,-6,6,'#8d8068','#c1b49c','#7b6f58');x.fillRect(-5,-5,10,5);line(x,'#3a3020',.45);x.strokeRect(-5,-5,10,5);
  x.fillStyle=lgx(x,-5,5,'#a79b85','#756a54','#c8bca5');x.beginPath();x.moveTo(-4,-5);x.quadraticCurveTo(-5,-12,-2.6,-14);x.lineTo(2.6,-14);x.quadraticCurveTo(5,-12,4,-5);x.closePath();x.fill();line(x,'#3a3020',.45);
  x.beginPath();x.arc(0,-16.6,3.4,0,7);x.fillStyle='#b8ac94';x.fill();line(x,'#3a3020',.45);
  x.fillStyle='#d9d3c3';x.fillRect(-2.6,-14.3,5.2,1.6);poleng(0,-11.5,5.4,4.4); /* kain poleng di pinggang */
  x.fillStyle='#e8c44a';x.beginPath();x.moveTo(-3,-19.6);x.lineTo(0,-23.4);x.lineTo(3,-19.6);x.closePath();x.fill();line(x,'#8a5d08',.3);
  x.fillStyle='#1a1410';x.beginPath();x.arc(-1.1,-16.8,.5,0,7);x.arc(1.1,-16.8,.5,0,7);x.fill();x.restore()};
 /* lantai dan tangga batu */
 x.fillStyle=lg(x,H-9,H,'#cfc4ae','#8f836c');x.fillRect(2,H-8,W-4,8);line(x,'#4a4030',.5);x.strokeRect(2,H-8,W-4,8);
 for(let i=0;i<3;i++){x.fillStyle=i%2?'#d8cdb7':'#c7bca5';x.fillRect(D-15+i*2,H-11+i*1.5,30-i*4,3.4);line(x,'#51472f',.35);x.strokeRect(D-15+i*2,H-11+i*1.5,30-i*4,3.4)}
 /* tembok penyengker kiri-kanan (batu bata merah-abu) */
 for(const s of [-1,1]){const a=s<0?6:W-34;
  bata(x,a,58,28,H-66,'#b4713f','rgba(70,30,10,.5)',6,3.4);x.strokeStyle='#5a2c10';x.lineWidth=.7;x.strokeRect(a,58,28,H-66);
  x.fillStyle=lg(x,52,58,'#cfc4ae','#9b8f78');x.fillRect(a-2,53,32,5);line(x,'#4a4030',.45);x.strokeRect(a-2,53,32,5);
  x.fillStyle=BT2;x.fillRect(a+2,66,24,13);line(x,'#4a4030',.45);x.strokeRect(a+2,66,24,13);hiasanBatu(a+14,66,24,13);
  /* hiasan puncak tembok */
  for(const q of [a+3,a+14,a+25]){x.fillStyle=lg(x,45,53,'#d8cdb7','#9b8f78');x.beginPath();x.moveTo(q-3,53);x.lineTo(q,46);x.lineTo(q+3,53);x.closePath();x.fill();line(x,'#4a4030',.4)}
  sinar(x,a,58,28,H-66)}
 /* badan kori agung: batu padas */
 bata(x,D-24,40,48,H-48,BT[0],'rgba(60,48,30,.45)',8,4);
 x.fillStyle=lg(x,40,H-8,'rgba(255,255,255,.12)','rgba(0,0,0,.28)');x.fillRect(D-24,40,48,H-48);
 x.strokeStyle='#4a4030';x.lineWidth=.8;x.strokeRect(D-24,40,48,H-48);
 /* pilar samping bertingkat */
 for(const s of [-1,1]){const a=s<0?D-28:D+20;for(let i=0;i<4;i++){x.fillStyle=lg(x,0,1,'#cdc2ab','#9b8f78');x.fillRect(a+(s<0?i*.6:-i*.6),44+i*14,8-i*1.2,12.4);line(x,'#4a4030',.4);x.strokeRect(a+(s<0?i*.6:-i*.6),44+i*14,8-i*1.2,12.4)}}
 /* ambang pintu dan kepala Kala */
 x.fillStyle='#2a1a0e';x.beginPath();x.moveTo(D-10,H-8);x.lineTo(D-10,62);x.quadraticCurveTo(D,52,D+10,62);x.lineTo(D+10,H-8);x.closePath();x.fill();line(x,'#e0b030',1.1);
 for(const s of [-1,1]){const a=s<0?D-9:D+.4;x.fillStyle=lgx(x,a,a+8.6,'#5a3418','#8a5528');x.beginPath();x.moveTo(a,H-8);x.lineTo(a,s<0?62.4:63);x.quadraticCurveTo(s<0?a+4.6:a+4,s<0?58.4:58.8,s<0?a+8.6:a+8.6,s<0?59.6:62.4);x.lineTo(a+8.6,H-8);x.closePath();x.fill();line(x,'#2a1408',.5);
  x.strokeStyle='#e0b030';x.lineWidth=.5;for(let r=0;r<4;r++){x.strokeRect(a+1.2,66+r*6.4,6.2,5)}x.fillStyle='#ffd24a';x.beginPath();x.arc(s<0?a+7.4:a+1.2,H-24,1.2,0,7);x.fill()}
 x.fillStyle=lg(x,H-24,H-8,'rgba(255,225,140,0)','rgba(255,215,110,.45)');x.fillRect(D-10,H-30,20,22);
 /* kepala Bhoma/Kala di atas pintu */
 x.fillStyle=lg(x,46,60,'#b9ad98','#7b6f58');x.beginPath();x.ellipse(D,52,12,6.4,0,0,7);x.fill();line(x,'#3a3020',.6);
 x.fillStyle='#f4f1e8';x.beginPath();x.arc(D-4.4,50.6,2.1,0,7);x.arc(D+4.4,50.6,2.1,0,7);x.fill();x.fillStyle='#1a1410';x.beginPath();x.arc(D-4.4,50.8,1,0,7);x.arc(D+4.4,50.8,1,0,7);x.fill();
 x.fillStyle='#f4f1e8';x.beginPath();x.moveTo(D-4,54);x.lineTo(D-2.6,58);x.lineTo(D-1.4,54);x.moveTo(D+4,54);x.lineTo(D+2.6,58);x.lineTo(D+1.4,54);x.fill();x.fillStyle='#b81c1c';x.beginPath();x.ellipse(D,55,2.4,1.2,0,0,7);x.fill();
 /* tingkat atap kori agung */
 ijuk(D,40,52,7,0);
 x.fillStyle=BT[0];x.fillRect(D-17,26,34,8);line(x,'#4a4030',.6);x.strokeRect(D-17,26,34,8);hiasanBatu(D,26,34,8);
 ijuk(D,26,42,8,1);
 x.fillStyle=BT2;x.fillRect(D-10,14,20,7);line(x,'#4a4030',.5);x.strokeRect(D-10,14,20,7);
 ijuk(D,14,28,7,2);
 /* puncak */
 x.fillStyle=lg(x,2,7,GOLD1,GOLD2);x.beginPath();x.moveTo(D,0);x.lineTo(D+3,6);x.lineTo(D-3,6);x.closePath();x.fill();line(x,GOLD3,.4);
 /* umbul-umbul merah-putih-kuning di kedua sisi */
 for(const s of [-1,1]){const px=D+s*46;x.strokeStyle='#6a4a22';x.lineWidth=1.2;x.beginPath();x.moveTo(px,H-8);x.lineTo(px,18);x.stroke();
  for(let i=0;i<3;i++){x.fillStyle=['#c62828','#fafafa','#f2b705'][i];x.beginPath();x.moveTo(px,20+i*9);x.quadraticCurveTo(px+s*8,24+i*9,px+s*13,29+i*9);x.lineTo(px,27+i*9);x.closePath();x.fill();line(x,'#3a2410',.3)}
  x.fillStyle=GOLD1;x.beginPath();x.arc(px,17,1.6,0,7);x.fill()}
 /* arca penjaga */
 arca(D-26,1);arca(D+26,-1);
 /* canang sari di tangga */
 for(const [qx,qc] of [[D-6,'#ff6fa1'],[D+6,'#ffd23d']]){x.fillStyle='#7bbf5a';x.beginPath();x.ellipse(qx,H-9.4,2.6,1.1,0,0,7);x.fill();x.fillStyle=qc;x.beginPath();x.arc(qx,H-10.4,1,0,7);x.fill()}
 sinar(x,D-24,40,48,H-48);
 return {cv:c,w:W,h:H,door:D,doorW:20}}

const cache={};
window.IbadahBgn={
 data:{
  masjid:{id:'masjid',nama:'Masjid',ikon:'🕌',x:4,sc:.78,src:'../ibadah/masjid.html',warna:'#1f9f87',buat:masjid},
  gereja:{id:'gereja',nama:'Gereja',ikon:'⛪',x:170,sc:.78,src:'../ibadah/gereja.html',warna:'#b3322a',buat:gereja},
  pura:{id:'pura',nama:'Pura',ikon:'🛕',x:302,sc:.78,src:'../ibadah/hindu.html',warna:'#e8a317',buat:pura},
  klenteng:{id:'klenteng',nama:'Klenteng',ikon:'🏮',x:406,sc:.78,src:'../ibadah/klenteng.html',warna:'#d62a2a',buat:klenteng}},
 /* gambar sprite sekali saja */
 sprite(id){return cache[id]||(cache[id]=this.data[id].buat())}
};
})();
