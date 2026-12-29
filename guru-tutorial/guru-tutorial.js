/* Penjelasan Guru DI SAPA
   Pasang:  <script src="guru-tutorial/guru-tutorial.js"></script>
   Video hilang sendiri setelah selesai, atau lewat tombol "Lewati". */
(function () {
  // ===== PENGATURAN =====
  var ATUR = {
    tombol: false,         // tampilkan tombol "Penjelasan Guru"
    posisiTombol: 'left:16px;bottom:16px',
    sekaliSaja: false,     // true = tombol tidak muncul lagi setelah ditonton
    lapisan: 9999          // z-index, harus di atas game
  };
  var folder = document.currentScript.src.replace(/[^\/]*$/, '');
  var KUNCI = 'disapa_guru_sudah';
  var aktif = null, tombol = null;

  function ingat(v) {
    try { if (v) localStorage.setItem(KUNCI, '1'); return localStorage.getItem(KUNCI) === '1'; }
    catch (e) { return false; }
  }
  // Safari dan semua browser iPhone/iPad memakai versi MP4
  var apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (/Safari/.test(navigator.userAgent) && !/Chrome|Chromium|Android/.test(navigator.userAgent));
  // browser yang tidak bisa memutar WebM transparan juga memakai versi MP4
  try { var tv = document.createElement('video'); if (!apple && tv.canPlayType && !tv.canPlayType('video/webm; codecs="vp9"') && !tv.canPlayType('video/webm; codecs="vp8"')) apple = true; } catch (e) { }


  function buat(tag, gaya) {
    var el = document.createElement(tag);
    el.style.cssText = gaya;
    return el;
  }

  // Gambar MP4 (atas = warna, bawah = transparansi) ke canvas
  function siapkanCanvas(canvas) {
    var gl = canvas.getContext('webgl', { premultipliedAlpha: true });
    if (!gl) return null;
    function shader(tipe, kode) {
      var s = gl.createShader(tipe); gl.shaderSource(s, kode); gl.compileShader(s); return s;
    }
    var p = gl.createProgram();
    gl.attachShader(p, shader(gl.VERTEX_SHADER,
      'attribute vec2 a;varying vec2 v;void main(){v=vec2((a.x+1.)/2.,(1.-a.y)/2.);gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, shader(gl.FRAGMENT_SHADER,
      'precision mediump float;varying vec2 v;uniform sampler2D t;void main(){' +
      'vec3 c=texture2D(t,vec2(v.x,v.y*.5)).rgb;float a=texture2D(t,vec2(v.x,.5+v.y*.5)).r;' +
      'gl_FragColor=vec4(c*a,a);}'));
    gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(p, 'a');
    gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(function (k) { gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    return function (video) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
  }

  function tutup(selesai, alasan) {
    if (!aktif) return;
    var s = aktif; aktif = null;
    s.video.pause(); s.video.removeAttribute('src'); s.video.load();
    s.wadah.remove();
    if (selesai) ingat(true);
    if (tombol) tombol.style.display = (ATUR.sekaliSaja && ingat()) ? 'none' : '';
    document.dispatchEvent(new CustomEvent('guru-selesai', { detail: { selesai: !!selesai, alasan: alasan || (selesai ? 'lewati' : 'tutup') } }));
  }

  function mulai() {
    if (aktif) return;
    var wadah = buat('div', 'position:fixed;inset:0;pointer-events:none;z-index:' + ATUR.lapisan);
    var ukuran = 'position:absolute;left:0;bottom:0;width:100%;height:100%;' +
                 'object-fit:contain;object-position:left bottom';
    var video = document.createElement('video');
    video.playsInline = true; video.setAttribute('playsinline', ''); video.preload = 'auto';
    var lewati = buat('button', 'position:absolute;top:calc(104px + env(safe-area-inset-top));right:16px;pointer-events:auto;cursor:pointer;' +
      'font:bold 15px sans-serif;padding:8px 16px;border-radius:20px;border:3px solid #2b1b2e;background:#fff3d6');
    lewati.type = 'button'; lewati.textContent = 'Lewati \u00bb';
    lewati.onclick = function () { tutup(true, 'lewati'); };

    aktif = { wadah: wadah, video: video };
    if (tombol) tombol.style.display = 'none';

    if (apple) {
      var canvas = buat('canvas', ukuran); canvas.width = 1280; canvas.height = 720;
      // video tetap ada di halaman (tak terlihat) supaya Safari mau memutarnya
      video.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0';
      wadah.appendChild(video); wadah.appendChild(canvas);
      var gambar = siapkanCanvas(canvas);
      video.src = folder + 'guru-iphone.mp4';
      (function ulang() {
        if (!aktif || aktif.video !== video) return;
        if (gambar && video.readyState >= 2) gambar(video);
        requestAnimationFrame(ulang);
      })();
    } else {
      video.style.cssText = ukuran;
      wadah.appendChild(video);
      video.src = folder + 'guru.webm';
    }
    wadah.appendChild(lewati);
    document.body.appendChild(wadah);

    video.onended = function () { tutup(true, 'akhir'); };
    var coba = 0;
    video.onerror = function () {
      if (!aktif || aktif.video !== video) return;
      if (coba++ < 1) { video.src = video.src.split('?')[0] + '?r=' + Date.now(); try { video.play(); } catch (e) { } return; }   // coba sekali lagi
      console.warn('Video guru tidak ditemukan di ' + folder); tutup(false, 'gagal');
    };
    function tombolSuara() {
      var b = buat('button', 'position:absolute;left:16px;top:calc(104px + env(safe-area-inset-top));pointer-events:auto;cursor:pointer;' +
        'font:bold 15px sans-serif;padding:8px 16px;border-radius:20px;border:3px solid #2b1b2e;background:#ffd23f;color:#2b1b2e');
      b.type = 'button'; b.textContent = '\ud83d\udd0a Ketuk untuk suara';
      b.onclick = function () { video.muted = false; try { video.play(); } catch (e) { } b.remove(); };
      /* tombol/ketukan apa saja (mis. tombol panah) juga langsung menyalakan suara */
      var auto = function () { if (!aktif || aktif.video !== video) { cabut(); return; } video.muted = false; try { video.play(); } catch (e) { } if (b.parentNode) b.remove(); cabut(); };
      var cabut = function () { ['keydown', 'pointerdown', 'touchend'].forEach(function (k) { removeEventListener(k, auto, true); }); };
      ['keydown', 'pointerdown', 'touchend'].forEach(function (k) { addEventListener(k, auto, true); });
      wadah.appendChild(b);
    }
    var janji = video.play();
    if (janji) janji.catch(function () {
      // browser menolak memutar dengan suara: putar tanpa suara + teks, suara bisa dinyalakan lewat tombol
      if (aktif && aktif.video === video) {
        video.muted = true;
        var j2 = video.play();
        if (j2) j2.then(tombolSuara).catch(function () { tutup(false, 'gagal'); }); else tombolSuara();
      }
    });
  }

  function pasang() {
    if (!ATUR.tombol || (ATUR.sekaliSaja && ingat())) return;
    tombol = buat('button', 'position:fixed;' + ATUR.posisiTombol + ';z-index:' + ATUR.lapisan +
      ';cursor:pointer;font:bold 16px sans-serif;padding:12px 18px;border-radius:24px;' +
      'border:3px solid #2b1b2e;background:#fff3d6;color:#2b1b2e');
    tombol.type = 'button'; tombol.textContent = '\u25b6 Penjelasan Guru';
    tombol.onclick = mulai;
    document.body.appendChild(tombol);
  }

  window.GuruTutorial = { mulai: mulai, tutup: function () { tutup(false); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang);
  else pasang();
})();
