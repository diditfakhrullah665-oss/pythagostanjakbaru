INTEGRASI PETA 3D ZAPIN

Peta Petualangan kini menggunakan `assets/3d/Peta_ZAPIN.glb`, hasil export Blender.

Berkas terkait:
- `assets/3d/Peta_ZAPIN.glb` — dunia 3D, karakter Bocil, NPC/hewan, bangunan, dan interior.
- `js/peta3d.js` — viewer Three.js, WASD/tombol panah, kamera follow, hotspot pos, serta teleport masuk/keluar lima interior.
- `js/app.js` — layar `PP.screens.peta` menggunakan viewer baru; tombol Pos tetap memakai alur misi aplikasi yang sudah ada.
- `index.html` — import map Three.js dan pemuatan script viewer.

Kontrol:
- W/A/S/D atau tombol panah: gerakkan karakter.
- Dekati Pos lalu tekan Enter: buka alur misi Pos yang lama.
- Dekati pintu rumah lalu tekan Enter: masuk interior; dekati portal keluar untuk kembali.
- Di layar kecil tersedia tombol arah.

Catatan teknis:
- Three.js 0.160.0 dimuat dari unpkg CDN, jadi perlu koneksi internet.
- GLB sekitar 51 MB. GitHub mengizinkan file individual di bawah 100 MB, tetapi ukuran unduhnya cukup besar dan dapat membuat pemuatan awal lambat.
- Model `.blend` tidak dijalankan langsung di browser; web memakai GLB.
