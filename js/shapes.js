/* =========================================================
   KARTU MATERI di dunia Jelajah (Pendidikan Pancasila Kelas II, Bab 3 "Aku dan Teman-Temanku").
   Di tanah tergambar lambang bulat bergambar. Bila didekati, tombol LIHAT membuka kartu materi singkat.
   Isinya merujuk ke buku (hobi, ciri-ciri fisik, agama dan simbolnya). Lagu, pantun, dan puisi tidak disalin.
   PP.Shapes.prep(s)   -> hitung titik pusat & jari-jari sentuh (s.R)
   PP.Shapes.draw(g,s) -> gambar ke kanvas tanah (satuan dunia)
   PP.Shapes.info(s)   -> {title, html} isi kartu materi
   s = { t: kunciMateri, x, y }
   ========================================================= */
(function () {
  const M = {
    hobi: { n: 'Apa Itu Hobi?', e: '🎨', c: '#ffb74d', p: 'Hobi adalah kegiatan yang kita sukai dan sering kita lakukan saat senggang.',
      l: ['Hobi boleh dilakukan di rumah atau di luar rumah.', 'Hobi setiap orang berbeda-beda.', 'Ada juga teman yang hobinya sama denganmu.'], t: 'Sebutkan satu hobimu!' },
    hobi_rumah: { n: 'Hobi di Rumah', e: '🚲', c: '#81d4fa', p: 'Hobi di rumah bermacam-macam, misalnya bersepeda, bermain kelereng, atau membaca buku.',
      l: ['Ada hobi yang dilakukan di dalam rumah.', 'Ada juga hobi yang dilakukan di luar rumah.', 'Lakukan hobi sesuai waktu dan tempatnya.'], t: 'Mengapa bernyanyi tidak boleh terlalu malam?' },
    hobi_sekolah: { n: 'Hobi di Sekolah', e: '🏫', c: '#a5d6a7', p: 'Di sekolah kita juga punya hobi, misalnya membaca buku, bernyanyi, menggambar, dan menari.',
      l: ['Hobi di sekolah dilakukan saat istirahat atau saat tidak belajar.', 'Ada yang dilakukan di dalam ruangan.', 'Ada yang dilakukan di luar ruangan.'], t: 'Apa hobimu di sekolah?' },
    hobi_beda: { n: 'Hobi Boleh Berbeda', e: '🤝', c: '#f48fb1', p: 'Rizal suka bermain bola, Ujang suka menggambar, dan Marta suka bermain karet. Hobi mereka berbeda.',
      l: ['Kita boleh mengajak teman, tetapi tidak boleh memaksa.', 'Hargai hobi teman walaupun berbeda.', 'Hobi yang sama bisa dilakukan bersama-sama.'], t: 'Apa yang terjadi jika teman dipaksa?' },
    hobi_prestasi: { n: 'Hobi Jadi Prestasi', e: '🏆', c: '#ffd54f', p: 'Hobi dapat meningkatkan kecerdasan dan menambah keterampilan.',
      l: ['Hobi juga bisa menjadi prestasi.', 'Contohnya juara bernyanyi, juara catur, dan juara sepak bola.', 'Berlatih dengan rajin membuat hobi semakin bagus.'], t: 'Dapatkah kamu memberi contoh lain?' },
    hobi_aman: { n: 'Hobi yang Aman', e: '🛡️', c: '#ce93d8', p: 'Hobi yang baik harus aman dari bahaya dan tidak mengganggu orang lain.',
      l: ['Membaca buku di tempat yang terang.', 'Bersepeda pada siang hari di luar rumah.', 'Menari di tempat yang cukup luas.'], t: 'Dapatkah kamu memberi contoh yang lain?' },

    fisik: { n: 'Apa Itu Ciri Fisik?', e: '🧍', c: '#ffcc80', p: 'Fisik adalah badan atau tubuh. Fisik dapat dilihat dan dibedakan.',
      l: ['Ciri-ciri fisik setiap orang berbeda-beda.', 'Ada juga yang cirinya sama.', 'Contoh: bentuk wajah, rambut, mata, hidung, telinga, kulit, dan ukuran tubuh.'], t: 'Ceritakan ciri fisikmu!' },
    fisik_rambut: { n: 'Rambut dan Kulit', e: '💇', c: '#bcaaa4', p: 'Rambut dan kulit juga punya ciri yang beragam.',
      l: ['Bentuk rambut: lurus, ikal, bergelombang, dan keriting.', 'Warna kulit: putih, kuning langsat, cokelat, dan gelap kehitaman.', 'Perbedaan warna kulit adalah kekayaan bangsa kita.'], t: 'Rambutmu termasuk yang mana?' },
    fisik_wajah: { n: 'Wajah dan Hidung', e: '👃', c: '#ef9a9a', p: 'Wajah kita punya bentuk, mata, hidung, dan telinga yang berbeda dari orang lain.',
      l: ['Bentuk wajah: bulat, lonjong atau oval, dan kotak.', 'Bentuk hidung: mancung, pesek, dan bengkok.', 'Bentuk dan warna mata juga berbeda-beda.'], t: 'Amati ciri wajah temanmu dengan sopan.' },
    fisik_tubuh: { n: 'Ukuran Tubuh', e: '📏', c: '#80cbc4', p: 'Ukuran tubuh ada yang tinggi, sedang, dan kecil. Bentuk tubuh juga berbeda-beda.',
      l: ['Tubuh kita adalah anugerah dari Tuhan.', 'Jaga tubuh agar sehat dan kuat.', 'Tidak boleh mengejek ukuran tubuh teman.'], t: 'Bagaimana perasaan anak yang diejek?' },
    fisik_suku: { n: 'Asal Suku dan Keturunan', e: '🗺️', c: '#ffe082', p: 'Ciri fisik dipengaruhi oleh asal suku dan juga oleh keturunan.',
      l: ['Contoh suku: Sunda, Aceh, Minahasa, Ternate, dan Sumba.', 'Contoh keturunan: Arab, Tionghoa, dan India.', 'Dahulu rakyat Indonesia berbeda ciri fisik, tetapi bersatu melawan penjajah.'], t: 'Kamu termasuk suku mana?' },
    fisik_hargai: { n: 'Berbeda Tetap Bersama', e: '💛', c: '#f8bbd0', p: 'Sekolah adalah tempat yang ramah, aman, dan nyaman untuk semua anak.',
      l: ['Tetap bersama walau berbeda.', 'Saling menghormati, menghargai, dan mengasihi.', 'Tidak mengejek teman yang fisiknya berbeda.'], t: 'Apa yang kamu lakukan jika ada teman diejek?' },

    agama: { n: 'Enam Agama di Indonesia', e: '🕌', c: '#80deea', p: 'Ada enam agama yang diakui di Indonesia: Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.',
      l: ['Kepercayaan-kepercayaan juga dilindungi oleh negara.', 'Setiap orang memeluk satu agama atau kepercayaan.', 'Pemeluk menjalankan ajaran agamanya.'], t: 'Apa agama atau kepercayaan keluargamu?' },
    agama_tempat: { n: 'Tempat Ibadah', e: '⛪', c: '#b39ddb', p: 'Setiap agama punya tempat ibadah.',
      l: ['Islam: masjid.', 'Kristen dan Katolik: gereja.', 'Hindu: pura.', 'Buddha: vihara.', 'Khonghucu: kelenteng.'], t: 'Tempat ibadah apa yang ada di dekat rumahmu?' },
    agama_kitab: { n: 'Kitab Suci', e: '📖', c: '#a5d6a7', p: 'Kitab suci adalah salah satu simbol agama.',
      l: ['Islam: Al-Qur\'an.', 'Kristen dan Katolik: Alkitab.', 'Hindu: Weda.', 'Buddha: Tripitaka.', 'Khonghucu: Si Shu Wu Jing.'], t: 'Mengapa kitab suci perlu dihormati?' },
    agama_hari: { n: 'Hari Raya', e: '🎉', c: '#ffab91', p: 'Setiap agama punya hari raya.',
      l: ['Islam: Idulfitri dan Iduladha.', 'Kristen dan Katolik: Natal dan Paskah.', 'Hindu: Nyepi, Galungan, dan Kuningan.', 'Buddha: Waisak dan Kathina.', 'Khonghucu: Imlek dan Ceng Beng.'], t: 'Saat teman merayakan hari raya, apa yang kamu lakukan?' },
    agama_salam: { n: 'Salam Setiap Agama', e: '👋', c: '#90caf9', p: 'Setiap agama punya ucapan salam sendiri.',
      l: ['Islam: Assalamualaikum Warahmatullahi Wabarakatuh.', 'Kristen: Shalom.', 'Katolik: Salve atau Berkah Dalem.', 'Hindu: Om Swastiastu.', 'Buddha: Namo Buddhaya.', 'Khonghucu: Salam kebajikan.'], t: 'Cobalah menyapa temanmu dengan salamnya!' },
    agama_hormat: { n: 'Saling Menghormati', e: '🕊️', c: '#fff59d', p: 'Perbedaan agama dan kepercayaan adalah anugerah. Kita hidup berdampingan dengan damai.',
      l: ['Tidak memaksakan agama kepada orang lain.', 'Tidak mengganggu teman yang sedang beribadah atau merayakan hari raya.', 'Bicara sopan dan berbuat baik kepada semua teman.'], t: 'Bagaimana sikapmu pada teman yang berbeda agama?' }
  };
  const TAU = Math.PI * 2;
  const Sh = {
    NAME: Object.keys(M).reduce((o, k) => (o[k] = M[k].n, o), {}),
    prep(s) { const m = M[s.t] || M.hobi; s.R = 66; s.cx = s.x; s.cy = s.y; s.title = m.n; return s; },
    draw(g, s) {
      const m = M[s.t] || M.hobi, r = 46;
      g.save(); g.translate(s.x, s.y); g.lineJoin = 'round';
      g.fillStyle = 'rgba(58,35,18,.22)'; g.beginPath(); g.ellipse(2, 8, r + 8, r * .78, 0, 0, TAU); g.fill();
      g.fillStyle = m.c; g.beginPath(); g.arc(0, 0, r + 6, 0, TAU); g.fill(); g.strokeStyle = '#3a2312'; g.lineWidth = 2.4; g.stroke();
      g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(0, 0, r - 4, 0, TAU); g.fill(); g.strokeStyle = 'rgba(58,35,18,.55)'; g.lineWidth = 1.4; g.stroke();
      g.setLineDash([3, 4]); g.strokeStyle = 'rgba(58,35,18,.5)'; g.beginPath(); g.arc(0, 0, r + 14, 0, TAU); g.stroke(); g.setLineDash([]);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '40px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; g.fillStyle = '#3a2312'; g.fillText(m.e, 0, 2);
      g.textBaseline = 'alphabetic'; g.font = '800 11px Nunito, sans-serif'; g.lineWidth = 3; g.strokeStyle = 'rgba(255,255,255,.95)'; g.strokeText(m.n, 0, r + 26); g.fillStyle = '#5e3716'; g.fillText(m.n, 0, r + 26);
      g.restore();
    },
    info(s) {
      const m = M[s.t] || M.hobi;
      return { title: m.n, html: `<h2 class="h-title">${m.e} ${m.n}</h2><p style="margin:0 0 6px">${m.p}</p><ul class="x-how sh-info">${m.l.map(x => `<li>${x}</li>`).join('')}</ul><p class="small" style="margin:6px 0 0"><b>Coba pikirkan:</b> ${m.t}</p><p class="small muted" style="margin:6px 0 0">Bahan: Buku Pendidikan Pancasila SD/MI Kelas II, Bab 3.</p>` };
    }
  };
  window.PP = window.PP || {}; PP.Shapes = Sh;
})();
