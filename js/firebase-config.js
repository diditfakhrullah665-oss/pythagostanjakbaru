/* =========================================================
   KONFIGURASI FIREBASE — isi SEKALI oleh guru / pengembang
   ---------------------------------------------------------
   Game memakai Firebase Realtime Database lewat REST (tanpa SDK,
   tanpa build). Yang dibutuhkan hanya alamat database.

   Cara mengisi: lihat PETUNJUK_FIREBASE.md (5 langkah, ±5 menit).

   databaseURL : alamat Realtime Database, contoh
                 'https://pythagoras-kelas8-default-rtdb.asia-southeast1.firebasedatabase.app'
                 Biarkan '' bila belum ada: game tetap bisa dimainkan
                 tanpa fitur online.
   root        : nama folder induk di database (boleh dibiarkan).
   ========================================================= */
window.PP_FIREBASE = {
  apiKey: "AIzaSyAw7X5p-AyQfwbQlsmkyWYY2-1yyIIwRQc",   // kunci web Firebase (memang untuk dipakai di sisi klien); keamanan data diatur oleh database.rules.json
  authDomain: 'aplikasidisapa.firebaseapp.com',
  projectId: 'aplikasidisapa',
  databaseURL: 'https://aplikasidisapa-default-rtdb.asia-southeast1.firebasedatabase.app',
  storageBucket: 'aplikasidisapa.firebasestorage.app',  // untuk unggah video guru dan LKPD (opsional). Cek nama bucket di Console > Storage.
  root: 'pythagoras',
  defaultRoom: 'UMUM'      // server umum bila siswa tidak mengisi kode ruangan
};
