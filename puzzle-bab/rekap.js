/*! PPRekap - rekap nilai otomatis per pengguna untuk Puzzle Bab.
 * Mencatat: nama pengguna, tiap jawaban benar, TIAP kesalahan (walau akhirnya benar), waktu, bintang, ketepatan.
 * Simpan lokal (localStorage) + kirim ke server (Google Apps Script) bila opsi kirimKe diisi.
 */
(function (root) {
  'use strict';
  const C = { kunci: 'pz_rekap_v1', kunciAntri: 'pz_antrian_v1', kunciUser: 'pz_pengguna_v1', kirimKe: '', saatCatat: null, nama: {} };
  let user = null, sesi = null, timer = 0;
  const ls = {
    g(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    s(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  const db = () => ls.g(C.kunci, { users: {}, sesi: [] });
  const simpanDb = d => ls.s(C.kunci, d);
  const uid = s => String(s || '').trim().toLowerCase().replace(/[^a-z0-9_.@-]+/g, '-').replace(/^-+|-+$/g, '') || 'tamu';
  function config(o) { Object.assign(C, o || {}); }
  function setPengguna(u) {
    if (!u) return null;
    if (typeof u === 'string') u = { nama: u };
    user = { id: String(u.id || uid(u.nama)), nama: String(u.nama || u.id || 'Tamu'), kelas: String(u.kelas || '') };
    ls.s(C.kunciUser, user); return user;
  }
  function pengguna() { return user || (user = ls.g(C.kunciUser, null)); }
  function userRec(d) {
    const u = pengguna(); if (!u) return null;
    const r = d.users[u.id] || (d.users[u.id] = { id: u.id, nama: u.nama, kelas: u.kelas, fitur: {}, dibuat: Date.now() });
    r.nama = u.nama; r.kelas = u.kelas; return r;
  }
  function fiturRec(r, p) { return r.fitur[p] || (r.fitur[p] = { main: 0, selesai: 0, benar: 0, salah: 0, ronde: 0, bintang: 0, skorTerakhir: 0, skorTerbaik: 0, salahTerakhir: 0, detik: 0, terakhir: 0, item: {} }); }
  const lbl = x => String(x == null ? '' : x).replace(/\p{Extended_Pictographic}\uFE0F?/gu, m => { const n = root.PPIkon && root.PPIkon.dariEmoji(m); return n ? '[' + n.replace(/^[a-z]:/, '') + ']' : m; }).slice(0, 80);

  function antri(ev) {
    if (!C.kirimKe && !C.kirimFn) return;
    const q = ls.g(C.kunciAntri, []); q.push(ev); ls.s(C.kunciAntri, q.slice(-800));
    clearTimeout(timer); timer = setTimeout(kirim, ev.tipe === 'selesai' ? 200 : 4000);
  }
  function kirim() {
    if (!C.kirimKe && !C.kirimFn) return; const q = ls.g(C.kunciAntri, []); if (!q.length) return;
    const n = q.length;
    try {
      if (C.kirimFn) { Promise.resolve(C.kirimFn(q.slice())).then(() => { ls.s(C.kunciAntri, ls.g(C.kunciAntri, []).slice(n)); }).catch(() => { }); return; }
      fetch(C.kirimKe, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ aksi: 'catat', data: q }), keepalive: true })
        .then(r => r.ok ? r.json().catch(() => ({ ok: true })) : Promise.reject(r.status))
        .then(j => { if (j && j.ok === false) return; const sisa = ls.g(C.kunciAntri, []).slice(n); ls.s(C.kunciAntri, sisa); })
        .catch(() => { });
    } catch (e) { }
  }
  if (typeof addEventListener === 'function') addEventListener('online', () => kirim());

  function catat(tipe, f) {
    const u = pengguna(); if (!u || !sesi) return;
    f = f || {}; const item = lbl(f.item);
    const ev = { tipe, waktu: new Date().toISOString(), sid: sesi.sid, userId: u.id, nama: u.nama, kelas: u.kelas, puzzle: sesi.p, tema: sesi.tema || '', ronde: f.ronde == null ? '' : f.ronde, item };
    const d = db(), r = userRec(d), ft = fiturRec(r, sesi.p);
    if (tipe === 'salah') { sesi.salah++; ft.salah++; if (item) { const it = ft.item[item] || (ft.item[item] = { s: 0, b: 0 }); it.s++; } }
    if (tipe === 'benar') { sesi.benar++; ft.benar++; if (item) { const it = ft.item[item] || (ft.item[item] = { s: 0, b: 0 }); it.b++; } }
    if (tipe === 'ronde') { ft.ronde++; }
    ft.terakhir = Date.now(); simpanDb(d); antri(ev);
    try { C.saatCatat && C.saatCatat(ev); } catch (e) { }
  }
  function mulai(p, tema) {
    if (!pengguna()) return;
    sesi = { sid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), p, tema, benar: 0, salah: 0, t0: Date.now() };
    const d = db(), ft = fiturRec(userRec(d), p); ft.main++; ft.terakhir = Date.now(); simpanDb(d);
  }
  function selesai(bintang) {
    const u = pengguna(); if (!u || !sesi) return null;
    const s = sesi, tot = s.benar + s.salah, skor = tot ? Math.round(100 * s.benar / tot) : 100, detik = Math.round((Date.now() - s.t0) / 1000);
    const d = db(), ft = fiturRec(userRec(d), s.p);
    ft.selesai++; ft.skorTerakhir = skor; ft.skorTerbaik = Math.max(ft.skorTerbaik, skor); ft.salahTerakhir = s.salah; ft.bintang = Math.max(ft.bintang, bintang || 0); ft.detik += detik;
    const rec = { sid: s.sid, userId: u.id, waktu: new Date().toISOString(), puzzle: s.p, tema: s.tema || '', benar: s.benar, salah: s.salah, skor, bintang: bintang || 0, detik };
    d.sesi.push(rec); d.sesi = d.sesi.slice(-600); simpanDb(d);
    antri(Object.assign({ tipe: 'selesai', nama: u.nama, kelas: u.kelas }, rec));
    try { C.saatCatat && C.saatCatat(Object.assign({ tipe: 'selesai', nama: u.nama, kelas: u.kelas }, rec)); } catch (e) { }
    sesi = null; return rec;
  }
  function lihat(jenis, item) { // fitur tanpa nilai (Kenalan)
    const u = pengguna(); if (!u) return;
    const d = db(), ft = fiturRec(userRec(d), jenis); ft.main++; ft.terakhir = Date.now(); const k = lbl(item); if (k) { const it = ft.item[k] || (ft.item[k] = { s: 0, b: 0 }); it.b++; } simpanDb(d);
    antri({ tipe: 'lihat', waktu: new Date().toISOString(), userId: u.id, nama: u.nama, kelas: u.kelas, puzzle: jenis, item: k });
  }
  function ringkas(id) {
    const d = db(), r = d.users[id || (pengguna() || {}).id]; if (!r) return null;
    let b = 0, s = 0, sk = [], bin = 0; Object.keys(r.fitur).forEach(k => { const f = r.fitur[k]; if (k === 'kenalan') return; b += f.benar; s += f.salah; if (f.selesai) { sk.push(f.skorTerbaik); } bin += f.bintang; });
    const sering = []; Object.keys(r.fitur).forEach(k => { const it = r.fitur[k].item; Object.keys(it).forEach(n => { if (it[n].s) sering.push({ puzzle: k, item: n, salah: it[n].s, benar: it[n].b }); }); }); sering.sort((a, c) => c.salah - a.salah);
    return { id: r.id, nama: r.nama, kelas: r.kelas, fitur: r.fitur, benar: b, salah: s, bintang: bin, nilai: sk.length ? Math.round(sk.reduce((a, c) => a + c, 0) / sk.length) : 0, fiturSelesai: sk.length, sering: sering.slice(0, 8) };
  }
  const semua = () => { const d = db(); return Object.keys(d.users).map(ringkas).sort((a, c) => a.nama.localeCompare(c.nama)); };
  function csv(namaFitur) {
    const nf = namaFitur || {}, h = ['Nama', 'Kelas', 'Fitur', 'Main', 'Selesai', 'Benar', 'Salah', 'Skor terakhir', 'Skor terbaik', 'Bintang', 'Detik', 'Item paling sering salah'];
    const q = v => '"' + String(v).replace(/"/g, '""') + '"', rows = [h.map(q).join(',')];
    semua().forEach(r => Object.keys(r.fitur).forEach(k => { const f = r.fitur[k]; const top = Object.keys(f.item).filter(n => f.item[n].s).sort((a, b) => f.item[b].s - f.item[a].s).slice(0, 3).map(n => n + ' (' + f.item[n].s + 'x)').join('; '); rows.push([r.nama, r.kelas, nf[k] || k, f.main, f.selesai, f.benar, f.salah, f.skorTerakhir, f.skorTerbaik, f.bintang, f.detik, top].map(q).join(',')); }));
    return '\ufeff' + rows.join('\r\n');
  }
  function hapus(id) { const d = db(); if (id) { delete d.users[id]; d.sesi = d.sesi.filter(s => s.userId !== id); } else { d.users = {}; d.sesi = []; } simpanDb(d); }
  root.PPRekap = { config, setPengguna, pengguna, mulai, catat, selesai, lihat, ringkas, semua, csv, hapus, kirim, sesiAktif: () => sesi };
})(window);
