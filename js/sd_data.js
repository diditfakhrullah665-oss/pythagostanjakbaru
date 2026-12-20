/* =========================================================
   DATA KONTEN — Aku dan Teman-Temanku (Pendidikan Pancasila SD/MI Kelas II, Bab 3)
   Acuan: Buku Siswa Pendidikan Pancasila untuk SD/MI Kelas II, Kemendikbudristek 2023
   (Penulis: Shofia Nurun Alanur S, Resha Hadi Sucipto, Soeharti). Bab 3, hlm. 78-126.
   Subbab: A. Hobi · B. Berbeda Tetap Bersama (ciri-ciri fisik) · C. Simbol Keberagaman Agama.

   Berkas ini MENGGANTIKAN isi data.js (materi Pythagoras SMP). Bentuk datanya sengaja sama,
   sehingga pos, peta, kuis, game, Jelajah, rapor, dan petunjuk tetap bekerja tanpa diubah.
   Bacaan dan soal ditulis ulang dengan kalimat sendiri mengikuti topik dan tokoh buku.
   Lagu, pantun, dan puisi di buku TIDAK disalin; aplikasi merujuk ke halaman bukunya.
   ========================================================= */
(function () {
'use strict';
window.PP = window.PP || {};
PP.SD = { buku: 'Pendidikan Pancasila SD/MI Kelas II · Bab 3 Aku dan Teman-Temanku', tautanBuku: 'https://buku.kemdikbud.go.id/' };

/* Letak jawaban benar dibuat tetap (bukan acak) agar jawaban yang tersimpan di rapor tidak bergeser setelah muat ulang. */
let _mc = 0;
const M = (q, right, wrongs, e, extra) => {
  const p = (_mc++ * 3 + 1) % (wrongs.length + 1), o = wrongs.slice(); o.splice(p, 0, right);
  return Object.assign({ q, o, a: p, e }, extra || {});
};

PP.TUJUAN = [
  { t: 'Mengenal Keberagaman Hobi', d: 'Menyebutkan hobi sendiri dan hobi teman, di rumah maupun di sekolah, serta mengetahui bahwa hobi setiap orang boleh berbeda.', icon: 'ic_star' },
  { t: 'Menerima Perbedaan Ciri-Ciri Fisik', d: 'Mengenali ciri-ciri fisik (rambut, kulit, mata, hidung, ukuran tubuh) dan menerima bahwa teman kita boleh berbeda.', icon: 'ic_book' },
  { t: 'Mengenal Agama dan Kepercayaan', d: 'Menyebutkan enam agama di Indonesia dan mengetahui bahwa kepercayaan juga dilindungi negara.', icon: 'ic_pin' },
  { t: 'Mengenal Simbol Agama', d: 'Mengenal kitab suci, tempat ibadah, hari raya, dan salam dari berbagai agama dan kepercayaan.', icon: 'ic_medal' },
  { t: 'Saling Menghormati dan Tetap Bersama', d: 'Menunjukkan sikap menghargai teman yang berbeda, sesuai Pancasila dan semboyan Bhinneka Tunggal Ika.', icon: 'ic_trophy' }
];

/* ---------------- POS PETUALANGAN ---------------- */
PP.POS = [
  { id: 1, name: 'Gerbang Hobi', mission: 'Mengenal apa itu hobi.', sprite: 'portal', materi: ['a1', 'a2'], kind: 'quick', pts: 'quick1',
    intro: 'Selamat datang di Gerbang Hobi! Gerbang ini terbuka untuk anak yang mengenal kegiatan kesukaannya.' },
  { id: 2, name: 'Taman Hobi Sekolah', mission: 'Memasangkan hobi dan mengenal hobi di dalam dan di luar ruangan.', sprite: 'pine_a', materi: ['a3'], kind: 'game', game: 'A',
    intro: 'Di taman ini banyak anak sedang bermain dan berkegiatan. Pasangkan hobi dengan gambarnya!' },
  { id: 3, name: 'Rumah Ciri Fisik', mission: 'Mengenal ciri-ciri fisik diri sendiri dan teman.', sprite: 'school', materi: ['b1', 'b2'], kind: 'quick', pts: 'quick3',
    intro: 'Rumah ini menyimpan cerita tentang rambut, kulit, mata, dan hidung. Setiap orang punya ciri yang istimewa.' },
  { id: 4, name: 'Kelas SD Nusantara', mission: 'Menerima perbedaan ciri fisik teman dengan sikap yang baik.', sprite: 'windmill', materi: ['b3'], kind: 'game', game: 'B',
    intro: 'Di kelas ini, Ujang, Bela, Mario, Marta, dan Rizal belajar bersama. Kenali teman-temanmu dan pilih sikap yang tepat!' },
  { id: 5, name: 'Jembatan Persahabatan', mission: 'Memilih sikap saling menghormati antarpemeluk agama dan kepercayaan.', sprite: 'bridge', materi: ['c1', 'c2', 'c3'], kind: 'game', game: 'C',
    intro: 'Bantu penjelajah menyeberang! Setiap sikap yang baik membangun satu papan jembatan persahabatan.' },
  { id: 6, name: 'Istana Bhinneka', mission: 'Menyelesaikan tantangan akhir tentang hobi, ciri fisik, dan keberagaman agama.', sprite: 'castle', materi: ['c4'], kind: 'game', game: 'D',
    intro: 'Ini tantangan terakhir di Istana Bhinneka Tunggal Ika. Kamu punya tiga nyawa. Semangat!' }
];

/* ---------------- KUIS MISI CEPAT (Pos 1 & 3) — minimal 2 dari 3 benar ---------------- */
PP.QUICK = {
  quick1: [
    M('Kegiatan yang kamu sukai dan senang kamu lakukan disebut…', 'Hobi', ['Tugas sekolah', 'Hukuman', 'Pekerjaan rumah'], 'Hobi adalah kegiatan yang kita sukai dan senang kita lakukan, biasanya saat senggang.'),
    M('Ujang suka bersepeda dan bermain kelereng. Bela suka membaca dan bernyanyi. Apa yang benar tentang hobi mereka?', 'Hobi mereka berbeda dan itu tidak apa-apa', ['Hobi mereka harus sama', 'Hanya hobi Ujang yang bagus', 'Hobi Bela tidak boleh dilakukan'], 'Hobi setiap orang boleh berbeda. Kita saling menghargai hobi teman.'),
    M('Hobi yang paling cocok dilakukan di luar ruangan adalah…', 'Bersepeda di halaman', ['Membaca di kamar', 'Menggambar di meja belajar', 'Menyusun puzzle di rumah'], 'Bersepeda biasanya dilakukan di luar ruangan, sedangkan membaca dan menggambar bisa di dalam ruangan.')
  ],
  quick3: [
    M('Warna kulit, bentuk hidung, dan bentuk rambut disebut ciri-ciri…', 'fisik', ['hobi', 'agama', 'makanan'], 'Hal-hal pada tubuh yang bisa kita lihat disebut ciri-ciri fisik.'),
    M('Mario berasal dari Nusa Tenggara Timur dan ayah, ibu, serta adiknya punya ciri fisik berbeda. Bagaimana sikap keluarga Mario?', 'Saling menghormati dan menghargai', ['Saling mengejek', 'Saling menjauh', 'Saling memaksa sama'], 'Keluarga Mario bahagia karena mereka saling menghormati meskipun ciri fisiknya berbeda.'),
    M('Teman-teman Bela berkulit cokelat dan merasa tidak senang karena kulitnya tidak putih. Apa yang sebaiknya mereka lakukan?', 'Bersyukur dan bangga dengan warna kulit sendiri', ['Marah kepada Bela', 'Menjauhi matahari terus-menerus', 'Meminta Bela berhenti bermain'], 'Semua warna kulit berharga. Kita bersyukur atas tubuh yang diberikan Tuhan.')
  ]
};

/* ---------------- GAME B: Kenali Teman Kita (pilihan ganda) ---------------- */
PP.POOL_B = {
  easy: [
    M('Rambut yang bergulung-gulung kecil disebut rambut…', 'keriting', ['lurus', 'botak', 'basah'], 'Contoh bentuk rambut: lurus, ikal, keriting, dan bergelombang.', { hint1: 'Bentuk rambut ada yang lurus dan ada yang bergulung.', hint2: 'Pikirkan rambut yang bergulung-gulung kecil.' }),
    M('Hidung yang runcing dan menjulang disebut…', 'mancung', ['pesek', 'bulat', 'rata'], 'Mancung dan pesek adalah contoh bentuk hidung.', { hint1: 'Ini tentang bentuk hidung.', hint2: 'Lawan kata pesek.' }),
    M('Mana yang termasuk warna kulit?', 'Sawo matang', ['Keriting', 'Mancung', 'Tinggi'], 'Putih, kuning langsat, sawo matang, cokelat, dan gelap adalah contoh warna kulit.', { hint1: 'Pilih yang menyebut warna.', hint2: 'Keriting itu rambut, mancung itu hidung.' }),
    M('Tinggi dan pendek termasuk ciri fisik berupa…', 'ukuran tubuh', ['warna rambut', 'bentuk telinga', 'warna mata'], 'Tinggi, pendek, besar, dan kecil menunjukkan ukuran tubuh.', { hint1: 'Ini tentang seberapa besar atau tinggi badan.', hint2: 'Bukan tentang warna atau bentuk wajah.' }),
    M('Mata bisa dibedakan dari bentuk dan…', 'warnanya', ['hobinya', 'agamanya', 'sukunya'], 'Mata punya bentuk dan warna yang berbeda-beda pada setiap orang.', { hint1: 'Selain bentuk, apa lagi yang bisa kita lihat pada mata?', hint2: 'Hitam, cokelat, dan lainnya.' })
  ],
  medium: [
    M('Ciri-ciri fisik seseorang dipengaruhi oleh asal suku dan…', 'keturunan', ['jumlah hobi', 'nilai ulangan', 'jam bangun tidur'], 'Ciri fisik diturunkan dari orang tua dan dipengaruhi asal suku.', { hint1: 'Ciri fisik diwariskan dari keluarga.', hint2: 'Kata yang artinya diwarisi dari orang tua.' }),
    M('Mana yang BUKAN ciri fisik?', 'Suka bernyanyi', ['Rambut ikal', 'Mata besar', 'Kulit kuning langsat'], 'Suka bernyanyi adalah hobi, bukan ciri fisik.', { hint1: 'Ciri fisik bisa dilihat pada tubuh.', hint2: 'Salah satu pilihan adalah kegiatan yang disukai.' }),
    M('Suku Sunda, Aceh, Minahasa, Ternate, dan Sumba menunjukkan bahwa Indonesia…', 'memiliki banyak suku yang beragam', ['hanya punya satu suku', 'punya ciri fisik yang sama semua', 'tidak punya budaya'], 'Indonesia kaya akan suku, dan ciri fisik tiap suku bisa berbeda.', { hint1: 'Bayangkan peta Indonesia dengan banyak suku.', hint2: 'Jawabannya tentang keberagaman.' }),
    M('Di kelas ada 20 siswa: 5 bertubuh tinggi besar, 9 sedang, dan sisanya kecil. Berapa siswa yang bertubuh kecil?', '6 siswa', ['5 siswa', '9 siswa', '14 siswa'], '5 + 9 = 14, lalu 20 − 14 = 6 siswa yang bertubuh kecil.', { hint1: 'Jumlahkan dulu yang tinggi dan yang sedang.', hint2: '20 dikurangi hasil penjumlahan itu.' })
  ],
  hard: [
    M('Siswa bertubuh tinggi besar mengejek siswa yang bertubuh kecil. Apa yang akan terjadi?', 'Siswa yang diejek merasa sedih dan pertemanan rusak', ['Semua orang merasa senang', 'Siswa kecil langsung jadi tinggi', 'Tidak ada yang merasakan apa pun'], 'Mengejek menyakiti perasaan. Sekolah harus menjadi tempat yang aman dan nyaman.', { hint1: 'Bayangkan perasaan anak yang diejek.', hint2: 'Mengejek tidak sesuai dengan sikap saling menghormati.' }),
    M('Teman baru di kelasmu berambut keriting dan berkulit gelap. Sikap terbaikmu adalah…', 'Mengajaknya berkenalan dan bermain', ['Memperhatikan dari jauh', 'Menyuruhnya duduk sendirian', 'Menirukan rambutnya untuk lucu-lucuan'], 'Teman baru perlu disambut ramah. Kita menghargai semua ciri fisik.', { hint1: 'Pilih sikap yang membuat teman merasa diterima.', hint2: 'Jangan memilih yang membuat teman malu.' }),
    M('Pada masa perjuangan, rakyat Indonesia berbeda ciri fisik dan asal keturunan, tetapi akhirnya…', 'bersatu dan meraih kemerdekaan', ['saling bertengkar terus', 'menyerah kepada penjajah', 'berpisah sendiri-sendiri'], 'Persatuan membuat perjuangan berhasil. Perbedaan bukan penghalang untuk bersatu.', { hint1: 'Kata kuncinya: bersatu.', hint2: 'Hasil akhir perjuangan adalah kemerdekaan.' })
  ]
};

/* ---------------- GAME C: Jembatan Persahabatan (kasus sikap) ---------------- */
PP.SCENES_C = [
  { title: 'Teman Berbeda Hobi', story: 'Rizal suka bermain bola. Marta suka bermain karet. Ujang suka menggambar. Rizal ingin semua teman ikut bermain bola.',
    q: 'Apa yang sebaiknya Rizal lakukan?', o: ['Mengajak, tetapi tidak memaksa', 'Memaksa semua ikut bermain bola', 'Marah kepada teman yang menolak'], a: 0, e: 'Kita boleh mengajak, tetapi tidak boleh memaksa. Hobi setiap teman perlu dihargai.' },
  { title: 'Kulit yang Berbeda', story: 'Warna kulit Bela putih. Teman-temannya berkulit cokelat dan merasa kurang bagus karena kulit mereka tidak putih.',
    q: 'Apa yang sebaiknya Bela katakan kepada teman-temannya?', o: ['"Kulit kita memang berbeda, semuanya baik dan berharga."', '"Memang kulitku paling bagus."', '"Kalian harus berusaha memutihkan kulit."'], a: 0, e: 'Semua warna kulit sama berharganya. Kita bersyukur dan tidak membanding-bandingkan.' },
  { title: 'Teman yang Menyendiri', story: 'Mario beragama Katolik dan teman-temannya berbeda agama. Mario sering menyendiri dan tidak mau bergabung bermain.',
    q: 'Apa yang sebaiknya dilakukan teman-teman Mario?', o: ['Mengajak Mario bermain bersama', 'Membiarkan Mario sendiri', 'Menertawakan Mario'], a: 0, e: 'Teman yang menyendiri perlu diajak dan dirangkul. Berbeda agama tidak menghalangi kita bermain bersama.' },
  { title: 'Ajakan Bermain Sepeda', story: 'Ujang beragama Islam. Teman-temannya yang berbeda agama mengajak Ujang bersepeda bersama. Ujang juga suka bersepeda.',
    q: 'Apa yang sebaiknya Ujang lakukan?', o: ['Ikut bersepeda dan menjaga keselamatan', 'Menolak karena agamanya berbeda', 'Mengajak teman pindah agama'], a: 0, e: 'Kita boleh bermain dengan siapa saja. Yang penting menjaga keamanan, kedamaian, dan persatuan.' },
  { title: 'Hari Raya Tetangga', story: 'Keluarga Bela sedang merayakan Natal di rumah. Pada saat yang sama, anak-anak tetangga bermain petasan dengan suara keras di depan rumah Bela.',
    q: 'Bagaimana sikap yang baik?', o: ['Tidak mengganggu dan menghormati perayaan mereka', 'Terus bermain petasan di depan rumah Bela', 'Menertawakan perayaan Bela'], a: 0, e: 'Menghormati hari raya agama lain berarti tidak mengganggu mereka yang sedang beribadah atau merayakan.' },
  { title: 'Tetangga yang Suka Membantu', story: 'Tetangga di sekitar rumah berbeda-beda agama. Mereka selalu saling membantu. Suatu hari seorang tetangga sedang membutuhkan bantuan.',
    q: 'Apa yang sebaiknya dilakukan?', o: ['Membantu dengan sopan dan ramah', 'Pura-pura tidak melihat', 'Bertanya agama lebih dulu sebelum membantu'], a: 0, e: 'Setiap agama mengajarkan kebaikan. Kita membantu siapa saja yang membutuhkan tanpa membeda-bedakan.' }
];

/* ---------------- GAME D: Tantangan Akhir (campuran) ---------------- */
PP.POOL_D = [
  M('Hobi yang dilakukan di sekolah biasanya dilakukan saat…', 'istirahat atau waktu tidak belajar', ['upacara bendera', 'ujian', 'piket kelas'], 'Hobi dilakukan saat senggang, misalnya waktu istirahat, dan tidak mengganggu pelajaran.'),
  M('Mengapa bernyanyi di rumah tidak boleh terlalu malam?', 'Karena mengganggu tetangga yang sedang istirahat', ['Karena menyanyi itu dilarang', 'Karena lagunya jelek', 'Karena tidak ada yang mendengar'], 'Hobi dilakukan sesuai waktu dan tempat agar tidak mengganggu orang lain.'),
  M('Bagaimana cara bermain jika sekolah tidak punya halaman luas?', 'Memilih permainan yang aman di ruang yang tersedia', ['Bermain di jalan raya', 'Tidak boleh bermain sama sekali', 'Bermain di ruang guru'], 'Kita memilih kegiatan yang aman dan sesuai tempatnya.'),
  M('Hobi yang bisa menjadi prestasi, misalnya…', 'juara bernyanyi atau sepak bola', ['bolos pelajaran', 'bertengkar', 'berbohong'], 'Hobi yang ditekuni dapat menambah keterampilan dan menjadi prestasi.'),
  M('Hobi yang baik harus…', 'aman dari bahaya', ['dilakukan sampai larut malam', 'memaksa orang lain', 'mengganggu belajar'], 'Hobi yang baik aman, sesuai waktu, dan sesuai tempat.'),
  M('Kamu dan temanmu punya hobi yang sama. Kalian bisa…', 'melakukan hobi itu bersama-sama', ['saling bersaing dengan kasar', 'tidak boleh berteman', 'saling melarang'], 'Hobi yang sama dapat mempererat pertemanan.'),
  M('Rambut ikal, lurus, keriting, dan bergelombang adalah contoh…', 'bentuk rambut', ['warna kulit', 'bentuk hidung', 'ukuran tubuh'], 'Itu semua contoh bentuk rambut.'),
  M('Pesek, mancung, dan bengkok adalah contoh…', 'bentuk hidung', ['warna mata', 'bentuk wajah', 'warna rambut'], 'Pesek, mancung, dan bengkok menggambarkan bentuk hidung.'),
  M('Bentuk wajah yang bulat panjang disebut…', 'lonjong atau oval', ['kotak', 'segitiga', 'bundar sekali'], 'Lonjong atau oval adalah salah satu bentuk wajah.'),
  M('Perbedaan warna kulit adalah…', 'kekayaan bangsa', ['kesalahan', 'alasan untuk bertengkar', 'hal yang memalukan'], 'Perbedaan membuat bangsa kita kaya dan indah.'),
  M('Anak Indonesia yang bersyukur atas tubuhnya akan…', 'menjaga tubuh agar sehat dan kuat', ['mengejek tubuh orang lain', 'membandingkan diri dengan teman', 'merasa tidak puas'], 'Bersyukur diwujudkan dengan menjaga kesehatan tubuh.'),
  M('Agama yang diakui di Indonesia adalah Islam, Kristen, Katolik, Hindu, Buddha, dan…', 'Khonghucu', ['Shinto', 'Sikhisme', 'Taoisme'], 'Enam agama itu adalah Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.'),
  M('Tempat ibadah umat Khonghucu disebut…', 'kelenteng', ['masjid', 'pura', 'vihara'], 'Kelenteng adalah tempat ibadah umat Khonghucu.'),
  M('Hari raya Nyepi dirayakan umat…', 'Hindu', ['Islam', 'Buddha', 'Kristen'], 'Nyepi adalah hari suci umat Hindu pada tahun baru Saka.'),
  M('Hari raya Idulfitri dirayakan umat…', 'Islam', ['Hindu', 'Buddha', 'Khonghucu'], 'Idulfitri, yang dikenal dengan Lebaran, adalah hari raya umat Islam.'),
  M('Sikap yang benar terhadap teman yang berbeda agama adalah…', 'menghormati dan menghargai', ['memaksa pindah agama', 'menjauhi', 'mengejek'], 'Kita tidak memaksakan agama dan saling menghormati.'),
  M('Melaksanakan ajaran agama sesuai dengan Pancasila sila ke…', 'satu, Ketuhanan Yang Maha Esa', ['dua, Kemanusiaan', 'tiga, Persatuan', 'lima, Keadilan'], 'Sila pertama Pancasila adalah Ketuhanan Yang Maha Esa.')
];

/* ---------------- KUIS INTERAKTIF (15 soal) ---------------- */
PP.QUIZ = [
  // --- A. Hobi (0-4) ---
  M('Kegiatan yang kita sukai dan sering kita lakukan disebut…', 'hobi', ['tugas', 'hukuman', 'upacara'], 'Hobi adalah kegiatan yang kita sukai dan senang kita lakukan.', { lv: 'Mudah', hint1: 'Ini tentang kegiatan yang membuatmu senang.', hint2: 'Kata lain: kegemaran atau kesukaan.' }),
  M('Mana yang termasuk hobi yang dilakukan di luar ruangan?', 'Bersepeda di halaman', ['Membaca di kamar', 'Menggambar di meja', 'Menyusun puzzle di ruang tamu'], 'Bersepeda biasanya dilakukan di luar ruangan.', { lv: 'Mudah', hint1: 'Luar ruangan artinya tidak di dalam rumah atau kelas.', hint2: 'Pilih kegiatan yang butuh tempat terbuka.' }),
  M('Teman-temanmu punya hobi yang berbeda-beda. Sikap yang baik adalah…', 'menghargai hobi mereka', ['memaksa mereka punya hobi yang sama', 'mengejek hobi mereka', 'menjauhi mereka'], 'Perbedaan hobi perlu dihargai. Kita boleh mengajak tetapi tidak memaksa.', { lv: 'Sedang', hint1: 'Ingat sikap saling menghargai.', hint2: 'Jangan memilih jawaban yang memaksa atau mengejek.' }),
  M('Bela membaca buku dan bernyanyi pada waktu istirahat. Mengapa itu waktu yang baik untuk hobi di sekolah?', 'Karena saat itu ia tidak sedang belajar di kelas', ['Karena guru menyuruh bernyanyi', 'Karena hobi tidak boleh dilakukan di rumah', 'Karena istirahat untuk bertengkar'], 'Hobi dilakukan saat senggang agar tidak mengganggu pelajaran.', { lv: 'Sedang', hint1: 'Hobi tidak boleh mengganggu belajar.', hint2: 'Istirahat adalah waktu tanpa pelajaran di kelas.' }),
  M('Rizal ingin semua temannya bermain bola, padahal Marta suka bermain karet dan Ujang suka menggambar. Apa yang sebaiknya Rizal lakukan?', 'Mengajak mereka dan bermain bergantian sesuai hobi masing-masing', ['Memaksa semua bermain bola', 'Marah dan bermain sendiri', 'Melarang temannya punya hobi'], 'Kita boleh mengajak, tetapi tidak memaksa. Bermain bergantian membuat semua senang.', { lv: 'Sulit', hint1: 'Pikirkan perasaan teman-temanmu.', hint2: 'Pilih cara yang adil dan membuat semua senang.' }),
  // --- B. Ciri fisik (5-10) ---
  M('Warna kulit, bentuk rambut, dan bentuk mata termasuk ciri-ciri…', 'fisik', ['hobi', 'agama', 'makanan'], 'Ciri-ciri fisik berkaitan dengan tubuh yang bisa kita lihat.', { lv: 'Mudah', hint1: 'Ini hal yang bisa dilihat pada tubuh.', hint2: 'Fisik artinya badan atau tubuh.' }),
  M('Mana yang merupakan contoh bentuk rambut?', 'Keriting', ['Mancung', 'Lonjong', 'Sawo matang'], 'Lurus, ikal, keriting, dan bergelombang adalah bentuk rambut.', { lv: 'Mudah', hint1: 'Pilih yang menggambarkan rambut.', hint2: 'Mancung itu hidung, lonjong itu wajah.' }),
  M('Pesek, mancung, dan bengkok adalah contoh ciri fisik berupa…', 'bentuk hidung', ['warna kulit', 'ukuran tubuh', 'bentuk telinga'], 'Itu semua menggambarkan bentuk hidung.', { lv: 'Sedang', hint1: 'Bagian wajah mana yang bisa mancung atau pesek?', hint2: 'Jawabannya diawali kata "bentuk".' }),
  M('Ciri-ciri fisik seseorang dapat dipengaruhi oleh…', 'asal suku dan keturunan', ['uang jajan', 'jumlah hobi', 'nilai ulangan'], 'Ciri fisik diwariskan dari keluarga dan dipengaruhi oleh asal suku.', { lv: 'Sedang', hint1: 'Ciri fisik diturunkan dari orang tua.', hint2: 'Suku Sunda, Aceh, Minahasa, Ternate, Sumba punya ciri khas.' }),
  M('Teman-teman Bela berkulit cokelat dan merasa kulit mereka kurang bagus karena tidak putih. Pesan yang tepat untuk mereka adalah…', 'semua warna kulit sama berharganya dan patut disyukuri', ['kulit putih paling bagus', 'sebaiknya tidak bermain di luar rumah', 'jangan berteman dengan Bela'], 'Perbedaan warna kulit adalah kekayaan. Kita bersyukur atas tubuh yang kita miliki.', { lv: 'Sulit', hint1: 'Ingat: perbedaan adalah kekayaan.', hint2: 'Pilih jawaban yang membuat semua anak merasa dihargai.' }),
  M('Di kelas ada anak bertubuh tinggi besar dan anak bertubuh kecil. Jika yang besar mengejek yang kecil, akibatnya…', 'anak yang kecil sedih dan pertemanan menjadi rusak', ['semua anak merasa senang', 'anak kecil jadi tinggi', 'tidak ada yang merasakan apa pun'], 'Mengejek menyakiti perasaan. Sekolah harus aman dan nyaman bagi semua anak.', { lv: 'Sulit', hint1: 'Rasakan perasaan anak yang diejek.', hint2: 'Mengejek tidak sesuai dengan sikap saling menghormati.' }),
  // --- C. Simbol agama (11-14) ---
  M('Menurut pelajaran ini, ada berapa agama yang diakui di Indonesia?', 'enam', ['dua', 'tiga', 'sepuluh'], 'Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu. Kepercayaan juga dilindungi negara.', { lv: 'Mudah', hint1: 'Hitung nama-nama agamanya.', hint2: 'Jumlahnya lebih dari lima.' }),
  M('Pura adalah tempat ibadah umat…', 'Hindu', ['Buddha', 'Islam', 'Katolik'], 'Pura adalah tempat ibadah umat Hindu. Buddha di vihara, Islam di masjid, Kristen dan Katolik di gereja.', { lv: 'Sedang', hint1: 'Setiap agama punya nama tempat ibadah sendiri.', hint2: 'Pura banyak ditemukan di Bali.' }),
  M('Keluarga Bela sedang merayakan Natal. Tetangganya bermain petasan dengan suara keras. Sikap yang lebih baik adalah…', 'tidak mengganggu dan menghormati perayaan mereka', ['terus bermain petasan di depan rumah Bela', 'ikut membuat gaduh', 'menertawakan perayaan Bela'], 'Menghormati hari raya agama lain berarti tidak mengganggu.', { lv: 'Sulit', hint1: 'Pikirkan perasaan keluarga yang sedang merayakan.', hint2: 'Hormat berarti tidak mengganggu.' }),
  M('Ujang beragama Islam. Teman-temannya yang berbeda agama mengajaknya bersepeda. Sikap Ujang yang baik adalah…', 'ikut bermain dan menjaga keselamatan', ['menolak karena agamanya berbeda', 'menertawakan agama temannya', 'memaksa teman pindah agama'], 'Kita boleh bermain dengan siapa saja selama menjaga keamanan dan kedamaian.', { lv: 'Sulit', hint1: 'Berteman tidak membedakan agama.', hint2: 'Jangan memilih yang memaksa atau mengejek.' })
];

/* ---------------- LENCANA ---------------- */
PP.BADGES = [
  { id: 'm1', name: 'Pembuka Gerbang Hobi', desc: 'Selesaikan Pos 1', icon: 'star_bronze' },
  { id: 'm2', name: 'Penjaga Taman Hobi', desc: 'Selesaikan Pos 2', icon: 'star_bronze' },
  { id: 'm3', name: 'Pengenal Ciri Fisik', desc: 'Selesaikan Pos 3', icon: 'star_silver' },
  { id: 'm4', name: 'Sahabat Kelas Nusantara', desc: 'Selesaikan Pos 4', icon: 'star_silver' },
  { id: 'm5', name: 'Pembangun Jembatan', desc: 'Selesaikan Pos 5', icon: 'star_gold' },
  { id: 'm6', name: 'Penjaga Istana Bhinneka', desc: 'Selesaikan Pos 6', icon: 'star_gold' },
  { id: 'finish', name: 'Anak Bhinneka Tunggal Ika', desc: 'Capai FINISH', icon: 'crown' },
  { id: 'reader', name: 'Pembaca Setia', desc: 'Buka semua halaman materi', icon: 'ic_book' },
  { id: 'explorer', name: 'Penjelajah Cilik', desc: 'Coba eksplorasi interaktif', icon: 'ic_gear' },
  { id: 'quiz80', name: 'Kuis Master', desc: 'Nilai kuis 80 atau lebih', icon: 'ribbon' },
  { id: 'jelajah', name: 'Penjelajah Dunia', desc: 'Selesaikan semua dunia di Jelajah', icon: 'star_gold' }
];

PP.MSG = {
  right: ['Hebat! Jawabanmu benar!', 'Tepat sekali, teman!', 'Keren! Kamu makin paham!', 'Luar biasa! Lanjutkan!', 'Mantap! Kamu anak yang menghargai perbedaan!'],
  wrong: ['Jangan menyerah, coba sekali lagi!', 'Hampir benar! Baca lagi pelan-pelan.', 'Tidak apa-apa, salah itu bagian dari belajar.', 'Ayo semangat, kamu pasti bisa!'],
  done: ['Hebat! Kamu berhasil menyelesaikan misi!', 'Misi selesai! Petualanganmu makin seru!']
};
PP.pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- VIDEO ----------------
   Video Pythagoras lama dihapus dari daftar. Guru dapat menambah video lewat halaman Video / Ganti Video (disimpan di database kelas). */
PP.VIDEOS = [
  { id: 'v1', title: 'Video Pembelajaran (belum diisi)', desc: 'Guru dapat menambahkan video pembelajaran Bab 3 di sini lewat tombol Ganti Video.', src: '' }
];
})();
