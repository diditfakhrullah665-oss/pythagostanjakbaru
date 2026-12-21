/* =====================================================================
   MATERI GAME "DESA TEMAN-TEMANKU"
   Sumber isi: Buku Pendidikan Pancasila SD/MI Kelas II, Bab 3
   "Aku dan Teman-Temanku" (Kemendikbudristek, 2023).
   Kalimat di sini ditulis ulang singkat untuk dialog game.
   Guru boleh mengubah isi: dialog, soal, jawaban benar, halaman buku.
   - {nama} akan diganti nama pemain.
   - "benar" = nomor pilihan benar, dihitung dari 0.
   - "halaman" = nomor halaman buku (78-126) yang terbuka setelah misi selesai.
   ===================================================================== */
window.MATERI = {
  judul: "Desa Teman-Temanku",
  subjudul: "Pendidikan Pancasila Kelas 2 \u00b7 Bab 3 Aku dan Teman-Temanku",
  koinBenar: 10,
  koinMisi: 20,

  /* urutan = urutan di daftar misi */
  npcs: [
    /* ---------------------- A. HOBI ---------------------- */
    {
      id: "ujang", nama: "Ujang", bab: "A. Hobi", topik: "Hobi di rumah",
      warna: "#2f9bd6", warna2: "#d8f0ff", x: 470, y: 470, tinggi: 112,
      gambar: "assets/npc/ujang.png", pos: "50% 12%",
      sapa: "Hai! Mau lihat sepedaku?",
      dialog: [
        { t: "Hai {nama}! Aku Ujang. Aku belajar di kelas dua sekolah dasar." },
        { t: "Hobiku di rumah bersepeda. Kadang aku juga main kelereng bersama teman-teman. Aku senang sekali!", img: "assets/ilustrasi/hobi-ujang.png" },
        { t: "Hobi itu kegiatan yang kita sukai dan sering kita lakukan saat senggang." },
        { t: "Hobi bisa dilakukan di dalam rumah, bisa juga di luar rumah. Hobi setiap orang berbeda-beda, ada juga yang sama.", img: "assets/ilustrasi/hobi-1.png" }
      ],
      rangkuman: "Hobi adalah kegiatan yang disukai dan sering dilakukan saat senggang. Hobi bisa di dalam atau di luar rumah. Hobi setiap orang berbeda-beda, ada juga yang sama.",
      halaman: [79, 80],
      kuis: [
        { q: "Kegiatan yang disukai dan sering dilakukan disebut ...", opsi: ["Hobi", "Kerja", "Belajar"], benar: 0,
          petunjuk: "Ujang suka bersepeda dan sering melakukannya saat senggang.", jelas: "Betul! Hobi adalah kegiatan yang kita sukai." },
        { q: "Bagaimana perasaan Ujang dengan hobinya?", opsi: ["Senang", "Sedih", "Kecewa"], benar: 0,
          petunjuk: "Ujang bilang: \"Aku senang dengan hobi tersebut.\"", jelas: "Ujang senang dengan hobinya." },
        { q: "Kapan bersepeda paling aman dilakukan?", opsi: ["Siang hari di luar rumah", "Tengah malam di jalan raya", "Di dalam kelas saat belajar"], benar: 0,
          petunjuk: "Hobi harus aman dan sesuai waktu dan tempat.", jelas: "Bersepeda aman pada siang hari di luar rumah." }
      ]
    },
    {
      id: "sari", nama: "Sari", bab: "A. Hobi", topik: "Hobi berbeda-beda",
      warna: "#e8710a", warna2: "#ffe9d2", x: 760, y: 610, tinggi: 104,
      gambar: "assets/npc/sari.png", pos: "50% 10%",
      sapa: "Lihat gambarku, yuk!",
      dialog: [
        { t: "Halo {nama}! Aku Sari. Hobiku menggambar di rumah." },
        { t: "Temanku ada yang hobi membaca, ada yang hobi bermain bola. Hobi kami berbeda-beda.", img: "assets/ilustrasi/hobi-2.png" },
        { t: "Kalau hobiku sama dengan temanku, kami bisa melakukannya bersama. Kalau berbeda, tidak apa-apa." },
        { t: "Yang penting, kita tidak boleh memaksa teman mengikuti hobi kita.", img: "assets/ilustrasi/main-bola.png" }
      ],
      rangkuman: "Hobi di rumah bermacam-macam. Setiap orang boleh punya hobi yang berbeda, dan kita tidak boleh memaksa teman mengikuti hobi kita.",
      halaman: [79, 83],
      kuis: [
        { q: "Rizal suka bola dan memaksa semua temannya main bola. Apa yang akan terjadi?", opsi: ["Teman-teman tidak nyaman dan bisa bertengkar", "Semua teman senang sekali", "Tidak terjadi apa-apa"], benar: 0,
          petunjuk: "Coba bayangkan perasaan teman yang tidak suka bola.", jelas: "Memaksa membuat teman tidak nyaman. Hobi tidak boleh dipaksakan." },
        { q: "Hobi temanku berbeda dengan hobiku. Sikap yang baik adalah ...", opsi: ["Menghargai", "Mengejek", "Memaksa"], benar: 0,
          petunjuk: "Pilih sikap yang sesuai nilai Pancasila.", jelas: "Kita saling menghargai perbedaan hobi." },
        { q: "Hobi dapat dilakukan di ...", opsi: ["Dalam rumah saja", "Luar rumah saja", "Dalam dan luar rumah"], benar: 2,
          petunjuk: "Menggambar bisa di dalam rumah, bersepeda di luar rumah.", jelas: "Hobi bisa di dalam maupun di luar rumah." }
      ]
    },
    {
      id: "dimas", nama: "Dimas", bab: "A. Hobi", topik: "Hobi yang aman dan bermanfaat",
      warna: "#2e7d32", warna2: "#dff3df", x: 1310, y: 500, tinggi: 106,
      gambar: "assets/npc/dimas.png", pos: "50% 10%",
      sapa: "Sst... aku sedang membaca.",
      dialog: [
        { t: "Hai {nama}, aku Dimas. Hobiku membaca buku, di tempat yang terang supaya mataku sehat.", img: "assets/ilustrasi/baca-lampu.png" },
        { t: "Hobi harus aman dari bahaya, dan dilakukan sesuai waktu dan tempat." },
        { t: "Contohnya membaca di tempat terang, bersepeda siang hari di luar rumah, dan menari di tempat yang cukup luas.", img: "assets/ilustrasi/menari.png" },
        { t: "Hobi juga bisa menambah kecerdasan dan keterampilan. Bahkan bisa jadi prestasi, seperti juara bernyanyi, catur, atau sepak bola!", img: "assets/ilustrasi/juara.png" }
      ],
      rangkuman: "Hobi harus aman dari bahaya dan sesuai waktu dan tempat. Hobi dapat menambah kecerdasan dan keterampilan, bahkan menjadi prestasi.",
      halaman: [83, 90],
      kuis: [
        { q: "Membaca buku sebaiknya di tempat ...", opsi: ["Terang", "Gelap", "Sambil berjalan di jalan raya"], benar: 0,
          petunjuk: "Lihat gambar Dimas. Lampunya menyala.", jelas: "Tempat terang menjaga mata kita." },
        { q: "Mengapa bernyanyi di rumah tidak boleh terlalu malam?", opsi: ["Mengganggu tetangga yang sedang istirahat", "Karena suaranya akan hilang", "Karena bernyanyi dilarang"], benar: 0,
          petunjuk: "Pikirkan tetangga yang ingin tidur.", jelas: "Hobi dilakukan sesuai waktu agar tidak mengganggu orang lain." },
        { q: "Hobi yang ditekuni dapat menjadi ...", opsi: ["Prestasi", "Hukuman", "Beban"], benar: 0,
          petunjuk: "Ingat anak-anak yang memegang piala di buku.", jelas: "Hobi bisa menjadi prestasi, sampai tingkat dunia." }
      ]
    },
    {
      id: "bela", nama: "Bela", bab: "A. Hobi", topik: "Hobi di sekolah",
      warna: "#d6336c", warna2: "#ffe0ec", x: 1040, y: 520, tinggi: 126,
      gambar: "assets/npc/bela.png", pos: "50% 8%",
      sapa: "Mau dengar aku bernyanyi?",
      dialog: [
        { t: "Halo {nama}! Namaku Bela, aku sudah kelas dua. Hobiku di sekolah membaca buku dan bernyanyi." },
        { t: "Aku melakukan hobiku saat istirahat, atau saat sedang tidak belajar.", img: "assets/ilustrasi/siswa-sekolah.png" },
        { t: "Hobi teman-temanku di sekolah macam-macam. Ada yang menari, ada yang melukis. Ada yang di dalam ruangan, ada yang di luar ruangan.", img: "assets/ilustrasi/kelas-main.png" },
        { t: "Kalau kamu ingin bernyanyi bersama, nyanyikan lagu \"Berbeda itu Indah\" di halaman 88 ya!" }
      ],
      rangkuman: "Anak mempunyai hobi di sekolah. Hobi dilakukan saat istirahat atau saat tidak belajar, ada yang di dalam ruangan dan ada yang di luar ruangan.",
      halaman: [85, 86, 88],
      kuis: [
        { q: "Hobi di sekolah dilakukan pada waktu ...", opsi: ["Istirahat", "Upacara", "Piket kelas"], benar: 0,
          petunjuk: "Bela membaca saat tidak sedang belajar.", jelas: "Hobi dilakukan saat istirahat atau waktu luang." },
        { q: "Contoh hobi yang dilakukan di sekolah adalah ...", opsi: ["Bernyanyi", "Tidur di kelas", "Terlambat masuk"], benar: 0,
          petunjuk: "Pilih kegiatan yang menyenangkan dan baik.", jelas: "Bernyanyi, membaca, dan menari adalah hobi di sekolah." },
        { q: "Mengapa Bela melakukan hobinya pada jam istirahat?", opsi: ["Karena saat itu sedang tidak belajar", "Karena disuruh pergi dari kelas", "Karena bosan dengan teman"], benar: 0,
          petunjuk: "Baca lagi ceritanya: \"waktu sedang tidak belajar\".", jelas: "Istirahat adalah waktu yang pas untuk hobi." }
      ]
    },

    /* ---------------------- B. CIRI FISIK ---------------------- */
    {
      id: "mario", nama: "Mario", bab: "B. Berbeda Tetap Bersama", topik: "Ciri-ciri fisik",
      warna: "#c62828", warna2: "#ffe1e1", x: 930, y: 900, tinggi: 110,
      gambar: "assets/npc/mario.png", pos: "50% 10%",
      sapa: "Ayo ukur tinggi badan!",
      dialog: [
        { t: "Halo {nama}! Aku Mario, dari Nusa Tenggara Timur." },
        { t: "Ini keluargaku: Ayah Ferdinan, Ibu Roslinda, dan adikku Yohana. Ciri fisik kami berbeda-beda, tapi kami saling menghormati dan menghargai.", img: "assets/ilustrasi/keluarga-mario.png" },
        { t: "Fisik itu badan atau tubuh yang bisa dilihat. Ciri fisik misalnya bentuk wajah, rambut, mata, hidung, telinga, warna kulit, dan tinggi badan." },
        { t: "Rambutku keriting dan kulitku cokelat. Kalau kamu, bagaimana ciri fisikmu?", img: "assets/ilustrasi/tinggi-badan.png" }
      ],
      rangkuman: "Fisik adalah badan atau tubuh yang dapat dilihat dan dibedakan. Ciri fisik: bentuk wajah, bentuk dan warna rambut, bentuk mata, hidung, telinga, warna kulit, dan ukuran tubuh. Kita saling menghormati walau fisik berbeda.",
      halaman: [92, 95],
      kuis: [
        { q: "Fisik adalah ...", opsi: ["Badan atau tubuh yang dapat dilihat", "Perasaan di dalam hati", "Hobi seseorang"], benar: 0,
          petunjuk: "Fisik bisa dilihat dan dibedakan.", jelas: "Fisik = badan atau tubuh." },
        { q: "Keriting, lurus, dan bergelombang adalah contoh ciri fisik ...", opsi: ["Bentuk rambut", "Warna kulit", "Bentuk hidung"], benar: 0,
          petunjuk: "Lihat rambut Mario!", jelas: "Itu semua bentuk rambut." },
        { q: "Mancung dan pesek adalah contoh bentuk ...", opsi: ["Hidung", "Telinga", "Mata"], benar: 0,
          petunjuk: "Bagian wajah yang ada di tengah.", jelas: "Mancung dan pesek adalah bentuk hidung." },
        { q: "Keluarga Mario fisiknya berbeda-beda. Bagaimana sikap mereka?", opsi: ["Saling menghormati dan menghargai", "Saling mengejek", "Saling menjauh"], benar: 0,
          petunjuk: "Keluarga Mario sangat bahagia.", jelas: "Keluarga Mario saling menghormati dan menghargai." }
      ]
    },
    {
      id: "marta", nama: "Marta", bab: "B. Berbeda Tetap Bersama", topik: "Suku, keturunan, dan warna kulit",
      warna: "#8e24aa", warna2: "#f3e1f8", x: 1190, y: 960, tinggi: 150,
      gambar: "assets/npc/marta.png", pos: "50% 6%",
      sapa: "Kamu suku apa? Ayo cerita!",
      dialog: [
        { t: "Hai {nama}! Aku Marta, keluargaku dari Maluku. Tetanggaku banyak: ada Rizal, Ujang, Bela, dan Mario.", img: "assets/ilustrasi/tiga-teman.png" },
        { t: "Warna kulit Bela putih, temanku yang lain cokelat. Perbedaan warna kulit itu kekayaan, bukan untuk diejek." },
        { t: "Ciri fisik dipengaruhi asal suku, seperti Sunda, Aceh, Minahasa, Ternate, dan Sumba. Juga dari keturunan." },
        { t: "Dulu rakyat Indonesia yang berbeda ciri fisik dan asal keturunan bersatu melawan penjajah. Akhirnya kita merdeka!", img: "assets/ilustrasi/pejuang.png" }
      ],
      rangkuman: "Ciri fisik dipengaruhi asal suku dan keturunan. Perbedaan warna kulit adalah kekayaan. Rakyat Indonesia yang berbeda-beda bersatu meraih kemerdekaan.",
      halaman: [97, 98, 103],
      kuis: [
        { q: "Teman-teman Bela tidak senang dengan kulit mereka sendiri karena tidak putih. Sikap yang seharusnya mereka lakukan adalah ...", opsi: ["Bersyukur dan bangga dengan kulit sendiri", "Berusaha memutihkan kulit", "Menjauhi Bela"], benar: 0,
          petunjuk: "Perbedaan warna kulit adalah kekayaan.", jelas: "Kita bersyukur atas tubuh pemberian Tuhan." },
        { q: "Ciri-ciri fisik dipengaruhi oleh ...", opsi: ["Asal suku dan keturunan", "Jumlah buku di tas", "Nilai ulangan"], benar: 0,
          petunjuk: "Ingat Sunda, Aceh, Minahasa, Ternate, Sumba.", jelas: "Ciri fisik dipengaruhi asal suku dan keturunan." },
        { q: "Siswa yang bertubuh tinggi besar mengejek siswa yang bertubuh kecil. Apa yang akan terjadi?", opsi: ["Siswa kecil menjadi sedih dan takut", "Semua orang senang", "Siswa kecil langsung tinggi"], benar: 0,
          petunjuk: "Rasakan perasaan siswa yang diejek.", jelas: "Mengejek membuat teman sedih. Kita harus saling menghargai." },
        { q: "Rakyat Indonesia dulu fisiknya berbeda, tetapi mereka ...", opsi: ["Bersatu melawan penjajah", "Saling bertengkar", "Pergi sendiri-sendiri"], benar: 0,
          petunjuk: "Lihat gambar bendera merah putih.", jelas: "Mereka bersatu sehingga Indonesia merdeka." }
      ]
    },

    /* ---------------------- C. AGAMA & SIMBOL ---------------------- */
    {
      id: "rizal", nama: "Rizal", bab: "C. Agama dan Simbolnya", topik: "Agama dan kepercayaan, simbol Islam",
      warna: "#00897b", warna2: "#d9f4f0", x: 1560, y: 500, tinggi: 118,
      gambar: "assets/npc/rizal.png", pos: "50% 8%",
      sapa: "Assalamualaikum, {nama}!",
      dialog: [
        { t: "Assalamualaikum {nama}! Aku Rizal, keluargaku dari Aceh dan beragama Islam." },
        { t: "Tetangga kami agamanya berbeda-beda, tapi kami hidup berdampingan dengan damai.", img: "assets/ilustrasi/tetangga.png" },
        { t: "Di Indonesia ada enam agama yang diakui: Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu. Ada juga kepercayaan yang dilindungi negara." },
        { t: "Simbol agama Islam misalnya Al-Qur'an, masjid, dan hari raya Idulfitri dan Iduladha.", img: "assets/ilustrasi/islam-simbol.png" },
        { t: "Kita tidak boleh memaksakan agama kepada orang lain. Hormati dan hargai pemeluk agama lain. Itu sesuai sila pertama Pancasila.", img: "assets/ilustrasi/idulfitri.png" }
      ],
      rangkuman: "Ada enam agama yang diakui dan berbagai kepercayaan yang dilindungi negara. Setiap orang memeluk agama atau kepercayaannya dan harus saling menghormati. Simbol agama: kitab suci, tempat ibadah, hari raya.",
      halaman: [105, 109, 115],
      kuis: [
        { q: "Setiap orang di Indonesia harus ... satu agama atau kepercayaan.", opsi: ["Memeluk", "Menghindari", "Mengambil"], benar: 0,
          petunjuk: "Artinya menganut dan menjalankan ajarannya.", jelas: "Kita memeluk agama atau kepercayaan masing-masing." },
        { q: "Ada berapa agama yang diakui di Indonesia?", opsi: ["Enam", "Empat", "Dua"], benar: 0,
          petunjuk: "Islam, Kristen, Katolik, Hindu, Buddha, Khonghucu. Hitung ya!", jelas: "Ada enam agama yang diakui." },
        { q: "Melaksanakan ajaran agama sesuai dengan sila ke ...", opsi: ["1, Ketuhanan Yang Maha Esa", "3, Persatuan Indonesia", "5, Keadilan sosial"], benar: 0,
          petunjuk: "Sila yang berbicara tentang Tuhan.", jelas: "Sila ke-1: Ketuhanan Yang Maha Esa." },
        { q: "Teman yang berbeda agama mengajak Ujang bermain sepeda. Apa yang sebaiknya dilakukan Ujang?", opsi: ["Bermain bersama dan menjaga kerukunan", "Menolak karena berbeda agama", "Mengejek mereka"], benar: 0,
          petunjuk: "Kita boleh bermain dengan siapa pun, asal aman dan damai.", jelas: "Boleh bermain dengan siapa pun, sambil menjaga keamanan dan persatuan." }
      ]
    },
    {
      id: "wayan", nama: "Wayan", bab: "C. Agama dan Simbolnya", topik: "Simbol agama Hindu",
      warna: "#f9a825", warna2: "#fff3cf", x: 1690, y: 720, tinggi: 98,
      gambar: "assets/npc/wayan.png", pos: "75% 60%",
      sapa: "Om Swastyastu!",
      dialog: [
        { t: "Om Swastyastu {nama}! Aku Wayan, aku beragama Hindu." },
        { t: "Tahun baru Saka kami rayakan dengan Nyepi, hari suci yang tenang. Hari raya Hindu lainnya Galungan dan Kuningan." },
        { t: "Tempat ibadah umat Hindu adalah pura. Kitab sucinya Weda." },
        { t: "Simbol agama adalah ciri suatu agama: kitab suci, tempat ibadah, dan hari raya. Simbol tiap agama berbeda dan itu karunia.", img: "assets/ilustrasi/anak-indonesia.png" }
      ],
      rangkuman: "Simbol agama adalah ciri suatu agama, misalnya kitab suci, tempat ibadah, dan hari raya. Hindu: Weda, pura, Nyepi, Galungan, dan Kuningan.",
      halaman: [115, 124, 126],
      kuis: [
        { q: "Hari suci umat Hindu pada tahun baru Saka adalah ...", opsi: ["Nyepi", "Waisak", "Natal"], benar: 0,
          petunjuk: "Hari yang tenang, tanpa kesibukan.", jelas: "Nyepi adalah hari suci tahun baru Saka." },
        { q: "Tempat ibadah umat Hindu disebut ...", opsi: ["Pura", "Vihara", "Gereja"], benar: 0,
          petunjuk: "Lihat gapura bata di dekat Wayan.", jelas: "Tempat ibadah Hindu adalah pura." },
        { q: "Galungan dan Kuningan adalah hari raya agama ...", opsi: ["Hindu", "Buddha", "Islam"], benar: 0,
          petunjuk: "Wayan merayakannya di Bali.", jelas: "Galungan dan Kuningan adalah hari raya Hindu." },
        { q: "Sikap yang baik terhadap simbol agama orang lain adalah ...", opsi: ["Menghormati dan menghargai", "Mengacuhkan", "Membiarkan rusak"], benar: 0,
          petunjuk: "Pilih sikap yang sopan dan baik.", jelas: "Kita menghormati dan menghargai simbol agama lain." }
      ]
    },
    {
      id: "maria", nama: "Maria", bab: "C. Agama dan Simbolnya", topik: "Simbol Kristen dan Katolik",
      warna: "#3949ab", warna2: "#e0e4fb", x: 1620, y: 1085, tinggi: 112,
      sprite: { skin: "#e8b98d", hs: "ponytail", hair: "#3b2416", top: "#ffffff", bottom: "#3949ab", skirt: true, bag: "#e8710a", bow: "#d6336c" },
      sapa: "Selamat datang, {nama}!",
      dialog: [
        { t: "Halo {nama}! Aku Maria, aku beragama Katolik. Temanku Marta dan Mario juga Katolik, sedangkan Bela beragama Kristen." },
        { t: "Tempat ibadah kami gereja. Di sana kami mengikuti misa. Kitab suci umat Kristen disebut Alkitab.", img: "assets/ilustrasi/gereja.png" },
        { t: "Hari raya kami Natal dan Paskah. Saat Natal, keluargaku berkumpul dengan gembira." },
        { t: "Teman-teman kelas kami berbeda agama, tapi tetap belajar dan bermain bersama.", img: "assets/ilustrasi/kitab-kelas.png" }
      ],
      rangkuman: "Kristen dan Katolik: kitab suci Alkitab, tempat ibadah gereja, hari raya Natal dan Paskah. Teman berbeda agama tetap belajar dan bermain bersama.",
      halaman: [111, 125, 126],
      kuis: [
        { q: "Alkitab adalah kitab suci umat ...", opsi: ["Kristen", "Hindu", "Buddha"], benar: 0,
          petunjuk: "Maria membawa Alkitab ke gereja.", jelas: "Alkitab adalah kitab suci umat Kristen." },
        { q: "Bangunan tempat melaksanakan misa adalah ...", opsi: ["Gereja", "Pura", "Masjid"], benar: 0,
          petunjuk: "Ada salib di atas atapnya.", jelas: "Misa dilaksanakan di gereja." },
        { q: "Natal dan Paskah adalah hari raya agama ...", opsi: ["Kristen dan Katolik", "Hindu", "Khonghucu"], benar: 0,
          petunjuk: "Maria dan keluarganya merayakan Natal.", jelas: "Natal dan Paskah dirayakan umat Kristen dan Katolik." },
        { q: "Keluarga Bela sedang merayakan Natal, lalu keluarga lain bermain petasan. Sikap itu ...", opsi: ["Tidak baik karena mengganggu", "Baik karena ramai", "Biasa saja"], benar: 0,
          petunjuk: "Kita tidak boleh mengganggu orang yang sedang merayakan hari rayanya.", jelas: "Itu perbuatan tidak baik, karena mengganggu perayaan orang lain." }
      ]
    },
    {
      id: "chen", nama: "Chen", bab: "C. Agama dan Simbolnya", topik: "Simbol Khonghucu dan Buddha",
      warna: "#b71c1c", warna2: "#ffe3dc", x: 1350, y: 1090, tinggi: 108,
      sprite: { skin: "#f1c9a0", hs: "short", hair: "#1b1b1b", top: "#c62828", bottom: "#1b1b1b", skirt: false, collar: "#f9a825", bag: null },
      sapa: "Gong Xi Fa Cai, {nama}!",
      dialog: [
        { t: "Halo {nama}! Aku Chen dari Kota Manado. Aku beragama Khonghucu." },
        { t: "Tempat ibadah kami kelenteng. Hari raya kami Imlek, tahun baru Imlek. Imlek adalah simbol agama Khonghucu.", img: "assets/ilustrasi/kelenteng.png" },
        { t: "Cap Go Meh adalah perayaan penutup Imlek. Ada pertunjukan barongsai. Warga dari berbagai agama menontonnya bersama." },
        { t: "Temanku yang beragama Buddha punya kitab suci Tripitaka, dan hari raya Waisak dan Kathina.", img: "assets/ilustrasi/tripitaka.png" }
      ],
      rangkuman: "Khonghucu: kelenteng, Imlek, Cap Go Meh. Buddha: kitab suci Tripitaka, hari raya Waisak dan Kathina. Berbagai agama bisa menikmati perayaan bersama dengan rukun.",
      halaman: [123, 124, 126],
      kuis: [
        { q: "Imlek adalah simbol agama ...", opsi: ["Khonghucu", "Islam", "Hindu"], benar: 0,
          petunjuk: "Chen merayakan Imlek.", jelas: "Imlek adalah simbol agama Khonghucu." },
        { q: "Pertunjukan apa yang ada di perayaan Cap Go Meh?", opsi: ["Barongsai", "Wayang kulit", "Tari saman"], benar: 0,
          petunjuk: "Singa besar yang menari.", jelas: "Barongsai adalah bagian akhir dari Cap Go Meh." },
        { q: "Kitab suci umat Buddha adalah ...", opsi: ["Tripitaka", "Alkitab", "Weda"], benar: 0,
          petunjuk: "Lihat gambar buku hitam bertulisan emas.", jelas: "Tripitaka adalah kitab suci umat Buddha." },
        { q: "Warga berbeda agama menonton barongsai bersama. Itu contoh ... antarumat beragama.", opsi: ["Kerukunan", "Pertengkaran", "Persaingan"], benar: 0,
          petunjuk: "Mereka hidup berdampingan dengan damai.", jelas: "Itulah kerukunan antarumat beragama." }
      ]
    }
  ]
};
