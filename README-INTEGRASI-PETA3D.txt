INTEGRASI PETA 3D ZAPIN

Layar Jelajah Dunia (tampilan pixel-art 2D yang sebelumnya terlihat pada screenshot) kini memakai `assets/3d/Peta_ZAPIN.glb`, hasil export Blender. Layar Peta Petualangan juga memakai viewer 3D yang sama.

Berkas terkait:
- `assets/3d/Peta_ZAPIN.glb` — dunia 3D, karakter Bocil, NPC/hewan, bangunan, dan interior.
- `js/peta3d.js` — viewer Three.js, WASD/tombol panah, kamera follow, hotspot pos, serta teleport masuk/keluar lima interior.
- `js/jelajah_blender.js` — mengganti layar `PP.screens.jelajah` (dunia pixel-art pada screenshot) dengan viewer Blender.
- `js/app.js` — layar `PP.screens.peta` juga menggunakan viewer; tombol Pos tetap memakai alur misi yang sudah ada.
- `index.html` — import map Three.js dan pemuatan script viewer Jelajah.

Kontrol:
- A/panah kiri bergerak ke kiri; D/panah kanan bergerak ke kanan. W/S atau panah atas/bawah untuk maju/mundur.
- Jalan dibuat lebih pelan. Tahan Shift atau tekan-tahan tombol LARI di layar untuk berlari.
- Saat diam, Bocil membaca buku, sesekali menoleh dan menguap; saat bergerak animasinya berganti ke Walk/Run.
- Animasi NPC/hewan diberi fase berbeda agar gerak dan makannya tidak serentak.
- Tabrakan menghentikan pemain pada batas bukit, bangunan, tiang/papan, meja/aksesoris, serta NPC/hewan.
- Dekati Pos lalu tekan Enter: buka alur misi Pos yang lama.
- Dekati pintu rumah lalu tekan Enter: masuk interior; dekati portal keluar untuk kembali.
- Di layar kecil tersedia tombol arah.

Catatan teknis:
- Three.js 0.160.0 dimuat dari unpkg CDN, jadi perlu koneksi internet.
- GLB sekitar 51 MB. GitHub mengizinkan file individual di bawah 100 MB, tetapi ukuran unduhnya cukup besar dan dapat membuat pemuatan awal lambat.
- Model `.blend` tidak dijalankan langsung di browser; web memakai GLB.
