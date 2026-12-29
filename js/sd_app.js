/* =========================================================
   LAPISAN KONTEN SD — dimuat PALING AKHIR di index.html.
   Aku dan Teman-Temanku · Pendidikan Pancasila SD/MI Kelas II · Bab 3
   (A. Hobi · B. Berbeda Tetap Bersama · C. Simbol Keberagaman Agama)

   Isi berkas ini:
   1. Halaman materi (PP.materiParts) + layar Materi dan Hub Materi
   2. Pengganti pembangkit soal otomatis PPGen (soal diambil dari bank soal Bab 3)
   3. Soal dunia Jelajah: Laut (PP.POOL_L) dan Nusantara (PP.NUSA.Q)
   Lagu, pantun, dan puisi di buku tidak disalin; materi merujuk ke halaman bukunya.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP || !PP.SD) { console.error('sd_app.js: sd_data.js belum dimuat'); return; }
  const S = window.PPStore, esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  PP.screens = PP.screens || {};

  /* ---------------- gaya tambahan (sekali) ---------------- */
  const CSS = `
  .sd-emo{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0 10px}
  .sd-emo span{font-size:clamp(26px,5vw,38px);background:#fffaf0;border:3px solid #3b2314;border-radius:14px;padding:4px 10px;box-shadow:0 3px 0 #3b2314}
  .sd-read{background:#fff8dc;border:3px solid #e0b64a;border-radius:16px;padding:10px 14px;margin:8px 0;line-height:1.55}
  .sd-read h5{margin:0 0 4px;font-size:1.05em;color:#7a4b12}
  .sd-ask{margin:6px 0;padding-left:1.3em}
  .sd-ask li{margin:3px 0}
  details.sd-ans{margin:6px 0;background:#eefbea;border:2px dashed #4f9b47;border-radius:12px;padding:6px 10px}
  details.sd-ans summary{cursor:pointer;font-weight:800;color:#2f6b2a}
  .sd-book{display:flex;gap:8px;align-items:flex-start;margin:8px 0;padding:8px 12px;background:#eaf3ff;border:2px solid #7aa7e8;border-radius:12px;font-size:.92em}
  .sd-tbl{width:100%;border-collapse:collapse;font-size:.95em}
  .sd-tbl th{background:#f5b83d;color:#3b2314;padding:6px 8px;border:2px solid #3b2314}
  .sd-tbl td{padding:6px 8px;border:2px solid #3b2314;background:#fffdf3}
  .sd-chips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
  .sd-chip{font:800 .9em Nunito,sans-serif;border:3px solid #3b2314;border-radius:999px;padding:5px 12px;background:#fffaf0;cursor:pointer;box-shadow:0 3px 0 #3b2314}
  .sd-chip.on{background:#f5b83d}
  .sd-card{background:#fffdf3;border:3px solid #3b2314;border-radius:14px;padding:10px 14px;margin:6px 0;box-shadow:0 3px 0 #3b2314}
  .sd-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px}
  .sd-fields label{display:flex;flex-direction:column;font-size:.85em;font-weight:800;gap:2px}
  .sd-fields input{font:inherit;padding:6px 8px;border:2px solid #3b2314;border-radius:8px}
  .sd-refl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:6px 0}
  .sd-refl button{display:flex;flex-direction:column;align-items:center;gap:2px;font:800 .8em Nunito,sans-serif;border:3px solid #3b2314;border-radius:14px;background:#fffaf0;padding:6px 8px;cursor:pointer}
  .sd-refl button i{font-style:normal;font-size:30px}
  .sd-refl button.on{background:#f5b83d;box-shadow:0 3px 0 #3b2314}
  .sdm-hero{display:flex;align-items:center;gap:14px;padding:14px 18px;border:4px solid #3b2314;border-radius:20px;background:linear-gradient(135deg,#ffe38a,#f5b83d 55%,#e89a22);box-shadow:inset 0 0 0 3px #fff2bd,0 5px 0 #3b2314;margin-bottom:12px}
  .sdm-hero b{display:block;font-size:clamp(1.1rem,3.2vw,1.6rem);color:#3b2314}
  .sdm-hero span{color:#5a3a1b;font-weight:700;font-size:.92em}
  .sdm-hero .e{font-size:44px}
  .sdm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:12px}
  .sdm-bab{border:3px solid rgba(0,0,0,.3);border-radius:20px;padding:14px;color:#fff;box-shadow:0 5px 0 rgba(0,0,0,.25);background:var(--c)}
  .sdm-bab h3{margin:2px 0 4px;font-size:1.15em}.sdm-bab p{margin:0 0 8px;font-size:.92em;opacity:.95}
  .sdm-bab .l{display:inline-block;font-weight:800;font-size:.78em;background:rgba(0,0,0,.22);border-radius:999px;padding:2px 10px}
  .sdm-bab .ic{font-size:34px}
  .sdm-bab .btns{display:flex;flex-wrap:wrap;gap:6px}
  .sdm-bab .btns button{font:800 .88em Nunito,sans-serif;border:3px solid #3b2314;border-radius:12px;background:#fffaf0;color:#3b2314;padding:6px 10px;cursor:pointer}
  .sdm-by{margin:12px 0 0;text-align:center;font-size:.78em;opacity:.75}
  /* game */
  .sdg-match{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:8px 0}
  .sdg-col{display:flex;flex-direction:column;gap:8px}
  .sdg-card{font:800 1em Nunito,sans-serif;border:3px solid #3b2314;border-radius:14px;background:#fffaf0;padding:8px;cursor:pointer;box-shadow:0 3px 0 #3b2314;min-height:56px;transition:transform .15s}
  .sdg-pic{font-size:clamp(30px,6vw,46px);line-height:1.1}
  .sdg-card.sel{background:#ffe38a;transform:translateY(-2px)}
  .sdg-card.ok{background:#b9f2b0;border-color:#2f6b2a;opacity:.85}
  .sdg-card.bad{background:#ffc9c9;animation:sdShake .4s}
  @keyframes sdShake{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
  .sdg-one{display:flex;flex-direction:column;align-items:center;gap:4px;margin:6px 0 10px}
  .sdg-big{font-size:clamp(56px,12vw,86px)}
  .sdg-bridge{position:relative;height:74px;margin:2px 0 8px;border-bottom:6px solid #7a4b12}
  .sdg-planks{position:absolute;left:6%;right:6%;bottom:2px;display:flex;gap:6px}
  .sdg-planks i{flex:1;height:14px;border-radius:4px;background:#d9c7a3;border:2px dashed #b59c6a}
  .sdg-planks i.on{background:#b87a2d;border:2px solid #5e3716}
  .sdg-hero{position:absolute;bottom:10px;height:58px;transition:left .8s ease}
  .sdg-story{background:#fff8dc;border:3px solid #e0b64a;border-radius:14px;padding:8px 12px;margin:4px 0}`;
  (function () { const st = document.createElement('style'); st.id = 'sd-css'; st.textContent = CSS; document.head.appendChild(st); })();

  /* ---------------- isi materi ---------------- */
  const tip = t => `<div class="tip">${PP.img ? PP.img('ic_help', 'tip-i') : ''}<span>${t}</span></div>`;
  const ans = t => `<details class="sd-ans"><summary>Lihat contoh jawaban</summary>${t}</details>`;
  const refl = () => `<h4>Mari Berefleksi</h4><p class="small">Ketuk gambar yang mewakili perasaanmu setelah belajar bagian ini.</p>
    <div class="sd-refl" data-refl>${[['😊', 'Senang'], ['🤩', 'Semangat'], ['😄', 'Gembira'], ['😕', 'Bingung'], ['😣', 'Kecewa'], ['😢', 'Sedih']].map(x => `<button type="button"><i>${x[0]}</i>${x[1]}</button>`).join('')}</div>`;
  const bukuRef = t => `<div class="sd-book"><span>📚</span><span>${t}</span></div>`;

  const AGAMA = [
    { n: 'Islam', kitab: 'Al-Qur\'an', ibadah: 'Masjid', hari: 'Idulfitri dan Iduladha', salam: 'Assalamualaikum Warahmatullahi Wabarakatuh', e: '🕌' },
    { n: 'Kristen', kitab: 'Alkitab', ibadah: 'Gereja', hari: 'Natal dan Paskah', salam: 'Shalom', e: '⛪' },
    { n: 'Katolik', kitab: 'Alkitab', ibadah: 'Gereja', hari: 'Natal dan Paskah', salam: 'Salve atau Berkah Dalem', e: '✝️' },
    { n: 'Hindu', kitab: 'Weda', ibadah: 'Pura', hari: 'Nyepi, Galungan, dan Kuningan', salam: 'Om Swastiastu', e: '🛕' },
    { n: 'Buddha', kitab: 'Tripitaka', ibadah: 'Vihara', hari: 'Waisak dan Kathina', salam: 'Namo Buddhaya', e: '☸️' },
    { n: 'Khonghucu', kitab: 'Kitab Si Shu dan Wu Jing', ibadah: 'Kelenteng', hari: 'Imlek dan Ceng Beng', salam: 'Salam kebajikan', e: '🏮' }
  ];
  PP.SD_AGAMA = AGAMA;

  const L = {};
  L.a1 = {
    title: 'A. Hobi: Apa Itu Hobi?',
    body: () => `<p>Perhatikan anak-anak di sekitarmu. Ada yang bermain bola, bersepeda, bermain pianika, membaca, atau menggambar. <b>Hobi apa yang sedang mereka lakukan?</b></p>
      <div class="sd-emo" aria-hidden="true"><span>⚽</span><span>🚲</span><span>🎹</span><span>📖</span><span>🎨</span><span>🎤</span></div>
      <h4>Mari Memahami</h4>
      <ul class="ticks"><li><b>Hobi</b> adalah kegiatan yang kita sukai dan senang kita lakukan.</li>
        <li>Hobi sering dilakukan pada waktu senggang.</li>
        <li>Hobi bisa dilakukan <b>di rumah</b> dan bisa juga <b>di luar rumah</b>.</li>
        <li>Hobi setiap orang <b>berbeda-beda</b>. Ada juga teman yang hobinya sama.</li></ul>
      ${tip('Tidak apa-apa kalau hobimu berbeda dari temanmu. Perbedaan hobi membuat pertemanan makin seru.')}
      <h4>Mari Bercerita</h4><p>Apa hobimu di rumah? Sebutkan hobimu, lalu ceritakan kepada teman-temanmu.</p>`
  };
  L.a2 = {
    title: 'A. Hobi: Hobi Ujang dan Hobi Bela',
    body: () => `<h4>Mari Membaca: Hobi Ujang</h4>
      <div class="sd-read"><h5>Hobi Ujang</h5><p>Ujang bersekolah di kelas dua sekolah dasar. Di rumah, Ujang suka bersepeda. Ia juga suka bermain kelereng bersama teman-temannya. Ujang merasa senang dengan hobinya.</p></div>
      <p><b>Jawablah:</b></p><ol class="sd-ask"><li>Ujang bersekolah di kelas berapa?</li><li>Apa saja hobi Ujang?</li><li>Bagaimana perasaan Ujang dengan hobinya?</li></ol>
      ${ans('<p>1) Kelas dua. 2) Bersepeda dan bermain kelereng. 3) Ujang senang dengan hobinya.</p>')}
      <h4>Mari Membaca: Hobi Bela</h4>
      <div class="sd-read"><h5>Hobi Bela</h5><p>Bela juga duduk di kelas dua. Hobi Bela di sekolah adalah membaca buku dan bernyanyi. Bela melakukan hobinya pada waktu istirahat, yaitu saat ia sedang tidak belajar.</p></div>
      <ol class="sd-ask"><li>Apa hobi Bela di sekolah?</li><li>Mengapa Bela melakukan hobinya pada waktu istirahat?</li></ol>
      ${ans('<p>1) Membaca buku dan bernyanyi. 2) Karena waktu istirahat adalah waktu tidak belajar, jadi hobinya tidak mengganggu pelajaran.</p>')}
      <h4>Mari Bernyanyi</h4><p>Nyanyikan lagu <b>"Berbeda itu Indah"</b> bersama gurumu dan teman-teman. Pikirkan: apa yang harus kita lakukan sesuai isi lagu itu?</p>
      ${bukuRef('Lagu "Berbeda itu Indah" (ciptaan Resha Hadi Sucipto) ada di Buku Siswa Bab 3 halaman 88. Tautan buku: <b>buku.kemdikbud.go.id/s/AUBII</b>.')}`
  };
  L.a3 = {
    title: 'A. Hobi: Hobi di Rumah dan di Sekolah',
    body: () => `<h4>Hobi di Rumah dan di Sekolah</h4>
      <ul class="ticks"><li>Hobi di rumah bermacam-macam, ada yang di dalam rumah dan ada yang di luar rumah.</li>
        <li>Hobi di sekolah juga bermacam-macam. Ada yang dilakukan di dalam ruangan, ada yang di luar ruangan.</li></ul>
      <table class="sd-tbl"><tr><th>Di dalam ruangan</th><th>Di luar ruangan</th></tr>
        <tr><td>📖 Membaca buku<br>🎨 Menggambar<br>🧩 Menyusun puzzle</td><td>🚲 Bersepeda<br>⚽ Bermain bola<br>🔮 Bermain kelereng</td></tr></table>
      <h4>Memperkaya Ilmu</h4>
      <ul class="ticks"><li>Hobi harus <b>aman dari bahaya</b>.</li><li>Hobi dilakukan sesuai <b>waktu</b> dan <b>tempat</b>. Contoh: membaca di tempat yang terang, bersepeda pada siang hari, menari di tempat yang cukup luas.</li>
        <li>Hobi dapat menambah kecerdasan dan keterampilan, bahkan bisa menjadi prestasi, seperti juara bernyanyi atau sepak bola.</li></ul>
      <p>Mengapa bernyanyi di rumah tidak boleh terlalu malam? Apa contoh hobi lain yang kamu tahu?</p>
      <h4>Mari Mengamati</h4><p>Amati hobi teman-temanmu di sekolah. Tulis dalam buku: hobi apa, dan dilakukan di dalam atau di luar ruangan.</p>
      ${refl()}`
  };
  L.b1 = {
    title: 'B. Berbeda Tetap Bersama: Ciri-Ciri Fisik',
    body: () => `<p>Apakah semua temanmu terlihat sama? Setiap orang punya <b>ciri-ciri fisik</b>. Apa saja ciri-ciri fisik itu?</p>
      <h4>Mari Memahami</h4>
      <ul class="ticks"><li><b>Fisik</b> artinya badan atau tubuh, yang bisa kita lihat dan bedakan.</li>
        <li>Ciri-ciri fisik setiap orang berbeda-beda. Ada juga yang ciri-cirinya sama.</li></ul>
      <p>Ketuk salah satu ciri fisik untuk melihat contohnya:</p>
      <div class="sd-chips" data-fisik>${[['Bentuk rambut', 'Lurus, ikal, keriting, bergelombang.'], ['Warna rambut', 'Hitam, cokelat, dan warna lain.'], ['Bentuk mata', 'Besar, kecil, sipit, bulat.'], ['Warna mata', 'Hitam, cokelat, dan warna lain.'], ['Bentuk hidung', 'Mancung, pesek, bengkok, besar, kecil.'], ['Bentuk telinga', 'Lebar, kecil, dan lain-lain.'], ['Warna kulit', 'Putih, kuning langsat, sawo matang, cokelat, gelap.'], ['Ukuran tubuh', 'Tinggi, pendek, besar, kecil, sedang.'], ['Bentuk wajah', 'Lonjong atau oval, bulat, dan lainnya.']].map((x, i) => `<button type="button" class="sd-chip" data-i="${i}" data-t="${esc(x[1])}">${x[0]}</button>`).join('')}</div>
      <div class="sd-card" data-fisik-out>Ketuk salah satu tombol di atas.</div>
      <h4>Mari Bercerita</h4><p>Ceritakan ciri-ciri fisikmu, keluargamu, atau tetanggamu kepada teman-temanmu.</p>`,
    mount(root) {
      const w = root.querySelector('[data-fisik]'), out = root.querySelector('[data-fisik-out]'); if (!w) return;
      w.addEventListener('click', e => { const b = e.target.closest('.sd-chip'); if (!b) return; w.querySelectorAll('.sd-chip').forEach(x => x.classList.toggle('on', x === b)); out.innerHTML = `<b>${esc(b.textContent)}</b>: ${esc(b.dataset.t)}`; });
    }
  };
  L.b2 = {
    title: 'B. Berbeda Tetap Bersama: Keluarga dan Suku',
    body: () => `<h4>Mari Membaca: Keluarga Mario</h4>
      <div class="sd-read"><p>Mario berasal dari Nusa Tenggara Timur. Ayahnya bernama Ferdinan, ibunya bernama Roslinda, dan adik perempuannya bernama Yohana. Ciri-ciri fisik mereka berbeda-beda, tetapi mereka saling menghormati dan menghargai. Keluarga Mario hidup bahagia.</p></div>
      <ol class="sd-ask"><li>Sikap apa yang dilakukan keluarga Mario?</li><li>Dari mana Mario berasal?</li><li>Apakah ciri fisik keluarga Mario sama?</li></ol>
      ${ans('<p>1) Saling menghormati dan menghargai. 2) Nusa Tenggara Timur. 3) Tidak, ciri fisik mereka berbeda-beda.</p>')}
      <h4>Memperkaya Ilmu: Suku dan Keturunan</h4>
      <ul class="ticks"><li>Kita punya keluarga dan tetangga. Perbedaan ciri fisik pasti ada.</li>
        <li>Ciri fisik dipengaruhi oleh <b>asal suku</b>, misalnya suku Sunda, Aceh, Minahasa, Ternate, dan Sumba.</li>
        <li>Ciri fisik juga <b>diturunkan</b> dari keluarga, misalnya keturunan Arab, Tionghoa, atau India.</li></ul>
      <h4>Tahukah Kamu?</h4>
      <p>Dahulu rakyat Indonesia berjuang melawan penjajah. Mereka berbeda ciri fisik dan asal keturunan, tetapi <b>bersatu</b> dan akhirnya meraih kemerdekaan.</p>
      ${tip('Perbedaan warna kulit adalah kekayaan. Kamu termasuk suku apa? Keturunan dari mana?')}`
  };
  L.b3 = {
    title: 'B. Berbeda Tetap Bersama: Bersyukur dan Menghargai',
    body: () => `<h4>Mari Mengamati Temanmu</h4>
      <p>Amati ciri fisik temanmu secara berpasangan. Isi kolom di bawah ini (tidak disimpan, hanya untuk latihan).</p>
      <div class="sd-fields">${['Nama temanku', 'Bentuk wajah', 'Warna rambut', 'Jenis rambut', 'Bentuk mata', 'Warna mata', 'Bentuk hidung', 'Warna kulit', 'Ketinggian tubuh'].map(x => `<label>${x}<input type="text" maxlength="40" autocomplete="off"></label>`).join('')}</div>
      <h4>Teman Sekelas SD Nusantara</h4>
      <div class="sd-read"><p>Mario, Ujang, Bela, Rizal, dan Marta berteman. Mereka belajar di kelas dua SD Nusantara. Ciri fisik mereka ada yang berbeda, tetapi mereka tetap bersama. Setiap hari mereka belajar dan bermain bersama dengan aman.</p></div>
      <h4>Bersyukur dan Menghargai</h4>
      <ul class="ticks"><li>Tubuh kita adalah karunia dari Tuhan. Kita menjaganya agar <b>sehat dan kuat</b>.</li>
        <li>Sekolah adalah tempat yang ramah, aman, dan nyaman untuk belajar dan bermain bersama.</li>
        <li>Tetap bersama walau berbeda. Tetap saling <b>menghormati</b>, saling <b>menghargai</b>, dan saling <b>mengasihi</b>.</li></ul>
      ${bukuRef('Puisi "Aku Bersyukur" ada di Buku Siswa halaman 94, dan pantun karya Resha Hadi Sucipto ada di halaman 101. Bacalah bersama gurumu.')}
      ${refl()}`
  };
  L.c1 = {
    title: 'C. Simbol Keberagaman Agama: Agama dan Kepercayaan',
    body: () => `<p>Apakah agama atau kepercayaan semua temanmu sama? Tahukah kamu, ada berapa agama dan kepercayaan di Indonesia?</p>
      <h4>Mari Memahami</h4>
      <ul class="ticks"><li>Di Indonesia ada <b>enam agama</b> yang diakui dan berbagai kepercayaan yang dilindungi negara.</li>
        <li>Setiap orang memeluk satu agama atau kepercayaan dan menjalankan ajarannya.</li>
        <li>Kita <b>tidak boleh memaksakan</b> agama atau kepercayaan kepada orang lain.</li></ul>
      <div class="sd-emo" aria-label="Enam agama">${AGAMA.map(a => `<span title="${a.n}">${a.e}</span>`).join('')}</div>
      <p class="cap" style="text-align:center">${AGAMA.map(a => a.n).join(' · ')}</p>
      ${tip('Melaksanakan ajaran agama sesuai dengan Pancasila sila ke-1: Ketuhanan Yang Maha Esa.')}
      <h4>Mari Bercerita</h4><p>Ceritakan agama atau kepercayaan keluargamu, dan juga tetangga atau temanmu, di depan teman-teman.</p>`
  };
  L.c2 = {
    title: 'C. Simbol Keberagaman Agama: Teman Berbeda Agama',
    body: () => `<h4>Mari Membaca: Keluarga Rizal</h4>
      <div class="sd-read"><p>Rizal berasal dari Aceh. Ayahnya bernama Samsul, ibunya bernama Cut Mala, dan kakak perempuannya bernama Fatia. Semua anggota keluarga Rizal beragama Islam. Mereka punya banyak tetangga yang agamanya berbeda-beda, tetapi mereka hidup berdampingan dengan damai.</p></div>
      <ol class="sd-ask"><li>Dari mana keluarga Rizal berasal?</li><li>Apa agama keluarga Rizal?</li><li>Bagaimana mereka hidup dengan tetangga?</li></ol>
      ${ans('<p>1) Dari Aceh. 2) Islam. 3) Hidup berdampingan dengan damai.</p>')}
      <h4>Mari Membaca: Teman Sekelas</h4>
      <div class="sd-read"><p>Marta, Mario, Ujang, Bela, dan Rizal teman sekelas di kelas dua SD Nusantara. Marta dan Mario beragama Katolik, Bela beragama Kristen, sedangkan Ujang dan Rizal beragama Islam. Mereka senang belajar dan bermain bersama, selalu damai dan berdampingan.</p></div>
      <p>Apakah agama mereka sama? Bagaimana sikap mereka ketika di sekolah?</p>
      ${ans('<p>Agama mereka berbeda, tetapi mereka tetap berteman, belajar, dan bermain bersama dengan damai.</p>')}
      <h4>Sikap yang Baik</h4>
      <ul class="ticks"><li>Berteman dengan semua teman.</li><li>Menghormati teman yang berbeda agama dan kepercayaan.</li><li>Berbicara sopan dan berperilaku baik.</li></ul>
      <p><b>Sikap yang tidak baik:</b> menghina teman yang berbeda agama, bermain hanya dengan yang sama agama, atau membeda-bedakan teman.</p>
      ${bukuRef('Pantun tentang agama (karya Resha Hadi Sucipto) ada di Buku Siswa halaman 106. Gurumu juga akan menceritakan kisah dua atlet bulu tangkis Indonesia, Hendra Setiawan dan Moh. Ahsan, yang bekerja sama sebagai tim.')}`
  };
  L.c3 = {
    title: 'C. Simbol Keberagaman Agama: Kitab Suci, Tempat Ibadah, dan Hari Raya',
    body: () => `<h4>Mari Memahami</h4>
      <ul class="ticks"><li><b>Simbol agama</b> adalah ciri suatu agama. Setiap agama punya simbol yang berbeda.</li>
        <li>Simbol ada di sekitar kita, antara lain <b>kitab suci</b>, <b>tempat ibadah</b>, dan <b>hari raya</b>.</li>
        <li>Setiap agama dan kepercayaan mengajarkan kebaikan.</li></ul>
      <p>Ketuk nama agama untuk melihat simbolnya:</p>
      <div class="sd-chips" data-agama>${AGAMA.map((a, i) => `<button type="button" class="sd-chip" data-i="${i}">${a.e} ${a.n}</button>`).join('')}</div>
      <div class="sd-card" data-agama-out>Ketuk salah satu agama di atas.</div>
      <h4>Rangkuman Semua Agama</h4>
      <div class="tbl-wrap"><table class="sd-tbl"><tr><th>Agama</th><th>Kitab suci</th><th>Tempat ibadah</th><th>Hari raya</th></tr>
        ${AGAMA.map(a => `<tr><td><b>${a.n}</b></td><td>${a.kitab}</td><td>${a.ibadah}</td><td>${a.hari}</td></tr>`).join('')}</table></div>
      <p class="small">Di sekolahmu, simbol apa saja yang kamu lihat? Tulislah di buku, lalu ceritakan simbol agamamu kepada temanmu.</p>`,
    mount(root) {
      const w = root.querySelector('[data-agama]'), out = root.querySelector('[data-agama-out]'); if (!w) return;
      w.addEventListener('click', e => {
        const b = e.target.closest('.sd-chip'); if (!b) return; const a = AGAMA[+b.dataset.i];
        w.querySelectorAll('.sd-chip').forEach(x => x.classList.toggle('on', x === b));
        out.innerHTML = `<b>${a.e} ${a.n}</b><br>Kitab suci: ${esc(a.kitab)}<br>Tempat ibadah: ${esc(a.ibadah)}<br>Hari raya: ${esc(a.hari)}`;
      });
    }
  };
  L.c4 = {
    title: 'C. Simbol Keberagaman Agama: Salam dan Saling Menghormati',
    body: () => `<h4>Salam dari Setiap Agama</h4>
      <div class="tbl-wrap"><table class="sd-tbl"><tr><th>Agama</th><th>Salam</th></tr>${AGAMA.map(a => `<tr><td><b>${a.n}</b></td><td>${a.salam}</td></tr>`).join('')}</table></div>
      <h4>Mari Menyimak: Barongsai di Manado</h4>
      <div class="sd-read"><p>Chen berada di jalan kota Manado bersama warga dari berbagai agama. Mereka menonton pertunjukan Barongsai, yang menjadi bagian akhir perayaan Cap Go Meh. Cap Go Meh adalah rangkaian perayaan tahun baru Imlek, simbol agama Khonghucu.</p></div>
      <p>Pertunjukan apa yang ada dalam bacaan? Imlek adalah simbol agama apa?</p>
      ${ans('<p>Barongsai. Imlek adalah simbol agama Khonghucu.</p>')}
      <h4>Menjaga Simbol Agama Lain</h4>
      <ul class="ticks"><li>Menghormati dan menghargai, misalnya tidak mengganggu teman yang sedang merayakan hari rayanya atau beribadah.</li>
        <li>Tidak memaksa teman yang akan beribadah untuk bermain.</li>
        <li>Menebar kasih sayang dan cinta damai, serta bicara sopan.</li></ul>
      <h4>Bhinneka Tunggal Ika</h4>
      <p>Indonesia sangat beragam. Perbedaan agama, suku, dan hobi adalah <b>karunia</b> dan <b>kekuatan</b>. Kita hidup berdampingan dalam damai, bangga menjadi anak Indonesia.</p>
      ${refl()}`
  };

  /* ---------------- pasang ke mesin materi ---------------- */
  PP.MATERI_IDS = ['a1', 'a2', 'a3', 'b1', 'b2', 'b3', 'c1', 'c2', 'c3', 'c4'];
  PP.TABLAB = { a1: 'A1 Hobi', a2: 'A2 Bacaan', a3: 'A3 Hobi di Sekolah', b1: 'B1 Ciri Fisik', b2: 'B2 Suku', b3: 'B3 Bersyukur', c1: 'C1 Agama', c2: 'C2 Teman', c3: 'C3 Simbol', c4: 'C4 Salam' };
  PP.materiParts = function (id) {
    const l = L[id] || L.a1, b = l.body();
    return { id, title: l.title, body: b, mount(root) { try { l.mount && l.mount(root); } catch (e) { console.error(e); } wireRefl(root); } };
  };
  function wireRefl(root) {
    (root || document).querySelectorAll('[data-refl]').forEach(w => {
      if (w.dataset.on) return; w.dataset.on = '1';
      w.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; w.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); if (window.PPAudio) PPAudio.sfx('tick'); });
    });
  }

  PP.screens.materi = function (arg) {
    const idx = Math.max(0, PP.MATERI_IDS.indexOf(arg));
    return PP.book({ pages: PP.MATERI_IDS.map(m => ({ lesson: m })), start: idx, last: { label: 'Ke Peta Petualangan', route: 'peta' } });
  };

  const IK = 'assets/ikon/';
  const BAB = [
    { l: 'A', t: 'Hobi', d: 'Apa itu hobi, hobi di rumah dan di sekolah, dan hobi yang aman.', i: 'palet', c1: '#4aa3ff', c2: '#1d4fd8', ids: ['a1', 'a2', 'a3'] },
    { l: 'B', t: 'Berbeda Tetap Bersama', d: 'Ciri fisik, suku dan keturunan, serta bersyukur dan saling menghargai.', i: 'teman', c1: '#35d6a0', c2: '#0b8a63', ids: ['b1', 'b2', 'b3'] },
    { l: 'C', t: 'Simbol Keberagaman Agama', d: 'Agama dan kepercayaan, kitab suci, tempat ibadah, hari raya, dan salam.', i: 'masjid', c1: '#b58bff', c2: '#6a2fd0', ids: ['c1', 'c2', 'c3', 'c4'] }
  ];
  const IKON_ID = { a1: 'palet', a2: 'buku', a3: 'bola', b1: 'teman', b2: 'bintang', b3: 'hati', c1: 'masjid', c2: 'teman', c3: 'quran', c4: 'hati' };
  PP.screens.materi_hub = function () {
    const seen = id => !!(S && S.data && S.data.materiSeen && S.data.materiSeen[id]);
    const n = PP.MATERI_IDS.filter(seen).length;
    return { html: `<div class="wrap mx-wrap"><div class="mx-page">
      <header class="mx-hero"><img class="mx-hico" src="${IK}buku.svg" alt="" draggable="false"><div class="mx-ht"><b>Aku dan Teman-Temanku</b><span>Pendidikan Pancasila SD/MI Kelas II · Bab 3</span></div><div class="mx-prog" title="Materi yang sudah dibaca"><img src="${IK}bintang.svg" alt=""><b>${n}/${PP.MATERI_IDS.length}</b></div></header>
      <div class="mx-grid">${BAB.map((b, k) => `<section class="mx-bab" style="--c1:${b.c1};--c2:${b.c2};--k:${k}">
        <div class="mx-top"><span class="mx-tag">Bagian ${b.l}</span><span class="mx-medal"><img src="${IK}${b.i}.svg" alt="" draggable="false"></span></div>
        <h3>${b.t}</h3><p>${b.d}</p>
        <div class="mx-btns">${b.ids.map(id => `<button type="button" class="mx-chip${seen(id) ? ' done' : ''}" data-go="materi-${id}"><img src="${IK}${IKON_ID[id]}.svg" alt="" draggable="false"><span>${PP.TABLAB[id]}</span><i aria-hidden="true">${seen(id) ? '✓' : '▶'}</i></button>`).join('')}</div>
      </section>`).join('')}</div>
      ${(() => {
        const T = [['video_animasi', '🎞️', 'Video Animasi', '#e0525e'], ['opening', '🎬', 'Opening', '#8a5ad8'], ['cerita', '📚', 'Cerita Pilihan', '#2d9cdb'], ['kartu_adegan', '🃏', 'Kartu Adegan', '#e08a10'], ['puzzle_bab', '🧩', 'Puzzle Seru', '#2fa24a'], ['eksplorasi', '🔍', 'Eksplorasi Sahabat', '#1e9aa5'], ['aktivitas', '🎯', 'Aktivitas', '#d9467e'], ['lagu_gerak', '🎵', 'Lagu', '#5a6ad8'], ['perasaan', '😊', 'Perasaan', '#e6a100'], ['koleksi', '🏆', 'Stikerku', '#b9763f']];
        const G = [['mode_kelas', '👩‍🏫', 'Mode Kelas', '#3a4a8f'], ['ringkasan', '📊', 'Ringkasan', '#3a4a8f']];
        const tile = (t, k, g) => `<button type="button" class="mx-x${g ? ' guru' : ''}" data-go="${t[0]}" style="--c:${t[3]};--i:${k}"><span class="mx-xi" aria-hidden="true">${t[1]}</span><b>${t[2]}</b>${g ? '<small class="mx-gb">GURU</small>' : ''}</button>`;
        const guru = PP.isTeacher && PP.isTeacher();
        return `<section class="mx-extra" aria-label="Kegiatan seru lainnya"><div class="mx-xg">${T.map((t, k) => tile(t, k)).join('')}${guru ? G.map((t, k) => tile(t, k + T.length, true)).join('') : ''}</div><p class="mx-geser">Geser ke samping <b>➜</b> masih ada fitur lain</p></section>`;
      })()}
      <p class="mx-by">Bahan: Buku Siswa Pendidikan Pancasila SD/MI Kelas II, Kemendikbudristek 2023. Made by Didit Fakhrullah</p></div></div>`,
      mount(root) { try { const g = root.querySelector('.mx-xg'), x = root.querySelector('.mx-extra'); if (g && x) g.addEventListener('scroll', () => { if (g.scrollLeft > 30) x.classList.add('sudah'); }, { passive: true }); } catch (e) { } } };
  };

  /* ---------------- PPGen: soal latihan otomatis dari bank soal Bab 3 ---------------- */
  (function () {
    const G = window.PPGen = window.PPGen || {};
    G.TOPICS = [{ id: 'hobi', n: 'Hobi', k: ['hobi'] }, { id: 'fisik', n: 'Ciri-ciri fisik', k: ['fisik'] }, { id: 'agama', n: 'Agama dan simbol', k: ['agama'] }, { id: 'sikap', n: 'Sikap saling menghormati', k: ['sikap'] }];
    G.KINDS = ['hobi', 'fisik', 'agama', 'sikap'];
    G.topicOf = kind => (G.TOPICS.find(t => t.k.indexOf(kind) >= 0) || {}).n || 'Bab 3';
    const mul = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const bank = () => {
      const out = [], add = (it, kind, lv) => out.push({ lv: it.lv || lv, q: it.q, o: it.o.slice(), a: it.a, e: it.e, kind, tp: G.topicOf(kind), fig: '', shape: null, hi: 'Soal latihan', hint1: it.hint1, hint2: it.hint2 });
      PP.QUIZ.forEach((it, i) => add(it, i < 5 ? 'hobi' : i < 11 ? 'fisik' : 'agama'));
      PP.POOL_D.forEach((it, i) => add(it, i < 6 ? 'hobi' : i < 11 ? 'fisik' : 'agama', 'Sedang'));
      ['easy', 'medium', 'hard'].forEach((k, j) => PP.POOL_B[k].forEach(it => add(it, 'fisik', ['Mudah', 'Sedang', 'Sulit'][j])));
      PP.SCENES_C.forEach(sc => out.push({ lv: 'Sedang', q: sc.story + ' ' + sc.q, o: sc.o.slice(), a: sc.a, e: sc.e, kind: 'sikap', tp: G.topicOf('sikap'), fig: '', shape: null, hi: 'Soal latihan' }));
      return out;
    };
    G.item = function (seed, kind, lv) { const r = G.batch(1, seed, { topics: [G.TOPICS.find(t => t.k.indexOf(kind) >= 0) ? G.TOPICS.find(t => t.k.indexOf(kind) >= 0).id : 'hobi'], lv }); return r[0]; };
    G.batch = function (n, seed, opt) {
      opt = opt || {}; const r = mul((seed || 1) >>> 0), all = bank();
      let pool = opt.topics && opt.topics.length ? all.filter(x => opt.topics.indexOf(G.TOPICS.find(t => t.k[0] === x.kind).id) >= 0) : all;
      if (opt.lv && opt.lv !== 'Semua') { const f = pool.filter(x => x.lv === opt.lv); if (f.length) pool = f; }
      const x = pool.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
      const seen = {}, out = [];
      for (let i = 0; i < x.length && out.length < n; i++) { if (seen[x[i].q]) continue; seen[x[i].q] = 1; out.push(Object.assign({}, x[i], { seed })); }
      return out;
    };
    G.svg = () => ''; G.SHAPES = []; G.detectType = () => ''; G.params = () => null; G.detect = () => null;
  })();

  /* ---------------- soal dunia Jelajah ---------------- */
  /* Laut: 6 pos x 3 soal (id 200..205). Tiap kali pos dibuka, satu dari tiga dipilih acak. */
  const Q = (lv, hi, q, right, wrongs, e, pos) => { const p = pos % (wrongs.length + 1), o = wrongs.slice(); o.splice(p, 0, right); return { lv, hi, q, o, a: p, e }; };
  PP.POOL_L = [
    { pos: 'Pantai Hobi', v: [
      Q('Mudah', 'Selamat datang di pantai! Anak-anak sedang bermain di pasir.', 'Kegiatan yang kita sukai dan senang kita lakukan disebut…', 'hobi', ['tugas', 'hukuman', 'upacara'], 'Hobi adalah kegiatan yang kita sukai.', 1),
      Q('Mudah', 'Seorang anak sedang bermain layangan di tepi pantai.', 'Bermain layangan di pantai adalah hobi yang dilakukan…', 'di luar ruangan', ['di dalam kamar', 'di ruang kelas', 'di bawah tanah'], 'Layangan dimainkan di tempat terbuka, jadi di luar ruangan.', 2),
      Q('Mudah', 'Dua sahabat suka kegiatan yang berbeda.', 'Hobi setiap orang…', 'boleh berbeda-beda', ['harus sama', 'tidak boleh dilakukan', 'hanya milik orang dewasa'], 'Hobi setiap orang boleh berbeda. Kita saling menghargai.', 3)
    ] },
    { pos: 'Dermaga Teman', v: [
      Q('Mudah', 'Ujang suka bersepeda, Bela suka membaca.', 'Sikap yang baik terhadap hobi teman yang berbeda adalah…', 'menghargai', ['mengejek', 'memaksa sama', 'menjauhi'], 'Kita menghargai hobi teman walaupun berbeda.', 0),
      Q('Sedang', 'Di dermaga ada papan peringatan keselamatan.', 'Hobi yang baik harus…', 'aman dari bahaya', ['dilakukan sampai larut malam', 'mengganggu orang lain', 'dipaksakan'], 'Hobi yang baik aman, sesuai waktu, dan sesuai tempat.', 1),
      Q('Sedang', 'Seorang nelayan bernyanyi sambil menunggu perahu.', 'Hobi dapat menjadi prestasi, contohnya…', 'juara bernyanyi', ['membolos', 'bertengkar', 'berbohong'], 'Hobi yang ditekuni bisa menjadi prestasi.', 2)
    ] },
    { pos: 'Pulau Ciri Fisik', v: [
      Q('Mudah', 'Di pulau ini penduduknya punya rambut dan kulit yang beragam.', 'Rambut lurus, ikal, dan keriting adalah contoh ciri fisik berupa…', 'bentuk rambut', ['warna kulit', 'bentuk hidung', 'hobi'], 'Itu semua bentuk rambut.', 3),
      Q('Mudah', 'Seorang anak bertanya tentang warna kulit temannya.', 'Putih, kuning langsat, sawo matang, dan gelap adalah contoh…', 'warna kulit', ['bentuk mata', 'ukuran tubuh', 'suku'], 'Itu semua contoh warna kulit.', 0),
      Q('Sedang', 'Seorang anak melihat temannya berhidung pesek dan temannya yang mancung.', 'Mancung dan pesek menunjukkan…', 'bentuk hidung', ['warna rambut', 'tinggi badan', 'agama'], 'Mancung dan pesek adalah bentuk hidung.', 1)
    ] },
    { pos: 'Teluk Agama', v: [
      Q('Mudah', 'Di teluk ini ada masjid, gereja, pura, dan vihara berdekatan.', 'Menurut pelajaran ini, ada berapa agama yang diakui di Indonesia?', 'enam', ['dua', 'tiga', 'sepuluh'], 'Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.', 2),
      Q('Sedang', 'Seorang pemandu menunjuk bangunan beratap bertingkat di tepi teluk.', 'Pura adalah tempat ibadah umat…', 'Hindu', ['Buddha', 'Islam', 'Kristen'], 'Pura adalah tempat ibadah umat Hindu.', 3),
      Q('Sedang', 'Seorang anak melihat bangunan dengan lampion merah.', 'Kelenteng adalah tempat ibadah umat…', 'Khonghucu', ['Islam', 'Hindu', 'Katolik'], 'Kelenteng adalah tempat ibadah umat Khonghucu.', 0)
    ] },
    { pos: 'Karang Salam', v: [
      Q('Mudah', 'Nelayan saling menyapa saat berpapasan.', 'Salam umat Hindu adalah…', 'Om Swastiastu', ['Shalom', 'Namo Buddhaya', 'Salve'], 'Om Swastiastu adalah salam umat Hindu.', 1),
      Q('Mudah', 'Seorang nelayan menyapa dengan "Namo Buddhaya".', 'Namo Buddhaya adalah salam umat…', 'Buddha', ['Hindu', 'Islam', 'Kristen'], 'Namo Buddhaya adalah salam umat Buddha.', 2),
      Q('Sedang', 'Ibu nelayan menyapa tetangganya dengan "Shalom".', 'Shalom adalah salam umat…', 'Kristen', ['Islam', 'Buddha', 'Khonghucu'], 'Shalom adalah salam umat Kristen.', 3)
    ] },
    { pos: 'Gua Bhinneka', v: [
      Q('Sedang', 'Di dinding gua tertulis semboyan bangsa kita.', 'Bhinneka Tunggal Ika berarti…', 'berbeda-beda tetapi tetap satu', ['semua harus sama', 'bersatu tanpa perbedaan', 'berbeda lalu berpisah'], 'Walaupun berbeda, kita tetap satu bangsa.', 0),
      Q('Sedang', 'Penjaga gua bercerita tentang hari raya.', 'Hari raya Waisak dirayakan umat…', 'Buddha', ['Hindu', 'Islam', 'Katolik'], 'Waisak adalah hari raya umat Buddha.', 1),
      Q('Sulit', 'Seorang anak melihat tetangganya sedang merayakan hari raya.', 'Sikap yang baik terhadap hari raya agama lain adalah…', 'tidak mengganggu dan menghormati', ['bermain keras-keras di depan rumah mereka', 'menertawakan', 'memaksa mereka bermain'], 'Menghormati berarti tidak mengganggu perayaan agama lain.', 2)
    ] }
  ];

  /* Nusantara: 6 kasus (id 300..305) mengikuti objek budaya di dunia Nusantara */
  if (PP.NUSA) {
    PP.NUSA.Q = [
      Q('Mudah', 'Rumah Gadang', 'Rumah Gadang adalah rumah adat dari suku…', 'Minangkabau', ['Sunda', 'Asmat', 'Bugis'], 'Rumah Gadang adalah rumah adat Minangkabau dari Sumatera Barat. Indonesia punya banyak suku dan budaya.', 0),
      Q('Mudah', 'Pura Bali', 'Pura adalah tempat ibadah umat…', 'Hindu', ['Buddha', 'Islam', 'Katolik'], 'Pura adalah tempat ibadah umat Hindu, terutama di Bali.', 1),
      Q('Mudah', 'Candi Borobudur', 'Candi Borobudur adalah candi umat…', 'Buddha', ['Hindu', 'Islam', 'Kristen'], 'Borobudur di Jawa Tengah adalah candi Buddha.', 2),
      Q('Sedang', 'Gapura Bali', 'Gapura khas Bali menunjukkan bahwa Indonesia kaya akan…', 'budaya yang beragam', ['satu budaya saja', 'budaya yang sama di semua daerah', 'tidak ada budaya'], 'Setiap daerah punya bangunan dan budaya khas. Kita menghargai keberagaman itu.', 3),
      Q('Sedang', 'Jembatan Bambu', 'Warga desa dari berbagai suku membuat jembatan bambu bersama. Sikap mereka disebut…', 'gotong royong', ['bertengkar', 'saling menjauh', 'saling mengejek'], 'Gotong royong adalah bekerja sama dengan semangat persatuan.', 0),
      Q('Sedang', 'Perahu Jukung', 'Teman-teman berbeda suku naik perahu jukung bersama. Mereka tetap…', 'bersama dan saling menghargai', ['bertengkar', 'saling menyalahkan', 'berpisah'], 'Walaupun berbeda, kita tetap bersama dan saling menghargai.', 1)
    ].map(it => ({ lv: it.lv, q: it.q, o: it.o, a: it.a, e: it.e, hi: it.hi }));
    if (PP.NUSA.world && PP.NUSA.CASES) {
      PP.NUSA.world.studi = PP.NUSA.CASES.map(k => ({ title: k.t, cx: k.ox, cy: k.oy + 16, R: Math.max(70, k.ow * 0.55), html: `<div class="sd-card"><b>${esc(k.t)}</b><p>${esc(k.fact || '')}</p></div>` }));
    }
    PP.NUSA.ok = true; PP.NUSA.verify = () => true;
  }
})();

/* PPPyth: dipakai wizard Jelajah (js/jelajah_baru.js). Di versi SD, "materi" dipetakan ke topik Bab 3:
   kenal = Hobi, rumus = Ciri fisik, cerita = Agama dan sikap. Id lama dipertahankan agar data tersimpan tidak rusak. */
(function () {
  'use strict';
  if (!window.PPGen) return;
  const MAP = { kenal: ['hobi'], rumus: ['fisik'], cerita: ['agama', 'sikap'], all: null };
  window.PPPyth = {
    batch(n, seed, opt) {
      opt = opt || {}; const t = MAP[opt.materi || 'all'];
      let r = PPGen.batch(n, seed, { topics: t || undefined, lv: opt.lv });
      if (r.length < n) r = r.concat(PPGen.batch(n - r.length, (seed || 1) + 7, { lv: opt.lv }).filter(x => !r.some(y => y.q === x.q)));
      return r.slice(0, n);
    }
  };
})();

/* Kalkulator Ajaib adalah alat bantu matematika: disembunyikan di versi SD. Papan Tulis tetap ada. */
(function () {
  'use strict';
  const off = () => { try { if (window.JBAlat && JBAlat.setKalk) JBAlat.setKalk(false); } catch (e) {} };
  off(); document.addEventListener('DOMContentLoaded', off); window.addEventListener('load', () => { off(); setTimeout(off, 1500); setTimeout(off, 4000); });
})();
