/* Cerita Didit versi SINEMATIK (gaya adegan game): latar dunia, karakter berlabel nama yang masuk dari tepi,
   kotak dialog bawah (potret, nama, teks diketik, tombol Lanjut), pindah adegan dengan efek gelap-terang,
   papan tulis turun di kelas. Isi pelajaran diambil dari PP.CERITA.s1 / s2 (materi_baru.js) – tidak diubah.
   Dimuat SETELAH materi_baru.js. API: PP.storyHTML/PP.storyMount dibungkus untuk id s1 dan s2; id lain tetap seperti semula. */
(function () {
  'use strict';
  if (!window.PP || !PP.CERITA || PP.__sinema) return; PP.__sinema = true;
  const IDS = { s1: 1, s2: 1 };
  const OWL = { name: 'Hoot', img: 'assets/img/owl_0.png' };
  const SC = {
    halaman: { nama: 'Halaman Sekolah', ikon: '🏫' },
    kelas: { nama: 'Ruang Kelas', ikon: '📐' },
    perpus: { nama: 'Perpustakaan Kuno', ikon: '📜' }
  };
  /* skenario: adegan + pembicara tiap ketukan */
  function script(id) {
    const st = PP.CERITA[id].steps, B = [];
    const D = (sc, say, o) => B.push(Object.assign({ sc, who: 'didit', say }, o || {}));
    const H = (sc, say, o) => B.push(Object.assign({ sc, who: 'owl', say }, o || {}));
    if (id === 's1') {
      H('halaman', 'Hoo hoo! Selamat datang, Petualang! Aku Hoot, burung hantu penjaga sekolah ini.', { enter: 1 });
      D('halaman', 'Halo! Aku Didit Fakhrullah, gurumu. Hari ini kita akan belajar sesuatu yang seru: Teorema Pythagoras!', { pose: 'wave' });
      H('halaman', 'Ayo masuk ke kelas sekarang, bel sudah berbunyi!', { btn: 'Masuk kelas' });
      st.forEach((s, i) => {
        D('kelas', s.say, { b: s.b, pose: s.pose, first: i === 0 });
        if (i === 4) H('kelas', 'Hoo! Jadi luas persegi terbesar sama dengan jumlah dua persegi lainnya. Keren sekali!', { keep: 1 });
        if (i === 8) H('kelas', 'Tripel Pythagoras bisa dipakai untuk menebak jawaban dengan cepat. Aku suka!', { keep: 1 });
        if (i === 11) H('kelas', 'Teorema ini ternyata dipakai di banyak tempat, ya. Tangga, layar, sampai layang-layang!', { keep: 1 });
        if (i === st.length - 1) H('kelas', 'Hebat! Sekarang coba buka tab lain untuk melihat bukti dan berlatih soal. Semangat, Petualang!', { keep: 1, last: 1 });
      });
    } else {
      H('perpus', 'Hoo hoo! Ayo kita masuk ke perpustakaan kuno. Di sini tersimpan kisah asal-usul teorema Pythagoras.', { enter: 1 });
      st.forEach((s, i) => D('perpus', s.say, { b: s.b, pose: s.pose, first: i === 0 }));
      H('perpus', 'Banyak peradaban ikut menemukannya. Sekarang kamu tahu ceritanya. Lanjutkan belajarmu ya!', { keep: 1, last: 1 });
    }
    return B;
  }

  const DIDIT = () => (PP.Rafi && PP.Rafi.body) ? PP.Rafi.body() : '';
  const DHEAD = () => (PP.Rafi && PP.Rafi.head) ? PP.Rafi.head() : '';
  const bg = {
    halaman: `<i class="sk"></i><i class="sun"></i><i class="cl c1"></i><i class="cl c2"></i><i class="cl c3"></i><i class="hl h1"></i><i class="hl h2"></i>
      <img class="pr pr-school" src="assets/img/school.png" alt=""><img class="pr pr-tree t1" src="assets/img/tree_a.png" alt=""><img class="pr pr-tree t2" src="assets/img/tree_b.png" alt="">
      <i class="gr"></i><i class="pth"></i><img class="pr pr-fence" src="assets/img/new/fence.png" alt=""><img class="pr pr-fl" src="assets/img/new/flowers.png" alt=""><img class="pr pr-bush" src="assets/img/bush_a.png" alt="">`,
    kelas: `<i class="wall"></i><i class="wain"></i><i class="win"><b></b></i><i class="clock"></i><i class="shelf"></i><i class="flr"></i><i class="rug"></i><img class="pr pr-plant" src="assets/img/new/bush_b.png" alt="">`,
    perpus: `<i class="wall"></i><i class="books"></i><i class="glow"></i><i class="flr"></i><i class="rug"></i><i class="orb o1"></i><i class="orb o2"></i><i class="orb o3"></i>`
  };

  const html0 = id => `<div class="cs" data-sid="${id}" data-sc="halaman">
    <div class="cs-stage">
      <div class="cs-bg"></div>
      <div class="cs-board"><div class="cs-bd" aria-live="polite"></div><i class="cs-chalk"></i></div>
      <div class="cs-char cs-didit"><span class="cs-tag">Didit</span><div class="cs-fig pose-wave">${DIDIT()}</div></div>
      <div class="cs-char cs-owl"><span class="cs-tag">${OWL.name}</span><img class="cs-fig" src="${OWL.img}" alt="Hoot, burung hantu"></div>
      <div class="cs-chap"><span></span></div>
      <div class="cs-fade"></div>
    </div>
    <div class="cs-dlg">
      <div class="cs-por"><div class="cs-por-in"></div></div>
      <div class="cs-box"><span class="cs-name"></span><span class="cs-count"></span>
        <p class="cs-text" tabindex="0"></p>
        <div class="cs-ctl"><button class="btn sm nosfx" data-cs="prev" aria-label="Sebelumnya">◀</button><div class="cs-dots"></div>
          <button class="btn sm gold nosfx" data-cs="skip" aria-label="Tampilkan semua teks">⏭</button><button class="btn sm green nosfx cs-next" data-cs="next">Lanjut ➜</button></div></div></div></div>`;

  function mount(root, id) {
    const el = root.querySelector('.cs[data-sid="' + id + '"]'); if (!el) return;
    const $ = s => el.querySelector(s), B = script(id);
    const stage = $('.cs-stage'), bgE = $('.cs-bg'), bd = $('.cs-bd'), fade = $('.cs-fade'), chap = $('.cs-chap'), chapT = chap.firstChild;
    const didit = $('.cs-didit'), owl = $('.cs-owl'), fig = $('.cs-didit .cs-fig'), rafi = el.querySelectorAll('.rafi');
    const txt = $('.cs-text'), nm = $('.cs-name'), cnt = $('.cs-count'), dots = $('.cs-dots'), nextB = $('.cs-next'), prevB = $('[data-cs=prev]'), por = $('.cs-por-in');
    let i = 0, timer = null, typing = false, started = false, curSc = '', lastB = null, busy = false;
    const talk = on => rafi.forEach(r => r.classList.toggle('talk', on && B[i] && B[i].who === 'didit'));
    const stop = () => { clearTimeout(timer); typing = false; talk(false); owl.classList.remove('talk'); };

    function setScene(sc, instant, cb) {
      if (sc === curSc) { cb && cb(); return; }
      const apply = () => {
        curSc = sc; el.dataset.sc = sc; bgE.innerHTML = bg[sc]; bgE.className = 'cs-bg bg-' + sc;
        el.classList.remove('walk'); void el.offsetWidth; el.classList.add('walk');   // karakter berjalan masuk
        chapT.textContent = SC[sc].ikon + ' ' + SC[sc].nama; chap.classList.remove('on'); void chap.offsetWidth; chap.classList.add('on');
      };
      if (instant) { apply(); cb && cb(); return; }
      busy = true; fade.classList.add('on');
      setTimeout(() => { apply(); fade.classList.remove('on'); setTimeout(() => { busy = false; cb && cb(); }, 380); }, 420);
    }

    function render(k, instant) {
      stop(); i = Math.max(0, Math.min(B.length - 1, k)); const b = B[i];
      const go = () => {
        el.dataset.who = b.who;
        didit.classList.toggle('on', b.who === 'didit'); owl.classList.toggle('on', b.who === 'owl');
        fig.className = 'cs-fig pose-' + (b.pose || 'idle');
        nm.textContent = b.who === 'didit' ? 'Didit Fakhrullah' : 'Hoot si Burung Hantu';
        por.innerHTML = b.who === 'didit' ? DHEAD() : '<img src="' + OWL.img + '" alt="">';
        if (b.b) { lastB = b.b; const svg = typeof b.b === 'function' ? b.b() : b.b; bd.classList.remove('swap'); void bd.offsetWidth; bd.innerHTML = svg; bd.classList.add('swap'); }
        else if (!b.keep) { bd.innerHTML = ''; }
        el.classList.toggle('has-board', b.sc !== 'halaman' && !!bd.innerHTML);
        dots.innerHTML = B.map((_, j) => `<i class="${j === i ? 'on' : j < i ? 'done' : ''}"></i>`).join('');
        cnt.textContent = (i + 1) + '/' + B.length;
        prevB.disabled = i === 0;
        nextB.textContent = b.last ? 'Materi berikutnya ➜' : (b.btn ? b.btn + ' ➜' : 'Lanjut ➜');
        txt.textContent = ''; typing = true; talk(true); owl.classList.toggle('talk', b.who === 'owl'); let n = 0; const full = b.say;
        const tick = () => {
          if (!el.isConnected) return;
          n = Math.min(full.length, n + 2); txt.textContent = full.slice(0, n);
          if (n >= full.length) { typing = false; talk(false); owl.classList.remove('talk'); return; }
          timer = setTimeout(tick, /[.,!?]/.test(full[n - 1]) ? 120 : 24);
        };
        tick();
        try { PP.PPAudio && PP.PPAudio.sfx && PP.PPAudio.sfx('tick'); } catch (e) { }
      };
      setScene(b.sc, instant || i === 0, go);
    }
    const finish = () => { stop(); txt.textContent = B[i].say; };
    nextB.onclick = () => { if (busy) return; if (typing) { finish(); return; } if (B[i].last) { const nb = document.getElementById('bkNext'); if (nb && !nb.disabled) nb.click(); else render(0); return; } render(i + 1); };
    prevB.onclick = () => { if (busy) return; render(i - 1); };
    $('[data-cs=skip]').onclick = finish;
    txt.onclick = () => { if (typing) finish(); };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !started) { started = true; curSc = ''; render(0, true); }
      else if (!e.isIntersecting && started) { stop(); started = false; }
    }), { threshold: 0.05 });
    io.observe(el);
    if (el.offsetParent && !started) { started = true; render(0, true); }
  }

  const oH = PP.storyHTML, oM = PP.storyMount;
  PP.storyHTML = id => IDS[id] ? html0(id) : oH(id);
  PP.storyMount = (root, id) => IDS[id] ? mount(root, id) : oM(root, id);
})();
