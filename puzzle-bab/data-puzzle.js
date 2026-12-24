/* Data Puzzle Bab 3 "Aku dan Teman-Temanku". Lima tema: hobi, fisik, suku, budaya, agama.
 * Tambah / ubah isi di sini. Lihat PANDUAN.md bagian "Mengubah materi". */
window.DATA_PUZZLE = {
  /* ---- Susun Gambar: {k: nama adegan di adegan.js, n: keterangan setelah selesai} ---- */
  jigsaw: {
    hobi: [
      {k:'bola',n:'Bermain bola'},{k:'menyanyi',n:'Bernyanyi'},{k:'sepeda',n:'Bersepeda'},{k:'membaca',n:'Membaca'},
      {k:'melukis',n:'Melukis'},{k:'menari',n:'Menari'},{k:'gitar',n:'Bermain gitar'},{k:'badminton',n:'Bulu tangkis'},
      {k:'memancing',n:'Memancing'},{k:'berkebun',n:'Berkebun'},{k:'memasak',n:'Memasak'}],
    fisik: [
      {k:'rambut',n:'Bentuk rambut berbeda'},{k:'kulit',n:'Warna kulit berbeda'},{k:'tinggi',n:'Tinggi badan berbeda'},
      {k:'rawat',n:'Merawat tubuh'},{k:'bersama',n:'Berbeda tetapi bersama'}],
    suku: [
      {k:'bersama',n:'Teman dari berbagai suku'},{k:'salaman',n:'Bersalaman dengan teman'},{k:'kulit',n:'Setiap suku berbeda'},
      {k:'rambut',n:'Ciri fisik tiap suku'},{k:'tinggi',n:'Berbeda tetapi sama berharga'}],
    budaya: [
      {k:'rumahadat',n:'Rumah adat Indonesia'},{k:'angklung',n:'Bermain angklung'},{k:'menari',n:'Menari tarian daerah'},
      {k:'bersama',n:'Bhinneka Tunggal Ika'},{k:'salaman',n:'Saling menghormati budaya'}],
    agama: [
      {k:'islam',n:'Beribadah agama Islam'},{k:'kristen',n:'Beribadah agama Kristen'},{k:'katolik',n:'Beribadah agama Katolik'},
      {k:'hindu',n:'Beribadah agama Hindu'},{k:'buddha',n:'Beribadah agama Buddha'},{k:'khonghucu',n:'Beribadah agama Khonghucu'}]
  },
  /* ---- Susun Huruf: [KATA, emoji petunjuk, label] ---- */
  kata: {
    hobi: [['BOLA','⚽','Nama hobi'],['MENARI','💃','Nama hobi'],['MEMBACA','📚','Nama hobi'],['MELUKIS','🎨','Nama hobi'],['GITAR','🎸','Alat musik'],['MEMANCING','🎣','Nama hobi'],['BERKEBUN','🌱','Nama hobi'],['MEMASAK','🍳','Nama hobi'],['SEPEDA','🚲','Kendaraan hobi'],['BERNYANYI','🎤','Nama hobi']],
    fisik: [['RAMBUT','💇','Ciri fisik'],['MATA','👁️','Anggota tubuh'],['HIDUNG','👃','Anggota tubuh'],['TELINGA','👂','Anggota tubuh'],['KULIT','🖐️','Ciri fisik'],['TINGGI','📏','Ukuran tubuh'],['KERITING','🦱','Bentuk rambut'],['WAJAH','😀','Anggota tubuh']],
    suku: [['SUNDA','🗺️','Nama suku'],['ACEH','🗺️','Nama suku'],['JAWA','🗺️','Nama suku'],['BALI','🗺️','Nama suku'],['BATAK','🗺️','Nama suku'],['MINANG','🗺️','Nama suku'],['PAPUA','🗺️','Nama suku'],['SUMBA','🗺️','Nama suku'],['MINAHASA','🗺️','Nama suku'],['TERNATE','🗺️','Nama suku'],['BUGIS','🗺️','Nama suku'],['DAYAK','🗺️','Nama suku']],
    budaya: [['ANGKLUNG','🎋','Alat musik'],['WAYANG','🎭','Seni pertunjukan'],['BATIK','👘','Kain tradisional'],['GAMELAN','🎶','Alat musik'],['TIFA','🥁','Alat musik'],['SAMAN','🤝','Tarian Aceh'],['PENDET','💃','Tarian Bali'],['RENDANG','🍛','Makanan khas'],['JOGLO','🏠','Rumah adat'],['HONAI','🛖','Rumah adat']],
    agama: [['ISLAM','☪️','Nama agama'],['HINDU','🕉️','Nama agama'],['BUDDHA','☸️','Nama agama'],['KRISTEN','✝️','Nama agama'],['KATOLIK','⛪','Nama agama'],['KHONGHUCU','🏮','Nama agama'],['MASJID','🕌','Rumah ibadah'],['GEREJA','⛪','Rumah ibadah'],['PURA','🛕','Rumah ibadah'],['VIHARA','☸️','Rumah ibadah'],['KLENTENG','🏮','Rumah ibadah']]
  },
  /* ---- Pasang Kartu: [depan, belakang]. Emoji tunggal tampil besar, selain itu tampil sebagai teks ---- */
  memori: {
    hobi: [['🎨','Menggambar'],['🎤','Bernyanyi'],['📖','Membaca'],['🚲','Bersepeda'],['💃','Menari'],['⚽','Bermain bola'],['🎸','Bermain gitar'],['🎣','Memancing'],['🍳','Memasak'],['🌱','Berkebun'],['🏸','Bulu tangkis']],
    fisik: [['💇','Rambut'],['👁️','Mata'],['👂','Telinga'],['👃','Hidung'],['😀','Wajah'],['🧍','Tubuh'],['🖐️','Kulit'],['📏','Tinggi'],['🦱','Keriting']],
    suku: [['Sunda','Jawa Barat'],['Minahasa','Sulawesi Utara'],['Sumba','Nusa Tenggara Timur'],['Ternate','Maluku Utara'],['Batak','Sumatra Utara'],['Dayak','Kalimantan'],['Bugis','Sulawesi Selatan'],['Minang','Sumatra Barat'],['Betawi','Jakarta']],
    budaya: [['🎋','Angklung'],['🎭','Wayang'],['👘','Batik'],['🥁','Tifa'],['💃','Tari Pendet'],['🍛','Rendang'],['🛖','Honai'],['🎶','Gamelan']],
    agama: [['☪️','Islam'],['✝️','Kristen'],['🕉️','Hindu'],['☸️','Buddha'],['🕌','Masjid'],['⛪','Gereja'],['🛕','Pura'],['🏮','Klenteng']]
  },
  /* ---- Hubungkan: tiap set {j: judul, p: [[kiri,kanan],...], n: jumlah pasangan yang tampil}.
     kiri/kanan: {c:id tokoh}|{e:emoji}, t: teks ---- */
  hubung: {
    hobi: [
      {j:'Hobi teman-teman',p:[[{c:'rizal',t:'Rizal'},{e:'⚽',t:'Bermain bola'}],[{c:'mario',t:'Mario'},{e:'🚲',t:'Bersepeda'}],[{c:'ujang',t:'Ujang'},{e:'🎨',t:'Menggambar'}],[{c:'bela',t:'Bela'},{e:'📖',t:'Membaca'}]]},
      {j:'Alat dan hobinya',p:[[{e:'✏️',t:'Pensil'},{e:'🎨',t:'Menggambar'}],[{e:'📚',t:'Buku'},{e:'👀',t:'Membaca'}],[{e:'🎤',t:'Mikrofon'},{e:'🎶',t:'Bernyanyi'}],[{e:'🎣',t:'Pancing'},{e:'🐟',t:'Memancing'}],[{e:'🥄',t:'Sendok'},{e:'🍳',t:'Memasak'}]],n:4}],
    fisik: [
      {j:'Ciri-ciri fisik',p:[[{e:'🙂',t:'Bentuk wajah'},{e:'🥚',t:'Lonjong atau oval'}],[{e:'👃',t:'Bentuk hidung'},{e:'🐽',t:'Pesek'}],[{e:'🖐️',t:'Warna kulit'},{e:'🤍',t:'Putih'}],[{e:'🧍',t:'Bentuk tubuh'},{e:'🤏',t:'Kecil'}]]},
      {j:'Anggota tubuh dan tugasnya',p:[[{e:'👁️',t:'Mata'},{e:'👀',t:'Melihat'}],[{e:'👂',t:'Telinga'},{e:'🎧',t:'Mendengar'}],[{e:'👃',t:'Hidung'},{e:'🌸',t:'Mencium'}],[{e:'👄',t:'Mulut'},{e:'🗣️',t:'Berbicara'}]]},
      {j:'Ciri dan contohnya',p:[[{e:'🧴',t:'Warna kulit'},{e:'🍫',t:'Cokelat'}],[{e:'💇',t:'Bentuk rambut'},{e:'🦱',t:'Keriting'}],[{e:'👃',t:'Bentuk hidung'},{e:'⬆️',t:'Mancung'}],[{e:'📏',t:'Ukuran tubuh'},{e:'🦒',t:'Tinggi'}]]}],
    suku: [
      {j:'Asal daerah teman',p:[[{c:'mario',t:'Mario'},{e:'🏝️',t:'Nusa Tenggara Timur'}],[{c:'rizal',t:'Rizal'},{e:'🕌',t:'Aceh'}],[{c:'marta',t:'Marta'},{e:'🌴',t:'Maluku'}]]},
      {j:'Suku dan daerahnya',p:[[{e:'🧑',t:'Sunda'},{e:'🗺️',t:'Jawa Barat'}],[{e:'🧑',t:'Minahasa'},{e:'🗺️',t:'Sulawesi Utara'}],[{e:'🧑',t:'Sumba'},{e:'🗺️',t:'Nusa Tenggara Timur'}],[{e:'🧑',t:'Ternate'},{e:'🗺️',t:'Maluku Utara'}]]},
      {j:'Suku dan daerahnya',p:[[{e:'🧑',t:'Batak'},{e:'🗺️',t:'Sumatra Utara'}],[{e:'🧑',t:'Dayak'},{e:'🗺️',t:'Kalimantan'}],[{e:'🧑',t:'Bugis'},{e:'🗺️',t:'Sulawesi Selatan'}],[{e:'🧑',t:'Minang'},{e:'🗺️',t:'Sumatra Barat'}]]}],
    budaya: [
      {j:'Budaya dan daerahnya',p:[[{e:'🎋',t:'Angklung'},{e:'🗺️',t:'Jawa Barat'}],[{e:'🎼',t:'Sasando'},{e:'🗺️',t:'Nusa Tenggara Timur'}],[{e:'🤝',t:'Tari Saman'},{e:'🗺️',t:'Aceh'}],[{e:'💃',t:'Tari Pendet'},{e:'🗺️',t:'Bali'}]]},
      {j:'Rumah adat',p:[[{e:'🏠',t:'Rumah Gadang'},{e:'🗺️',t:'Sumatra Barat'}],[{e:'🛖',t:'Honai'},{e:'🗺️',t:'Papua'}],[{e:'🏡',t:'Tongkonan'},{e:'🗺️',t:'Sulawesi Selatan'}],[{e:'🏘️',t:'Joglo'},{e:'🗺️',t:'Jawa Tengah'}]]},
      {j:'Tarian daerah',p:[[{e:'💃',t:'Tari Kecak'},{e:'🗺️',t:'Bali'}],[{e:'💃',t:'Tari Jaipong'},{e:'🗺️',t:'Jawa Barat'}],[{e:'💃',t:'Tari Piring'},{e:'🗺️',t:'Sumatra Barat'}],[{e:'💃',t:'Tari Cakalele'},{e:'🗺️',t:'Maluku'}]]}],
    agama: [
      {j:'Agama teman-teman',p:[[{c:'ujang',t:'Ujang'},{e:'☪️',t:'Islam'}],[{c:'bela',t:'Bela'},{e:'✝️',t:'Kristen'}],[{c:'marta',t:'Marta'},{e:'⛪',t:'Katolik'}]]},
      {j:'Agama dan rumah ibadah',p:[[{e:'☪️',t:'Islam'},{e:'🕌',t:'Masjid'}],[{e:'✝️',t:'Kristen'},{e:'⛪',t:'Gereja'}],[{e:'🕉️',t:'Hindu'},{e:'🛕',t:'Pura'}],[{e:'☸️',t:'Buddha'},{e:'🪷',t:'Vihara'}],[{e:'🏮',t:'Khonghucu'},{e:'🏯',t:'Klenteng'}]],n:4},
      {j:'Agama dan kitab suci',p:[[{e:'☪️',t:'Islam'},{e:'📗',t:"Al-Qur'an"}],[{e:'✝️',t:'Kristen'},{e:'📘',t:'Alkitab'}],[{e:'🕉️',t:'Hindu'},{e:'📙',t:'Weda'}],[{e:'☸️',t:'Buddha'},{e:'📜',t:'Tripitaka'}]]}]
  },
  /* ---- Setuju atau Tidak: [kalimat, emoji, setuju?, alasan] ---- */
  sikap: {
    hobi: [
      ['Memaksa teman ikut hobiku.','😤',false,'Hobi setiap orang berbeda. Jangan memaksa teman.'],
      ['Bermain bergiliran sesuai hobi masing-masing.','🔄',true,'Betul! Bergiliran membuat semua senang.'],
      ['Mengejek hobi teman karena berbeda.','😝',false,'Mengejek menyakiti hati. Hobi yang berbeda itu seru.'],
      ['Memilih hobi yang aman dari bahaya.','🦺',true,'Betul! Hobi harus aman dari bahaya.'],
      ['Bernyanyi keras-keras tengah malam di rumah.','🌙',false,'Hobi dilakukan sesuai waktu dan tempat.'],
      ['Membaca buku di tempat yang terang.','💡',true,'Betul! Membaca di tempat terang menjaga mata.']],
    fisik: [
      ['Mengejek teman yang tubuhnya kecil.','🧍',false,'Mengejek menyakiti hati. Setiap tubuh itu anugerah.'],
      ['Menertawakan rambut keriting temanku.','🦱',false,'Bentuk rambut berbeda-beda. Tidak boleh ditertawakan.'],
      ['Bersyukur dengan tubuh pemberian Tuhan.','🙏',true,'Betul! Kita bersyukur atas tubuh kita.'],
      ['Menjaga tubuh agar sehat dan kuat.','💪',true,'Betul! Tubuh sehat membuat kita semangat belajar.'],
      ['Tidak mau berteman karena warna kulitnya berbeda.','🙅',false,'Warna kulit berbeda adalah kekayaan.'],
      ['Warna kulit yang berbeda itu indah.','🌈',true,'Betul! Perbedaan membuat dunia lebih indah.']],
    suku: [
      ['Berteman dengan teman dari suku lain.','🤝',true,'Betul! Kita boleh berteman dengan siapa saja.'],
      ['Menertawakan logat bicara teman dari daerah lain.','😆',false,'Logat berbeda itu wajar. Jangan ditertawakan.'],
      ['Bangga pada suku sendiri dan menghormati suku lain.','🇮🇩',true,'Betul! Itulah semangat Bhinneka Tunggal Ika.'],
      ['Hanya mau bermain dengan teman sesuku.','🙅',false,'Kita boleh bermain dengan teman dari suku mana pun.'],
      ['Bersatu walau berbeda suku.','🫶',true,'Betul! Bangsa kita kuat karena bersatu.'],
      ['Merendahkan teman karena asal daerahnya.','😠',false,'Semua teman sama berharga.']],
    budaya: [
      ['Menjaga dan mencintai budaya Indonesia.','🎎',true,'Betul! Budaya adalah warisan bangsa.'],
      ['Belajar tarian dan lagu dari daerah lain.','💃',true,'Betul! Belajar budaya lain itu menyenangkan.'],
      ['Mengatakan budaya daerah lain aneh dan jelek.','😒',false,'Setiap budaya punya keunikan. Hargailah.'],
      ['Memakai pakaian adat dengan bangga.','👘',true,'Betul! Pakaian adat adalah kebanggaan kita.'],
      ['Mengejek makanan khas daerah temanku.','🍛',false,'Makanan khas adalah bagian budaya. Hargai ya.'],
      ['Merusak alat musik daerah milik sekolah.','🥁',false,'Kita harus merawat benda budaya.']],
    agama: [
      ['Berteman dengan semua teman.','🤝',true,'Betul! Kita boleh berteman dengan siapa saja.'],
      ['Menghina teman yang berbeda agama.','😢',false,'Menghina membuat teman sedih. Kita harus saling menghormati.'],
      ['Bermain hanya dengan teman yang sama agamanya.','🙅',false,'Kita boleh bermain dengan siapa pun.'],
      ['Menghormati teman yang berbeda agama.','🙏',true,'Betul! Menghormati membuat kita rukun.'],
      ['Membeda-bedakan teman karena agamanya.','⚖️',false,'Semua teman sama. Kita tidak boleh membeda-bedakan.'],
      ['Menunggu teman selesai berdoa dengan tenang.','🤫',true,'Betul! Itu sikap menghormati teman beribadah.'],
      ['Memaksa teman memeluk agamaku.','🚫',false,'Tidak boleh memaksakan agama kepada orang lain.']]
  },
  /* ---- Cari Kata: daftar kata per tema (maks. 9 huruf) ---- */
  cari: {
    hobi: ['BOLA','TARI','BACA','LUKIS','GITAR','MASAK','SEPEDA','PANCING','KEBUN','NYANYI'],
    fisik: ['RAMBUT','MATA','HIDUNG','TELINGA','KULIT','TINGGI','WAJAH','KERITING'],
    suku: ['SUNDA','ACEH','JAWA','BALI','BATAK','MINANG','PAPUA','SUMBA','BUGIS','DAYAK'],
    budaya: ['ANGKLUNG','WAYANG','BATIK','GAMELAN','TIFA','SAMAN','PENDET','RENDANG','JOGLO','HONAI'],
    agama: ['ISLAM','HINDU','BUDDHA','KRISTEN','KATOLIK','MASJID','GEREJA','PURA','VIHARA','DOA']
  }
};

/* =====================================================================
   TAMBAHAN: karakter berpakaian adat dan busana ibadah
   id karakter ada di orang.js (adat_*, ag_*), adegan ada di adegan.js
   ===================================================================== */
(function (D) {
  'use strict';
  const J = D.jigsaw, H = D.hubung;
  J.suku.push({ k: 'adat8', n: 'Pakaian adat berbagai suku' }, { k: 'adat_jawa', n: 'Pakaian adat Jawa' }, { k: 'adat_minang', n: 'Pakaian adat Minangkabau' }, { k: 'adat_papua', n: 'Pakaian adat Papua' }, { k: 'adat_batak', n: 'Pakaian adat Batak' }, { k: 'adat_dayak', n: 'Pakaian adat Dayak' });
  J.budaya.push({ k: 'adat8', n: 'Indonesia kaya budaya' }, { k: 'adat_bali', n: 'Pakaian adat Bali' }, { k: 'adat_sunda', n: 'Pakaian adat Sunda' }, { k: 'adat_bugis', n: 'Pakaian adat Bugis' });
  J.agama.push({ k: 'rumahibadah', n: 'Rumah ibadah di Indonesia' }, { k: 'adat_agama', n: 'Berbeda agama, tetap bersaudara' }, { k: 'islam_p', n: 'Beribadah agama Islam' });
  /* hapus set lama yang memasangkan nama teman dengan agama */
  H.agama = H.agama.filter(s => s.j !== 'Agama teman-teman');
  H.suku.push(
    { j: 'Pakaian adat dan daerahnya', n: 4, p: [
      [{ c: 'adat_jawa', t: 'Blangkon' }, { e: '📍', t: 'Jawa Tengah' }], [{ c: 'adat_bali', t: 'Gelungan bunga' }, { e: '📍', t: 'Bali' }],
      [{ c: 'adat_minang', t: 'Tikuluak tanduak' }, { e: '📍', t: 'Sumatra Barat' }], [{ c: 'adat_batak', t: 'Ulos' }, { e: '📍', t: 'Sumatra Utara' }],
      [{ c: 'adat_papua', t: 'Mahkota bulu' }, { e: '📍', t: 'Papua' }], [{ c: 'adat_dayak', t: 'Bulu enggang' }, { e: '📍', t: 'Kalimantan' }],
      [{ c: 'adat_bugis', t: 'Songkok' }, { e: '📍', t: 'Sulawesi Selatan' }], [{ c: 'adat_sunda', t: 'Kebaya Sunda' }, { e: '📍', t: 'Jawa Barat' }]] },
    { j: 'Siapa memakai ini?', n: 4, p: [
      [{ e: '🪶', t: 'Mahkota bulu warna-warni' }, { c: 'adat_papua', t: 'Yosef' }], [{ e: '🧣', t: 'Kain ulos' }, { c: 'adat_batak', t: 'Bonar' }],
      [{ e: '🌼', t: 'Hiasan bunga kamboja' }, { c: 'adat_bali', t: 'Ketut' }], [{ e: '🎩', t: 'Blangkon batik' }, { c: 'adat_jawa', t: 'Joko' }],
      [{ e: '🐂', t: 'Penutup kepala bertanduk' }, { c: 'adat_minang', t: 'Upik' }], [{ e: '🧢', t: 'Songkok hitam' }, { c: 'adat_bugis', t: 'Daeng' }]] });
  H.budaya.push({ j: 'Pakaian adat Nusantara', n: 4, p: [
      [{ c: 'adat_sunda', t: 'Ayu' }, { e: '👘', t: 'Kebaya' }], [{ c: 'adat_batak', t: 'Bonar' }, { e: '🧣', t: 'Ulos' }],
      [{ c: 'adat_dayak', t: 'Dayo' }, { e: '🪶', t: 'Bulu enggang' }], [{ c: 'adat_jawa', t: 'Joko' }, { e: '🎩', t: 'Blangkon' }],
      [{ c: 'adat_minang', t: 'Upik' }, { e: '🐂', t: 'Tanduk kerbau' }]] });
  H.agama.push(
    { j: 'Teman dan rumah ibadahnya', n: 4, p: [
      [{ c: 'ag_islam_l', t: 'Rizal (Islam)' }, { e: '🕌', t: 'Masjid' }], [{ c: 'ag_kristen', t: 'Daniel (Kristen)' }, { e: '⛪', t: 'Gereja' }],
      [{ c: 'ag_hindu', t: 'Made (Hindu)' }, { e: '🛕', t: 'Pura' }], [{ c: 'ag_buddha', t: 'Jaya (Buddha)' }, { e: '🪷', t: 'Vihara' }],
      [{ c: 'ag_konghucu', t: 'Mei (Khonghucu)' }, { e: '🏮', t: 'Klenteng' }], [{ c: 'ag_katolik', t: 'Maria (Katolik)' }, { e: '⛪', t: 'Gereja Katolik' }]] },
    { j: 'Busana ibadah', n: 4, p: [
      [{ c: 'ag_islam_p', t: 'Mukena' }, { e: '🕌', t: 'Ke masjid' }], [{ c: 'ag_islam_l', t: 'Peci dan sarung' }, { e: '🕌', t: 'Salat' }],
      [{ c: 'ag_hindu', t: 'Udeng dan kamen' }, { e: '🌺', t: 'Sembahyang di pura' }], [{ c: 'ag_buddha', t: 'Jubah' }, { e: '🪷', t: 'Berdoa di vihara' }],
      [{ c: 'ag_katolik', t: 'Kerudung putih' }, { e: '🙏', t: 'Berdoa rosario' }]] });

  /* ---- layar "Kenalan": galeri karakter ---- */
  D.kenalan = {
    suku: [
      { id: 'adat_jawa', k: 'adat_jawa', n: 'Joko', judul: 'Suku Jawa', asal: 'Jawa Tengah dan Jawa Timur', baju: ['Blangkon di kepala', 'Beskap (jas adat)', 'Kain batik'], fakta: 'Batik dibuat dengan lilin malam. Batik sudah diakui UNESCO sebagai warisan budaya Indonesia.' },
      { id: 'adat_sunda', k: 'adat_sunda', n: 'Ayu', judul: 'Suku Sunda', asal: 'Jawa Barat', baju: ['Kebaya', 'Kain batik', 'Sanggul berhias bunga melati'], fakta: 'Angklung, alat musik dari bambu, berasal dari tanah Sunda.' },
      { id: 'adat_bali', k: 'adat_bali', n: 'Ketut', judul: 'Suku Bali', asal: 'Pulau Bali', baju: ['Hiasan kepala emas', 'Bunga kamboja', 'Kamen (kain) dan selendang'], fakta: 'Pakaian adat Bali dipakai saat upacara di pura dan saat menari.' },
      { id: 'adat_minang', k: 'adat_minang', n: 'Upik', judul: 'Suku Minangkabau', asal: 'Sumatra Barat', baju: ['Tikuluak tanduak (penutup kepala bertanduk)', 'Baju kurung', 'Kain songket'], fakta: 'Atap Rumah Gadang melengkung seperti tanduk kerbau.' },
      { id: 'adat_batak', k: 'adat_batak', n: 'Bonar', judul: 'Suku Batak', asal: 'Sumatra Utara', baju: ['Ulos disampirkan di bahu', 'Ikat kepala merah', 'Kain tenun'], fakta: 'Ulos adalah kain tenun. Ulos sering diberikan sebagai tanda kasih sayang.' },
      { id: 'adat_papua', k: 'adat_papua', n: 'Yosef', judul: 'Suku di Papua', asal: 'Papua', baju: ['Mahkota bulu burung', 'Kalung manik-manik', 'Rok rumbai dari serat'], fakta: 'Hiasan kepala dari bulu burung dipakai pada pesta adat.' },
      { id: 'adat_dayak', k: 'adat_dayak', n: 'Dayo', judul: 'Suku Dayak', asal: 'Kalimantan', baju: ['Mahkota bulu burung enggang', 'Rompi bermotif manik-manik', 'Kain bermotif'], fakta: 'Burung enggang sangat dihormati oleh banyak orang Dayak.' },
      { id: 'adat_bugis', k: 'adat_bugis', n: 'Daeng', judul: 'Suku Bugis', asal: 'Sulawesi Selatan', baju: ['Songkok hitam', 'Jas tutup', 'Sarung sutra kotak-kotak'], fakta: 'Perahu pinisi buatan Sulawesi Selatan terkenal sampai ke luar negeri.' }
    ],
    agama: [
      { id: 'ag_islam_l', k: 'islam', n: 'Rizal', judul: 'Agama Islam', asal: 'Rumah ibadah: masjid', baju: ['Peci', 'Baju koko', 'Sarung'], fakta: 'Kitab sucinya Al-Qur\'an. Umat Islam salat, dan merayakan Idulfitri.' },
      { id: 'ag_islam_p', k: 'islam_p', n: 'Aisyah', judul: 'Agama Islam', asal: 'Rumah ibadah: masjid', baju: ['Hijab', 'Mukena putih untuk salat'], fakta: 'Mukena dipakai saat salat. Setelah salat, mukena dilipat rapi.' },
      { id: 'ag_kristen', k: 'kristen', n: 'Daniel', judul: 'Agama Kristen', asal: 'Rumah ibadah: gereja', baju: ['Baju rapi ke gereja', 'Kalung salib'], fakta: 'Kitab sucinya Alkitab. Umat Kristen merayakan Natal dan Paskah.' },
      { id: 'ag_katolik', k: 'katolik', n: 'Maria', judul: 'Agama Katolik', asal: 'Rumah ibadah: gereja', baju: ['Kerudung putih', 'Kalung rosario'], fakta: 'Kitab sucinya Alkitab. Umat Katolik berdoa dengan rosario.' },
      { id: 'ag_hindu', k: 'hindu', n: 'Made', judul: 'Agama Hindu', asal: 'Rumah ibadah: pura', baju: ['Udeng putih', 'Kamen kotak hitam putih', 'Selendang kuning'], fakta: 'Kitab sucinya Weda. Umat Hindu merayakan Nyepi dan Galungan.' },
      { id: 'ag_buddha', k: 'buddha', n: 'Jaya', judul: 'Agama Buddha', asal: 'Rumah ibadah: vihara', baju: ['Jubah oranye (biksu dan samanera)', 'Kalung tasbih (mala)'], fakta: 'Kitab sucinya Tripitaka. Umat Buddha merayakan Waisak.' },
      { id: 'ag_konghucu', k: 'khonghucu', n: 'Mei', judul: 'Agama Khonghucu', asal: 'Rumah ibadah: klenteng', baju: ['Baju merah bermotif emas', 'Rambut dikuncir dua'], fakta: 'Umat Khonghucu merayakan Tahun Baru Imlek. Warna merah melambangkan kebahagiaan.' }
    ]
  };
})(window.DATA_PUZZLE);
