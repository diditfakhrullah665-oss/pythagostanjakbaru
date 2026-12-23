/* =========================================================
   GAME SD — pengganti Game A, B, C versi Pythagoras (Game D tetap di games.js).
   A  Pasangkan Hobi      : pasangkan gambar dengan nama hobi, lalu golongkan hobi di dalam / di luar ruangan.
   B  Kenali Teman Kita   : pilihan ganda tentang ciri-ciri fisik dan sikap menerima perbedaan (PP.POOL_B).
   C  Jembatan Persahabatan: kasus sikap saling menghormati; tiap sikap baik membangun satu papan jembatan (PP.SCENES_C).
   Dimuat SEBELUM games.js. games.js memanggil PP.SDGames(kit) saat memasang RUN.
   ========================================================= */
(function () {
  'use strict';
  window.PP = window.PP || {};

  const HOBI = [
    { id: 'gambar', e: '🎨', n: 'Menggambar', w: 'dalam' }, { id: 'nyanyi', e: '🎤', n: 'Bernyanyi', w: 'dalam' },
    { id: 'baca', e: '📖', n: 'Membaca buku', w: 'dalam' }, { id: 'sepeda', e: '🚲', n: 'Bersepeda', w: 'luar' },
    { id: 'bola', e: '⚽', n: 'Bermain bola', w: 'luar' }, { id: 'musik', e: '🎹', n: 'Bermain pianika', w: 'dalam' },
    { id: 'menari', e: '💃', n: 'Menari', w: 'dalam' }, { id: 'kelereng', e: '🔮', n: 'Bermain kelereng', w: 'luar' },
    { id: 'kebun', e: '🌱', n: 'Berkebun', w: 'luar' }, { id: 'layang', e: '🪁', n: 'Bermain layangan', w: 'luar' },
    { id: 'masak', e: '🍳', n: 'Memasak', w: 'dalam' }, { id: 'puzzle', e: '🧩', n: 'Menyusun puzzle', w: 'dalam' }
  ];
  const hi = h => `<img class="sdg-ic" src="assets/hobi/${h.id}.svg" alt="${h.n}" draggable="false">`;
  PP.SD_HOBI = HOBI;

  PP.SDGames = function (kit) {
    const { S, A, shuffle, rnd, feedback, finishGame } = kit, $ = (s, r) => PP.$(s, r), $$ = (s, r) => PP.$$(s, r);

    /* =====================================================
       GAME A — PASANGKAN HOBI
       ===================================================== */
    function gameA(ctx, back) {
      const { box, info } = ctx;
      const ROUNDS = 3, PAIRS = 4, CLASSIFY = 6;
      const pool = shuffle(HOBI), total = ROUNDS * PAIRS + CLASSIFY;
      let round = 0, correct = 0, wrong = 0;
      const done = () => finishGame(ctx, { score: Math.round(correct / total * 100), correct, wrong }, () => gameA(ctx, back));

      const matchRound = () => {
        round++; info.textContent = `Ronde ${round}/${ROUNDS + 1}`;
        const items = pool.slice((round - 1) * PAIRS, round * PAIRS), names = shuffle(items);
        const tried = {}; let sel = null, left = items.length;
        box.innerHTML = `<p class="q-text">Pasangkan gambar dengan nama hobinya. Ketuk gambar, lalu ketuk namanya.</p>
          <div class="sdg-match"><div class="sdg-col">${items.map(h => `<button type="button" class="sdg-card sdg-pic" data-id="${h.id}" aria-label="Gambar hobi">${hi(h)}</button>`).join('')}</div>
          <div class="sdg-col">${names.map(h => `<button type="button" class="sdg-card sdg-name" data-id="${h.id}">${h.n}</button>`).join('')}</div></div>
          <div id="gfb"></div>`;
        const pics = $$('.sdg-pic', box), nms = $$('.sdg-name', box);
        pics.forEach(p => p.onclick = () => { if (p.classList.contains('ok')) return; pics.forEach(x => x.classList.remove('sel')); p.classList.add('sel'); sel = p.dataset.id; A.sfx('tick'); });
        nms.forEach(n => n.onclick = () => {
          if (n.classList.contains('ok')) return;
          if (!sel) { $('#gfb', box).innerHTML = '<p class="small muted">Ketuk gambarnya dulu.</p>'; return; }
          const id = sel, first = !tried[id]; tried[id] = 1;
          if (n.dataset.id === id) {
            A.sfx('correct'); if (first) { correct++; S.tallyAnswer(true); S.addXP(2, true); }
            [n, pics.find(p => p.dataset.id === id)].forEach(x => { x.classList.remove('sel'); x.classList.add('ok'); x.disabled = true; });
            sel = null; left--; $('#gfb', box).innerHTML = '';
            if (!left) { $('#gfb', box).innerHTML = feedback(true, 'Semua pasangan benar. Setiap orang boleh punya hobi yang berbeda.') + `<button class="btn green" id="gNext">${round >= ROUNDS ? 'Lanjut ke Hobi di Dalam atau Luar' : 'Ronde Berikutnya'}</button>`; $('#gNext').onclick = () => round >= ROUNDS ? sortRound() : matchRound(); $('#gNext').focus(); }
          } else {
            A.sfx('wrong'); if (first) { wrong++; S.tallyAnswer(false); }
            n.classList.add('bad'); setTimeout(() => n.classList.remove('bad'), 500);
            $('#gfb', box).innerHTML = '<p class="small muted">Belum tepat. Coba pasangkan lagi.</p>';
          }
        });
      };

      const sortRound = () => {
        info.textContent = `Ronde ${ROUNDS + 1}/${ROUNDS + 1}`;
        const items = shuffle(HOBI.filter(h => h.id !== 'menari' && h.id !== 'musik')).slice(0, CLASSIFY); let i = 0;
        const next = () => {
          if (i >= items.length) return done();
          const h = items[i++];
          box.innerHTML = `<p class="q-text">Hobi ini biasanya dilakukan di mana?</p>
            <div class="sdg-one"><span class="sdg-big">${hi(h)}</span><b>${h.n}</b></div>
            <div class="row center"><button class="btn blue" data-w="dalam">🏠 Di dalam ruangan</button><button class="btn gold" data-w="luar">🌳 Di luar ruangan</button></div><div id="gfb"></div>`;
          $$('[data-w]', box).forEach(b => b.onclick = () => {
            const ok = b.dataset.w === h.w; $$('[data-w]', box).forEach(x => x.disabled = true);
            if (ok) { correct++; A.sfx('correct'); S.addXP(2, true); } else { wrong++; A.sfx('wrong'); }
            S.tallyAnswer(ok);
            $('#gfb', box).innerHTML = feedback(ok, ok ? `${h.n} biasanya dilakukan ${h.w === 'dalam' ? 'di dalam' : 'di luar'} ruangan.` : `${h.n} biasanya dilakukan ${h.w === 'dalam' ? 'di dalam' : 'di luar'} ruangan.`) + `<button class="btn green" id="gNext">${i >= items.length ? 'Lihat Hasil' : 'Berikutnya'}</button>`;
            $('#gNext').onclick = next; $('#gNext').focus();
          });
        };
        next();
      };
      matchRound();
    }

    /* =====================================================
       GAME B — KENALI TEMAN KITA
       ===================================================== */
    function gameB(ctx, back) {
      const { box, info } = ctx, P = PP.POOL_B;
      const pick = (arr, n) => shuffle(arr).slice(0, n);
      const qs = [...pick(P.easy, 4).map(x => ({ ...x, lv: 'Mudah' })), ...pick(P.medium, 3).map(x => ({ ...x, lv: 'Sedang' })), ...pick(P.hard, 3).map(x => ({ ...x, lv: 'Sulit' }))];
      let i = 0, pts = 0, correct = 0, wrong = 0;
      const next = () => {
        if (i >= qs.length) return finishGame(ctx, { score: Math.min(100, pts), correct, wrong }, () => gameB(ctx, back));
        const it = qs[i++]; info.textContent = `Soal ${i}/${qs.length} · ${it.lv}`;
        const order = shuffle(it.o.map((t, k) => ({ t, k })));
        box.innerHTML = `<h3 class="q-text">${it.q}</h3><div class="opts grid2">${order.map((x, j) => `<button class="opt" data-k="${x.k}"><span class="ol">${'ABCD'[j]}</span>${x.t}</button>`).join('')}</div><div id="gfb"></div>`;
        let tries = 0, over = false;
        $$('.opt', box).forEach(b => b.onclick = () => {
          if (over || b.disabled) return; tries++;
          const ok = +b.dataset.k === it.a;
          if (ok) {
            over = true; $$('.opt', box).forEach(x => x.disabled = true); b.classList.add('right'); A.sfx('correct');
            correct++; pts += tries === 1 ? 10 : 5; S.tallyAnswer(true); S.addXP(5);
            $('#gfb', box).innerHTML = feedback(true, it.e) + `<button class="btn green" id="gNext">${i >= qs.length ? 'Lihat Hasil' : 'Soal Berikutnya'}</button>`;
            $('#gNext').onclick = next; $('#gNext').focus();
          } else if (tries === 1) {
            b.classList.add('wrong'); b.disabled = true; A.sfx('wrong');
            $('#gfb', box).innerHTML = feedback(false, (it.hint1 || 'Baca soalnya sekali lagi.') + ' Coba sekali lagi.');
          } else {
            over = true; wrong++; S.tallyAnswer(false); b.classList.add('wrong');
            $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.k === it.a) x.classList.add('right'); });
            A.sfx('wrong');
            $('#gfb', box).innerHTML = feedback(false, it.e) + `<button class="btn green" id="gNext">${i >= qs.length ? 'Lihat Hasil' : 'Soal Berikutnya'}</button>`;
            $('#gNext').onclick = next; $('#gNext').focus();
          }
        });
      };
      next();
    }

    /* =====================================================
       GAME C — JEMBATAN PERSAHABATAN
       ===================================================== */
    function gameC(ctx, back) {
      const { box, info } = ctx, me = PP.me(), SC = shuffle(PP.SCENES_C), N = SC.length;
      let i = 0, built = 0, pts = 0, correct = 0, wrong = 0; const per = 100 / N;
      const planks = () => Array.from({ length: N }, (_, k) => `<i class="${k < built ? 'on' : ''}"></i>`).join('');
      const hero = () => `<div class="sdg-bridge" aria-label="Jembatan: ${built} dari ${N} papan terpasang"><div class="sdg-planks">${planks()}</div><img class="sdg-hero" style="left:${(built / N * 86).toFixed(1)}%" src="assets/img/${me.idle}.png" alt=""></div>`;
      const next = () => {
        if (i >= N) return finishGame(ctx, { score: Math.round(pts), correct, wrong }, () => gameC(ctx, back));
        const sc = SC[i++]; info.textContent = `Rintangan ${i}/${N}`;
        const order = shuffle(sc.o.map((t, k) => ({ t, k })));
        box.innerHTML = `${hero()}<h3 class="h-sub">${sc.title}</h3><p class="sdg-story">${sc.story}</p><p class="q-text"><b>${sc.q}</b></p>
          <div class="opts">${order.map((x, j) => `<button class="opt" data-k="${x.k}"><span class="ol">${'ABC'[j]}</span>${x.t}</button>`).join('')}</div><div id="gfb"></div>`;
        let tries = 0, over = false;
        $$('.opt', box).forEach(b => b.onclick = () => {
          if (over || b.disabled) return; tries++;
          const ok = +b.dataset.k === sc.a;
          if (ok) {
            over = true; $$('.opt', box).forEach(x => x.disabled = true); b.classList.add('right'); A.sfx('correct');
            correct++; pts += tries === 1 ? per : per / 2; built++; S.tallyAnswer(true); S.addXP(6);
            const br = $('.sdg-bridge', box); if (br) br.outerHTML = hero();
            $('#gfb', box).innerHTML = feedback(true, sc.e) + `<button class="btn green" id="gNext">${i >= N ? 'Lihat Hasil' : 'Rintangan Berikutnya'}</button>`;
            $('#gNext').onclick = next; $('#gNext').focus();
          } else if (tries === 1) {
            b.classList.add('wrong'); b.disabled = true; A.sfx('wrong');
            $('#gfb', box).innerHTML = feedback(false, 'Pikirkan perasaan temanmu dan ingat sikap saling menghormati. Coba sekali lagi.');
          } else {
            over = true; wrong++; S.tallyAnswer(false); b.classList.add('wrong');
            $$('.opt', box).forEach(x => { x.disabled = true; if (+x.dataset.k === sc.a) x.classList.add('right'); });
            A.sfx('wrong');
            $('#gfb', box).innerHTML = feedback(false, sc.e) + `<button class="btn green" id="gNext">${i >= N ? 'Lihat Hasil' : 'Rintangan Berikutnya'}</button>`;
            $('#gNext').onclick = next; $('#gNext').focus();
          }
        });
      };
      next();
    }

    return { A: gameA, B: gameB, C: gameC };
  };
})();
