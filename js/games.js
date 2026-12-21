/* =========================================================
   GAME EDUKASI: A Pasangkan Hobi · B Kenali Teman Kita · C Jembatan Persahabatan · D Tantangan Akhir
   ========================================================= */
(function () {
  const S = PPStore, A = PPAudio, V = PPViz, f = V.fmt;
  PP.screens = PP.screens || {};
  const rnd = n => Math.floor(Math.random() * n);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const CORNERS = ['bl', 'br', 'tl', 'tr'];

  const META = {
    A: { name: 'Pasangkan Hobi', desc: 'Pasangkan gambar dengan nama hobinya, lalu tentukan hobi itu dilakukan di dalam atau di luar ruangan.', how: ['Ada 3 ronde memasangkan, masing-masing 4 pasang gambar dan nama hobi.', 'Ketuk gambar, lalu ketuk nama hobi yang cocok.', 'Ronde terakhir: tentukan hobi dilakukan di dalam atau di luar ruangan. Skor dihitung dari jawaban benar pada percobaan pertama. Skor 50 atau lebih mendapat bintang.'], bgm: 'Musik: Mini-game' },
    B: { name: 'Kenali Teman Kita', desc: 'Jawab 10 soal tentang ciri-ciri fisik dan sikap menerima perbedaan, dari mudah sampai sulit.', how: ['Baca soal, lalu pilih jawaban yang paling tepat.', 'Kamu punya 2 kesempatan tiap soal. Setelah salah pertama, kamu mendapat petunjuk.', 'Jawaban benar pertama bernilai 10, kedua bernilai 5. Skor 50 atau lebih mendapat bintang.'], bgm: 'Musik: Mini-game' },
    C: { name: 'Jembatan Persahabatan', desc: 'Pilih sikap yang baik dalam setiap kejadian agar papan jembatan persahabatan terpasang dan karakter bisa menyeberang.', how: ['Ada 6 rintangan. Baca ceritanya lalu pilih sikap yang tepat.', 'Sikap yang baik memasang satu papan jembatan dan karakter maju.', 'Kamu punya 2 kesempatan tiap rintangan. Skor 50 atau lebih mendapat bintang.'], bgm: 'Musik: Mini-game' },
    D: { name: 'Tantangan Akhir', desc: 'Soal campuran dari seluruh materi. Kamu punya tiga nyawa.', how: ['10 soal acak dari seluruh materi.', 'Setiap jawaban salah mengurangi satu nyawa. Nyawa habis, permainan berakhir.', 'Setiap jawaban benar bernilai 10.'], bgm: 'Musik: Minigame 2 (Race)' }
  };

  /* ---------- menu game — kartu besar, ramah layar sentuh (IFP) ---------- */
  PP.screens.games = function () {
    const ALL = [
      { go: 'game-A', k: 'A', icon: '🎨', name: 'Pasangkan Hobi',        sub: 'Game A', c1: '#22c55e', c2: '#15803d', d: 'Pasangkan gambar dengan nama hobi.' },
      { go: 'game-B', k: 'B', icon: '🤝', name: 'Kenali Teman Kita',     sub: 'Game B', c1: '#38bdf8', c2: '#0369a1', d: 'Kenali ciri fisik dan sikap yang baik.' },
      { go: 'game-C', k: 'C', icon: '🌉', name: 'Jembatan Persahabatan', sub: 'Game C', c1: '#fbbf24', c2: '#c2410c', d: 'Pilih sikap saling menghormati.' },
      { go: 'game-D', k: 'D', icon: '⚡', name: 'Tantangan Akhir',       sub: 'Game D', c1: '#f87171', c2: '#b91c1c', d: '10 soal campuran, tiga nyawa.' },
      { go: 'desa', icon: '🏡', name: 'Desa Teman-Temanku', sub: 'Petualangan', c1: '#4ade80', c2: '#15803d', d: 'Jelajahi desa dan temui 10 teman.' },
      { go: 'petualangan', icon: '🧭', name: 'Petualangan Bab 3', sub: 'Petualangan', c1: '#60a5fa', c2: '#1d4ed8', d: 'Temui 25 tokoh dan buka buku.' }
    ];
    const gd = (S.data && S.data.games) || {}, md = (S.data && S.data.miniGames) || {};
    const info = m => {
      if (m.k) { const g = gd[m.k]; return g ? { best: g.best, stars: g.stars || 0, plays: g.plays || 0 } : null; }
      const g = md[m.m]; return g && g.plays ? { best: g.best, stars: 0, plays: g.plays } : null;
    };
    const played = ALL.filter(m => info(m)).length;
    const totalStars = ['A', 'B', 'C', 'D'].reduce((n, k) => n + ((gd[k] && gd[k].stars) || 0), 0);
    const stars = n => '★★★'.split('').map((c, i) => `<i class="${i < n ? 'on' : ''}">★</i>`).join('');

    const cardHTML = ALL.map((m, i) => {
      const f = info(m);
      return `<button type="button" class="gx-card" data-go="${m.go || ''}" data-mini="${m.mini || ''}" style="--c1:${m.c1};--c2:${m.c2};--i:${i}" aria-label="${m.name}. ${f ? 'Skor terbaik ' + f.best : 'Belum dimainkan'}. Ketuk untuk bermain.">
        <span class="gx-tag ${m.k ? '' : 'bonus'}">${m.k ? m.sub : '🎁 Bonus'}</span>
        <span class="gx-ic"><span class="gx-glow"></span><span class="gx-emo">${m.icon}</span></span>
        <b class="gx-nm">${m.name}</b>
        <span class="gx-ds">${m.d}</span>
        <span class="gx-ft">${f ? `<span class="gx-sc">🏆 ${f.best}</span>${m.k ? `<span class="gx-st" aria-hidden="true">${stars(f.stars)}</span>` : `<span class="gx-sc">×${f.plays}</span>`}` : '<span class="gx-new">✨ Belum dicoba</span>'}</span>
        <span class="gx-go">MAIN <i>▶</i></span>
      </button>`;
    }).join('');

    const inst = {
      html: `<div class="wrap gx-wrap">
        <div class="gx-hero">
          <span class="gx-hero-ic">🎮</span>
          <div class="gx-hero-tx"><h2>Game dan Tantangan</h2><p>Ketuk kartu untuk mulai bermain. Kumpulkan bintang di setiap game!</p></div>
          <div class="gx-hero-st"><span class="gx-chip">🎯 ${played}/${ALL.length} dicoba</span><span class="gx-chip">⭐ ${totalStars}/12 bintang</span></div>
        </div>
        <div class="gx-grid">${cardHTML}</div>
        <p class="gx-by">Made by Didit Fakhrullah</p>
      </div>`,
      mount(root) {
        const sc = root.querySelector('.gx-wrap'); if (sc && PP.scrollAssist) PP.scrollAssist(sc);
        root.querySelectorAll('.gx-card').forEach(btn => {
          btn.addEventListener('click', () => {
            const go = btn.dataset.go, mini = btn.dataset.mini;
            if (go) { PP.go(go); }
            else if (mini) {
              if (PP.screens[mini]) PP.go(mini);
              else PP.ui.toast('Mini-game belum termuat. Muat ulang halaman.');
            }
          });
        });
      }
    };
    return inst;
  };

  /* ---------- pembungkus game ---------- */
  PP.screens.game = function (arg) {
    const k = META[arg] ? arg : 'A', m = META[k];
    const posId = (PP.POS.find(p => p.game === k) || {}).id;
    const html = `<div class="wrap narrowish"><div class="panel gshell">
      <div class="g-head"><span class="gc-l">${k}</span><h2 class="h-title">${m.name}</h2><span class="pill" id="gInfo"></span></div>
      <div id="gbox"></div></div></div>`;
    const inst = { html, timers: [], unmount() { this.timers.forEach(t => { clearInterval(t); clearTimeout(t); cancelAnimationFrame(t); }); } };
    inst.mount = function (root) {
      const box = PP.$('#gbox', root), info = PP.$('#gInfo', root);
      const ctx = { box, info, inst, k, posId };
      const intro = () => {
        box.innerHTML = `<div class="intro"><p>${m.desc}</p><ol class="how sm">${m.how.map(h => `<li><div><p>${h}</p></div></li>`).join('')}</ol>
          <p class="small muted">${m.bgm}</p>
          <div class="row center"><button class="btn xl green" id="gStart">MULAI</button><button class="btn" data-go="games">Pilih Game Lain</button></div></div>`;
        info.textContent = '';
        PP.$('#gStart').onclick = () => { A.sfx('start'); RUN[k](ctx, intro); };
      };
      intro();
    };
    return inst;
  };

  function finishGame(ctx, res, again) {
    const { box, k, posId } = ctx;
    const stars = S.recordGame(k, res);
    const unlocked = posId && S.missionUnlocked(posId), wasDone = posId && S.missionDone(posId);
    let note = '', modal = null;
    if (stars >= 1 && posId && unlocked) {
      const first = S.completeMission(posId, stars);
      note = `<p class="fb ok"><b>Misi Pos ${posId} ${first ? 'selesai!' : 'diperbarui.'}</b> ${PP.POS[posId - 1].name}</p>`;
      if (first) modal = { title: PP.POS[posId - 1].name + ' selesai!', stars, xp: 50 + 10 * stars, unlock: PP.nextPlace(posId), actions: [{ label: 'Ke Peta', route: 'peta' }, { label: posId < 6 ? 'Pos Berikutnya' : 'Menuju FINISH', route: posId < 6 ? 'pos-' + (posId + 1) : 'finish', cls: 'green' }] };
    } else if (stars < 1) note = '<p class="fb no">Skor belum mencapai 50. Coba lagi untuk mendapat bintang pertama!</p>';
    else if (posId && !unlocked) note = `<p class="muted small">Skor tersimpan. Pos ${posId} belum terbuka, jadi misinya belum dihitung.</p>`;
    if (!modal) A.sfx(stars >= 1 ? 'star' : 'end');
    ctx.info.textContent = '';
    box.innerHTML = `<div class="result"><div class="res-stars">${PP.stars(stars)}</div><h3>${res.title || (stars >= 2 ? 'Hebat sekali!' : stars === 1 ? 'Bagus!' : 'Ayo coba lagi!')}</h3>
      <div class="fin-stats"><div><b>${res.score}</b><span>Skor</span></div><div><b>${res.correct}</b><span>Benar</span></div><div><b>${res.wrong}</b><span>Salah</span></div><div><b>+${Math.round(res.score / 4)}</b><span>XP</span></div></div>
      ${note}
      <div class="row center"><button class="btn green" id="gAgain">Main Lagi</button><button class="btn" data-go="${wasDone || (posId && S.missionDone(posId)) ? 'peta' : 'games'}">${posId && S.missionDone(posId) ? 'Ke Peta' : 'Menu Game'}</button><button class="btn" data-go="menu">Menu Utama</button></div></div>`;
    PP.$('#gAgain').onclick = again;
    if (stars >= 2) PP.ui.confetti(30);
    if (modal) setTimeout(() => PP.ui.missionComplete(modal), 400);
  }

  const feedback = (ok, text) => `<div class="fb ${ok ? 'ok' : 'no'}">${PP.img('owl_' + (ok ? 2 : 0), 'fbi')}<div><b>${PP.pick(ok ? PP.MSG.right : PP.MSG.wrong)}</b>${text ? `<p>${text}</p>` : ''}</div></div>`;

  /* =====================================================
     GAME D — TANTANGAN AKHIR
     ===================================================== */
  function gameD(ctx, back) {
    const { box, info } = ctx;
    /* soal Bank Guru (bila ada) dicampur maks. 5 dari 10 soal */
    const bq = window.PPBank ? shuffle(PPBank.pool()).slice(0, 5) : [], qs = shuffle(shuffle(PP.POOL_D).slice(0, 10 - bq.length).concat(bq));
    let i = 0, lives = 3, correct = 0, wrong = 0, streak = 0;
    const hearts = () => Array.from({ length: 3 }, (_, k) => `<span class="heart ${k < lives ? '' : 'off'}">♥</span>`).join('');
    const end = (over) => finishGame(ctx, { score: correct * 10, correct, wrong, title: over ? 'Nyawa habis, tetap semangat!' : null }, () => gameD(ctx, back));
    const next = () => {
      if (i >= qs.length || lives <= 0) return end(lives <= 0);
      const q = qs[i++]; info.textContent = `Soal ${i}/${qs.length}`;
      box.innerHTML = `<div class="d-bar"><span class="hearts" aria-label="Nyawa ${lives}">${hearts()}</span><span class="pill">Skor ${correct * 10}</span>${streak >= 2 ? `<span class="pill ok">Beruntun ${streak}</span>` : ''}</div>
        ${q.fig ? `<div class="xq-fig fx-root">${q.fig}</div>` : ''}<h3 class="q-text">${q.q}</h3><div class="opts grid2">${q.o.map((o, k) => `<button class="opt" data-k="${k}"><span class="ol">${'ABCDE'[k]}</span>${o}</button>`).join('')}</div><div id="gfb"></div>`;
      { const sv = box.querySelector('.xq-fig svg'); if (sv && window.FX) try { FX.drawShape(sv); } catch (e) { } }
      PP.$$('.opt', box).forEach(b => b.onclick = () => {
        if (b.disabled) return; const ok = +b.dataset.k === q.a;
        PP.$$('.opt', box).forEach(x => x.disabled = true); b.classList.add(ok ? 'right' : 'wrong'); PP.$$('.opt', box)[q.a].classList.add('right');
        S.tallyAnswer(ok);
        if (ok) { correct++; streak++; S.addXP(5); A.sfx('correct'); } else { wrong++; streak = 0; lives--; A.sfx('wrong'); }
        PP.$('.hearts', box).innerHTML = hearts();
        PP.$('#gfb', box).innerHTML = feedback(ok, q.e) + `<button class="btn green" id="gNext">${(i >= qs.length || lives <= 0) ? 'Lihat Hasil' : 'Soal Berikutnya'}</button>`;
        PP.$('#gNext').onclick = next; PP.$('#gNext').focus();
      });
    };
    next();
  }

  const SD = PP.SDGames({ S, A, shuffle, rnd, feedback, finishGame });
  const RUN = { A: SD.A, B: SD.B, C: SD.C, D: gameD };
})();
