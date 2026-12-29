/* =========================================================
   PETUNJUK BERTINGKAT (tanpa AI) — dipakai di kuis Jelajah dan Mode Latihan.
   1) Ingatkan konsep (gratis)  2) Langkah awal (hadiah -25%)  3) Hapus 2 pilihan salah (hadiah -50%).
   Teks dari it.hint1/it.hint2 bila ada; bila tidak, dibuat otomatis dari jenis soal & angka pada soal.
   Catatan tersimpan: S.data.quizHints = {total, by:{idSoal:{h,w,ok}}}.
   Jawaban tidak pernah ditampilkan oleh petunjuk 1 dan 2.
   ========================================================= */
(function () {
  'use strict';
  const S = () => window.PPStore;
  const H = { session: {} };
  const MULT = [1, 1, 0.75, 0.5], COST = ['gratis', 'gratis', 'hadiah −25%', 'hadiah −50%'];
  const plain = s => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
  const nums = t => (t.match(/\d+(?:[.,]\d+)?/g) || []).map(x => +x.replace(',', '.')).filter(x => isFinite(x));
  const sq = n => n + '² = ' + (Math.round(n * n * 100) / 100);
  /* pembangkit petunjuk berbasis jenis soal */
  H.gen = function (it) {
    if (it.hint1 && it.hint2) return { h1: it.hint1, h2: it.hint2, kind: 'data' };
    const t = plain(it.q + ' ' + (it.hi || '')).toLowerCase();
    let kind = 'umum', h1, h2;
    if (/hobi|kegemaran|kesukaan|bersepeda|bernyanyi|menggambar|bermain|membaca|menari|istirahat|juara|prestasi/.test(t) && !/agama|ibadah|hari raya/.test(t)) {
      kind = 'hobi'; h1 = 'Ingat: hobi adalah kegiatan yang kita sukai. Hobi setiap orang boleh berbeda, harus aman, dan dilakukan sesuai waktu dan tempatnya.';
      h2 = 'Langkah awal: baca soal pelan-pelan. Tanyakan pada dirimu, mana jawaban yang aman, sopan, dan menghargai teman?';
    } else if (/agama|ibadah|masjid|gereja|pura|vihara|kelenteng|kitab|hari raya|salam|natal|nyepi|waisak|imlek|idulfitri|lebaran|kepercayaan|beragama|khonghucu|hindu|buddha|katolik|kristen|islam/.test(t)) {
      kind = 'agama'; h1 = 'Ingat: ada enam agama yang diakui di Indonesia. Setiap agama punya simbol, yaitu kitab suci, tempat ibadah, dan hari raya.';
      h2 = 'Langkah awal: tentukan dulu agama yang disebut di soal. Lalu ingat tempat ibadah, kitab suci, atau hari rayanya. Sikap terbaik: menghormati dan tidak memaksa.';
    } else if (/fisik|rambut|kulit|hidung|mata|wajah|telinga|tubuh|tinggi|pendek|suku|keturunan|mancung|pesek|keriting|ikal|lurus/.test(t)) {
      kind = 'fisik'; h1 = 'Ingat: ciri-ciri fisik bisa dilihat, misalnya rambut, kulit, wajah, hidung, mata, dan ukuran tubuh. Setiap orang berbeda-beda.';
      h2 = 'Langkah awal: cari kata kunci di soal, misalnya rambut, kulit, atau hidung. Ingat juga bahwa perbedaan fisik tidak boleh diejek.';
    } else {
      h1 = 'Ingat pesan Bab 3: kita berbeda-beda, tetapi tetap bersama. Kita saling menghormati, menghargai, dan mengasihi.';
      h2 = 'Langkah awal: baca soal pelan-pelan. Pilih jawaban yang sopan, baik hati, dan tidak memaksa atau mengejek teman.';
    }
    return { h1, h2, kind };
  };
  const rec = id => { const d = S().data; d.quizHints = d.quizHints || { total: 0, by: {} }; d.quizHints.by = d.quizHints.by || {}; return d.quizHints.by[id] = d.quizHints.by[id] || { h: 0, w: 0, ok: 0 }; };
  H.mult = lv => MULT[Math.max(0, Math.min(3, lv | 0))];
  H.wrong = id => { try { const s = H.session[id] = H.session[id] || { lv: 0, wrong: 0, gone: [] }; s.wrong++; rec(id).w++; S().save(); } catch (e) { } };
  H.right = id => { try { rec(id).ok = 1; S().save(); } catch (e) { } };
  H.total = () => { try { return (S().data.quizHints && S().data.quizHints.total) | 0; } catch (e) { return 0; } };
  /* pasang tombol petunjuk. card: elemen tempat bar disisipkan; it: soal; o: {id, opts:()=>[tombol], after:()=>elemen, onChange(mult,lv), free}.
     Mengembalikan {level(), mult()}. */
  H.attach = function (card, it, o) {
    o = o || {}; const id = String(o.id || ('q' + (it.q || '').length)); const s = H.session[id] = H.session[id] || { lv: 0, wrong: 0, gone: [] };
    const g = H.gen(it), bar = document.createElement('div'); bar.className = 'hn-bar';
    const label = () => s.lv >= 3 ? 'Petunjuk habis' : `<img class="px" src="assets/lomba/ikon/ikon_petunjuk_${s.lv + 1}.png" alt="">Petunjuk ${s.lv + 1} <em>(${o.free ? 'gratis' : COST[s.lv + 1]})</em>`;
    const paint = () => {
      bar.innerHTML = `<button class="btn sm hn-btn ${s.wrong && s.lv < 3 ? 'a-pulse hn-pulse' : ''}" type="button" ${s.lv >= 3 ? 'disabled' : ''} aria-label="Minta petunjuk">${label()}</button><div class="hn-txt" aria-live="polite">${s.lv >= 1 ? `<p><b>1.</b> ${g.h1}</p>` : ''}${s.lv >= 2 ? `<p><b>2.</b> ${g.h2}</p>` : ''}${s.lv >= 3 ? '<p><b>3.</b> Dua pilihan yang salah sudah dicoret.</p>' : ''}</div>`;
      const b = bar.querySelector('.hn-btn'); if (b) b.onclick = step;
    };
    const apply = () => { const ops = (o.opts ? o.opts() : []) || []; s.gone.forEach(k => { const e = ops[k]; if (e) { e.disabled = true; e.classList.add('hn-gone'); } }); };
    const step = () => {
      if (s.lv >= 3) return; s.lv++;
      if (s.lv === 3 && !s.gone.length) { const ops = o.opts ? o.opts() : []; const wrong = ops.map((e, k) => k).filter(k => k !== it.a); for (let i = wrong.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [wrong[i], wrong[j]] = [wrong[j], wrong[i]]; } s.gone = wrong.slice(0, Math.min(2, wrong.length)); }
      try { const d = S().data; d.quizHints = d.quizHints || { total: 0, by: {} }; d.quizHints.total = Math.min(999, (d.quizHints.total | 0) + 1); rec(id).h = Math.max(rec(id).h, s.lv); S().save(); } catch (e) { }
      try { window.PPAudio && PPAudio.sfx('tick'); } catch (e) { }
      apply(); paint(); o.onChange && o.onChange(H.mult(s.lv), s.lv);
    };
    const anchor = o.after ? o.after() : null;
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(bar, anchor.nextSibling); else card.appendChild(bar);
    paint(); apply(); if (s.lv) o.onChange && o.onChange(H.mult(s.lv), s.lv);
    return { level: () => s.lv, mult: () => H.mult(s.lv), bar };
  };
  /* pengecekan sendiri saat game dimuat: semua soal harus menghasilkan petunjuk */
  setTimeout(() => { try { (PP.QUIZ || []).forEach((q, i) => { const g = H.gen(q); if (!g.h1 || !g.h2) console.error('Petunjuk kosong untuk soal', i); }); } catch (e) { console.error('petunjuk', e); } }, 1500);
  window.PPHint = H;
})();
