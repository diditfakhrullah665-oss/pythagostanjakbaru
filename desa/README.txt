DESA TEMAN-TEMANKU  (game belajar Pendidikan Pancasila Kelas 2, Bab 3)
=====================================================================
CARA MAIN
1. Ekstrak zip ini. Buka file index.html dengan Chrome/Edge/Firefox (HP atau laptop).
   Tidak perlu internet atau server. (Font Baloo 2 dipakai jika ada internet.)
2. Tulis nama, pilih tokoh, tekan "Mulai Petualangan".
3. Jalan: panah / WASD, klik tanah, atau tombol bulat di layar HP.
4. Dekati teman bertanda "!" lalu tekan F (HP: tombol Bicara).
5. Tiap teman: dialog + ilustrasi buku -> 3-4 soal -> koin + lembaran buku terbuka.
6. Tombol buku (atau tekan B) membuka Buku Saku: halaman asli buku + ringkasan.
7. Setelah 10 misi: Lencana Bhinneka Tunggal Ika + Mari Berefleksi.

ISI FOLDER
index.html           game (satu file, bisa dibuka langsung)
data/materi.js       SEMUA materi: dialog, soal, jawaban, halaman buku. Ubah di sini.
assets/npc/          gambar tokoh dari buku (transparan)
assets/ilustrasi/    gambar adegan dari buku
assets/halaman/      lembaran buku hal. 77-126 (hal-77 = sampul bab)
assets/emoji/        6 wajah perasaan untuk refleksi
assets/cover.png     sampul bab
CREDITS.txt          sumber dan lisensi

CARA UBAH MATERI (data/materi.js)
- npcs[]: urutan = urutan misi. Tiap teman punya x,y (posisi di peta 2000x1400).
- dialog[]: {t:"teks", img:"gambar opsional"}.  {nama} diganti nama pemain.
- kuis[]: {q, opsi:[...], benar:nomorBenar(mulai 0), petunjuk, jelas}.
- halaman: nomor halaman buku yang terbuka.
- Teman baru: salin satu blok npc. Pakai "gambar" (file png) atau "sprite" (tokoh gambar kode).
Simpan progres otomatis di browser (tombol Lanjutkan).

Untuk dipakai di sekolah: unggah seluruh folder ke hosting statis (GitHub Pages,
Netlify, Google Drive web) atau bagikan zip ke siswa.
