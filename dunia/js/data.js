/* DATA DUNIA DI SAPA - setiap NPC memegang satu fitur aplikasi. Bicara dengan NPC lalu pilih "Ya, ke sana!"
   untuk membuka fitur aslinya di DI SAPA. Ubah nama, teks, atau posisi (x,y dalam tile) di daftar NPCS. */
const FASE={
 pendahuluan:{nama:'Zona Mulai',warna:'#2f8fd8',gelap:'#1f5f94'},
 inti:{nama:'Zona Belajar dan Main',warna:'#38b24a',gelap:'#25782f'},
 penutup:{nama:'Zona Hasil',warna:'#f08a24',gelap:'#b5611a'}};
const CHARS=[['ujang','Ujang'],['bela','Bela'],['mario','Mario'],['rizal','Rizal'],['marta','Marta'],['chen','Chen'],['made','Made'],['fatia','Fatia']];
const AGAMA=[],HOBI=[];
const NPCS=[
 {id:"bu_sapa",nama:"Kegiatan Pendahuluan",fase:"pendahuluan",bagian:"Doa, kesepakatan belajar, lagu, dan absen pembuka.",x:15,y:89,head:true,route:"pendahuluan",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Kegiatan Pendahuluan.","Doa, kesepakatan belajar, lagu, dan absen pembuka. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_tuju",nama:"Tujuan Pembelajaran",fase:"pendahuluan",bagian:"Apa yang akan kamu kuasai di Bab 3.",x:8,y:85,head:false,route:"tujuan",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Tujuan Pembelajaran.","Apa yang akan kamu kuasai di Bab 3. Mau ke sana sekarang?"],pages:[]},
 {id:"ceka_cek",nama:"Absen Kehadiran",fase:"pendahuluan",bagian:"Catat kehadiranmu hari ini.",x:22,y:79,head:false,route:"absen",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Absen Kehadiran.","Catat kehadiranmu hari ini. Mau ke sana sekarang?"],pages:[]},
 {id:"kiki_kunci",nama:"Pengaturan Akun",fase:"pendahuluan",bagian:"Ubah nama, kata sandi, dan kode guru.",x:22,y:85,head:false,route:"pengaturan",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Pengaturan Akun.","Ubah nama, kata sandi, dan kode guru. Mau ke sana sekarang?"],pages:[]},
 {id:"bu_profil",nama:"Planning Pembelajaran",fase:"pendahuluan",bagian:"Panduan dan daftar periksa untuk guru.",x:8,y:79,head:false,route:"planning",guru:true,
  dialog:["Halo, {nama}! Aku penjaga Planning Pembelajaran.","Panduan dan daftar periksa untuk guru. Mau ke sana sekarang?"],pages:[]},
 {id:"dina_gambar",nama:"Peringkat Pemain",fase:"pendahuluan",bagian:"Lihat papan peringkat teman-temanmu.",x:15,y:75,head:false,route:"papan",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Peringkat Pemain.","Lihat papan peringkat teman-temanmu. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_cerdas",nama:"Materi Pembelajaran",fase:"inti",bagian:"Hobi, ciri fisik, dan simbol agama.",x:15,y:63,head:true,route:"materi_hub",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Materi Pembelajaran.","Hobi, ciri fisik, dan simbol agama. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_paham",nama:"Peta Petualangan",fase:"inti",bagian:"Enam pos misi menuju FINISH.",x:5,y:57,head:false,route:"peta",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Peta Petualangan.","Enam pos misi menuju FINISH. Mau ke sana sekarang?"],pages:[]},
 {id:"kak_cerita",nama:"Jelajah Dunia",fase:"inti",bagian:"Jalan-jalan di dunia 3D dan bantu warga.",x:10,y:57,head:false,route:"jelajah",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Jelajah Dunia.","Jalan-jalan di dunia 3D dan bantu warga. Mau ke sana sekarang?"],pages:[]},
 {id:"bu_baca",nama:"Game dan Tantangan",fase:"inti",bagian:"Empat permainan seru.",x:15,y:57,head:false,route:"games",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Game dan Tantangan.","Empat permainan seru. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_amat",nama:"Desa Teman-Temanku",fase:"inti",bagian:"Temui sepuluh teman di desa.",x:20,y:57,head:false,route:"desa",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Desa Teman-Temanku.","Temui sepuluh teman di desa. Mau ke sana sekarang?"],pages:[]},
 {id:"mas_karya",nama:"Petualangan Bab 3",fase:"inti",bagian:"Temui 25 tokoh dan buka lembaran buku.",x:25,y:57,head:false,route:"petualangan",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Petualangan Bab 3.","Temui 25 tokoh dan buka lembaran buku. Mau ke sana sekarang?"],pages:[]},
 {id:"pasti_pasang",nama:"Kuis Interaktif",fase:"inti",bagian:"Lima belas soal dengan pembahasan.",x:6,y:51,head:false,route:"kuis",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Kuis Interaktif.","Lima belas soal dengan pembahasan. Mau ke sana sekarang?"],pages:[]},
 {id:"kak_nada",nama:"Station Rotation",fase:"inti",bagian:"Belajar berputar dari stasiun ke stasiun.",x:12,y:51,head:false,route:"stasiun_hub",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Station Rotation.","Belajar berputar dari stasiun ke stasiun. Mau ke sana sekarang?"],pages:[]},
 {id:"mbak_puisi",nama:"Stasiun Saya",fase:"inti",bagian:"Lihat stasiun 1, 2, dan 3 untuk kelompokmu.",x:18,y:51,head:false,route:"stasiun",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Stasiun Saya.","Lihat stasiun 1, 2, dan 3 untuk kelompokmu. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_pantun",nama:"Scan Kamera AR",fase:"inti",bagian:"Pindai kode dan lihat kejutannya.",x:24,y:51,head:false,route:"scan_ar",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Scan Kamera AR.","Pindai kode dan lihat kejutannya. Mau ke sana sekarang?"],pages:[]},
 {id:"kak_main",nama:"Presentasi Kelas",fase:"inti",bagian:"Unggah foto, video, dan dokumen karyamu.",x:7,y:45,head:false,route:"presentasi",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Presentasi Kelas.","Unggah foto, video, dan dokumen karyamu. Mau ke sana sekarang?"],pages:[]},
 {id:"dik_simak",nama:"Mode Offline",fase:"inti",bagian:"Pasang dan mainkan tanpa internet.",x:12,y:45,head:false,route:"offline",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Mode Offline.","Pasang dan mainkan tanpa internet. Mau ke sana sekarang?"],pages:[]},
 {id:"bu_tuntas",nama:"Program Penilaian",fase:"penutup",bagian:"Skor, bintang, dan laporan belajarmu.",x:15,y:23,head:true,route:"nilai",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Program Penilaian.","Skor, bintang, dan laporan belajarmu. Mau ke sana sekarang?"],pages:[]},
 {id:"bu_refleksi",nama:"Refleksi",fase:"penutup",bagian:"Ceritakan apa yang kamu pelajari.",x:15,y:17,head:false,route:"refleksi",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Refleksi.","Ceritakan apa yang kamu pelajari. Mau ke sana sekarang?"],pages:[]},
 {id:"kak_latih",nama:"Rekap dan Upload",fase:"penutup",bagian:"Rekap, misi harian, toko, dan sertifikat.",x:8,y:17,head:false,route:"lomba",guru:false,
  dialog:["Halo, {nama}! Aku penjaga Rekap dan Upload.","Rekap, misi harian, toko, dan sertifikat. Mau ke sana sekarang?"],pages:[]},
 {id:"pak_jawab",nama:"Rekap Desa Teman",fase:"penutup",bagian:"Progres siswa di Desa Teman-Temanku (guru).",x:22,y:17,head:false,route:"desa_rekap",guru:true,
  dialog:["Halo, {nama}! Aku penjaga Rekap Desa Teman.","Progres siswa di Desa Teman-Temanku (guru). Mau ke sana sekarang?"],pages:[]},
];

/* RUMAH: tiap rumah berisi NPC (fitur) yang sejenis. tx = posisi rumah di desa (tile). Guru-only otomatis tersaring. */
const RUMAH=[
 {id:'pendahuluan',nama:'Rumah Kegiatan Pendahuluan',pendek:'Pendahuluan',fase:'pendahuluan',tx:2,ids:['bu_sapa','pak_tuju','ceka_cek','kiki_kunci','bu_profil','dina_gambar']},
 {id:'inti1',nama:'Rumah Belajar dan Petualangan',pendek:'Belajar',fase:'inti',tx:10,ids:['pak_cerdas','pak_paham','kak_cerita','bu_baca','pak_amat','mas_karya']},
 {id:'inti2',nama:'Rumah Stasiun dan Karya',pendek:'Stasiun',fase:'inti',tx:18,ids:['pasti_pasang','kak_nada','mbak_puisi','pak_pantun','kak_main','dik_simak']},
 {id:'penutup',nama:'Rumah Kegiatan Penutup',pendek:'Penutup',fase:'penutup',tx:26,ids:['bu_tuntas','bu_refleksi','kak_latih','pak_jawab']}];
/* penampilan tiap NPC: [pakaian, jenis kelamin] (dari karakter_baru.js di aplikasi induk) */
const LOOK={bu_sapa:['gjilbab','P'],pak_tuju:['gpeci','L'],ceka_cek:['sunda','P'],kiki_kunci:['bali','P'],bu_profil:['gbatik','P'],dina_gambar:['papua','P'],
 pak_cerdas:['gbatik','L'],pak_paham:['minang','L'],kak_cerita:['jawa','P'],bu_baca:['islam','P'],pak_amat:['batak','L'],mas_karya:['bugis','L'],
 pasti_pasang:['kristen','L'],kak_nada:['konghucu','P'],mbak_puisi:['hindu','P'],pak_pantun:['buddha','L'],kak_main:['sdpeci','L'],dik_simak:['sdkacamata','L'],
 bu_tuntas:['gpns','P'],bu_refleksi:['katolik','P'],kak_latih:['sd','P'],pak_jawab:['gpns','L']};

/* TELEVISI di desa: taruh video pembelajaran di sini (relatif terhadap dunia/index.html). Boleh lebih dari satu: urut diputar bergantian. */
const TV_JUDUL='TV Belajar';
const TV_SRC=['../assets/video/tv_belajar.mp4'];
