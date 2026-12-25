/* DI SAPA — layar "Capaian Pembelajaran": cerita sinematik bergambar (Didit + Hoot) lalu ringkasan & cek diri.
   Memakai mesin PP.csKit (cerita_sinema.js). Hanya menambah layar baru. Dimuat setelah cp_profil.js. */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || !PP.csKit || !PP.screens) return;
  const KEY = 'zapin_cp_cek';
  const W = (x, y, t, o) => '<text x="' + x + '" y="' + y + '" text-anchor="' + ((o && o.a) || 'middle') + '" font-family="Pixelify Sans,Nunito,sans-serif" font-weight="800" font-size="' + ((o && o.s) || 15) + '" fill="' + ((o && o.c) || '#fff') + '"' + (o && o.cl ? ' class="' + o.cl + '"' : '') + (o && o.st ? ' style="' + o.st + '"' : '') + '>' + t + '</text>';
  const svg = inner => '<svg class="bdsvg cpb" viewBox="0 0 400 230" role="img" aria-hidden="true">' + inner + '</svg>';

  /* papan 1: peta capaian (jalur + bendera) */
  const B1 = () => svg(
    '<path id="cpPath" d="M36 190 C110 190 100 110 180 120 S280 150 330 62" fill="none" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" stroke-dasharray="9 9" class="cpb-dash"/>' +
    [[36, 190, '1', 'Hobi'], [182, 120, '2', 'Ciri fisik'], [330, 62, '3', 'Agama']].map((m, i) =>
      '<g class="cpb-pop" style="animation-delay:' + (0.4 + i * 0.7) + 's"><circle cx="' + m[0] + '" cy="' + m[1] + '" r="15" fill="#ffd23f" stroke="#3a2012" stroke-width="3"/>' + W(m[0], m[1] + 5, m[2], { s: 15, c: '#3a2012' }) + W(m[0], m[1] + (i === 2 ? 38 : -22), m[3], { s: 13, c: '#fff' }) + '</g>').join('') +
    '<g class="cpb-flag"><path d="M330 62 V16" stroke="#fff" stroke-width="3"/><path d="M330 16 L362 26 L330 38 Z" fill="#ff5a4f" stroke="#3a2012" stroke-width="2"/></g>' +
    '<circle r="7" fill="#7be07b" stroke="#fff" stroke-width="2"><animateMotion dur="5s" repeatCount="indefinite"><mpath href="#cpPath"/></animateMotion></circle>' +
    W(200, 222, 'Peta capaian: hobi → ciri fisik → agama', { s: 12, c: '#cfeee8' }));

  /* papan 2: hobi yang berbeda-beda */
  const B2 = () => svg(
    [[70, '⚽', 'Bola'], [157, '🚲', 'Sepeda'], [243, '📖', 'Membaca'], [330, '🎨', 'Menggambar']].map((h, i) =>
      '<g class="cpb-pop" style="animation-delay:' + (0.3 + i * 0.6) + 's"><circle cx="' + h[0] + '" cy="95" r="36" fill="#1b6f66" stroke="#ffe08a" stroke-width="4"/><text x="' + h[0] + '" y="107" text-anchor="middle" font-size="34">' + h[1] + '</text>' + W(h[0], 152, h[2], { s: 13 }) + '</g>').join('') +
    '<g class="cpb-pop" style="animation-delay:2.9s">' + W(200, 38, 'Hobi kita boleh berbeda!', { s: 20, c: '#ffe08a' }) + '</g>' +
    W(200, 200, 'Ujang suka bersepeda · Bela suka membaca', { s: 12, c: '#cfeee8' }));

  /* papan 3: ciri fisik berbeda, tetap bersama (tiga wajah + tali persahabatan) */
  const wajah = (x, kulit, rambut, delay) => '<g class="cpb-sq" style="animation-delay:' + delay + 's">' + rambut + '<circle cx="' + x + '" cy="98" r="34" fill="' + kulit + '" stroke="#3a2012" stroke-width="3"/>' +
    '<circle cx="' + (x - 12) + '" cy="94" r="3.5" fill="#3a2012"/><circle cx="' + (x + 12) + '" cy="94" r="3.5" fill="#3a2012"/><path d="M' + (x - 11) + ' 110 Q' + x + ' 122 ' + (x + 11) + ' 110" fill="none" stroke="#3a2012" stroke-width="3" stroke-linecap="round"/></g>';
  const B3 = () => svg(
    wajah(80, '#f6d2a8', '<path d="M46 96 Q46 52 80 52 Q114 52 114 96 Q100 74 80 74 Q60 74 46 96Z" fill="#3a2012"/>', 0.3) +
    wajah(200, '#c68642', '<circle cx="170" cy="70" r="13" fill="#2a1608"/><circle cx="187" cy="58" r="14" fill="#2a1608"/><circle cx="213" cy="58" r="14" fill="#2a1608"/><circle cx="230" cy="70" r="13" fill="#2a1608"/><circle cx="200" cy="54" r="14" fill="#2a1608"/>', 1) +
    wajah(320, '#8d5524', '<path d="M286 100 Q282 50 320 50 Q358 50 354 100 Q340 70 320 72 Q300 70 286 100Z" fill="#1a0e05"/><path d="M286 100 Q280 130 292 146 M354 100 Q360 130 348 146" fill="none" stroke="#1a0e05" stroke-width="7" stroke-linecap="round"/>', 1.7) +
    '<path d="M80 160 L200 160" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" class="cpb-rope" style="animation-delay:2s"/><path d="M200 160 L320 160" stroke="#ffe08a" stroke-width="5" stroke-linecap="round" class="cpb-rope" style="animation-delay:2.4s"/>' +
    '<g class="cpb-pop" style="animation-delay:2.9s">' + W(200, 196, 'Berbeda, tetap bersama', { s: 20, c: '#ffe08a' }) + '</g>' +
    W(200, 28, 'Rambut, kulit, dan mata kita berbeda', { s: 13, c: '#cfeee8' }));

  /* papan 4: enam agama dan kepercayaan */
  const B4 = () => svg(
    [['🕌', 'Islam'], ['⛪', 'Kristen'], ['✝️', 'Katolik'], ['🛕', 'Hindu'], ['☸️', 'Buddha'], ['🏮', 'Khonghucu']].map((a, i) => {
      const x = 40 + i * 64;
      return '<g class="cpb-pop" style="animation-delay:' + (0.3 + i * 0.5) + 's"><circle cx="' + x + '" cy="88" r="27" fill="#1b6f66" stroke="#ffe08a" stroke-width="3.5"/><text x="' + x + '" y="99" text-anchor="middle" font-size="28">' + a[0] + '</text>' + W(x, 138, a[1], { s: i === 5 ? 9.5 : 11 }) + '</g>';
    }).join('') +
    '<g class="cpb-pop" style="animation-delay:3.4s">' + W(200, 40, 'Enam agama di Indonesia', { s: 20, c: '#ffe08a' }) + '</g>' +
    W(200, 190, 'Kepercayaan juga dilindungi negara', { s: 13 }) + W(200, 212, 'Kita saling menghormati', { s: 12, c: '#cfeee8' }));

  /* papan 5: tiga bagian bab */
  const B5 = () => svg(
    [[70, '1', '🎨', 'Hobi', 'hobiku, hobimu'], [200, '2', '🤝', 'Ciri Fisik', 'berbeda tetap bersama'], [330, '3', '🕌', 'Agama', 'simbol keberagaman']].map((s, i) =>
      '<g class="cpb-st" style="animation-delay:' + (i * 1.1) + 's"><circle cx="' + s[0] + '" cy="95" r="40" fill="#1b6f66" stroke="#ffe08a" stroke-width="4"/><text x="' + s[0] + '" y="108" text-anchor="middle" font-size="38">' + s[2] + '</text>' +
      '<circle cx="' + (s[0] - 32) + '" cy="62" r="12" fill="#ffd23f" stroke="#3a2012" stroke-width="2.5"/>' + W(s[0] - 32, 67, s[1], { s: 13, c: '#3a2012' }) + W(s[0], 158, s[3], { s: 14 }) + W(s[0], 178, s[4], { s: 11, c: '#ffe08a' }) + '</g>').join('') +
    '<path d="M112 95 H158 M242 95 H288" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 7" class="cpb-dash"/><path d="M152 87 L162 95 L152 103 M282 87 L292 95 L282 103" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>' +
    W(200, 215, 'Tiga bagian Bab 3 = tiga langkah capaian', { s: 12, c: '#cfeee8' }));

  const BEATS = [
    ['halaman', 'o', 'Hoo hoo! Teman-teman, pernah dengar istilah “Capaian Pembelajaran”? Apa sih itu?'],
    ['halaman', 'd', 'Capaian Pembelajaran itu peta tujuan belajarmu: apa yang akan kamu kuasai di akhir Fase A, yaitu kelas satu dan dua.', null, 'wave'],
    ['halaman', 'o', 'Seperti peta harta karun! Ayo masuk kelas dan kita lihat petanya.', null, null, 'Masuk kelas'],
    ['kelas', 'd', 'Pelajaran kita Pendidikan Pancasila, elemen Bhinneka Tunggal Ika. Di Bab 3, Aku dan Teman-Temanku, ada tiga langkah.', B1, 'point'],
    ['kelas', 'd', 'Langkah 1: HOBI. Ujang suka bersepeda, Bela suka membaca. Hobi kita boleh berbeda-beda!', B2, 'idea'],
    ['kelas', 'o', 'Hobinya beda, tetapi kita tetap bisa berteman dan bermain bergantian!'],
    ['kelas', 'd', 'Langkah 2: CIRI FISIK. Rambut, kulit, dan mata kita berbeda-beda. Tubuh kita pantas disyukuri dan dijaga.', B3, 'point'],
    ['kelas', 'o', 'Teman yang berbeda tidak boleh diejek. Kita saling menghormati, ya!'],
    ['kelas', 'd', 'Langkah 3: AGAMA DAN KEPERCAYAAN. Ada enam agama di Indonesia, dan kepercayaan juga dilindungi negara. Kita menghormati teman yang berbeda agama.', B4, 'idea'],
    ['kelas', 'o', 'Masjid, gereja, pura, vihara, kelenteng… semuanya tempat ibadah yang patut kita hormati!'],
    ['kelas', 'd', 'Tiga langkah itu kamu pelajari lewat tiga bagian bab: A. Hobi, B. Berbeda Tetap Bersama, dan C. Simbol Keberagaman Agama.', B5, 'idea'],
    ['kelas', 'd', 'Semuanya sejalan dengan semboyan kita, Bhinneka Tunggal Ika: berbeda-beda tetapi tetap satu.'],
    ['kelas', 'o', 'Siap jadi Anak Bhinneka? Ayo lihat ringkasannya dan cek dirimu!', null, null, 'Lihat ringkasan']
  ];
  PP.csKit.add('cp', BEATS);

  const CEK = [
    'Aku bisa menyebutkan hobiku dan hobi temanku.',
    'Aku bisa menyebutkan ciri-ciri fisik dan menghargai teman yang berbeda.',
    'Aku bisa menyebutkan agama di Indonesia dan menghormati teman yang berbeda agama.'
  ];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = () => { try { const a = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
  const save = a => { try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) { } };

  function ringkasHTML() {
    const C = PP._cp || { fase: 'Fase A (Kelas I-II)', elemen: 'Bhinneka Tunggal Ika', mapel: 'Pendidikan Pancasila', poin: [], catatan: 'Ringkasan; periksa kembali dengan dokumen resmi Capaian Pembelajaran.' };
    return '<div class="cpr-grid">' +
      '<section class="cpr-card cpr-cp"><div class="cpr-tag">🎯 Capaian Pembelajaran</div><div class="cpr-sub">' + esc(C.mapel) + ' · ' + esc(C.fase) + ' · Elemen ' + esc(C.elemen) + '</div>' +
      '<ol>' + C.poin.map((t, i) => '<li style="--i:' + i + '"><span class="cpr-n">' + (i + 1) + '</span><span>' + esc(t) + '</span></li>').join('') + '</ol><p class="cpr-cat">' + esc(C.catatan) + '</p></section>' +
      '<section class="cpr-card cpr-cek"><div class="cpr-tag">✅ Cek dirimu</div><div class="cpr-ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="32" class="bg"/><circle cx="40" cy="40" r="32" class="fg" id="cprFg"/></svg><b id="cprPct">0%</b></div>' +
      '<ul id="cprList">' + CEK.map((t, i) => '<li><label><input type="checkbox" data-i="' + i + '"><span class="cpr-box"></span><span>' + esc(t) + '</span></label></li>').join('') + '</ul><p class="cpr-done" id="cprDone" hidden>🌟 Hebat! Capaianmu tercapai. Lanjutkan ke Peta Petualangan!</p></section></div>' +
      '<div class="cpr-btns"><button class="btn gold" data-go="peta">🗺️ Ke Peta Petualangan</button><button class="btn green" data-go="materi_hub">📖 Buka Materi</button></div>';
  }

  PP.screens.capaian = function () {
    return {
      html: '<div class="wrap cp-wrap"><div class="cp-top"><div class="cp-ttl"><span class="cp-ico" aria-hidden="true">🎯</span><div><h2>Capaian Pembelajaran</h2><p>Pendidikan Pancasila · Fase A · Bhinneka Tunggal Ika — Aku dan Teman-Temanku</p></div></div>' +
        '<div class="cp-tabs" role="tablist"><button type="button" class="cp-tab on" data-t="cerita" role="tab">📖 Cerita</button><button type="button" class="cp-tab" data-t="ringkas" role="tab">🎯 Ringkasan</button></div></div>' +
        '<div class="cp-pane cp-story on" data-p="cerita">' + PP.csKit.html('cp') + '</div>' +
        '<div class="cp-pane cp-ring" data-p="ringkas">' + ringkasHTML() + '</div></div>',
      mount(root) {
        const tabs = [...root.querySelectorAll('.cp-tab')], panes = [...root.querySelectorAll('.cp-pane')];
        const show = t => { tabs.forEach(b => b.classList.toggle('on', b.dataset.t === t)); panes.forEach(p => p.classList.toggle('on', p.dataset.p === t)); if (t === 'ringkas') { const r = root.querySelector('.cpr-grid'); if (r) { r.classList.remove('go'); void r.offsetWidth; r.classList.add('go'); } } };
        tabs.forEach(b => b.addEventListener('click', () => show(b.dataset.t)));
        PP.csKit.mount(root, 'cp', () => show('ringkas'));
        const boxes = [...root.querySelectorAll('#cprList input')], fg = root.querySelector('#cprFg'), pct = root.querySelector('#cprPct'), done = root.querySelector('#cprDone');
        const saved = load(); boxes.forEach((b, i) => { b.checked = !!saved[i]; });
        const upd = () => {
          const n = boxes.filter(b => b.checked).length, p = Math.round(n / boxes.length * 100);
          fg.style.strokeDashoffset = String(201 - 201 * p / 100); pct.textContent = p + '%'; done.hidden = n < boxes.length;
          root.querySelector('.cpr-cek').classList.toggle('full', n === boxes.length);
        };
        boxes.forEach(b => b.addEventListener('change', () => { save(boxes.map(x => x.checked)); upd(); try { PP.PPAudio && PP.PPAudio.sfx && PP.PPAudio.sfx(b.checked ? 'ok' : 'tick'); } catch (e) { } }));
        upd();
      }
    };
  };
})();
