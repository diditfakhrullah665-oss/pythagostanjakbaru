/* Suara otomatis di rumah ibadah: pantau semua AudioContext, lalu nyalakan begitu browser mengizinkan
   (otomatis bila sudah ada interaksi di desa; kalau browser masih menahan, tombol/ketukan apa saja menyalakannya). */
(function(){
 var daftar=window.__sfAC=[],AC=window.AudioContext||window.webkitAudioContext;
 if(AC&&!window.__sfPasang){window.__sfPasang=1;
  var Baru=function(a,b){var o=new AC(a,b);daftar.push(o);return o};
  Baru.prototype=AC.prototype;window.AudioContext=Baru;if(window.webkitAudioContext)window.webkitAudioContext=Baru}
 /* Suara nyanyian/narasi (speechSynthesis): di dalam iframe sering ditahan browser; lewatkan ke jendela utama (satu asal) */
 try{var T=window.top;if(T&&T!==window&&T.speechSynthesis&&T.SpeechSynthesisUtterance&&window.speechSynthesis&&!window.__sfTTS){window.__sfTTS=1;
  var ss=window.speechSynthesis,asli=ss.speak.bind(ss),batal=ss.cancel.bind(ss);
  ss.speak=function(u){try{var v=new T.SpeechSynthesisUtterance(u.text);v.lang=u.lang||'id-ID';v.pitch=u.pitch;v.rate=u.rate;v.volume=u.volume;
    v.onend=function(){try{u.onend&&u.onend({})}catch(e){}};v.onerror=function(){try{u.onerror&&u.onerror({})}catch(e){}};
    try{T.speechSynthesis.resume()}catch(e){}T.speechSynthesis.speak(v)}catch(e){asli(u)}};
  ss.cancel=function(){try{T.speechSynthesis.cancel()}catch(e){}try{batal()}catch(e){}}}}catch(e){}
 function nyala(){var ok=true;daftar.forEach(function(a){try{if(a.state==='suspended'){a.resume();ok=false}else if(a.state!=='running')ok=false}catch(e){}});
  try{window.speechSynthesis&&speechSynthesis.resume()}catch(e){}return ok}
 var tip=null;
 function tampil(b){
  if(b&&!tip){tip=document.createElement('div');tip.textContent='🔊 Tekan tombol apa saja untuk menyalakan suara';
   tip.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;background:#ffd96b;color:#3a2410;font:700 15px Trebuchet MS,sans-serif;padding:8px 16px;border-radius:999px;box-shadow:0 3px 0 #a8801f;pointer-events:none';
   (document.body||document.documentElement).appendChild(tip)}
  else if(!b&&tip){tip.remove();tip=null}}
 ['pointerdown','keydown','touchend','click'].forEach(function(e){addEventListener(e,function(){nyala();setTimeout(cek,200)},true)});
 var n=0;function cek(){var ada=daftar.length>0,ok=nyala();tampil(ada&&!ok&&n>3)}
 var iv=setInterval(function(){n++;cek();if(n>200)clearInterval(iv)},400);
 try{window.focus()}catch(e){}
})();
