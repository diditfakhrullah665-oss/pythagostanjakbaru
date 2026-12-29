/* =========================================================
   VIDEO TUTOR NPC — sebelum membuka fitur asli, tampil "video" layar penuh yang dibawakan NPC penjaga fitur:
   latar desa beranimasi, NPC besar yang berbicara (suara khas), kartu langkah dengan ikon beranimasi, teks
   narasi, dan penunjuk kemajuan. Otomatis berlanjut mengikuti suara; bisa Lewati / Ulang / Maju / Mundur.
   Pakai: TUTOR.buka(npc, (ok) => { lanjut ke fitur jika ok })
   Isi tutorial: TUT[route] = { tag, langkah: [{ ic: 'nama_aset', j: 'Judul', d: 'Isi narasi' }] }
   ========================================================= */
(function () {
  'use strict';
  const TUT = {
    pendahuluan: { tag: 'Doa, kesepakatan, lagu, dan absen', langkah: [
      { ic: 'ikon_bu_sapa', j: 'Selamat datang!', d: 'Kegiatan Pendahuluan adalah pembuka belajarmu. Di sini kita berdoa, membuat kesepakatan kelas, dan mengabsen teman.' },
      { ic: 'hobi_musik', j: 'Ikuti langkahnya', d: 'Ada enam langkah berurutan. Selesaikan satu langkah, lalu tekan tombol hijau di bawah untuk lanjut ke langkah berikutnya.' },
      { ic: 'ikon_ceka_cek', j: 'Absen bersama', d: 'Pada langkah absen, tandai siapa saja yang hadir hari ini. Guru yang memilih cara absennya.' },
      { ic: 'hobi_piala', j: 'Siap belajar', d: 'Setelah itu kamu lanjut ke apersepsi. Kalau mau kembali ke desa, tekan tombol Kembali ke Desa.' }] },
    tujuan: { tag: 'Apa yang akan kamu kuasai di Bab 3', langkah: [
      { ic: 'ikon_pak_tuju', j: 'Tujuan belajar', d: 'Di sini kamu tahu apa yang akan dipelajari di Bab Tiga: hobi, ciri fisik, dan keberagaman agama.' },
      { ic: 'hobi_kanvas_lukis', j: 'Ketuk kartu', d: 'Ada kartu bernomor. Ketuk satu kartu untuk membaca penjelasannya dengan bahasa yang mudah.' },
      { ic: 'kitab_alquran', j: 'Saling menghormati', d: 'Intinya, setiap orang boleh berbeda hobi, ciri fisik, dan agama. Kita tetap berteman dan saling menghormati.' },
      { ic: 'hobi_buku', j: 'Lanjut belajar', d: 'Kalau sudah paham, buka materi atau pergi ke peta petualangan.' }] },
    absen: { tag: 'Catat kehadiranmu hari ini', langkah: [
      { ic: 'ikon_ceka_cek', j: 'Catat kehadiran', d: 'Absen mencatat siapa saja yang hadir hari ini. Datanya tersimpan online dan bisa dibaca teman-teman.' },
      { ic: 'hobi_catur', j: 'Tiga cara absen', d: 'Ada Absen Manual, Absen Tautan, dan Absen Face Scan. Face Scan khusus guru.' },
      { ic: 'fase_pendahuluan', j: 'Mode siswa', d: 'Sebagai siswa kamu hanya membaca data. Guru masuk lewat tombol Masuk Guru untuk mengisi kehadiran.' },
      { ic: 'hobi_piala', j: 'Selesai', d: 'Setelah absen selesai, lanjutkan ke kegiatan berikutnya.' }] },
    pengaturan: { tag: 'Ubah nama, kata sandi, dan kode guru', langkah: [
      { ic: 'ikon_kiki_kunci', j: 'Pengaturan akunmu', d: 'Di sini kamu mengatur akun belajarmu dengan aman.' },
      { ic: 'hobi_buku', j: 'Ganti nama', d: 'Ketik namamu yang benar, lalu tekan simpan supaya tampil di peringkat dan laporan.' },
      { ic: 'fase_inti', j: 'Kata sandi', d: 'Kamu bisa mengubah kata sandi. Jangan beri tahu kata sandimu kepada teman.' },
      { ic: 'hobi_piala', j: 'Kode guru', d: 'Kode guru hanya untuk guru. Siswa tidak perlu mengisinya.' }] },
    planning: { tag: 'Panduan dan daftar periksa untuk guru', langkah: [
      { ic: 'ikon_bu_profil', j: 'Khusus guru', d: 'Planning Pembelajaran adalah jurnal misi untuk guru. Isinya daftar kegiatan dari awal sampai akhir pelajaran.' },
      { ic: 'mark_pendahuluan', j: 'Empat bagian', d: 'Ada Pendahuluan, Inti, Penutup, dan Penilaian. Centang kegiatan yang sudah terlaksana.' },
      { ic: 'ikon_ceka_cek', j: 'Buka fitur', d: 'Tekan Buka Fitur pada tiap kegiatan untuk langsung membuka fitur yang dipakai.' },
      { ic: 'hobi_piala', j: 'Riwayat', d: 'Mulai planning baru, lanjutkan, atau lihat riwayat sesi sebelumnya. Jangan lupa akhiri pembelajaran.' }] },
    papan: { tag: 'Papan peringkat teman-temanmu', langkah: [
      { ic: 'ikon_dina_gambar', j: 'Peringkat pemain', d: 'Lihat siapa saja teman yang sudah bermain dan berapa bintang yang mereka kumpulkan.' },
      { ic: 'hobi_piala', j: 'Naikkan bintangmu', d: 'Bintang dan poin bertambah kalau kamu menyelesaikan materi, kuis, dan permainan.' },
      { ic: 'fase_inti', j: 'Bersaing sehat', d: 'Peringkat bukan untuk membanding-bandingkan, tetapi untuk saling menyemangati.' }] },
    materi_hub: { tag: 'Hobi, ciri fisik, dan simbol agama', langkah: [
      { ic: 'ikon_pak_cerdas', j: 'Materi belajar', d: 'Di sini isi pelajaran Bab Tiga: Aku dan Teman-Temanku.' },
      { ic: 'hobi_palet_lukis', j: 'Pilih topik', d: 'Pilih salah satu: hobi, ciri fisik, atau simbol agama dan kepercayaan.' },
      { ic: 'kitab_alkitab', j: 'Baca dan lihat', d: 'Baca kartu materi satu per satu. Ada gambar dan animasi supaya mudah dipahami.' },
      { ic: 'hobi_piala', j: 'Dapat bintang', d: 'Setiap materi yang selesai memberi bintang dan poin pengalaman.' }] },
    peta: { tag: 'Enam pos misi menuju FINISH', langkah: [
      { ic: 'ikon_pak_paham', j: 'Peta petualangan', d: 'Peta ini punya enam pos misi. Temanmu berjalan dari pos ke pos sampai tiba di garis finish.' },
      { ic: 'mark_inti', j: 'Ketuk pos', d: 'Ketuk pos yang terbuka untuk memulai misinya. Pos berikutnya terbuka setelah pos sebelumnya selesai.' },
      { ic: 'hobi_sepeda', j: 'Ganti karakter', d: 'Ketuk karakter di peta untuk mengganti teman yang berjalan.' },
      { ic: 'hobi_piala', j: 'Menuju finish', d: 'Selesaikan semua pos untuk mendapatkan hadiah di garis akhir.' }] },
    jelajah: { tag: 'Jalan-jalan di dunia 3D', langkah: [
      { ic: 'ikon_kak_cerita', j: 'Jelajah dunia', d: 'Kamu bisa berkeliling dunia tiga dimensi dan bertemu warga yang butuh bantuan.' },
      { ic: 'hobi_sepeda', j: 'Cara bergerak', d: 'Geser layar atau pakai tombol panah untuk berjalan. Dekati warga untuk berbicara.' },
      { ic: 'hobi_buku', j: 'Bantu warga', d: 'Jawab pertanyaan warga tentang hobi, ciri fisik, dan agama. Jawaban benar memberi bintang.' }] },
    games: { tag: 'Permainan seru sambil belajar', langkah: [
      { ic: 'ikon_bu_baca', j: 'Game dan tantangan', d: 'Ada banyak permainan seru yang membuatmu makin paham materi.' },
      { ic: 'hobi_catur', j: 'Pilih permainan', d: 'Pilih salah satu kartu permainan, baca aturan singkatnya, lalu mulai bermain.' },
      { ic: 'hobi_bola', j: 'Main dan belajar', d: 'Pasangkan, tebak, dan jawab. Semakin banyak yang benar, semakin banyak bintangmu.' },
      { ic: 'hobi_piala', j: 'Ulangi lagi', d: 'Kamu boleh mengulang permainan kapan saja untuk memperbaiki skor.' }] },
    desa: { tag: 'Temui sepuluh teman di desa', langkah: [
      { ic: 'ikon_pak_amat', j: 'Desa Teman-Temanku', d: 'Di desa ini tinggal sepuluh teman dengan hobi, ciri, dan agama yang berbeda.' },
      { ic: 'hobi_sepeda', j: 'Berjalan di desa', d: 'Gerakkan karakter dengan tombol panah atau joystick. Dekati teman lalu bicara dengannya.' },
      { ic: 'hobi_kelereng', j: 'Selesaikan misi', d: 'Setiap teman memberi satu misi. Jawab dengan benar untuk mengumpulkan koin.' },
      { ic: 'hobi_piala', j: 'Progres tersimpan', d: 'Kemajuanmu tersimpan otomatis dan bisa dilihat guru.' }] },
    petualangan: { tag: 'Temui 25 tokoh dan buka lembaran buku', langkah: [
      { ic: 'ikon_mas_karya', j: 'Petualangan Bab Tiga', d: 'Jelajahi tiga zona dan temui dua puluh lima tokoh yang menjelaskan materi.' },
      { ic: 'hobi_sepeda', j: 'Dekati dan bicara', d: 'Berjalan ke dekat tokoh, lalu tekan tombol F atau tombol bicara di layar.' },
      { ic: 'hobi_buku', j: 'Buka materi', d: 'Tekan Buka Materi untuk membaca lembaran buku. Tekan Selesai untuk kembali berjalan.' },
      { ic: 'hobi_piala', j: 'Kumpulkan bintang', d: 'Setiap tokoh yang ditemui menambah bintangmu.' }] },
    kuis: { tag: 'Soal-soal dengan pembahasan', langkah: [
      { ic: 'ikon_pasti_pasang', j: 'Kuis interaktif', d: 'Ada lima belas soal untuk menguji pemahamanmu tentang Bab Tiga.' },
      { ic: 'hobi_kanvas_lukis', j: 'Pilih jawaban', d: 'Baca soal dengan teliti, lalu ketuk satu jawaban yang menurutmu benar.' },
      { ic: 'hobi_buku', j: 'Lihat pembahasan', d: 'Setelah menjawab, pembahasan muncul supaya kamu tahu alasannya.' },
      { ic: 'hobi_piala', j: 'Skor akhir', d: 'Di akhir kamu mendapat skor dan bintang. Kamu boleh mengulang.' }] },
    stasiun_hub: { tag: 'Belajar berputar dari stasiun ke stasiun', langkah: [
      { ic: 'ikon_kak_nada', j: 'Station rotation', d: 'Kelas dibagi menjadi kelompok. Tiap kelompok berpindah dari stasiun ke stasiun.' },
      { ic: 'mark_inti', j: 'Pilih stasiun', d: 'Pilih stasiun sesuai giliran kelompokmu, lalu baca petunjuknya.' },
      { ic: 'hobi_musik', j: 'Bekerja sama', d: 'Kerjakan tugas bersama teman satu kelompok dan dengarkan aba-aba guru.' },
      { ic: 'hobi_piala', j: 'Putar giliran', d: 'Ketika waktu habis, pindah ke stasiun berikutnya.' }] },
    stasiun: { tag: 'Stasiun kelompok nomor satu, dua, dan tiga', langkah: [
      { ic: 'ikon_mbak_puisi', j: 'Stasiun kelompok', d: 'Di sini kamu melihat stasiun nomor satu, dua, dan tiga untuk kelompokmu.' },
      { ic: 'hobi_buku', j: 'Ikuti petunjuk', d: 'Baca petunjuk tiap stasiun dengan tenang, lalu kerjakan langkah demi langkah.' },
      { ic: 'hobi_mikrofon', j: 'Bekerja sama', d: 'Bagi tugas dengan adil. Dengarkan pendapat teman, sekalipun berbeda.' },
      { ic: 'hobi_piala', j: 'Tunjukkan hasil', d: 'Tunjukkan hasil kelompokmu kepada guru dan teman-teman.' }] },
    scan_ar: { tag: 'Pindai kode dan lihat kejutannya', langkah: [
      { ic: 'ikon_pak_pantun', j: 'Scan kamera AR', d: 'Dengan kamera, kamu bisa memindai kartu atau kode untuk melihat kejutan di layar.' },
      { ic: 'hobi_kelereng', j: 'Izinkan kamera', d: 'Saat diminta, tekan izinkan agar kamera dapat dipakai. Gambar tidak dikirim ke mana pun.' },
      { ic: 'hobi_catur', j: 'Arahkan kamera', d: 'Arahkan kamera ke kode dengan jarak yang cukup dan cahaya yang terang.' },
      { ic: 'hobi_piala', j: 'Lihat kejutan', d: 'Kalau berhasil, kejutan belajar akan muncul di atas gambar kamera.' }] },
    presentasi: { tag: 'Unggah foto, video, dan dokumen karyamu', langkah: [
      { ic: 'ikon_kak_main', j: 'Presentasi kelas', d: 'Tunjukkan karyamu kepada teman dan guru lewat foto, video, atau dokumen.' },
      { ic: 'hobi_kanvas_lukis', j: 'Pilih berkas', d: 'Tekan unggah, lalu pilih foto, video, atau dokumen dari perangkatmu.' },
      { ic: 'hobi_mikrofon', j: 'Ceritakan karyamu', d: 'Saat tampil, jelaskan dengan suara jelas apa yang kamu buat dan kenapa.' },
      { ic: 'hobi_piala', j: 'Hargai teman', d: 'Dengarkan teman yang sedang tampil dan beri tepuk tangan.' }] },
    offline: { tag: 'Pasang dan mainkan tanpa internet', langkah: [
      { ic: 'ikon_dik_simak', j: 'Mode offline', d: 'Dengan mode offline, aplikasi tetap bisa dibuka walaupun tidak ada internet.' },
      { ic: 'hobi_sepeda', j: 'Pasang aplikasi', d: 'Tekan tombol pasang agar aplikasi masuk ke layar utama perangkatmu.' },
      { ic: 'hobi_buku', j: 'Siapkan materi', d: 'Biarkan unduhan selesai saat ada internet. Setelah itu materi bisa dibuka kapan saja.' }] },
    nilai: { tag: 'Skor, bintang, dan laporan belajarmu', langkah: [
      { ic: 'ikon_bu_tuntas', j: 'Program penilaian', d: 'Di sini kamu melihat hasil belajarmu: skor, bintang, dan lencana.' },
      { ic: 'hobi_piala', j: 'Lencana', d: 'Lencana didapat dari pencapaian, misalnya menyelesaikan semua misi di desa.' },
      { ic: 'hobi_buku', j: 'Laporan belajar', d: 'Kamu dan gurumu dapat melihat laporan perkembangan belajar.' },
      { ic: 'hobi_musik', j: 'Bangga dan semangat', d: 'Apa pun hasilnya, terus semangat belajar!' }] },
    refleksi: { tag: 'Ceritakan apa yang kamu pelajari', langkah: [
      { ic: 'ikon_bu_refleksi', j: 'Refleksi', d: 'Refleksi artinya merenung. Kamu menceritakan apa yang sudah dipelajari hari ini.' },
      { ic: 'hobi_kanvas_lukis', j: 'Pilih perasaanmu', d: 'Pilih gambar yang paling cocok dengan perasaanmu setelah belajar.' },
      { ic: 'hobi_buku', j: 'Tulis jawabanmu', d: 'Jawab pertanyaan dengan kalimat sendiri. Tidak ada jawaban yang salah.' },
      { ic: 'hobi_piala', j: 'Simpan', d: 'Tekan simpan, lalu guru bisa membaca refleksimu.' }] },
    lomba: { tag: 'Rekap, misi harian, toko, dan sertifikat', langkah: [
      { ic: 'ikon_kak_latih', j: 'Rekap dan upload', d: 'Tempat melihat rekap belajar, misi harian, toko hadiah, dan sertifikat.' },
      { ic: 'hobi_kelereng', j: 'Misi harian', d: 'Selesaikan misi kecil setiap hari untuk mendapat koin.' },
      { ic: 'hobi_piala', j: 'Toko dan sertifikat', d: 'Tukar koin di toko, dan unduh sertifikat setelah semua tugas selesai.' }] },
    desa_rekap: { tag: 'Progres siswa Desa Teman-Temanku', langkah: [
      { ic: 'ikon_pak_jawab', j: 'Khusus guru', d: 'Halaman ini menampilkan kemajuan siswa di permainan Desa Teman-Temanku.' },
      { ic: 'hobi_buku', j: 'Pilih kelas', d: 'Saring berdasarkan kelas untuk melihat siswa yang kamu ajar.' },
      { ic: 'hobi_piala', j: 'Unduh data', d: 'Tekan ekspor untuk menyimpan rekap sebagai berkas CSV.' }] }
  };

  const CSS = `
  #tutor{position:fixed;inset:0;z-index:80;overflow:hidden;display:none;font-family:Nunito,system-ui,sans-serif;color:#2b1b0e;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .35s}
  #tutor.on{display:block}#tutor.show{opacity:1}
  #tutor .tsk{position:absolute;inset:0}
  #tutor .tgr{position:absolute;left:0;right:0;bottom:0;height:22%;background:linear-gradient(#5ec04a 0 8px,#49a63a 8px 16px,#3f8a37 16px);border-top:4px solid #2f6f2b}
  #tutor .tcl{position:absolute;left:-240px;width:130px;height:38px;background:#fff;border-radius:19px;box-shadow:26px -15px 0 5px #fff,64px -8px 0 2px #fff,-18px 6px 0 -4px #fff,96px 4px 0 -6px #fff;opacity:.92;animation:tcl linear infinite}
  @keyframes tcl{to{transform:translateX(calc(100vw + 520px))}}
  #tutor .tsp{position:absolute;image-rendering:pixelated;background-repeat:no-repeat;animation:tsp var(--ms) steps(var(--n)) infinite}
  @keyframes tsp{to{background-position-x:var(--end)}}
  #tutor .tfl{position:absolute;top:-20px;width:8px;height:6px;animation:tfl linear infinite}
  @keyframes tfl{to{transform:translate(-140px,115vh) rotate(280deg)}}
  #tutor .tst{position:absolute;width:4px;height:4px;background:#fff;box-shadow:0 0 6px 2px #fff;animation:ttw 2.4s ease-in-out infinite alternate}
  @keyframes ttw{from{opacity:.15}to{opacity:1}}
  #tutor .tbar{position:absolute;left:0;right:0;top:0;height:max(7vh,44px);display:flex;align-items:center;gap:10px;padding:0 14px;background:rgba(30,16,6,.72);color:#fff;z-index:5;backdrop-filter:blur(3px)}
  #tutor .tbar .rec{display:flex;align-items:center;gap:6px;font-weight:900;font-size:clamp(.75rem,2vh,1rem);letter-spacing:.04em}
  #tutor .tbar .rec i{width:11px;height:11px;border-radius:50%;background:#ff3b30;animation:trec 1s steps(2) infinite}
  @keyframes trec{50%{opacity:.2}}
  #tutor .tbar .ttl{flex:1;font-weight:900;font-size:clamp(.8rem,2.4vh,1.15rem);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}
  #tutor .tbtn{border:3px solid #3d2410;background:#ffd23f;color:#3d2410;font:900 clamp(.72rem,2vh,.95rem) Nunito,sans-serif;border-radius:12px;padding:6px 12px;cursor:pointer;box-shadow:0 3px 0 #3d2410;min-height:34px}
  #tutor .tbtn:active{transform:translateY(2px);box-shadow:0 1px 0 #3d2410}
  #tutor .tbtn.g{background:#7bd35a}#tutor .tbtn.w{background:#fff}
  #tutor .tprog{position:absolute;left:0;right:0;top:max(7vh,44px);height:6px;background:rgba(0,0,0,.35);z-index:5}
  #tutor .tprog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffd23f,#ff8a3d);transition:width .4s}
  #tutor .tmain{position:absolute;left:0;right:0;top:calc(max(7vh,44px) + 6px);bottom:0;display:grid;grid-template-columns:minmax(150px,.8fr) minmax(0,1.5fr);gap:clamp(8px,2vw,28px);padding:clamp(8px,2vh,22px) clamp(10px,3vw,36px) clamp(60px,14vh,120px);align-items:end}
  #tutor .tnpc{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-height:0}
  #tutor .tnpc .tsprite{image-rendering:pixelated;background-repeat:no-repeat;animation:tsp .6s steps(4) infinite;filter:drop-shadow(0 6px 0 rgba(0,0,0,.28));transition:transform .2s}
  #tutor .tnpc.diam .tsprite{animation-duration:1.2s}
  #tutor .tnpc .tshadow{width:70%;flex:none;height:14px;border-radius:50%;background:rgba(0,0,0,.25);margin-top:-8px}
  #tutor .tnpc .tname{margin-top:8px;flex:none;max-width:100%;background:#fff6d8;border:4px solid #3d2410;border-radius:14px;padding:4px 12px;font-weight:900;font-size:clamp(.72rem,2.1vh,1.05rem);text-align:center;box-shadow:0 4px 0 #3d2410}
  #tutor .tnpc .tmini{position:absolute;top:2%;right:4%;width:clamp(26px,5vh,44px);image-rendering:pixelated;animation:tbob 1.6s ease-in-out infinite alternate}
  #tutor .tscr{position:relative;align-self:center;width:100%;max-height:100%;min-height:0;border:6px solid #3d2410;border-radius:22px;background:linear-gradient(160deg,#fffdf2,#fff0bd);box-shadow:0 8px 0 rgba(61,36,16,.45),0 0 0 4px #ffd23f inset;padding:clamp(10px,2.4vh,24px) clamp(12px,2.4vw,28px);overflow:hidden}
  #tutor .tscr::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.025) 0 2px,transparent 2px 4px);pointer-events:none}
  #tutor .tstep{display:flex;align-items:center;gap:clamp(10px,2.4vw,26px);animation:tpop .45s cubic-bezier(.2,1.4,.4,1)}
  @keyframes tpop{from{transform:scale(.7) translateY(20px);opacity:0}to{transform:none;opacity:1}}
  #tutor .tic{position:relative;flex:none;width:clamp(70px,22vh,170px);height:clamp(70px,22vh,170px);display:grid;place-items:center;border-radius:24px;background:radial-gradient(circle,#fff 0,#ffe9a8 70%);border:5px solid #3d2410;box-shadow:0 5px 0 #3d2410}
  #tutor .tic img{width:72%;height:72%;object-fit:contain;image-rendering:pixelated;animation:tbob 1.1s ease-in-out infinite alternate}
  #tutor .tic .tsp1,#tutor .tic .tsp2{position:absolute;image-rendering:pixelated;width:22px;height:22px;background:url(assets/sw_bintang.png) 0 0/88px 22px no-repeat;animation:tsp .8s steps(4) infinite;--n:4;--end:-88px}
  #tutor .tic .tsp1{left:-12px;top:-10px}#tutor .tic .tsp2{right:-12px;bottom:-8px;animation-delay:-.4s}
  @keyframes tbob{from{transform:translateY(0) rotate(-5deg) scale(1)}to{transform:translateY(-9px) rotate(5deg) scale(1.06)}}
  #tutor .tsub{display:none}
  #tutor .tctl{bottom:max(2.4vh,14px)!important}
  #tutor:not(.fin) .tctl .tbtn:last-child{background:linear-gradient(#7fe05f,#3fb12c)!important;color:#fff;animation:tdenyut 1s ease-in-out infinite}
  @keyframes tdenyut{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(120,230,90,.8)}50%{transform:scale(1.12);box-shadow:0 0 0 9px rgba(120,230,90,0)}}
  #tutor .tbub{position:relative;margin-top:10px;background:#fff;border:4px solid #3d2410;border-radius:18px;padding:12px 14px 10px;box-shadow:0 5px 0 #3d2410;text-align:left}
  #tutor .tbub:before{content:'';position:absolute;left:22px;top:-15px;border:9px solid transparent;border-bottom:11px solid #3d2410;border-top:0}
  #tutor .tbub:after{content:'';position:absolute;left:25px;top:-8px;border:6px solid transparent;border-bottom:8px solid #fff;border-top:0}
  #tutor .tnm{position:absolute;top:-14px;right:14px;background:#2f8f4e;color:#fff;border:3px solid #3d2410;border-radius:10px;padding:0 9px;font-weight:900;font-size:clamp(.68rem,1.8vh,.88rem)}
  #tutor .tbub .td{min-height:2.7em}
  #tutor .td.ty:after{content:'▍';margin-left:1px;animation:tblink .6s steps(2) infinite}
  @keyframes tblink{50%{opacity:0}}
  #tutor .tno{display:inline-block;background:#ff6b3d;color:#fff;font-weight:900;border:3px solid #3d2410;border-radius:999px;padding:1px 12px;font-size:clamp(.7rem,1.9vh,.95rem);box-shadow:0 3px 0 #3d2410}
  #tutor .tj{margin:6px 0 4px;font-weight:900;font-size:clamp(1.05rem,4.2vh,2.1rem);line-height:1.1;color:#8a2a0e}
  #tutor .td{margin:0;font-weight:800;font-size:clamp(.82rem,2.6vh,1.35rem);line-height:1.35}
  #tutor .tdots{display:flex;gap:6px;justify-content:center;margin-top:clamp(6px,1.6vh,14px)}
  #tutor .tdots i{width:clamp(9px,1.6vh,14px);height:clamp(9px,1.6vh,14px);border-radius:50%;border:3px solid #3d2410;background:#fff}
  #tutor .tdots i.on{background:#ff8a3d;transform:scale(1.25)}#tutor .tdots i.ok{background:#7bd35a}
  #tutor .tsub{position:absolute;left:50%;transform:translateX(-50%);bottom:max(2.4vh,14px);width:min(900px,94vw);z-index:4;text-align:center;background:rgba(20,10,4,.78);color:#fff;font-weight:800;font-size:clamp(.72rem,2.1vh,1.05rem);border-radius:14px;padding:7px 14px;min-height:2.4em}
  #tutor .tctl{position:absolute;right:12px;bottom:calc(max(2.4vh,14px) + clamp(42px,9vh,66px));display:flex;gap:6px;z-index:6}
  #tutor .tgo{position:absolute;left:50%;bottom:calc(max(2.4vh,14px) + clamp(42px,9vh,66px));transform:translateX(-50%);z-index:7;display:none;font-size:clamp(1rem,3.2vh,1.6rem);padding:10px 26px;animation:tpulse .9s ease-in-out infinite alternate}
  @keyframes tpulse{to{transform:translateX(-50%) scale(1.08)}}
  #tutor.fin .tgo{display:block}
  #tutor .tflash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:9}
  #tutor .tflash.go{animation:tflash .5s ease-out}
  @keyframes tflash{from{opacity:.9}to{opacity:0}}
  @media (max-width:720px) and (orientation:portrait){
    #tutor .tmain{grid-template-columns:1fr;grid-template-rows:clamp(150px,27vh,240px) minmax(0,1fr);align-items:stretch;padding-bottom:clamp(70px,16vh,120px)}
    #tutor .tnpc{flex-direction:row;gap:12px;justify-content:flex-start;align-items:flex-end;overflow:hidden}
    #tutor .tnpc .tsprite{flex:none}#tutor .tnpc .tshadow{display:none}#tutor .tnpc .tmini{display:none}
    #tutor .tnpc .tname{margin:0 0 6px;max-width:48%}
    #tutor .tbar .ttl{font-size:.72rem}#tutor .tbar .rec{display:none}
    #tutor .tstep{flex-direction:column;text-align:center}
    #tutor .tic{width:clamp(60px,14vh,110px);height:clamp(60px,14vh,110px)}
    /* tombol hijau: kecil, di kiri, tidak menutup teks; kontrol ◀ ↻ ▶ tetap di kanan */
    #tutor .tgo{left:10px;right:auto;transform:none;width:auto;max-width:calc(100vw - 150px);font-size:clamp(.8rem,3.5vw,.98rem);line-height:1.15;padding:7px 12px;text-align:center;white-space:normal;animation:tpulseP .9s ease-in-out infinite alternate}
    @keyframes tpulseP{to{transform:scale(1.05)}}
    #tutor .tctl{right:8px;gap:4px}#tutor .tctl .tbtn{padding:4px 9px;min-height:32px}
    #tutor .tmain{padding-bottom:clamp(70px,12vh,100px)}
    #tutor .tic{width:clamp(48px,9vh,84px)!important;height:clamp(48px,9vh,84px)!important}
    #tutor .tj{font-size:clamp(1rem,3.4vh,1.5rem);margin:3px 0 2px}
    #tutor .tbub{padding:9px 11px 7px;margin-top:8px}#tutor .tbub .td{font-size:clamp(.74rem,2.1vh,1.05rem);line-height:1.3;min-height:3.6em}
  }
  @media (prefers-reduced-motion:reduce){#tutor *{animation-duration:.01s!important}}`;

  const el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let root = null, cur = null;

  function spr(sheet, fw, fh, n, sc, ms, css) { const d = el('div', 'tsp'); d.style.cssText = `background-image:url(assets/${sheet}.png);width:${fw * sc}px;height:${fh * sc}px;background-size:${fw * n * sc}px ${fh * sc}px;--n:${n};--end:-${fw * n * sc}px;--ms:${ms}ms;${css || ''}`; return d; }

  function scene(fase) {
    const sk = el('div', 'tsk'), pal = { pendahuluan: ['#5ec0ff', '#dff4ff'], inti: ['#7fd8a0', '#e8fbd8'], penutup: ['#ff9a5a', '#ffe2a8'] }[fase] || ['#5ec0ff', '#dff4ff'];
    sk.style.background = `linear-gradient(${pal[0]},${pal[1]} 78%)`;
    const box = el('div'); box.append(sk);
    for (let i = 0; i < 4; i++) { const c = el('div', 'tcl'); c.style.cssText = `top:${8 + i * 12}%;animation-duration:${55 + i * 22}s;animation-delay:-${i * 17}s;transform:scale(${.8 + i * .18})`; box.append(c); }
    const hl = (l, w, h, col) => { const d = el('div'); d.style.cssText = `position:absolute;bottom:19%;left:${l}%;width:${w}%;height:${h}%;background:${col};border-radius:50% 50% 0 0`; return d; };
    box.append(hl(-8, 58, 30, '#8ddc6b'), hl(38, 76, 24, '#62c257'), el('div', 'tgr'));
    for (let i = 0; i < 11; i++) { const t = spr('sw_pohon', 40, 44, 8, 2.6, 1300 + i * 80, `left:${(i + .3 + (i % 2) * .2) / 11 * 100}%;bottom:18%;animation-delay:-${i * .4}s;${i % 4 === 1 ? 'filter:hue-rotate(-60deg) saturate(1.3)' : i % 4 === 3 ? 'filter:hue-rotate(-150deg)' : ''}`); box.append(t); }
    box.append(spr('sw_rumah', 48, 56, 8, 3, 1400, 'right:6%;bottom:19%'), spr('sw_rumah', 48, 56, 8, 2.4, 1500, 'left:42%;bottom:19%;animation-delay:-.5s'));
    for (let i = 0; i < 6; i++) box.append(spr('sw_lampion', 40, 44, 8, 1.6, 1300, `left:${6 + i * 17}%;top:max(7vh,44px);animation-delay:-${i * .3}s;opacity:.9`));
    for (let i = 0; i < 12; i++) { const f = el('i', 'tfl'); f.style.cssText = `left:${(i * 17 + 6) % 100}%;animation-duration:${8 + (i % 5) * 2}s;animation-delay:-${i * 1.4}s;background:${['#ffc1dc', '#fff3a8', '#ffd9a0'][i % 3]}`; box.append(f); }
    for (let i = 0; i < 5; i++) box.append(spr('sw_bintang', 16, 16, 4, 3, 900 + i * 90, `left:${8 + i * 20}%;top:${22 + (i * 17) % 30}%;animation-delay:-${i * .25}s`));
    return box;
  }

  function buka(npc, selesai) {
    const key = npc.route, T = TUT[key] || { tag: npc.bagian, langkah: [{ ic: 'ikon_' + npc.id, j: npc.nama, d: npc.bagian }] };
    if (!document.getElementById('tutorCss')) { const s = document.createElement('style'); s.id = 'tutorCss'; s.textContent = CSS; document.head.appendChild(s); }
    if (root) root.remove();
    root = el('div'); root.id = 'tutor'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Video tutor ' + npc.nama);
    cur = { npc, T, i: -1, done: false, timer: 0, selesai, mute: !(window.SUARA && SUARA.aktif) };
    root.append(scene(npc.fase));
    const bar = el('div', 'tbar', `<div class="rec"><i></i>VIDEO TUTOR</div><div class="ttl">${esc(npc.nama)} · ${esc(T.tag)}</div>`);
    const bSnd = el('button', 'tbtn w', cur.mute ? '🔇' : '🔊'); bSnd.title = 'Suara';
    const bSkip = el('button', 'tbtn', 'Lewati ⏭'); bSkip.title = 'Lewati video';
    bar.append(bSnd, bSkip);
    const prog = el('div', 'tprog', '<i></i>');
    const main = el('div', 'tmain');
    const npcBox = el('div', 'tnpc'); const sz = 5;
    const sp = el('div', 'tsprite'); sp.style.cssText = `width:${32 * sz}px;height:${50 * sz}px;background-image:url(assets/npc_${npc.id}_bicara.png);background-size:${32 * 4 * sz}px ${50 * sz}px;--n:4;--end:-${32 * 4 * sz}px;--ms:600ms`;
    /* NPC pembawa tutorial memakai karakter yang sama dengan NPC di desa (PPOrang), bukan sprite pixel lama */
    const PPO = (() => { try { return window.parent !== window ? window.parent.PPOrang : null } catch (e) { return null } })();
    let cvs = null;
    if (PPO && npc.opts) {
      cvs = document.createElement('canvas'); cvs.className = 'tsprite'; cvs.width = 256; cvs.height = 400; cvs.style.cssText = 'animation:none;background:none;image-rendering:auto;width:160px;height:250px';
      const cx = cvs.getContext('2d'), t0 = performance.now();
      const loop = now => { if (!cvs.isConnected) return; cx.clearRect(0, 0, 256, 400); cx.save(); try { PPO.draw(cx, 128, 392, 4.4, npc.opts, (now - t0) / 1000, { arah: 'bawah', bicara: !npcBox.classList.contains('diam') }) } catch (e) { } cx.restore(); requestAnimationFrame(loop) };
      requestAnimationFrame(loop);
    }
    const fit = () => { const port = innerWidth <= 720 && innerHeight > innerWidth; const h = port ? npcBox.clientHeight - 8 : npcBox.clientHeight * .74 - 30, w = npcBox.clientWidth * (port ? .5 : .8); if (cvs) { const ch = Math.max(120, Math.min(h, w / .64)); cvs.style.height = ch + 'px'; cvs.style.width = ch * .64 + 'px'; return } const s = Math.max(2, Math.min(7, Math.floor(Math.min(h / 50, w / 32)))); sp.style.width = 32 * s + 'px'; sp.style.height = 50 * s + 'px'; sp.style.backgroundSize = `${32 * 4 * s}px ${50 * s}px`; sp.style.setProperty('--end', `-${32 * 4 * s}px`); };
    npcBox.append(cvs || sp, el('div', 'tshadow'), el('div', 'tname', esc(npc.nama)));
    const mini = el('img', 'tmini'); mini.src = `assets/ikon_${npc.id}.png`; mini.alt = ''; npcBox.append(mini);
    const scr = el('div', 'tscr'); main.append(npcBox, scr);
    const sub = el('div', 'tsub', '');
    const ctl = el('div', 'tctl'); const bPrev = el('button', 'tbtn w', '◀'), bNext = el('button', 'tbtn w', '▶'), bRe = el('button', 'tbtn w', '↻'); bPrev.title = 'Sebelumnya'; bNext.title = 'Berikutnya'; bRe.title = 'Ulangi'; ctl.append(bPrev, bRe, bNext);
    const go = el('button', 'tbtn g tgo', '▶ Buka ' + esc(npc.nama));
    const flash = el('div', 'tflash');
    root.append(bar, prog, main, sub, ctl, go, flash); document.body.append(root); root.classList.add('on'); requestAnimationFrame(() => root.classList.add('show'));
    document.body.dataset.mode = 'tutor'; requestAnimationFrame(fit); setTimeout(fit, 400); addEventListener('resize', fit); cur.fit = fit;
    const N = T.langkah.length;

    function show(i) {
      clearTimeout(cur.timer); clearInterval(cur.iv); if (window.SUARA) SUARA.henti();
      i = Math.max(0, Math.min(N, i)); cur.i = i;
      prog.firstChild.style.width = Math.round(i / N * 100) + '%';
      if (i >= N) { root.classList.add('fin'); npcBox.classList.add('diam'); scr.innerHTML = ''; const st = el('div', 'tstep'); const ic = el('div', 'tic', `<img src="assets/ikon_${npc.id}.png" alt=""><i class="tsp1"></i><i class="tsp2"></i>`); st.append(ic, el('div', '', `<span class="tno">Selesai ✔</span><h2 class="tj">Siap, ayo mulai!</h2><div class="tbub"><span class="tnm">Pemandu</span><p class="td">Tekan tombol hijau untuk membuka ${esc(npc.nama)}. Kamu bisa kembali ke desa kapan saja.</p></div>`)); scr.append(st, dots(N)); const kata = `Itu dia ${npc.nama}. Tekan tombol hijau untuk membuka fiturnya. Selamat belajar!`; sub.textContent = kata; speak(kata, null); return; }
      root.classList.remove('fin'); npcBox.classList.remove('diam');
      const s = T.langkah[i]; scr.innerHTML = '';
      const st = el('div', 'tstep'); st.append(el('div', 'tic', `<img src="assets/${s.ic}.png" alt="" onerror="this.src='assets/ikon_${npc.id}.png'"><i class="tsp1"></i><i class="tsp2"></i>`), el('div', '', `<span class="tno">Langkah ${i + 1} dari ${N}</span><h2 class="tj">${esc(s.j)}</h2><div class="tbub"><span class="tnm">Pemandu</span><p class="td"></p></div>`)); scr.append(st, dots(N));
      sub.textContent = ''; ketik(i === 0 ? 'Halo, teman! ' + s.d : (['Nah, ', 'Lalu, ', 'Selanjutnya, ', 'Ingat ya, '][i % 4]) + s.d.charAt(0).toLowerCase() + s.d.slice(1));
      const hold = Math.max(4200, s.d.length * 62);
      speak(s.d, () => { cur.timer = setTimeout(() => cur && cur.i === i && show(i + 1), 900); });
      if (cur.mute) cur.timer = setTimeout(() => cur && cur.i === i && show(i + 1), hold);
    }
    function dots(n) { const d = el('div', 'tdots'); for (let k = 0; k < n; k++) d.append(el('i', k === cur.i ? 'on' : k < cur.i ? 'ok' : '')); return d; }
    function ketik(t) { let c = 0; const td = scr.querySelector('.td'); if (td) td.classList.add('ty'); const iv = setInterval(() => { if (!cur || !root || !root.isConnected) return clearInterval(iv); c += 2; if (td) td.textContent = t.slice(0, c); if (c >= t.length) { clearInterval(iv); if (td) td.classList.remove('ty'); } }, 34); cur.iv && clearInterval(cur.iv); cur.iv = iv; }
    function speak(t, onend) { if (cur.mute) return; if (window.SUARA) { SUARA.aktif = true; SUARA.bicara(npc.id, t, { onend }); } else if (onend) onend(); }
    function selesaiKeluar(lanjut) {
      if (!cur) return; const c = cur; cur = null; clearTimeout(c.timer); clearInterval(c.iv); if (window.SUARA) SUARA.henti(); removeEventListener('resize', c.fit); removeEventListener('keydown', onKey, true);
      flash.classList.add('go'); root.classList.remove('show'); setTimeout(() => { root && root.remove(); root = null; }, 380);
      if (document.body.dataset.mode === 'tutor') document.body.dataset.mode = lanjut ? 'play' : 'play';
      c.selesai && c.selesai(lanjut);
    }
    const onKey = e => { if (!cur) return; const k = e.key; if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); selesaiKeluar(false); } else if (k === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); show(cur.i + 1); } else if (k === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); show(cur.i - 1); } else if (k === 'Enter' || k === ' ' || k.toLowerCase() === 'f') { e.preventDefault(); e.stopPropagation(); if (cur.i >= N) selesaiKeluar(true); else show(cur.i + 1); } };
    addEventListener('keydown', onKey, true);
    bSkip.onclick = () => selesaiKeluar(true); go.onclick = () => selesaiKeluar(true);
    bPrev.onclick = () => show(cur.i - 1); bNext.onclick = () => show(cur.i + 1); bRe.onclick = () => show(0);
    bSnd.onclick = () => { cur.mute = !cur.mute; bSnd.textContent = cur.mute ? '🔇' : '🔊'; if (cur.mute) { if (window.SUARA) SUARA.henti(); } else show(Math.min(cur.i, N)); };
    setTimeout(() => show(0), 450);
  }
  window.TUTOR = { buka, TUT };
})();
