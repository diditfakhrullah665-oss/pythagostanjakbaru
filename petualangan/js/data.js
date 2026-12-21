/* DATA MATERI - Bab 3 "Aku dan Teman-Temanku" (Pendidikan Pancasila SD/MI Kelas II)
   Teks disusun ulang dengan bahasa sendiri dari isi bab. Bagian lagu/puisi/pantun (HOLD) hanya
   menampilkan tema + nomor halaman; tempel teks aslinya di sini (properti 'teks') bila Anda berhak memakainya. */
const FASE={
 pendahuluan:{nama:'Kegiatan Pendahuluan',warna:'#2f8fd8',gelap:'#1f5f94'},
 inti:{nama:'Kegiatan Inti',warna:'#38b24a',gelap:'#25782f'},
 penutup:{nama:'Kegiatan Penutup',warna:'#f08a24',gelap:'#b5611a'}};
const CHARS=[['ujang','Ujang'],['bela','Bela'],['mario','Mario'],['rizal','Rizal'],['marta','Marta'],['chen','Chen'],['made','Made'],['fatia','Fatia']];
const AGAMA=[
 {n:'Islam',tempat:'Masjid',bgn:'bgn_masjid',kitab:'Al-Qur\'an',kt:'kitab_alquran',hr:'Idulfitri dan Iduladha',hi:'hr_ketupat_idulfitri',salam:'Assalamualaikum Warahmatullahi Wabarakatuh'},
 {n:'Kristen',tempat:'Gereja',bgn:'bgn_gereja',kitab:'Alkitab',kt:'kitab_alkitab',hr:'Natal dan Paskah',hi:'hr_pohon_natal',salam:'Shalom'},
 {n:'Katolik',tempat:'Gereja',bgn:'bgn_gereja',kitab:'Alkitab',kt:'kitab_alkitab',hr:'Natal dan Paskah',hi:'hr_pohon_natal',salam:'Salve / Berkah Dalem'},
 {n:'Hindu',tempat:'Pura',bgn:'bgn_pura',kitab:'Weda',kt:'kitab_weda',hr:'Galungan, Kuningan, dan Nyepi',hi:'hr_penjor_galungan',salam:'Om Swastiastu'},
 {n:'Buddha',tempat:'Vihara',bgn:'bgn_vihara',kitab:'Tripitaka',kt:'kitab_tripitaka',hr:'Waisak dan Kathina',hi:'hr_teratai_waisak',salam:'Namo Buddhaya'},
 {n:'Khonghucu',tempat:'Klenteng',bgn:'bgn_klenteng',kitab:'Si Shu Wu Jing',kt:'kitab_sishu_wujing',hr:'Imlek dan Ceng Beng',hi:'hr_lampion_imlek',salam:'Salam Kebajikan'}];
const HOBI=[
 {k:'hobi_sepeda',n:'Bersepeda',s:['Ujang','Mario']},{k:'hobi_bola',n:'Bermain bola',s:['Rizal']},
 {k:'hobi_buku',n:'Membaca buku',s:['Bela']},{k:'hobi_mikrofon',n:'Bernyanyi',s:['Bela']},
 {k:'hobi_kanvas_lukis',n:'Menggambar',s:['Ujang']},{k:'hobi_kelereng',n:'Main kelereng',s:['Ujang']},
 {k:'hobi_ukulele',n:'Main ukulele',s:['Bela']},{k:'hobi_catur',n:'Bermain catur',s:[]},
 {k:'hobi_musik',n:'Bermain musik',s:[]},{e:'🪢',n:'Lompat karet',s:['Marta']},{e:'💃',n:'Menari',s:['teman di sekolah']}];

/* pembuat blok */
const P=x=>({t:'p',x}),L=(...i)=>({t:'list',i}),TIP=x=>({t:'tip',x}),IMGS=(icons,caps)=>({t:'img',icons,caps}),
 Q=(q,opts,a,e)=>({t:'kuis',q,opts,a:[a],e}),QM=(q,opts,a,e)=>({t:'kuis',q,opts,a,e,multi:true}),
 ISI=(q,contoh)=>({t:'isian',q,contoh}),KARTU=items=>({t:'kartu',items}),YT=items=>({t:'yt',items}),
 SK=items=>({t:'setuju',items}),PSG=pairs=>({t:'pasang',pairs}),BAC=(judul,teks,qs)=>({t:'bacaan',judul,teks,qs}),
 HURUF=items=>({t:'huruf',items}),TEBAK=items=>({t:'tebak',items}),TABEL=(kol,n,jenis)=>({t:'tabel',kol,n,jenis}),
 W=t=>({t:t}),HOLD=(judul,hal,tema,link,teks)=>({t:'hold',judul,hal,tema,link,teks:teks||''}),
 PG=(judul,hal,...blok)=>({judul,hal,blok});
const N=(id,nama,fase,bagian,x,y,dialog,pages,head)=>({id,nama,fase,bagian,x,y,dialog,pages,head:!!head});

const NPCS=[
/* ===== PENDAHULUAN ===== */
N('bu_sapa','Bu Sapa','pendahuluan','Gerbang Kegiatan Pendahuluan',15,89,
 ['Halo, {nama}! Aku Bu Sapa, penjaga Kegiatan Pendahuluan.','Di sini kamu berkenalan dengan tujuan belajar. Temui kelima temanku di sekitar sini ya!'],[
 PG('Selamat datang!','77',P('Halo, **{nama}**! Selamat datang di desa **SD Nusantara**.'),P('Di sini kamu akan belajar bersama Ujang, Bela, Mario, Rizal, Marta, dan banyak teman lain.'),IMGS(['hobi_sepeda','hobi_bola','hobi_buku','hobi_musik'],['Bersepeda','Bermain bola','Membaca','Bermusik']),TIP('Pertanyaan dari buku: Hobi apa yang sedang mereka lakukan? Apakah hobimu sama dengan mereka?')),
 PG('Tiga langkah belajar','',P('Perjalananmu punya tiga bagian:'),L('**1. Kegiatan Pendahuluan** (zona biru): mengenal tujuan, kata kunci, dan cek awal.','**2. Kegiatan Inti** (zona hijau): memahami, membaca, bercerita, mengamati, bernyanyi, bermain.','**3. Kegiatan Penutup** (zona oranye): berlatih, berefleksi, dan mencari jawaban.')),
 PG('Cara bermain','',L('Gerakkan karakter dengan **joystick** (HP) atau **panah / WASD** (komputer).','Dekati NPC sampai muncul tombol **F ▸ Bicara**, lalu tekan.','Selesaikan lembaran buku NPC untuk mendapat ⭐ bintang.','Gerbang berikutnya terbuka setelah kamu menyelesaikan cukup banyak kegiatan.'))],true),
N('pak_tuju','Pak Tuju','pendahuluan','Tujuan Pembelajaran',8,85,
 ['Hai {nama}! Aku Pak Tuju. Aku tahu apa yang ingin dicapai di bab ini.','Yuk, buka lembaran tujuan pembelajarannya!'],[
 PG('Tujuan Pembelajaran','78',P('Setelah belajar Bab 3, kamu diharapkan bisa:'),L('mengenal **hobi** yang beraneka ragam,','menerima perbedaan **ciri-ciri fisik** teman-temanmu,','memahami perbedaan **agama dan kepercayaan**,','menghargai **simbol** agama dan kepercayaan yang beragam,'),P('baik teman di **rumah** maupun di **sekolah**.')),
 PG('Siap belajar?','',Q('Apa yang akan kamu pelajari di Bab 3?',['Hobi, ciri fisik, agama, dan simbolnya','Rumus matematika','Cara membuat roti','Nama-nama planet'],0,'Betul! Bab 3 membahas keberagaman di sekitar kita.'))]),
N('kiki_kunci','Kiki Kunci','pendahuluan','Kata Kunci',22,85,
 ['Klik-klik! Aku Kiki Kunci, pemegang kunci kata-kata penting.','Ada lima kata kunci di Bab 3. Mau lihat?'],[
 PG('Lima Kata Kunci','78',P('Ketuk kartu untuk membaliknya.'),KARTU([['Hobi','Kegiatan yang kita sukai dan sering dilakukan saat waktu senggang.'],['Fisik','Badan atau tubuh yang bisa dilihat dan dibedakan.'],['Beragam','Berbeda-beda, bermacam-macam, tidak semuanya sama.'],['Agama dan kepercayaan','Keyakinan kepada Tuhan yang ajarannya dijalankan oleh pemeluknya.'],['Simbol','Tanda atau ciri khas, misalnya kitab suci, tempat ibadah, dan hari raya.']])),
 PG('Uji ingatanmu','',Q('Kegiatan yang disukai dan sering dilakukan saat senggang disebut ...',['Hobi','Hukuman','Ulangan','Piket'],0,'Itu namanya hobi.'))]),
N('bu_profil','Bu Pancasila','pendahuluan','Profil Pelajar Pancasila',8,79,
 ['Selamat datang! Aku Bu Pancasila.','Belajar hari ini membuatmu tumbuh jadi Pelajar Pancasila. Ayo lihat empat profilnya!'],[
 PG('Profil Pelajar Pancasila','78',P('Kegiatan di Bab 3 membantumu menjadi pelajar yang:'),KARTU([['Beriman, bertakwa, berakhlak mulia','Percaya kepada Tuhan Yang Maha Esa dan menghormati ibadah orang lain.'],['Berkebinekaan global','Menghargai perbedaan suku, budaya, dan agama.'],['Mandiri','Bertanggung jawab pada belajar dan hobinya sendiri.'],['Bernalar kritis','Berpikir dulu sebelum bertindak, mencari alasan dan akibat.']]))]),
N('ceka_cek','Ceka Cek','pendahuluan','Cek Awal (Ya / Tidak)',22,79,
 ['Cek, cek! Aku Ceka Cek.','Sebelum mulai, aku ingin tahu kesiapanmu. Jawab tiga pernyataan dengan jujur ya.'],[
 PG('Cek Awal','79',P('Jawablah dengan jujur. Tidak ada jawaban yang salah di sini!'),YT(['Aku mengenal dan menerima perbedaan hobiku dengan orang lain.','Aku mengenal dan menerima perbedaan ciri fisikku dengan orang lain.','Aku mengenal dan menghargai simbol keberagaman agama dan kepercayaan orang lain.'])),
 PG('Catatan','',P('Kalau masih ada yang "Tidak", tenang saja. Setelah bab ini selesai, kamu akan menjawabnya lagi bersama **Bu Refleksi**.'))]),
N('dina_gambar','Dina Gambar','pendahuluan','Pengantar Gambar Hobi',15,75,
 ['Hai! Aku Dina Gambar.','Lihat gambar-gambar hobi ini, yuk! Apakah hobimu ada di sana?'],[
 PG('Hobi apa ini?','77, 79',IMGS(['hobi_bola','hobi_sepeda','hobi_buku','hobi_musik'],['Bermain bola','Bersepeda','Membaca','Bermain musik']),ISI('Hobi apa yang sedang mereka lakukan?','Bermain bola, bersepeda, membaca buku, dan bermain musik.'),ISI('Apakah hobimu sama dengan mereka?','Jawaban bebas. Ada yang sama, ada yang berbeda, dan keduanya tidak apa-apa.'))]),
/* ===== INTI ===== */
N('pak_cerdas','Pak Cerdas','inti','Gerbang Kegiatan Inti',15,63,
 ['Selamat datang di Kegiatan Inti, {nama}! Aku Pak Cerdas.','Di sini ada 14 temanku dengan cara belajar yang berbeda-beda. Pilih sesukamu!'],[
 PG('Kegiatan Inti','79-125',P('Di zona hijau ada **14 teman** yang mengajakmu belajar dengan cara berbeda:'),L('📖 **Memahami** dan **Memperkaya Ilmu**','🗣️ **Bercerita**, **Membaca**, **Menyimak**','🔍 **Mengamati**, **Melakukan**, **Memasangkan**','🎵 **Bernyanyi**, **Berpuisi**, **Berpantun**','🎲 **Bermain**, **Menebak**, **Tahukah Kalian?**'),TIP('Kamu boleh memilih urutannya. Selesaikan **7 kegiatan** untuk membuka gerbang Kegiatan Penutup.'))],true),
N('pak_paham','Pak Paham','inti','Mari, Memahami',5,57,
 ['Aku Pak Paham. Aku membantumu memahami hobi, ciri fisik, agama, dan simbol.','Siap membuka lembaran pemahaman?'],[
 PG('Memahami Hobi','79',L('Hobi adalah kegiatan yang disukai.','Biasanya dilakukan saat waktu senggang.','Bisa dilakukan di dalam rumah atau di luar rumah.','Hobi setiap orang berbeda-beda, tetapi ada juga yang sama.'),IMGS(['hobi_kanvas_lukis','hobi_buku','hobi_sepeda','hobi_ukulele'],['Menggambar','Membaca','Bersepeda','Ukulele'])),
 PG('Hobi di Sekolah','85',L('Anak-anak punya hobi di sekolah.','Ada hobi yang dilakukan di dalam ruangan, ada yang di luar ruangan.','Hobi di sekolah dilakukan saat istirahat atau saat tidak belajar.'),Q('Kapan sebaiknya hobi di sekolah dilakukan?',['Saat istirahat','Saat ulangan','Saat upacara','Saat guru menjelaskan'],0,'Agar tidak mengganggu waktu belajar.')),
 PG('Ciri-ciri Fisik','91, 99',L('**Fisik** adalah badan, tubuh, atau raga.','Fisik dapat dilihat dan dibedakan.','Contoh: bentuk wajah, bentuk dan warna rambut, bentuk dan warna mata, bentuk hidung, bentuk telinga, warna kulit, ukuran dan tinggi tubuh.','Ciri fisik orang berbeda-beda, tetapi ada juga yang sama.'),Q('Manakah yang termasuk ciri fisik?',['Warna rambut','Hobi','Nama sekolah','Hari raya'],0,'Warna rambut dapat dilihat dari tubuh seseorang.')),
 PG('Agama dan Kepercayaan','105, 110',L('Di Indonesia ada **enam agama**: Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu.','Penghayat kepercayaan juga ada dan dilindungi negara.','Setiap orang memeluk agama atau kepercayaan dan menjalankan ajarannya.','Setiap agama mengajarkan kebaikan, jadi kita saling menghormati.'),Q('Berapa jumlah agama yang diakui di Indonesia?',['6','3','4','9'],0,'Enam agama, ditambah kepercayaan yang dilindungi negara.')),
 PG('Simbol Agama','115, 118, 123',L('Simbol adalah ciri suatu agama.','Contohnya kitab suci, tempat ibadah, hari raya, cara ibadah, dan ucapan salam.','Keberagaman simbol agama adalah karunia.'),W('agama'))]),
N('kak_cerita','Kak Cerita','inti','Mari, Bercerita',10,57,
 ['Halo, aku Kak Cerita! Aku suka mendengar cerita teman-teman.','Mau bercerita tentang hobimu, fisikmu, atau agamamu?'],[
 PG('Ayo bercerita','80, 86, 92, 100, 105, 111, 116',P('Ceritakan kepada temanmu, atau tulis di sini:'),ISI('1. Apa hobimu di rumah?',''),ISI('2. Apa hobimu di sekolah?',''),ISI('3. Bagaimana ciri-ciri fisikmu?',''),ISI('4. Apa agama atau kepercayaan keluargamu?',''),ISI('5. Simbol apa dari agamamu yang kamu ketahui?',''),TIP('Tidak ada jawaban salah. Bercerita dengan jujur itu hebat!'))]),
N('bu_baca','Bu Baca','inti','Mari, Membaca',15,57,
 ['Aku Bu Baca. Buku adalah jendela dunia!','Ayo baca kisah Ujang, Bela, Mario, Rizal, dan teman sekelas.'],[
 PG('Hobi Ujang','80',BAC('Hobi Ujang','Ujang duduk di kelas dua sekolah dasar. Di rumah ia suka bersepeda. Ia juga senang bermain kelereng bersama teman-temannya. Ujang merasa senang dengan hobinya.',[['Ujang duduk di kelas berapa?','Kelas dua.'],['Apa saja hobi Ujang?','Bersepeda dan bermain kelereng.'],['Bagaimana perasaan Ujang dengan hobinya?','Senang.']])),
 PG('Hobi Bela','86',BAC('Hobi Bela','Bela juga duduk di kelas dua. Di sekolah hobinya membaca buku dan bernyanyi. Ia melakukannya saat istirahat atau ketika tidak sedang belajar.',[['Bela kelas berapa?','Kelas dua.'],['Apa hobi Bela?','Membaca buku dan bernyanyi.'],['Mengapa Bela melakukan hobi pada jam istirahat?','Agar tidak mengganggu waktu belajar.']])),
 PG('Keluarga Mario','92',BAC('Keluarga Mario','Mario berasal dari Nusa Tenggara Timur. Ayahnya bernama Ferdinan, ibunya Roslinda, dan adik perempuannya Yohana. Ciri fisik mereka berbeda-beda, tetapi mereka saling menghormati dan menghargai, sehingga keluarga mereka bahagia.',[['Mario berasal dari mana?','Nusa Tenggara Timur.'],['Apakah ciri fisik keluarganya sama?','Tidak, ciri fisik mereka berbeda-beda.'],['Bagaimana sikap mereka terhadap perbedaan fisik?','Saling menghormati dan menghargai.']])),
 PG('Keluarga Rizal','105',BAC('Keluarga Rizal','Rizal berasal dari Aceh. Ayahnya bernama Samsul, ibunya Cut Mala, dan kakak perempuannya Fatia. Seluruh keluarga beragama Islam. Tetangga mereka banyak yang berbeda agama, tetapi mereka hidup berdampingan dengan damai.',[['Berasal dari mana keluarga Rizal?','Aceh.'],['Apa agama Rizal dan keluarganya?','Islam.'],['Bagaimana kehidupan dengan tetangganya?','Rukun dan damai.']])),
 PG('Teman Sekelas','111',BAC('Teman sekelas di SD Nusantara','Marta, Mario, Ujang, Bela, dan Rizal teman sekelas di kelas dua SD Nusantara. Marta dan Mario beragama Katolik, Bela beragama Kristen, sedangkan Ujang dan Rizal beragama Islam. Mereka senang belajar dan bermain bersama dengan damai.',[['Siapa saja yang belajar di kelas 2?','Marta, Mario, Ujang, Bela, dan Rizal.'],['Apakah agama mereka sama?','Tidak sama: Katolik, Kristen, dan Islam.'],['Bagaimana mereka ketika di sekolah?','Damai, berdampingan, belajar dan bermain bersama.']]))]),
N('pak_amat','Pak Amat','inti','Mari, Mengamati',20,57,
 ['Aku Pak Amat, si pengamat teliti.','Ayo amati hobi, ciri fisik, dan simbol agama di sekitarmu!'],[
 PG('Hobi di Sekolah','85',P('Amati temanmu di sekolah. Tuliskan hobi mereka dan centang tempatnya.'),TABEL(['Hobi di sekolah','Dalam ruangan','Luar ruangan'],3,['isi','cek','cek'])),
 PG('Ciri Fisik Temanmu','99, 100',P('Amati temanmu secara berpasangan, lalu isi ciri fisiknya.'),W('ciri')),
 PG('Simbol Agama di Sekolah','119',P('Ketuk setiap agama untuk mengingat simbolnya, lalu amati sekolahmu.'),W('agama'),ISI('Simbol agama apa yang kamu lihat di sekolahmu?','Contoh: tempat ibadah (musala/masjid), kitab suci, perayaan hari besar keagamaan.'))]),
N('mas_karya','Mas Karya','inti','Mari, Melakukan / Mengerjakan',25,57,
 ['Aku Mas Karya! Belajar paling seru kalau dikerjakan sendiri.','Kita mengerjakan tugas, menyusun huruf, dan menilai sikap. Ayo!'],[
 PG('Hubungkan Hobi','81',P('Pasangkan gambar dengan nama hobinya. Ketuk kiri, lalu kanan.'),PSG([['img:hobi_sepeda','Bersepeda'],['img:hobi_kanvas_lukis','Menggambar'],['img:hobi_mikrofon','Bernyanyi'],['img:hobi_buku','Membaca buku']])),
 PG('Ciri Fisik Bela','93',P('Lihat Bela (pemain kuncir kuda berkacamata di pilihan karakter), lalu tuliskan ciri-cirinya.'),IMGS(['pc_bela'],['Bela']),ISI('Warna rambut Bela?','Hitam.'),ISI('Bentuk mata Bela?','Bulat (memakai kacamata).'),ISI('Warna kulit Bela?','Putih.'),ISI('Bentuk telinga Bela?','Kecil.')),
 PG('Agama Keluargaku','106, 110',P('Tuliskan agama atau kepercayaan anggota keluarga dan tetangga terdekatmu.'),TABEL(['Nama keluarga / tetangga','Agama atau kepercayaan'],3,['isi','isi'])),
 PG('Susun Huruf','107',P('Susun huruf acak menjadi nama agama yang tepat.'),HURUF([['STIKNER','KRISTEN'],['TALKKOI','KATOLIK'],['SAMLI','ISLAM'],['DNHUI','HINDU'],['ADUHDB','BUDDHA'],['UHKCNGOUH','KHONGHUCU']])),
 PG('Setuju atau Tidak?','111, 112',SK([['Berteman dengan semua teman',true],['Menghina teman yang berbeda agama dan kepercayaan',false],['Bermain hanya dengan teman yang sama agama dan kepercayaan',false],['Menghormati teman yang berbeda agama dan kepercayaan',true],['Membeda-bedakan teman yang berbeda agama dan kepercayaan',false]]))]),
N('pasti_pasang','Pasti Pasang','inti','Mari, Memasangkan',6,51,
 ['Pasti Pasang di sini! Aku suka mencocokkan sesuatu.','Pasangkan gambar dengan namanya. Ketuk kiri, lalu kanan.'],[
 PG('Hobi','87',PSG([['img:hobi_buku','Membaca buku'],['img:hobi_kanvas_lukis','Menggambar'],['img:hobi_mikrofon','Bernyanyi'],['img:hobi_bola','Bermain bola']])),
 PG('Ciri Fisik','95, 102',PSG([['Rambut melingkar-lingkar kecil','Keriting'],['Hidung yang menjulang','Mancung'],['Badan lebih jangkung dari teman','Tinggi'],['Kepala yang membulat','Bulat']])),
 PG('Tempat Ibadah','120',PSG([['img:bgn_masjid','Islam'],['img:bgn_gereja','Kristen dan Katolik'],['img:bgn_pura','Hindu'],['img:bgn_vihara','Buddha'],['img:bgn_klenteng','Khonghucu']])),
 PG('Kitab Suci','115',PSG([['img:kitab_alquran','Islam'],['img:kitab_alkitab','Kristen dan Katolik'],['img:kitab_weda','Hindu'],['img:kitab_tripitaka','Buddha'],['img:kitab_sishu_wujing','Khonghucu']]))]),
N('kak_nada','Kak Nada','inti','Mari, Bernyanyi',12,51,
 ['La la la! Aku Kak Nada.','Mari bernyanyi lagu "Berbeda itu Indah" bersama-sama!'],[
 PG('Berbeda itu Indah','88',HOLD('Berbeda itu Indah','88','Lagu tentang anak-anak Indonesia yang berbeda-beda tetapi saling menghormati (Bhinneka Tunggal Ika). Ciptaan Resha Hadi Sucipto.','https://buku.kemdikbud.go.id/s/AUBII'),P('Nyanyikan lagunya sendiri dulu, lalu bersama teman-teman.'),ISI('Apa yang harus kita lakukan sesuai pesan lagu?','Saling menghormati perbedaan antarsesama, sesuai semboyan Bhinneka Tunggal Ika.'),Q('Semboyan bangsa Indonesia yang disebut dalam lagu adalah ...',['Bhinneka Tunggal Ika','Tut Wuri Handayani','Merdeka atau Mati','Berani Jujur Hebat'],0,'Berbeda-beda tetapi tetap satu.'))]),
N('mbak_puisi','Mbak Puisi','inti','Mari, Berpuisi',18,51,
 ['Aku Mbak Puisi. Kata-kata bisa indah, lo.','Mari membaca puisi tentang rasa syukur pada tubuh kita.'],[
 PG('Aku Bersyukur','94',HOLD('Aku Bersyukur','94','Puisi tentang rasa syukur atas tubuh dan kasih sayang yang kita terima, serta tekad menjaga tubuh agar sehat dan kuat. Ciptaan Resha Hadi Sucipto.',''),ISI('Apa yang kamu syukuri dari tubuhmu?','Contoh: bisa berjalan, melihat, mendengar, dan bermain bersama teman.'),Q('Apa pesan utama puisi tersebut?',['Bersyukur dan menjaga tubuh','Bersaing dengan teman','Malas belajar','Takut pada perbedaan'],0,'Tubuh adalah anugerah yang perlu disyukuri dan dijaga.'))]),
N('pak_pantun','Pak Pantun','inti','Mari, Berpantun',24,51,
 ['Cakep, cakep! Aku Pak Pantun.','Ayo kenali pantun, lalu buat pantunmu sendiri!'],[
 PG('Apa itu pantun?','',L('Pantun terdiri dari **4 baris**.','Dua baris pertama disebut **sampiran**.','Dua baris terakhir disebut **isi**.','Bersajak a-b-a-b.'),Q('Baris ketiga dan keempat pantun disebut ...',['Isi','Sampiran','Judul','Penutup'],0,'Sampiran di awal, isi di akhir.')),
 PG('Pantun di buku','101, 106',HOLD('Pantun karya Resha Hadi Sucipto','101, 106','Pantun-pantun tentang menyadari perbedaan fisik, bersyukur kepada Sang Pencipta, serta menghargai agama dan kepercayaan teman.','')),
 PG('Buat pantunmu','',P('Contoh pantun buatan sendiri:'),TIP('Kupu-kupu terbang tinggi / Hinggap sebentar di bunga mawar / Teman berbeda tak perlu dibenci / Kita bersama tetap bersinar'),ISI('Tulis pantunmu tentang teman atau perbedaan:',''))]),
N('kak_main','Kak Main','inti','Mari, Bermain',7,45,
 ['Halo! Aku Kak Main. Waktunya bermain!','Mari mainkan "Ini Hobiku, Mana Hobimu?" bersama teman-teman.'],[
 PG('Ini Hobiku, Mana Hobimu?','82',P('Pilih hobi-hobimu, lalu lihat siapa yang punya hobi sama.'),W('hobi'))]),
N('dik_simak','Dik Simak','inti','Mari, Menyimak',12,45,
 ['Ssst... aku Dik Simak. Dengarkan baik-baik ya.','Ada cerita atlet dan pertunjukan Barongsai untuk disimak.'],[
 PG('Atlet Berprestasi','112',P('Simak video atau cerita dari gurumu tentang atlet bulu tangkis **Hendra Setiawan** dan **Moh. Ahsan**.'),ISI('Apa yang bisa kamu teladani dari mereka?','Semangat berlatih, kerja sama, dan prestasi walaupun berbeda latar belakang.'),TIP('Hobi dan latihan yang tekun dapat menjadi prestasi sampai tingkat dunia.')),
 PG('Barongsai di Manado','123, 124',BAC('Chen di Manado','Chen berada di jalan Kota Manado bersama warga dari berbagai agama. Mereka menyaksikan pertunjukan Barongsai, bagian akhir dari perayaan Cap Go Meh, yaitu penutup tahun baru Imlek.',[['Pertunjukan apa yang ada dalam bacaan?','Barongsai.']]),Q('Imlek adalah bagian dari simbol agama ...',['Khonghucu','Islam','Hindu','Kristen'],0,'Imlek adalah hari raya agama Khonghucu.'))]),
N('tebak_teki','Tebak Teki','inti','Mari, Menebak',18,45,
 ['Tebak, tebak! Aku Tebak Teki.','Aku punya teka-teki seputar hari raya, kitab suci, dan tempat ibadah. Berani?'],[
 PG('Tebak-tebakan','124',TEBAK([['Hari suci agama Hindu setiap tahun baru Saka','Nyepi',['nyepi']],['Hari yang dikenal dengan Lebaran','Idulfitri',['idulfitri','idul fitri']],['Kitab suci yang berisi ajaran Hindu','Weda',['weda','veda']],['Bangunan untuk melaksanakan misa','Gereja',['gereja']],['Klenteng adalah bangunan agama apa?','Khonghucu',['khonghucu','konghucu']]]))]),
N('prof_kaya','Prof Kaya','inti','Mari, Memperkaya Ilmu',24,45,
 ['Aku Prof Kaya, kaya ilmu pengetahuan!','Mau menambah ilmu tentang hobi, fisik, dan keberagaman agama?'],[
 PG('Hobi yang Baik','83, 90',L('Hobi harus **aman dari bahaya**.','Hobi dilakukan sesuai **waktu dan tempat**.','Contoh: membaca di tempat terang, bersepeda siang hari di luar rumah, menari di tempat yang luas.','Hobi dapat meningkatkan kecerdasan, menambah keterampilan, bahkan menjadi **prestasi**.'),ISI('Mengapa bernyanyi di rumah tidak boleh terlalu malam?','Karena mengganggu waktu istirahat keluarga dan tetangga.'),ISI('Bagaimana caramu bermain jika sekolah tidak punya halaman luas?','Memilih permainan yang tidak butuh tempat luas atau bermain bergantian.')),
 PG('Ciri Fisik dan Asal-usul','97',L('Ciri fisik dipengaruhi oleh **asal suku**, misalnya Sunda, Aceh, Minahasa, Ternate, dan Sumba.','Ciri fisik juga berasal dari **keturunan**, misalnya Arab, Tionghoa, dan India.','Perbedaan ciri fisik pasti ada, baik di keluarga maupun tetangga.','Perbedaan warna kulit adalah kekayaan.'),Q('Ciri fisik dipengaruhi oleh ...',['asal suku dan keturunan','jumlah buku','warna baju','jam belajar'],0)),
 PG('Sekolah yang Ramah','103, 122',L('Sekolah adalah tempat belajar dan bermain bersama yang **ramah, aman, dan nyaman**.','Di sekolah hak anak dilindungi dan proses pendidikannya dijaga.','Tetap bersama walau berbeda: saling menghormati, menghargai, dan mengasihi.')),
 PG('Menghormati Agama Lain','109, 113',L('Pemeluk agama menjalankan ajarannya.','**Tidak boleh memaksakan** agama atau kepercayaan kepada orang lain.','Hormati dan hargai pemeluk yang lain; tebarkan kasih sayang dan cinta damai.','Bicara dengan sopan dan berperilaku baik.','Perbedaan adalah anugerah dan kekuatan.')),
 PG('Salam dan Hari Raya','117, 126',P('Ketuk setiap agama untuk melihat salam dan hari rayanya.'),W('agama'))]),
N('kak_tahu','Kak Tahu','inti','Tahukah Kalian?',12,43,
 ['Tahukah kamu? Aku Kak Tahu!','Aku punya cerita menarik tentang persatuan bangsa Indonesia.'],[
 PG('Tahukah kalian?','98',P('Dahulu rakyat Indonesia berjuang melawan penjajah. Mereka memiliki **ciri fisik dan asal keturunan yang berbeda**, tetapi **bersatu** hingga kemerdekaan diraih.'),ISI('Kamu termasuk suku apa? Keturunan dari mana?','Jawab sesuai keluargamu.')),
 PG('Berapa agama?','104, 105',Q('Ada berapa agama yang diakui di Indonesia?',['6','4','5','8'],0,'Enam: Islam, Kristen, Katolik, Hindu, Buddha, Khonghucu. Kepercayaan juga dilindungi negara.'))]),
/* ===== PENUTUP ===== */
N('bu_tuntas','Bu Tuntas','penutup','Gerbang Kegiatan Penutup',15,23,
 ['Hebat, {nama}! Kamu sudah sampai Kegiatan Penutup. Aku Bu Tuntas.','Di sini kamu berlatih, berefleksi, dan mencari jawaban. Setelah itu raih pialamu!'],[
 PG('Ringkasan Bab 3','',L('Hobi setiap orang berbeda: lakukan dengan aman, sesuai waktu dan tempat.','Ciri fisik berbeda adalah kekayaan: jangan mengejek.','Agama dan kepercayaan berbeda: saling menghormati dan tidak memaksa.','Simbol agama (kitab suci, tempat ibadah, hari raya) patut dihargai.'),W('progres')),
 PG('Langkah berikutnya','',P('Temui **Kak Latih**, **Bu Refleksi**, dan **Pak Jawab**. Lalu ambil piala di ujung zona!'))],true),
N('kak_latih','Kak Latih','penutup','Mari, Berlatih',8,17,
 ['Aku Kak Latih. Latihan membuat pintar!','Jawablah soal tentang hobi, fisik, agama, dan simbol.'],[
 PG('Latihan Hobi','82, 83, 88, 89',Q('Kegiatan yang disukai dan sering dilakukan disebut ...',['Hobi','Main','Kerja','Belajar'],0),QM('Hobi disebut juga ...',['Kesukaan','Kegirangan','Kelakuan','Kegemaran','Kesenangan'],[0,3,4],'Hobi = kesukaan, kegemaran, kesenangan.'),QM('Contoh hobi yang dilakukan di sekolah:',['Memasak','Membaca','Menari','Bernyanyi','Berkebun','Merawat hewan'],[1,2,3]),Q('Hobi di sekolah dilakukan pada waktu ...',['Istirahat','Belajar','Upacara','Piket kelas'],0),ISI('Jika Rizal memaksa teman-temannya bermain bola, apa yang akan terjadi?','Teman-temannya tidak nyaman dan bisa bertengkar. Sebaiknya Rizal mengajak dengan baik dan menghargai hobi teman.')),
 PG('Latihan Ciri Fisik','96, 97, 102, 103',QM('Contoh ciri fisik warna kulit:',['Putih','Biru','Cokelat','Kuning langsat','Hijau tua','Gelap kehitaman'],[0,2,3,5]),Q('Mancung, pesek, lurus, besar, dan bengkok adalah ciri fisik ...',['Bentuk hidung','Warna kulit','Bentuk rambut','Ukuran tubuh'],0),QM('Contoh bentuk rambut:',['Ikal','Lurus','Bengkok','Keriting','Bergelombang','Bercabang'],[0,1,3,4]),ISI('Teman-teman Bela tidak suka warna kulit mereka karena tidak putih. Sikap apa yang seharusnya dilakukan?','Bersyukur dan menerima diri sendiri. Perbedaan warna kulit adalah kekayaan.'),ISI('Jika lima siswa bertubuh besar mengejek siswa bertubuh kecil, apa yang akan terjadi?','Siswa kecil merasa sedih dan takut, sekolah menjadi tidak ramah. Mengejek adalah perbuatan tidak baik.')),
 PG('Latihan Agama','108, 112, 113',Q('Setiap orang di Indonesia harus ... agama atau kepercayaan.',['Memeluk','Melihat','Menghindari','Mengambil'],0),QM('Agama yang diakui di Indonesia:',['Islam','Sikhisme','Katolik','Hindu','Kristen','Buddha','Shinto','Khonghucu'],[0,2,3,4,5,7]),Q('Menjalankan ajaran agama sesuai Pancasila sila ke ...',['Sila ke-1: Ketuhanan Yang Maha Esa','Sila ke-2: Kemanusiaan yang adil dan beradab','Sila ke-3: Persatuan Indonesia','Sila ke-5: Keadilan sosial'],0),Q('Kita harus memeluk dan menjalankan ajaran ... agama.',['Satu','Dua','Tiga','Enam'],0),QM('Sikap penting dalam perbedaan agama:',['Menghormati','Menghargai','Mengasihi','Mendekati','Menjalani','Mempelajari'],[0,1,2])),
 PG('Latihan Simbol','116, 121, 124, 125',QM('Simbol agama antara lain:',['Kitab suci','Tempat ibadah','Hari raya','Makanan khas','Pakaian','Kebiasaan'],[0,1,2]),Q('Klenteng adalah tempat ibadah agama ...',['Khonghucu','Islam','Hindu','Katolik'],0),Q('Alkitab adalah kitab suci umat ...',['Kristen dan Katolik','Islam','Hindu','Buddha'],0),Q('Iduladha adalah hari raya umat ...',['Islam','Kristen','Hindu','Buddha'],0),QM('Sikap menjaga simbol agama lain:',['Menghormati','Mengacuhkan','Membiarkan','Menghargai','Mengasihi','Membiasakan'],[0,3,4]),Q('Anak-anak berbagai agama bergandengan tangan menunjukkan ... antarumat beragama.',['Kerukunan','Pertengkaran','Persaingan','Kesedihan'],0)),
 PG('Nalar Kritis','89, 108, 113, 117, 125',ISI('Ujang diajak bersepeda oleh teman yang berbeda agama. Apa yang harus Ujang lakukan?','Boleh bermain bersama sambil menjaga keamanan, perdamaian, dan persatuan.'),ISI('Mario selalu menyendiri. Apa yang harus dilakukan teman-temannya?','Mengajak Mario bermain dan belajar bersama dengan ramah.'),ISI('Apa yang terjadi jika tetangga terdekat malas membantu?','Orang yang butuh bantuan akan kesulitan dan sedih. Tolong-menolong itu penting.'),ISI('Keluarga Bela merayakan Natal, sementara keluarga lain bermain petasan. Baikkah sikap mereka?','Tidak baik, karena mengganggu perayaan. Kita harus menghargai hari raya orang lain.'))]),
N('bu_refleksi','Bu Refleksi','penutup','Mari, Berefleksi',15,17,
 ['Aku Bu Refleksi. Mari bercermin pada perasaanmu.','Ceritakan bagaimana perasaanmu setelah belajar hari ini.'],[
 PG('Perasaanmu','84, 90, 98',P('Pilih wajah yang mewakili perasaanmu setelah belajar:'),W('emoji'),ISI('Hal baru apa yang paling kamu ingat?',''),ISI('Apa yang akan kamu lakukan agar bisa menghargai teman yang berbeda?','')),
 PG('Cek Akhir','79',P('Jawab lagi pernyataan di awal tadi:'),YT(['Aku mengenal dan menerima perbedaan hobiku dengan orang lain.','Aku mengenal dan menerima perbedaan ciri fisikku dengan orang lain.','Aku mengenal dan menghargai simbol keberagaman agama dan kepercayaan orang lain.']))]),
N('pak_jawab','Pak Jawab','penutup','Mari, Mencari Jawaban',22,17,
 ['Aku Pak Jawab, ahli mencari petunjuk.','Bingung dengan soal bernalar? Aku beri kuncinya!'],[
 PG('Cara mencari jawaban','',L('Baca soal dengan teliti.','Cari **petunjuk** di gambar dan bacaan.','Ingat nilai Pancasila dan aturan: perbuatan yang sesuai aturan itu **baik**.','Bayangkan **perasaan** orang di dalam cerita.')),
 PG('Petunjuk: Hobi dan Fisik','84, 91, 98, 104',L('Soal hobi: perkirakan kejadian yang akan terjadi, baik atau tidak baik.','Soal perbuatan: sesuai nilai Pancasila = sikap baik.','Soal warna kulit: kedudukan manusia sama; perbedaan adalah kekayaan.','Soal mengejek: rasakan perasaan siswa bertubuh kecil.')),
 PG('Petunjuk: Agama dan Simbol','109, 114, 118, 122, 126',L('Kamu boleh bermain dengan siapa pun, asal menjaga keamanan, perdamaian, persatuan, dan kesatuan.','Teman yang menyendiri: pahami perasaannya dan ajak bergabung.','Orang yang butuh bantuan merasa sedih: tolonglah.','Perbuatan baik membawa akibat baik.'),Q('Perbuatan yang sesuai aturan dan nilai Pancasila adalah perbuatan ...',['Baik','Tidak baik','Terserah','Menyakiti'],0,'Betul!'))])
];
