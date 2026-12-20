PETUALANGAN AKU & TEMAN-TEMANKU  (Pendidikan Pancasila Kelas II - Bab 3)
Game pixel art top-down: karakter utama berjalan, bertemu NPC, berdialog, lalu dibuka lembaran buku interaktif milik NPC tersebut.

CARA MENJALANKAN
  Buka index.html di Chrome/Edge/Safari (cukup klik dua kali, tidak perlu server). Bisa juga diunggah ke hosting statis.
  Versi 1 file: Petualangan_Bab3_SATU_FILE.html (semua aset sudah tertanam).

KONTROL
  HP: joystick kiri bawah + tombol F/Bicara kanan bawah.  Komputer: panah/WASD, F/Enter/Spasi untuk bicara, Esc untuk menu.

ISI
  3 zona (Pendahuluan biru -> Inti hijau -> Penutup oranye), 25 NPC, 25 lembaran buku (total 63 halaman),
  gerbang terkunci, panah petunjuk, bintang, sertifikat, menu misi, mode bebas untuk guru, simpan otomatis (localStorage).

MENGUBAH MATERI
  js/data.js  -> NPCS: posisi (x,y tile), dialog, halaman, blok (kuis, pasang, kartu, isian, tabel, dll).
  Bagian lagu/puisi/pantun (HOLD) hanya menampilkan tema + nomor halaman. Isi properti 'teks' bila Anda berhak memakai teks aslinya.
  assets/  -> semua sprite PNG transparan (npc_*, pc_* 4 arah, gate_*, tiles, ikon, dll).

NPC & GERBANG
  Gerbang Inti terbuka setelah 5 NPC Pendahuluan selesai; gerbang Penutup setelah 7 kegiatan Inti. Menu > Pengaturan > Mode Bebas membuka semua.
