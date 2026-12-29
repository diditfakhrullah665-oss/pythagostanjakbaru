/* Perluasan Desa DI SAPA: zona selatan (sungai+jembatan, alun-alun, taman bermain, kebun & sawah, gapura)
   dan dekor yang lebih kaya untuk seluruh desa. Dipanggil dari game.js: DesaExt.build({...}) */
(function(){
'use strict';
const X={};
const FC=['#ffffff','#ffd23f','#ff8fb1','#ff5a5f','#b38cff','#6ec6ff','#ffb347'];

X.build=function(E){
 const g=E.g,TS=E.TS,objs=E.objs,addCol=E.addCol,addTree=E.addTree,ponds=E.ponds,PATH=E.PATH,WW=E.WW,WH=E.WH,
       pathRect=E.pathRect,colliders=E.colliders,tm=()=>E.T(),rng=E.mulberry(20261226);
 const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)};
 const ell=(c,x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()};
 const lamps=[],occ=new Uint8Array(WW*WH);
 const mark=(x0,y0,x1,y1)=>{for(let y=Math.max(0,y0);y<=Math.min(WH-1,y1);y++)for(let x=Math.max(0,x0);x<=Math.min(WW-1,x1);x++)occ[y*WW+x]=1};
 const px2t=v=>Math.floor(v/TS);

 /* ===== 1. jalan baru + tepi jalan ===== */
 pathRect(1,32,32,33);            // jalan desa di belakang tempat ibadah
 pathRect(16,34,17,57);           // jalan tengah ke selatan
 (function edges(){
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){if(!PATH[y*40+x])continue;
   const nb=(dx,dy)=>{const xx=x+dx,yy=y+dy;return xx<0||yy<0||xx>=WW||yy>=WH||PATH[yy*40+xx]};
   const A=x*TS,B=y*TS;
   if(!nb(0,-1)){rect(g,A,B,TS,2,'rgba(96,66,34,.5)');rect(g,A,B-1,TS,1,'rgba(40,90,30,.45)')}
   if(!nb(0,1)){rect(g,A,B+TS-2,TS,2,'rgba(96,66,34,.5)');rect(g,A,B+TS,TS,1,'rgba(30,70,25,.4)')}
   if(!nb(-1,0)){rect(g,A,B,2,TS,'rgba(96,66,34,.5)');rect(g,A-1,B,1,TS,'rgba(40,90,30,.4)')}
   if(!nb(1,0)){rect(g,A+TS-2,B,2,TS,'rgba(96,66,34,.5)');rect(g,A+TS,B,1,TS,'rgba(40,90,30,.4)')}
   if(rng()<.5){const ox=A+2+Math.floor(rng()*11),oy=B+2+Math.floor(rng()*11);rect(g,ox,oy,2,1,'#b79c6a');rect(g,ox,oy+1,2,1,'#8a6e42')}
  }})();

 /* ===== helper objek ===== */
 const sign=(x,y,txt,w)=>{w=w||56;objs.push({y:y+8,draw:c=>{rect(c,x-1,y,2,9,'#5b3a26');rect(c,x-w/2,y-9,w,10,'#a9783f');rect(c,x-w/2,y-9,w,1,'#c99a5a');rect(c,x-w/2,y,w,1,'#5b3a26');c.font='bold 5px sans-serif';c.textAlign='center';c.fillStyle='#3a2410';c.fillText(txt,x,y-2)}});addCol(x-2,y+4,4,4)};
 const lamp=(x,y)=>{lamps.push([x,y-22,42]);objs.push({y,draw:c=>{ell(c,x,y+1,5,2,'rgba(0,0,0,.25)');rect(c,x-3,y-2,6,3,'#2f2f3a');rect(c,x-1,y-20,2,19,'#3b3b46');rect(c,x-5,y-29,10,2,'#2f2f3a');rect(c,x-4,y-27,8,7,'#2f2f3a');rect(c,x-3,y-26,6,5,'#ffe9a0');rect(c,x-1,y-26,2,5,'#fff6cf')}});addCol(x-3,y-3,6,4)};
 const bench=(x,y)=>{objs.push({y:y+5,draw:c=>{ell(c,x,y+6,13,3,'rgba(0,0,0,.2)');rect(c,x-12,y-8,24,3,'#7a4f26');rect(c,x-12,y-5,24,2,'#9a6b3a');rect(c,x-12,y-2,24,4,'#b07a42');rect(c,x-12,y+2,24,1,'#6e4724');rect(c,x-11,y+2,2,4,'#3b3b46');rect(c,x+9,y+2,2,4,'#3b3b46')}});addCol(x-12,y-2,24,6)};
 const flagpole=(x,y)=>{objs.push({y,draw:c=>{const t=tm()/300;ell(c,x,y+1,5,2,'rgba(0,0,0,.25)');rect(c,x-1,y-56,2,57,'#d9d9e0');rect(c,x-2,y-58,4,3,'#f2c94c');
  for(let i=0;i<24;i++){const w=Math.sin(t+i*.45)*(1+i*.07);rect(c,x+1+i,y-54+w,1,6,'#e0252d');rect(c,x+1+i,y-48+w,1,6,'#ffffff')}}});addCol(x-3,y-3,6,4)};
 const planter=(x,y)=>{rect(g,x-14,y-4,28,10,'#7a3b2a');rect(g,x-14,y-4,28,3,'#c26a4a');rect(g,x-12,y-2,24,3,'#3f2a1a');
  for(let i=0;i<7;i++){const fx=x-11+i*3.6,fy=y-5-Math.floor(rng()*3);rect(g,fx,fy,2,2,FC[Math.floor(rng()*FC.length)]);rect(g,fx,fy+2,1,2,'#3f8f3a')}
  addCol(x-14,y-4,28,10)};

 /* ===== 2. sungai + jembatan ===== */
 const RV=[[0,35,14,38],[19,35,33,38]];
 RV.forEach(p=>{const x=p[0]*TS,y=p[1]*TS,w=(p[2]-p[0]+1)*TS,h=(p[3]-p[1]+1)*TS;
  rect(g,x-4,y-4,w+8,h+8,'#a98f5a');rect(g,x-3,y-3,w+6,h+6,'#d9c58d');
  ponds.push(p);addCol(x,y,w,h);mark(p[0]-1,p[1]-1,p[2]+1,p[3]+1)});
 E.drawPonds(0);
 (function bridge(){
  const bx=15*TS,by=34*TS,bw=4*TS,bh=6*TS;
  rect(g,bx,by,bw,bh,'#a8763e');
  for(let yy=by;yy<by+bh;yy+=4){rect(g,bx,yy,bw,1,'#6e4724');if(((yy-by)/4)%2)rect(g,bx+5,yy+1,bw-10,2,'#b98648');else rect(g,bx+5,yy+2,bw-10,1,'#b98648')}
  rect(g,bx,by,3,bh,'#5b3a26');rect(g,bx+bw-3,by,3,bh,'#5b3a26');
  rect(g,bx-1,by-1,bw+2,1,'rgba(0,0,0,.25)');rect(g,bx-1,by+bh,bw+2,2,'rgba(0,0,0,.25)');
  const y0=35*TS-6,y1=39*TS+6;
  [bx,bx+bw-4].forEach(rx=>{rect(g,rx+1,y0,2,y1-y0,'#c98f50');for(let yy=y0;yy<=y1;yy+=16){rect(g,rx-1,yy,6,6,'#6b4423');rect(g,rx,yy,4,2,'#9a6b3a')}addCol(rx,y0,4,y1-y0)});
  mark(15,34,18,39);
  lamp(bx-8,34*TS+14);lamp(bx+bw+8,34*TS+14);lamp(bx+bw+8,39*TS+12);
 })();
 /* alang-alang & batu di tepi sungai */
 for(let i=0;i<34;i++){const top=rng()<.5,x=Math.floor(rng()*34)*TS+Math.floor(rng()*14),y=top?34*TS+3+Math.floor(rng()*6):39*TS+6+Math.floor(rng()*8);
  if(x>14*TS&&x<19*TS+10)continue;rect(g,x,y,1,9,'#5a8a3a');rect(g,x+1,y+2,1,7,'#6fa046');rect(g,x-1,y,3,4,'#7a4a2a')}
 [[30,566],[120,628],[190,556],[350,630],[470,556],[510,628],[60,630]].forEach(([x,y])=>{ell(g,x,y,5,3,'#8a8a92');ell(g,x-1,y-1,4,2,'#b4b4bc')});
 /* teratai + bebek */
 const lily=(x,y,ph)=>{objs.push({y:y+1,draw:c=>{const b=Math.sin(tm()/700+ph)*.6;ell(c,x,y+b,6,3,'#2f8f45');ell(c,x,y+b-.5,5,2.4,'#47b35e');rect(c,x,y+b-1,1,1,'#2f8f45');if(ph>1){ell(c,x,y+b-1.5,2,1.4,'#ff8fb1');rect(c,x,y+b-2,1,1,'#ffe66d')}}})};
 [[56,584,0],[150,604,2],[104,570,1],[190,590,3],[350,588,2],[432,572,0],[498,604,3],[392,606,1]].forEach(a=>lily(a[0],a[1],a[2]));
 const duck=(cx,cy,amp,sp,ph)=>{objs.push({get y(){return cy+1},draw:c=>{const t=tm()/1000*sp+ph,x=cx+Math.sin(t)*amp,dir=Math.cos(t)>=0?1:-1,b=Math.sin(tm()/260+ph)*.5;
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();c.ellipse(x,cy+3,9,3,0,0,7);c.stroke();
  ell(c,x,cy+2+b,6,3.2,'#f4f1ea');ell(c,x-dir*5,cy+b,2.4,1.8,'#e6e0d2');rect(c,x+dir*4-1,cy-3+b,3,4,'#f4f1ea');rect(c,x+dir*4-1,cy-5+b,4,3,'#2e8b57');
  rect(c,x+dir*(dir>0?7:-8),cy-3+b,2,1,'#f2a33a');rect(c,x+dir*5,cy-4+b,1,1,'#222')}})};
 duck(110,586,78,.35,0);duck(70,608,44,.5,2);duck(430,596,70,.3,1);

 /* ===== 3. alun-alun ===== */
 const FX=17*TS,FY=47*TS;
 (function plaza(){
  const x0=11*TS,y0=41*TS,w=12*TS,h=12*TS;
  rect(g,x0-3,y0-3,w+6,h+6,'#6f5d46');rect(g,x0-1,y0-1,w+2,h+2,'#e0d2b4');rect(g,x0,y0,w,h,'#cdbb9c');
  for(let r=0;r<h/8;r++){const yy=y0+r*8;rect(g,x0,yy,w,1,'#b6a283');const off=(r%2)*8;for(let xx=x0+off;xx<x0+w;xx+=16)rect(g,xx,yy,1,8,'#b6a283')}
  for(let i=0;i<120;i++){const bx=x0+Math.floor(rng()*(w/8))*8+1,by=y0+Math.floor(rng()*(h/8))*8+1;rect(g,bx,by,6,6,rng()<.5?'rgba(255,255,255,.14)':'rgba(120,90,50,.12)')}
  g.save();ell(g,FX,FY+4,78,48,'#d9c9ac');g.strokeStyle='#a8946e';g.lineWidth=2;g.beginPath();g.ellipse(FX,FY+4,78,48,0,0,7);g.stroke();
  g.lineWidth=1;g.beginPath();g.ellipse(FX,FY+4,62,38,0,0,7);g.stroke();g.beginPath();g.ellipse(FX,FY+4,46,28,0,0,7);g.stroke();
  g.strokeStyle='rgba(168,148,110,.7)';for(let k=0;k<8;k++){const a=k*Math.PI/4;g.beginPath();g.moveTo(FX+Math.cos(a)*46,FY+4+Math.sin(a)*28);g.lineTo(FX+Math.cos(a)*78,FY+4+Math.sin(a)*48);g.stroke()}
  for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;ell(g,FX+Math.cos(a)*62,FY+4+Math.sin(a)*38,3,2,k%2?'#e0252d':'#f4f1ea')}
  g.restore();
  mark(11,41,22,52);
  objs.push({y:FY+16,draw:c=>{const t=tm()/1000;
   ell(c,FX+3,FY+17,34,11,'rgba(0,0,0,.25)');ell(c,FX,FY+8,31,15,'#8f8f9c');ell(c,FX,FY+5,31,15,'#bdbdca');ell(c,FX,FY+6,26,12,'#6f7a8f');ell(c,FX,FY+6,24,11,'#4aa3df');
   c.save();c.lineWidth=1;for(let k=0;k<3;k++){const r=(t*.5+k/3)%1;c.strokeStyle='rgba(255,255,255,'+(.55*(1-r)).toFixed(2)+')';c.beginPath();c.ellipse(FX,FY+6,5+r*18,2.5+r*8,0,0,7);c.stroke()}c.restore();
   rect(c,FX-4,FY-12,8,18,'#a9a9b8');rect(c,FX-4,FY-12,2,18,'#c8c8d6');ell(c,FX,FY-12,9,3.5,'#cfcfdc');rect(c,FX-2,FY-22,4,10,'#a9a9b8');ell(c,FX,FY-22,5,2.2,'#cfcfdc');
   c.fillStyle='rgba(222,244,255,.92)';
   for(let i=0;i<12;i++){const a=i/12*6.2832+t*.6;for(let j=0;j<3;j++){const u=((t*1.1+i*.083+j*.09)%1);const px=FX+Math.cos(a)*u*22,py=FY-24-30*u+60*u*u+Math.sin(a)*u*8;c.fillRect(Math.round(px),Math.round(py),2,2)}}
   c.fillStyle='rgba(222,244,255,.8)';for(let j=0;j<6;j++){const u=((t*1.4+j*.17)%1);c.fillRect(Math.round(FX+Math.sin(j*2.1)*2),Math.round(FY-26+u*30),1,3)}
  }});
  addCol(FX-30,FY+2,60,18);
  flagpole(x0+14,y0+16);flagpole(x0+w-14,y0+16);
  planter(x0+55,y0+10);planter(x0+w-55,y0+10);planter(x0+55,y0+h-8);planter(x0+w-55,y0+h-8);
  [[x0+14,y0+66],[x0+w-14,y0+66],[x0+14,y0+h-30],[x0+w-14,y0+h-30]].forEach(a=>lamp(a[0],a[1]));
  bench(x0+16,FY+4);bench(x0+w-16,FY+4);bench(x0+44,y0+h-14);bench(x0+w-44,y0+h-14);
  sign(230,y0-9,'Alun-Alun',46);
 })();

 /* ===== 4. taman bermain ===== */
 (function play(){
  const x0=1*TS,y0=41*TS,w=9*TS,h=12*TS;
  rect(g,x0-3,y0-3,w+6,h+6,'#6e4724');rect(g,x0-1,y0-1,w+2,h+2,'#8a5a30');rect(g,x0,y0,w,h,'#d9b979');
  for(let i=0;i<260;i++){rect(g,x0+Math.floor(rng()*(w-2)),y0+Math.floor(rng()*(h-2)),2,1,rng()<.5?'#c9a35e':'#e8cc92')}
  for(let xx=x0-3;xx<x0+w+3;xx+=12){rect(g,xx,y0-3,10,3,((xx/12)|0)%2?'#7a4f26':'#8a5a30');rect(g,xx,y0+h,10,3,((xx/12)|0)%2?'#7a4f26':'#8a5a30')}
  for(let yy=y0;yy<y0+h;yy+=12){rect(g,x0-3,yy,3,10,((yy/12)|0)%2?'#7a4f26':'#8a5a30');rect(g,x0+w,yy,3,10,((yy/12)|0)%2?'#7a4f26':'#8a5a30')}
  mark(1,41,9,52);
  const swing=(x,y)=>{objs.push({y,draw:c=>{const t=tm()/1000;c.save();ell(c,x,y+1,32,4,'rgba(0,0,0,.2)');
   c.strokeStyle='#d94f3d';c.lineWidth=2.4;for(const sx of [-26,26]){c.beginPath();c.moveTo(x+sx,y-32);c.lineTo(x+sx-5,y);c.moveTo(x+sx,y-32);c.lineTo(x+sx+5,y);c.stroke()}
   rect(c,x-28,y-34,56,3,'#b73a2a');
   for(let i=0;i<3;i++){const sx=x-14+i*14,a=Math.sin(t*1.6+i*1.3)*(.34-i*.06),ex=sx+Math.sin(a)*24,ey=y-32+Math.cos(a)*24;
    c.strokeStyle='#666';c.lineWidth=1;c.beginPath();c.moveTo(sx-3,y-32);c.lineTo(ex-3,ey);c.moveTo(sx+3,y-32);c.lineTo(ex+3,ey);c.stroke();rect(c,ex-5,ey,10,3,['#2f80ed','#f2c94c','#27ae60'][i])}
   c.restore()}});addCol(x-33,y-4,12,5);addCol(x+21,y-4,12,5)};
  const slide=(x,y)=>{objs.push({y,draw:c=>{ell(c,x+4,y+1,26,4,'rgba(0,0,0,.2)');
   rect(c,x-20,y-30,18,30,'#c66a2a');rect(c,x-20,y-30,18,3,'#e08a4a');rect(c,x-18,y-18,14,18,'#7a3f14');
   c.fillStyle='#e0252d';c.beginPath();c.moveTo(x-23,y-30);c.lineTo(x-11,y-42);c.lineTo(x+1,y-30);c.closePath();c.fill();
   c.save();c.strokeStyle='#8a5a30';c.lineWidth=1;for(let k=0;k<4;k++){c.beginPath();c.moveTo(x-25,y-4-k*6);c.lineTo(x-21,y-4-k*6);c.stroke()}c.restore();
   c.fillStyle='#3aa0e8';c.beginPath();c.moveTo(x-2,y-26);c.lineTo(x+4,y-26);c.lineTo(x+30,y-2);c.lineTo(x+22,y-2);c.closePath();c.fill();
   c.fillStyle='#8fd0ff';c.beginPath();c.moveTo(x+1,y-26);c.lineTo(x+4,y-26);c.lineTo(x+28,y-3);c.lineTo(x+25,y-3);c.closePath();c.fill()}});addCol(x-22,y-8,22,9);addCol(x+20,y-4,12,5)};
  const seesaw=(x,y)=>{objs.push({y,draw:c=>{const a=Math.sin(tm()/700)*.2;ell(c,x,y+1,28,4,'rgba(0,0,0,.2)');
   c.save();c.translate(x,y-9);c.rotate(a);rect(c,-26,-2,52,4,'#e8b84a');rect(c,-26,-2,52,1,'#f6d77a');rect(c,-26,-6,3,5,'#d94f3d');rect(c,23,-6,3,5,'#d94f3d');c.restore();
   c.fillStyle='#7a4f26';c.beginPath();c.moveTo(x-6,y);c.lineTo(x,y-10);c.lineTo(x+6,y);c.closePath();c.fill()}});addCol(x-6,y-4,12,5)};
  const merry=(x,y)=>{objs.push({y,draw:c=>{const t=tm()/1000,cy=y-5;ell(c,x,y+1,24,7,'rgba(0,0,0,.22)');ell(c,x,cy+2,22,10,'#6b4423');
   const cols=['#e0252d','#f2c94c','#2f80ed','#27ae60','#e0252d','#f2c94c'];
   for(let k=0;k<6;k++){c.fillStyle=cols[k];c.beginPath();c.moveTo(x,cy);c.ellipse(x,cy,20,9,0,k*Math.PI/3+t*1.1,(k+1)*Math.PI/3+t*1.1);c.closePath();c.fill()}
   c.save();c.strokeStyle='#e8e8ee';c.lineWidth=1.4;for(let k=0;k<3;k++){const a=k*Math.PI*2/3+t*1.1;c.beginPath();c.moveTo(x+Math.cos(a)*17,cy+Math.sin(a)*8);c.lineTo(x+Math.cos(a)*17,cy+Math.sin(a)*8-7);c.stroke()}c.restore();
   ell(c,x,cy-1,3,1.6,'#e8e8ee')}});addCol(x-20,y-12,40,14)};
  swing(58,704);slide(124,716);seesaw(54,778);merry(118,788);
  /* bak pasir + ember + istana pasir */
  rect(g,36,812,44,26,'#8a5a30');rect(g,38,814,40,22,'#f0d58a');for(let i=0;i<24;i++)rect(g,38+Math.floor(rng()*38),814+Math.floor(rng()*20),2,1,'#d8bc6a');
  g.fillStyle='#e0c070';g.beginPath();g.moveTo(50,830);g.lineTo(56,820);g.lineTo(62,830);g.closePath();g.fill();rect(g,53,826,6,4,'#cfae5c');rect(g,66,826,5,5,'#e0252d');rect(g,66,826,5,1,'#ff7b72');
  addCol(34,810,48,30);
  /* bola */
  ell(g,92,754,3,3,'#f4f1ea');rect(g,91,752,2,1,'#e0252d');rect(g,90,755,3,1,'#e0252d');
  bench(124,838);lamp(24,664);
  sign(88,y0-9+2,'Taman Bermain',64);
 })();

 /* ===== 5. sawah + kebun ===== */
 (function farm(){
  const x0=24*TS;
  /* sawah */
  rect(g,x0-2,656,138,112,'#6b4f2a');rect(g,x0-2,656,138,2,'#9a7a48');
  const PD=[[x0+2,660,62,44,0],[x0+72,660,62,44,1],[x0+2,712,62,44,1],[x0+72,712,62,44,0]];
  PD.forEach(([px,py,w,h,gold])=>{
   rect(g,px,py,w,h,'#86b9c9');rect(g,px,py,w,2,'#6aa0b4');
   for(let yy=py+6;yy<py+h;yy+=9)rect(g,px,yy,w,1,'rgba(255,255,255,.18)');
   addCol(px,py,w,h);
   const R=5,C=8;
   objs.push({y:py+h+1,draw:c=>{const t=tm()/1000;
    for(let r=0;r<R;r++)for(let k=0;k<C;k++){const tx=px+6+k*7.4+(r%2)*3.4,ty=py+9+r*8,sw=Math.sin(t*2.1+k*.55+r*.9)*1.3;
     const a=gold?'#d8b030':'#5fae2e',b=gold?'#f0cf4a':'#7cc243',d=gold?'#b8901e':'#6fba35';
     rect(c,tx-2+sw*.6,ty-4,1,5,a);rect(c,tx+sw,ty-6,1,7,b);rect(c,tx+2+sw*.6,ty-4,1,5,d);if(gold)rect(c,tx+sw,ty-7,2,2,'#f8e07a')}}})});
  mark(24,41,32,48);
  /* orang-orangan sawah */
  const scx=x0+68,scy=714;objs.push({y:scy+4,draw:c=>{const sw=Math.sin(tm()/900)*1.2;ell(c,scx,scy+3,7,2,'rgba(0,0,0,.25)');rect(c,scx-1,scy-26,2,30,'#7a4f26');rect(c,scx-12,scy-20+sw*.3,24,2,'#7a4f26');
   rect(c,scx-5,scy-22,10,12,'#d94f3d');rect(c,scx-6,scy-20,2,10,'#d94f3d');rect(c,scx+4,scy-20,2,10,'#d94f3d');rect(c,scx-5,scy-22,10,2,'#b73a2a');
   ell(c,scx,scy-28,5,5,'#e8c58a');rect(c,scx-2,scy-29,1,1,'#222');rect(c,scx+1,scy-29,1,1,'#222');rect(c,scx-1,scy-26,3,1,'#a03a2a');
   rect(c,scx-8,scy-34,16,2,'#c9a14a');rect(c,scx-5,scy-39,10,5,'#d8b25a');rect(c,scx-5,scy-35,10,1,'#8a6a2a')}});
  addCol(scx-3,scy,6,4);
  /* burung terbang */
  [0,1,2].forEach(i=>objs.push({y:742,draw:c=>{const t=tm()/1000,x=x0-10+((t*14+i*52)%170),y=700+i*14+Math.sin(t*1.3+i)*6,f=Math.sin(t*9+i*2)*3;
   c.save();c.strokeStyle='#2a2330';c.lineWidth=1.2;c.beginPath();c.moveTo(x-4,y+f);c.lineTo(x,y);c.lineTo(x+4,y+f);c.stroke();c.restore()}}));
  /* gubuk */
  const hx=x0+104,hy=800;objs.push({y:hy,draw:c=>{ell(c,hx,hy+1,26,4,'rgba(0,0,0,.22)');
   rect(c,hx-18,hy-18,36,18,'#d8bf7a');for(let k=0;k<9;k++)rect(c,hx-18+k*4,hy-18,1,18,'#b89e5a');rect(c,hx-18,hy-18,36,2,'#a98a4a');
   rect(c,hx-5,hy-13,10,13,'#4a3018');rect(c,hx-5,hy-13,10,1,'#2f1d0e');rect(c,hx+8,hy-14,7,6,'#7a5a2e');rect(c,hx+9,hy-13,5,4,'#bfe6ff');
   c.fillStyle='#c9a14a';c.beginPath();c.moveTo(hx-25,hy-16);c.lineTo(hx,hy-40);c.lineTo(hx+25,hy-16);c.closePath();c.fill();
   c.fillStyle='#ddb85c';c.beginPath();c.moveTo(hx-22,hy-17);c.lineTo(hx,hy-37);c.lineTo(hx+2,hy-37);c.lineTo(hx-18,hy-17);c.closePath();c.fill();
   c.save();c.strokeStyle='#a98238';c.lineWidth=1;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(hx+k*3,hy-36+Math.abs(k)*2);c.lineTo(hx+k*7,hy-17);c.stroke()}c.restore();
   rect(c,hx-1,hy-41,2,4,'#7a4f26')}});addCol(hx-20,hy-18,40,18);
  /* kebun sayur */
  const FT=812,FB=906,FL=x0,FR=x0+134;
  rect(g,FL,FT,FR-FL,FB-FT,'#7fb04a');rect(g,FL,FT,FR-FL,FB-FT,'rgba(60,110,30,.25)');
  const beds=[[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[6,6],[7,7],[8,8]];
  const types=['tom','kol','wor','ter','cab','jag','kol','tom','wor'];
  beds.forEach(([i],bi)=>{const col=i%3,row=Math.floor(i/3),bx=FL+6+col*44,by=FT+8+row*28,bw=38,bh=18;
   rect(g,bx-1,by-1,bw+2,bh+2,'#8a5a30');rect(g,bx,by,bw,bh,'#5a3d22');for(let k=3;k<bh;k+=5)rect(g,bx,by+k,bw,1,'#4b3320');
   const ty=types[bi];
   for(let k=0;k<6;k++){const cx=bx+4+k*6.4,cy=by+9;
    if(ty==='tom'){rect(g,cx,cy-6,1,10,'#b79a5a');ell(g,cx,cy-1,3,3,'#3f9f3a');rect(g,cx-2,cy-2,1,1,'#e0392d');rect(g,cx+1,cy,1,1,'#e0392d')}
    else if(ty==='kol'){ell(g,cx,cy,3.4,3,'#a6d96a');ell(g,cx-.5,cy-.8,1.8,1.4,'#d4f0a0')}
    else if(ty==='wor'){rect(g,cx-1,cy-3,1,3,'#4caf50');rect(g,cx+1,cy-3,1,3,'#3f9f3a');rect(g,cx,cy-4,1,4,'#5fc060');rect(g,cx-1,cy+0,3,1,'#f08a24')}
    else if(ty==='ter'){ell(g,cx,cy-1,3,3,'#3f9f3a');rect(g,cx-1,cy+1,2,3,'#6a2c8f');rect(g,cx+1,cy,1,2,'#7e3aa6')}
    else if(ty==='cab'){ell(g,cx,cy-1,3,3,'#3f9f3a');rect(g,cx-2,cy-2,1,1,'#e0252d');rect(g,cx+1,cy+1,1,1,'#ff7a3a');rect(g,cx,cy-3,1,1,'#7acb4a')}
    else{rect(g,cx,cy-8,1,12,'#6fb43a');rect(g,cx-2,cy-5,2,1,'#5fa02e');rect(g,cx+1,cy-3,2,1,'#5fa02e');rect(g,cx,cy-4,2,3,'#f0d24a')}}
   addCol(bx,by,bw,bh)});
  /* pagar kayu mengelilingi kebun, ada pintu di kiri */
  const fence=(x,y,w,h)=>{rect(g,x,y,w,h,'#d8c7a0')};
  for(let xx=FL;xx<FR;xx+=6){rect(g,xx,FT-6,3,8,'#e6d7b2');rect(g,xx,FB-4,3,8,'#e6d7b2')}
  rect(g,FL,FT-3,FR-FL,2,'#b9a67a');rect(g,FL,FB-1,FR-FL,2,'#b9a67a');
  for(let yy=FT;yy<FB;yy+=6){if(yy<836||yy>852)rect(g,FL-2,yy,3,8,'#e6d7b2');rect(g,FR-1,yy,3,8,'#e6d7b2')}
  rect(g,FL-1,FT,1,836-FT,'#b9a67a');rect(g,FL-1,852,1,FB-852,'#b9a67a');rect(g,FR,FT,1,FB-FT,'#b9a67a');
  addCol(FL-2,FT-6,FR-FL+4,5);addCol(FL-2,FB-4,FR-FL+4,5);addCol(FR-2,FT,4,FB-FT);addCol(FL-3,FT,4,836-FT);addCol(FL-3,852,4,FB-852);
  mark(24,50,32,57);
  sign(x0+62,649,'Kebun & Sawah',66);
  lamp(x0-10,846);
 })();

 /* ===== 6. gapura selatan, piknik, kebun bunga, pohon ===== */
 (function south(){
  const gx=17*TS,gy=57*TS+8;
  objs.push({y:gy,draw:c=>{ell(c,gx,gy+2,40,5,'rgba(0,0,0,.22)');
   for(const sx of [-26,26]){rect(c,gx+sx-8,gy-46,16,46,'#e8e0cc');rect(c,gx+sx-8,gy-46,3,46,'#fff6e0');rect(c,gx+sx-8,gy-30,16,4,'#e0252d');rect(c,gx+sx-8,gy-8,16,8,'#b8a888');rect(c,gx+sx-10,gy-50,20,5,'#e0252d');rect(c,gx+sx-10,gy-50,20,1,'#ff6b6b');rect(c,gx+sx-4,gy-56,8,6,'#f2c94c')}
   rect(c,gx-30,gy-58,60,13,'#7a4f26');rect(c,gx-30,gy-58,60,2,'#a9783f');rect(c,gx-30,gy-46,60,2,'#4a2f14');
   c.font='bold 6px sans-serif';c.textAlign='center';c.fillStyle='#ffe58a';c.fillText('DESA DI SAPA',gx,gy-49);
   c.fillStyle='#e0252d';c.fillRect(gx-34,gy-64,12,1);c.fillRect(gx+22,gy-64,12,1)}});
  addCol(gx-34,gy-6,16,7);addCol(gx+18,gy-6,16,7);mark(14,56,19,57);
  /* tikar piknik */
  const kx=84,ky=884;rect(g,kx-24,ky-12,48,26,'#e8e2d0');for(let i=0;i<6;i++)for(let j=0;j<4;j++)if((i+j)%2===0)rect(g,kx-24+i*8,ky-12+j*6.5,8,6,'#e0252d');
  rect(g,kx-25,ky-13,50,1,'rgba(0,0,0,.2)');rect(g,kx-25,ky+14,50,1,'rgba(0,0,0,.25)');
  rect(g,kx-12,ky-8,10,7,'#a9783f');rect(g,kx-12,ky-8,10,2,'#c99a5a');rect(g,kx-10,ky-10,6,2,'#7a4f26');ell(g,kx+8,ky+1,3,1.6,'#2f80ed');ell(g,kx+14,ky+4,3,1.6,'#f2c94c');rect(g,kx+2,ky-4,4,5,'#fff');rect(g,kx+2,ky-4,4,1,'#e0252d');
  mark(2,54,7,56);
  /* kupu-kupu */
  const bf=(cx,cy,rx,ry,sp,ph,col)=>objs.push({get y(){return cy+Math.sin(tm()/1000*sp+ph)*ry+2},draw:c=>{const t=tm()/1000,x=cx+Math.cos(t*sp+ph)*rx,y=cy+Math.sin(t*sp*1.3+ph)*ry,f=Math.abs(Math.sin(t*14+ph))*3+1;
   ell(c,x,y+10,2,1,'rgba(0,0,0,.18)');ell(c,x-f*.7,y,f,2.4,col);ell(c,x+f*.7,y,f,2.4,col);rect(c,x,y-1,1,3,'#2a2330')}});
  bf(60,868,40,10,.5,0,'#ffb347');bf(180,880,50,8,.4,2,'#ff8fb1');bf(110,840,30,12,.6,4,'#6ec6ff');bf(330,870,40,10,.45,1,'#fff08a');bf(90,520,40,10,.5,3,'#ffb347');bf(430,520,40,10,.5,5,'#b38cff');bf(200,610,20,6,.7,2,'#ff8fb1');
  /* pohon buah & pohon pagar selatan */
  [[2,55],[5,58],[9,55],[11,57],[13,54],[20,54],[21,57],[23,56],[26,58],[29,58],[31,58]].forEach(([tx,ty])=>{if(tx>=15&&tx<=18)return;addTree(tx*TS-8,ty*TS-12);mark(tx-1,ty-1,tx+1,ty)});
  for(let x=-1;x<WW;x+=2){const px=x*TS-4;if(px>212&&px<320)continue;addTree(px,(WH-3)*TS+6)}
  lamp(2*TS+8,57*TS);lamp(23*TS,56*TS+4);
 })();

 /* ===== 7. dekor: bunga, rumput, kerikil di seluruh desa ===== */
 const free=(tx,ty)=>{if(tx<1||tx>=WW-1||ty<4||ty>=WH-1||occ[ty*WW+tx]||PATH[ty*40+tx]||(ty>=5&&ty<=11))return false;
  const cx=tx*TS+8,cy=ty*TS+8;for(const c of colliders){if(cx>c.x-3&&cx<c.x+c.w+3&&cy>c.y-3&&cy<c.y+c.h+3)return false}return true};
 const flower=(x,y,col)=>{rect(g,x,y-1,1,3,col);rect(g,x-1,y,3,1,col);rect(g,x,y,1,1,'#ffe66d');rect(g,x,y+2,1,2,'#3f8f3a')};
 const tuft=(x,y)=>{rect(g,x,y,1,3,'#2f7d2f');rect(g,x+1,y+1,1,2,'#3f9f3a');rect(g,x-1,y+1,1,2,'#2f7d2f')};
 const scatter=(n,x0,y0,x1,y1,k)=>{for(let i=0,t=0;i<n&&t<n*12;t++){const tx=x0+Math.floor(rng()*(x1-x0+1)),ty=y0+Math.floor(rng()*(y1-y0+1));if(!free(tx,ty))continue;i++;
  const cc=FC[Math.floor(rng()*FC.length)],m=3+Math.floor(rng()*5);
  for(let j=0;j<m;j++){const fx=tx*TS+Math.floor(rng()*14),fy=ty*TS+Math.floor(rng()*14);if(k==='f')flower(fx,fy,rng()<.7?cc:FC[Math.floor(rng()*FC.length)]);else if(k==='t')tuft(fx,fy);else rect(g,fx,fy,2,1,'#9a9aa0')}}};
 scatter(60,1,12,32,31,'f');scatter(70,1,30,32,58,'f');scatter(34,1,53,22,58,'f');
 scatter(70,1,12,32,58,'t');scatter(16,1,12,32,58,'p');
 SC_lamps(E,lamps);
};

function SC_lamps(E,l){if(E.SC)E.SC.lamps=l}

/* bayangan awan yang bergerak pelan di atas desa */
X.overlay=function(c,t,W,H){
 const s=t/1000;c.save();c.fillStyle='rgba(18,34,46,.065)';
 [[.1,.12,11,70,30],[.55,.35,8,90,34],[.3,.62,9,80,32],[.8,.8,12,64,28]].forEach(([fx,fy,v,rx,ry])=>{
  const x=((fx*W+s*v)%(W+3*rx))-rx,y=fy*H+Math.sin(s*.05+fx*9)*14;c.beginPath();
  [[0,0,1],[rx*.55,-ry*.2,.8],[-rx*.5,ry*.1,.75],[rx*.15,ry*.35,.7]].forEach(a=>{c.moveTo(x+a[0]+rx*a[2],y+a[1]);c.ellipse(x+a[0],y+a[1],rx*a[2],ry*a[2],0,0,7)});c.fill()});
 c.restore()};

window.DesaExt=X;
})();
