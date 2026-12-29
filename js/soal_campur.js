/* =========================================================
   SOAL CAMPUR — kuis memakai tiga jenis soal:
     1. soal teks (pilihan kata)
     2. soal pilihan bergambar (ikon / wajah anak / tinggi badan)
     3. soal PUZZLE bergambar: gambar dipotong-potong, anak menukar potongan sampai gambar tersusun.
        Berhasil tersusun = jawaban benar.
   Dipakai oleh js/quiz.js lewat window.PPSoal. Soal baru ditambahkan di BELAKANG PP.QUIZ,
   jadi nomor soal lama (dipakai Jelajah dan laporan) tidak berubah.
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP, A = window.PPAvatar; if (!PP || !PP.QUIZ) return;
  const IK = 'assets/ikon/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ic = n => `<img class="ps-ic" src="${IK}${n}.svg" alt="" draggable="false">`;
  const OI = window.PPOrangImg;
  const hd = o => OI ? OI.head(o) : (A ? A.head(Object.assign({}, A.CAST.ujang, o)) : '');
  const av = o => OI ? OI.body(o) : (A ? A.svg(Object.assign({}, A.CAST.ujang, o), { alt: '' }) : '');
  const kid = (o, x, y, w, h) => OI ? `<ellipse cx="${x + w / 2}" cy="${y + h - 4}" rx="${w * .34}" ry="7" fill="#000" opacity=".16"/><image href="${OI.bodyUrl(o)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/>` : '';
  const heart = (x, y, sc, c) => `<path transform="translate(${x} ${y}) scale(${sc})" d="M0 6C-10-4-6-14 0-8 6-14 10-4 0 6z" fill="${c || '#ff6b81'}" stroke="#b3203a" stroke-width="1.4"/>`;
  const bunting = (c) => `<path d="M0 14Q200 44 400 14" fill="none" stroke="#5b2a20" stroke-width="2.4"/>` + [...Array(9)].map((_, i) => { const x = 22 + i * 44, y = 14 + Math.sin((x / 400) * Math.PI) * 26 - 2; return `<path d="M${x - 11} ${y}l22 0-11 22z" fill="${c[i % c.length]}" stroke="#5b2a20" stroke-width="1.6" stroke-linejoin="round"/>`; }).join('');
  const butter = (x, y, c) => `<g transform="translate(${x} ${y})"><ellipse cx="-6" cy="-3" rx="7" ry="5" fill="${c}" stroke="#5b2a20" stroke-width="1.4"/><ellipse cx="6" cy="-3" rx="7" ry="5" fill="${c}" stroke="#5b2a20" stroke-width="1.4"/><rect x="-1.5" y="-6" width="3" height="12" rx="1.5" fill="#5b2a20"/></g>`;

  /* ---------- ikon otomatis untuk soal lama yang pilihannya bisa digambar ---------- */
  const KEY = [[/sepeda/i, 'sepeda'], [/membaca|buku/i, 'buku'], [/menggambar|melukis|lukis/i, 'palet'], [/puzzle/i, 'puzzle'], [/bola/i, 'bola'], [/gitar|musik/i, 'gitar'], [/bernyanyi|menyanyi/i, 'mic'], [/kelereng/i, 'kelereng'],
  [/^islam$/i, 'quran'], [/^(kristen|katolik)$/i, 'alkitab'], [/^hindu$/i, 'weda'], [/^buddha$/i, 'tripitaka'], [/khonghucu/i, 'sishu'], [/masjid/i, 'masjid'], [/gereja/i, 'gereja'], [/pura/i, 'pura'], [/vihara/i, 'vihara'], [/kelenteng/i, 'kelenteng']];
  const iconOf = t => { for (const k of KEY) if (k[0].test(t)) return k[1]; return null; };
  PP.QUIZ.forEach(it => {
    if (it.t) return; const ics = it.o.map(iconOf);
    if (ics.every(Boolean) && new Set(ics).size === ics.length) { it.t = 'gambar'; it.pic = ics.map(n => ic(n)); }
  });

  /* ---------- soal bergambar baru ---------- */
  const P = (q, opts, a, e, h1, h2, lv) => ({ t: 'gambar', lv: lv || 'Mudah', q, o: opts.map(x => x[1]), pic: opts.map(x => x[0]), a, e, hint1: h1, hint2: h2 });
  const NEW = [];
  NEW.push(P('Pilih anak yang rambutnya <b>keriting</b>.', [[hd({ rambut: 'lurus' }), 'Rambut lurus'], [hd({ rambut: 'keriting' }), 'Rambut keriting'], [hd({ rambut: 'gelombang' }), 'Rambut bergelombang'], [hd({ rambut: 'ikal' }), 'Rambut ikal']], 1, 'Rambut keriting melingkar-lingkar kecil dan rapat.', 'Lihat bentuk rambutnya.', 'Keriting itu kecil-kecil melingkar.'));
  NEW.push(P('Pilih anak yang berkulit <b>sawo matang</b>.', [[hd({ kulit: 'terang' }), 'Kulit terang'], [hd({ kulit: 'gelap' }), 'Kulit gelap'], [hd({ kulit: 'sawo' }), 'Kulit sawo matang'], [hd({ kulit: 'legam' }), 'Kulit sangat gelap']], 2, 'Sawo matang adalah warna cokelat seperti buah sawo. Semua warna kulit sama berharganya.', 'Sawo matang berwarna cokelat.', 'Bukan yang paling terang dan bukan yang paling gelap.'));
  NEW.push(P('Siapa yang matanya <b>sipit</b>?', [[hd({ mata: 'bulat' }), 'Mata bulat'], [hd({ mata: 'besar' }), 'Mata besar'], [hd({ mata: 'sipit', kulit: 'kuning' }), 'Mata sipit'], [hd({ mata: 'bulat', rambut: 'kuncir' }), 'Mata bulat, rambut kuncir']], 2, 'Bentuk mata bisa bulat, besar, atau sipit. Semuanya indah.', 'Perhatikan bentuk matanya.', 'Sipit itu bentuknya memanjang.', 'Mudah'));
  NEW.push(P('Pilih anak yang paling <b>tinggi</b>.', [[`<span class="ps-h">${av({ tinggi: 'pendek', rambut: 'pendek' })}</span>`, 'Anak pendek'], [`<span class="ps-h">${av({ tinggi: 'sedang' })}</span>`, 'Anak sedang'], [`<span class="ps-h">${av({ tinggi: 'tinggi' })}</span>`, 'Anak tinggi']], 2, 'Tinggi badan setiap anak berbeda-beda, dan itu tidak apa-apa.', 'Bandingkan tinggi ketiga anak.', 'Pilih yang kepalanya paling atas.'));
  NEW.push(P('Pilih tempat ibadah umat <b>Buddha</b>.', [[ic('masjid'), 'Masjid'], [ic('gereja'), 'Gereja'], [ic('pura'), 'Pura'], [ic('vihara'), 'Vihara']], 3, 'Umat Buddha beribadah di vihara.', 'Setiap agama punya tempat ibadah sendiri.', 'Namanya diawali huruf V.', 'Sedang'));
  NEW.push(P('Pilih kitab suci umat <b>Islam</b>.', [[ic('alkitab'), 'Alkitab'], [ic('quran'), 'Al-Qur\'an'], [ic('weda'), 'Weda'], [ic('tripitaka'), 'Tripitaka']], 1, 'Kitab suci umat Islam adalah Al-Qur\'an.', 'Kitab suci setiap agama berbeda.', 'Namanya diawali huruf A dan Q.'));
  NEW.push(P('Mana hobi yang dilakukan di <b>dalam rumah</b>?', [[ic('sepeda'), 'Bersepeda'], [ic('bola'), 'Sepak bola'], [ic('puzzle'), 'Menyusun puzzle'], [ic('kelereng'), 'Main kelereng']], 2, 'Menyusun puzzle bisa dilakukan di dalam rumah.', 'Pilih kegiatan yang tidak perlu halaman luas.', 'Cukup meja dan tempat duduk.'));

  /* ---------- gambar untuk puzzle (SVG 400x300) ---------- */
  const nest = (svg, x, y, w, h) => svg.replace(/<svg\b([^>]*)>/, (m, a) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" ${a.replace(/\s(width|height)="[^"]*"/g, '').replace(/\sviewBox/, ' viewBox')}>`);
  const bg = (c1, c2) => `<defs><linearGradient id="pzg${c1.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="400" height="300" fill="url(#pzg${c1.slice(1)})"/>`;
  const ground = c => `<path d="M0 230 Q100 200 200 225 T400 215 V300 H0Z" fill="${c}"/><path d="M0 260 Q150 240 400 262 V300 H0Z" fill="rgba(0,0,0,.12)"/>`;
  const img = (n, x, y, s) => `<image href="${IK}${n}.svg" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
  const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="26" fill="#ffe27a"/><circle cx="${x}" cy="${y}" r="38" fill="#ffe27a" opacity=".3"/>`;
  const cloud = (x, y) => `<g fill="#fff" opacity=".95"><ellipse cx="${x}" cy="${y}" rx="34" ry="12"/><ellipse cx="${x - 16}" cy="${y - 8}" rx="18" ry="12"/><ellipse cx="${x + 12}" cy="${y - 12}" rx="20" ry="13"/></g>`;
  const flowers = `<g>${[[40, 262, '#ff7a90'], [90, 275, '#ffd23f'], [320, 268, '#ff7a90'], [365, 280, '#fff'], [250, 280, '#ffd23f']].map(f => `<circle cx="${f[0]}" cy="${f[1]}" r="6" fill="${f[2]}"/><circle cx="${f[0]}" cy="${f[1]}" r="2.4" fill="#e08a00"/>`).join('')}</g>`;
  const PZ = {
    gereja: () => bg('#9fd8ff', '#f1faff') + sun(334, 54) + cloud(70, 52) + cloud(230, 84) + ground('#6cc04a') + img('pohon', 8, 110, 110) + img('pohon', 292, 118, 100) + img('gereja', 80, 30, 240) + flowers,
    pura: () => bg('#ffcf9f', '#fff1dc') + sun(60, 50) + cloud(300, 58) + ground('#7ac455') + img('pura', 70, 26, 260) + img('pohon', 316, 120, 90) + flowers + butter(350, 90, '#ffd23f'),
    vihara: () => bg('#d6c7ff', '#fdf3ff') + sun(340, 48) + cloud(86, 60) + ground('#78c75a') + img('vihara', 80, 30, 240) + img('teratai', 8, 170, 80) + img('teratai', 316, 176, 76) + flowers,
    kelenteng: () => bg('#ffd0d0', '#fff3ee') + sun(56, 48) + cloud(310, 60) + `<g>${[0, 1, 2, 3, 4].map(i => img('lampion', 40 + i * 76, 6 + (i % 2) * 8, 44)).join('')}</g>` + ground('#78c75a') + img('kelenteng', 80, 50, 240) + flowers,
    masjid: () => bg('#8fd4ff', '#e6f6ff') + sun(340, 50) + cloud(80, 56) + cloud(250, 90) + ground('#6cc04a') + img('masjid', 100, 36, 200) + flowers,
    teman: () => bg('#aee0f2', '#eaf8ee') + sun(60, 48) + cloud(300, 62) + ground('#6cc04a') + bunting(['#ff7a90', '#ffd23f', '#7fd8c8', '#b9a6ff']) + kid({ kulit: 'sawo', aksi: 'lambai', top: '#43a047' }, 22, 52, 112, 196) + kid({ kulit: 'kuning', mata: 'sipit', cewek: true, rambut: 'kuncir', aksi: 'lambai', top: '#fff' }, 144, 56, 112, 192) + kid({ kulit: 'gelap', rambut: 'keriting', aksi: 'sorak', top: '#fbc02d', bottom: '#1e4fa3' }, 266, 52, 112, 196) + heart(140, 70, 1.3) + heart(262, 74, 1.1, '#ffd23f') + butter(204, 38, '#ffb3c1') + flowers,
    lukis: () => bg('#ffe9c2', '#fff6e0') + bunting(['#ff7a90', '#7fd8c8', '#ffd23f']) + `<rect x="0" y="236" width="400" height="64" fill="#d9a066"/><rect x="0" y="236" width="400" height="8" fill="#b9803f"/><rect x="20" y="170" width="110" height="70" rx="6" fill="#fff" stroke="#5b2a20" stroke-width="3"/><path d="M30 225l30-30 20 20 16-14 24 24z" fill="#8fd3a0"/><circle cx="104" cy="186" r="8" fill="#ffd23f"/>` + img('palet', 36, 52, 110) + kid({ cewek: true, rambut: 'gelombang', aksi: 'lambai', top: '#e91e63', bottom: '#3949ab', mata: 'besar' }, 180, 48, 124, 200) + img('buku', 304, 150, 76) + butter(330, 80, '#b9a6ff') + heart(160, 70, 1.1),
    bendera: () => bg('#ffd2d9', '#fff0f3') + bunting(['#e53935', '#fff', '#e53935', '#fff']) + ground('#78c75a') + img('bendera', 126, 44, 150) + kid({ aksi: 'sorak', mood: 'girang', top: '#fff', bottom: '#c62828' }, 12, 78, 106, 186) + kid({ cewek: true, aksi: 'sorak', mood: 'girang', top: '#fff', bottom: '#c62828' }, 284, 78, 106, 186) + butter(120, 60, '#ffd23f') + butter(290, 56, '#ffb3c1') + flowers
  };
  const Z = (q, key, rows, cols, e, h1, h2, peek) => ({ t: 'puzzle', lv: 'Sedang', q, o: ['Gambar sudah tersusun'], a: 0, e, hint1: h1, hint2: h2, pz: { key, rows, cols, peek: !!peek } });
  NEW.push(Z('Hari Jumat, Ali dan ayahnya pergi salat berjamaah. <b>Puzzle:</b> susun gambar <b>rumah ibadah agama Islam</b> yang mereka datangi.', 'masjid', 2, 2, 'Rumah ibadah agama Islam adalah masjid.', 'Ketuk tanda tanya untuk melihat contoh gambar.', 'Mulailah dari kubah di tengah.', 1));
  NEW.push(Z('Maria dan keluarganya beribadah setiap hari Minggu. <b>Puzzle:</b> susun gambar <b>rumah ibadah agama Kristen dan Katolik</b>.', 'gereja', 2, 3, 'Rumah ibadah agama Kristen dan Katolik adalah gereja.', 'Ketuk tanda tanya untuk melihat contoh gambar.', 'Gereja punya menara dengan salib.', 1));
  NEW.push(Z('Wayan membantu orang tuanya membawa persembahan. <b>Puzzle:</b> susun gambar <b>rumah ibadah agama Hindu</b>.', 'pura', 2, 3, 'Rumah ibadah agama Hindu adalah pura.', 'Ketuk tanda tanya untuk melihat contoh gambar.', 'Pura punya gerbang dan atap bertingkat.', 1));
  NEW.push(Z('Dewi dan neneknya berdoa sambil menyalakan lilin. <b>Puzzle:</b> susun gambar <b>rumah ibadah agama Buddha</b>.', 'vihara', 2, 2, 'Rumah ibadah agama Buddha adalah vihara.', 'Ketuk tanda tanya untuk melihat contoh gambar.', 'Vihara dikelilingi bunga teratai.', 1));
  NEW.push(Z('Pada Tahun Baru Imlek, Chen sekeluarga bersembahyang. <b>Puzzle:</b> susun gambar <b>rumah ibadah agama Khonghucu</b>.', 'kelenteng', 2, 3, 'Rumah ibadah agama Khonghucu adalah kelenteng.', 'Ketuk tanda tanya untuk melihat contoh gambar.', 'Kelenteng dihiasi lampion merah.', 1));
  NEW.push(Z('<b>Puzzle:</b> susun gambar <b>teman-teman yang berbeda tetapi bersahabat</b>.', 'teman', 2, 3, 'Kita boleh berbeda warna kulit, mata, dan rambut, tetapi tetap bersahabat.', 'Susun mulai dari anak di sebelah kiri.', 'Cocokkan warna latar yang sama.'));
  NEW.push(Z('<b>Puzzle:</b> susun gambar <b>Bela yang suka melukis</b>.', 'lukis', 2, 2, 'Bela suka melukis. Hobi setiap orang boleh berbeda.', 'Cari potongan yang ada paletnya.', 'Meja ada di bagian bawah gambar.'));
  NEW.push(Z('<b>Puzzle:</b> susun gambar <b>anak-anak yang menghormati bendera</b>.', 'bendera', 2, 3, 'Bendera Merah Putih mempersatukan kita yang berbeda-beda.', 'Bendera ada di tengah gambar.', 'Dua anak berada di kiri dan kanan.'));
  NEW.forEach((x, i) => { if (x.t === 'gambar' && !x.lv) x.lv = 'Mudah'; });

  /* ---------- daftar soal kuis campuran: 15 soal lama + soal baru ---------- */
  const mixed = PP.QUIZ.concat(NEW);
  PP.QUIZ_CAMPUR = mixed;

  /* ---------- tampilan ---------- */
  const optsHTML = (it, sel, letters, cls) => {
    if (it.t === 'puzzle') return '';
    if (it.t === 'gambar') return `<div class="opts qz-opts ps-opts n${it.o.length}">${it.o.map((o, k) => `<button class="opt nosfx ps-opt ${cls || ''} ${sel === k ? 'sel' : ''}" style="--d:${k * 70}ms" data-k="${k}" aria-label="${esc(o)}"><span class="ol">${letters[k]}</span><span class="ps-pic">${it.pic[k]}</span><span class="ps-lb">${esc(o)}</span></button>`).join('')}</div>`;
    return `<div class="opts grid2 qz-opts">${it.o.map((o, k) => `<button class="opt nosfx ${cls || ''} ${sel === k ? 'sel' : ''}" style="--d:${k * 70}ms" data-k="${k}"><span class="ol">${letters[k]}</span>${o}</button>`).join('')}</div>`;
  };

  /* puzzle: papan potongan yang ditukar dengan mengetuk dua potongan (atau menyeret) */
  function mountPuzzle(host, it, solved, onSolved) {
    const { rows, cols, key } = it.pz, n = rows * cols, svg = `<svg viewBox="0 0 400 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">${PZ[key]()}</svg>`;
    let order = [...Array(n).keys()];
    if (!solved) { do { order = order.sort(() => Math.random() - .5); } while (order.every((v, i) => v === i) || n < 2); }
    host.innerHTML = `<div class="pz-wrap"><div class="pz-ref" title="Gambar contoh"><small>Contoh</small><div class="pz-refimg${it.pz.peek && !solved ? ' peek' : ''}">${svg}${it.pz.peek && !solved ? '<button type="button" class="pz-q" aria-label="Lihat contoh gambar">?</button>' : ''}</div></div>
      <div class="pz-board${solved ? ' done' : ''}" style="--r:${rows};--c:${cols}" role="group" aria-label="Papan puzzle"></div></div>`;
    const pq = host.querySelector('.pz-q'); if (pq) pq.onclick = () => { pq.parentNode.classList.remove('peek'); pq.remove(); };
    const board = host.querySelector('.pz-board'); let sel = -1, drag = null, done = !!solved;
    const draw = () => {
      if (done) { board.classList.add('done'); board.innerHTML = `<div class="pz-whole">${svg}<i class="pz-ok">✔ Benar!</i><b class="pz-sp s1">✦</b><b class="pz-sp s2">★</b><b class="pz-sp s3">✦</b></div>`; return; }
      board.innerHTML = order.map((p, pos) => { const r = Math.floor(p / cols), c = p % cols;
        return `<button type="button" class="pz-pc ${p === pos ? 'ok' : ''} ${sel === pos ? 'sel' : ''}" data-pos="${pos}" ${done ? 'disabled' : ''} aria-label="Potongan ${pos + 1}"><span class="pz-in" style="width:${cols * 100}%;height:${rows * 100}%;left:${-c * 100}%;top:${-r * 100}%">${svg}</span></button>`; }).join('');
    };
    const swap = (a, b) => { if (a === b) return; [order[a], order[b]] = [order[b], order[a]]; sel = -1; draw(); try { window.PPAudio && PPAudio.sfx('tick'); } catch (e) { } check(); };
    const check = () => { if (done || !order.every((v, i) => v === i)) return; done = true; board.classList.add('done'); draw(); try { window.PPAudio && PPAudio.sfx('correct'); } catch (e) { } onSolved && onSolved(); };
    board.addEventListener('click', e => { if (drag && drag.moved) return; const b = e.target.closest('.pz-pc'); if (!b || done) return; const pos = +b.dataset.pos; if (sel < 0) { sel = pos; draw(); } else swap(sel, pos); });
    board.addEventListener('pointerdown', e => { const b = e.target.closest('.pz-pc'); if (!b || done) return; drag = { pos: +b.dataset.pos, x: e.clientX, y: e.clientY, moved: false, el: b }; });
    board.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.moved && Math.hypot(dx, dy) < 10) return; drag.moved = true; drag.el.classList.add('drag'); drag.el.style.transform = `translate(${dx}px,${dy}px) scale(1.06)`; });
    board.addEventListener('pointerup', e => {
      if (!drag) return; const d = drag; drag = null;
      if (d.moved) { d.el.style.pointerEvents = 'none'; const t = document.elementFromPoint(e.clientX, e.clientY); d.el.style.pointerEvents = ''; const o = t && t.closest && t.closest('.pz-pc'); if (o && o !== d.el) swap(d.pos, +o.dataset.pos); else { d.el.classList.remove('drag'); d.el.style.transform = ''; } setTimeout(() => { }, 0); }
    });
    draw(); if (done) return;
  }

  window.PPSoal = { list: () => mixed, optsHTML, mountPuzzle, isPuzzle: it => it && it.t === 'puzzle', isPic: it => it && it.t === 'gambar' };
})();
