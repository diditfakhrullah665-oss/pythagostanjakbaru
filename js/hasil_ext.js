/* =========================================================
   PPHasil — penghubung nilai fitur baru ke Rekap Nilai (Rekap dan Upload, Kegiatan Penutup).
   Sumber: Kartu Jawab Gambar, Tebak Siapa Aku, Asesmen Sumatif, Monopoli Sahabat (lewat Desa),
   Puzzle dan Latihan Eksplorasi Sahabat, kegiatan Desa. Semua disimpan di S.data.ext dan
   otomatis ikut terkirim ke rapor siswa (PPRapor.push) sehingga muncul di tabel Rekap, Excel, Word, PDF.
   ========================================================= */
(function () {
  'use strict';
  const S = () => window.PPStore;
  const H = {};
  const QK = 'pp_hasil_q';
  const nil = v => Math.max(0, Math.min(100, Math.round(+v || 0)));
  const ext = () => { const d = S().data; return d.ext = d.ext || {}; };
  const bump = (o, nilai, extra) => { o = o || { best: -1, n: 0, last: -1 }; o.n = (o.n | 0) + 1; o.last = nilai; if (nilai > o.best) o.best = nilai; o.ts = Date.now(); return Object.assign(o, extra || {}); };

  /* jenis: kj | tb | asm | ms  */
  H.catat = function (jenis, d) {
    try {
      if (!S() || !d) return false;
      const e = ext();
      if (jenis === 'kj') e.kj = bump(e.kj, nil(d.nilai));
      else if (jenis === 'tb') e.tb = bump(e.tb, nil(d.nilai));
      else if (jenis === 'ms') { if (!(+d.soal > 0)) return false; e.ms = bump(e.ms, nil(d.nilai)); }
      else if (jenis === 'asm') {
        const p = ['pg', 'cr', 'ur', 'acak'].indexOf(d.paket) >= 0 ? d.paket : null; if (!p) return false;
        e.asm = e.asm || {};
        const o = e.asm[p] = bump(e.asm[p], nil(d.nilai));
        o.w = d.menungguGuru ? 1 : 0;             /* 1 = ada uraian yang belum dinilai guru */
      } else return false;
      S().save();
      return true;
    } catch (x) { return false; }
  };
  /* kegiatan Desa yang sudah selesai */
  H.desa = function (selesai, total) { try { const e = ext(); e.ds = { n: Math.max(0, selesai | 0), t: Math.max(0, total | 0) }; S().save(); } catch (x) { } };

  /* serap antrean yang ditulis game saat aplikasi induk belum siap */
  function serap() {
    try {
      if (!S()) return;
      const q = JSON.parse(localStorage.getItem(QK) || '[]'); if (!q.length) return;
      localStorage.removeItem(QK); q.forEach(x => H.catat(x.j, x.d));
    } catch (x) { }
  }
  window.PPHasil = H;
  setTimeout(serap, 1500); setInterval(serap, 6000);

  /* kemajuan Desa (dikirim game Desa ke aplikasi) */
  addEventListener('message', e => {
    try {
      const m = e.data; if (!m || m.src !== 'dunia' || m.type !== 'progress') return;
      if (location.origin !== 'null' && e.origin !== location.origin) return;
      H.desa(m.selesai, m.total);
    } catch (x) { }
  });

  /* ---------- kolom Rekap ---------- */
  const R = window.PPRapor; if (!R) return;
  const PUZ = ['hobi1', 'hobi2', 'agm1', 'agm2', 'agm3'];
  const KEYS = ['kj', 'kjn', 'tb', 'tbn', 'ap', 'ac', 'au', 'ar', 'aw', 'ms', 'msn', 'pz', 'sb', 'lt', 'ds'];
  const m0 = R.mine;
  R.mine = function () {
    const o = m0.apply(this, arguments);
    try {
      const d = S().data, e = d.ext || {}, a = e.asm || {}, b = x => (x && x.best >= 0 ? x.best : -1);
      o.kj = b(e.kj); o.kjn = e.kj ? e.kj.n | 0 : 0; o.tb = b(e.tb); o.tbn = e.tb ? e.tb.n | 0 : 0;
      o.ap = b(a.pg); o.ac = b(a.cr); o.au = b(a.ur); o.ar = b(a.acak);
      o.aw = ['pg', 'cr', 'ur', 'acak'].filter(k => a[k] && a[k].w).length;
      o.ms = b(e.ms); o.msn = e.ms ? e.ms.n | 0 : 0;
      o.pz = PUZ.filter(k => d['pz_' + k]).length; o.sb = d.pz_sikap ? 1 : 0;   /* dulu o.sk: menimpa kolom sk (sekolah) sehingga server menolak rapor (401) */
      o.lt = Object.keys(d.latihan || {}).filter(k => d.latihan[k]).length;
      o.ds = e.ds ? Math.min(e.ds.n | 0, 999) : 0;
    } catch (x) { }
    return o;
  };
  /* kolom "Jalur Belajar" lama (Pythagoras) diganti Peta Petualangan (kolom "Pos misi") */
  const ji = R.HEAD.findIndex(h => h[0] === 'jb'); if (ji >= 0) R.HEAD.splice(ji, 1);
  const NEW = [
    ['kj', 'Kartu Jawab Gambar (terbaik)'], ['kjn', 'Kartu Jawab (kali main)'], ['tb', 'Tebak Siapa Aku (terbaik)'], ['tbn', 'Tebak Siapa Aku (kali main)'],
    ['ap', 'Asesmen Pilihan Ganda'], ['ac', 'Asesmen Cerita'], ['au', 'Asesmen Uraian'], ['ar', 'Asesmen 15 Soal Acak'], ['aw', 'Asesmen menunggu dinilai guru'],
    ['ms', 'Monopoli Sahabat (% benar)'], ['msn', 'Monopoli (kali main)'],
    ['pz', 'Puzzle Eksplorasi (dari 5)'], ['sb', 'Game Sikap Baik'], ['lt', 'Latihan Eksplorasi (dari 15)'], ['ds', 'Kegiatan Desa selesai']
  ];
  const fi = R.HEAD.findIndex(h => h[0] === 'fn');
  R.HEAD.splice(fi < 0 ? R.HEAD.length : fi, 0, ...NEW.filter(n => !R.HEAD.some(h => h[0] === n[0])));
  const c0 = R.cell;
  R.cell = function (r, k) {
    if (KEYS.indexOf(k) < 0) return c0.apply(this, arguments);
    const v = r[k];
    if (v == null || v < 0) return '';
    if (k === 'sb') return v ? 'Selesai' : 'Belum';
    if (k === 'aw') return v ? v + ' paket' : '';
    return v;
  };
})();
