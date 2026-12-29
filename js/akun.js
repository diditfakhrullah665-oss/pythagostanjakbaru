/* =========================================================
   AKUN — daftar / masuk dengan NAMA + SEKOLAH, tersinkron ke Firebase.
   • Nama & sekolah tidak peka huruf besar/kecil, urutan kata nama bebas ("Budi Santoso" = "santoso budi").
     Nama yang hampir sama (salah ketik 1–2 huruf) ditawarkan sebagai akun lama.
   • Sudah pernah terdaftar → akun lama langsung dipakai (karakter & progres), tanpa memilih karakter lagi.
   • Setiap kali aplikasi dibuka lagi / ditutup / tombol Keluar ditekan → wajib masuk lagi.
   • Server (Firebase) adalah sumber kebenaran: data lokal yang diubah-ubah diganti data server saat masuk.
   • Pengaturan → "Hapus Akun Saya" menghapus data di perangkat dan di Firebase.
   Tidak mengubah file lain. Pasang SETELAH app.js (paling bawah).
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP || !window.PPStore) return;
  const S = PPStore, SESS = 'pp_sess_v1', MIR = 'pp_akun_v1', DELQ = 'pp_akun_del_v1', KEYS = ['pp_save_v1', 'pp_save_v1_guru', 'pp_save_v1_siswa'];
  const cfg = () => window.PP_FIREBASE || {};
  const base = () => String(cfg().databaseURL || '').trim().replace(/\/+$/, '');
  const online = () => /^https:\/\/[^\s/]+/.test(base()) || /^http:\/\/(localhost|127\.0\.0\.1)/.test(base());
  const url = p => { const i = p.indexOf('?'), path = i < 0 ? p : p.slice(0, i), qs = i < 0 ? '' : p.slice(i); return base() + '/' + encodeURIComponent(cfg().root || 'pythagoras') + '/' + path + '.json' + qs; };
  const jget = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const jset = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  async function req(method, p, body, keep) {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, t = setTimeout(() => ctl && ctl.abort(), 10000);
    try {
      const r = await fetch(url(p), { method, headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined, body: body !== undefined ? JSON.stringify(body) : undefined, signal: ctl ? ctl.signal : undefined, keepalive: !!keep });
      if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json();
    } finally { clearTimeout(t); }
  }

  /* ---------- normalisasi & kunci akun ---------- */
  const strip = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const normName = n => strip(n).replace(/[^a-z0-9\s]/g, ' ').split(/\s+/).filter(Boolean).sort().join(' ');
  const normSchool = s => strip(s).replace(/[^a-z0-9]/g, '').replace(/negeri/g, 'n').replace(/swasta/g, 's').replace(/sekolahmenengahpertama/g, 'smp');
  async function sha(s) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { let out = ''; for (let k = 0; k < 8; k++) { let h = 0x811c9dc5 ^ (k * 0x9e3779b1); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } out += (h >>> 0).toString(16).padStart(8, '0'); } return out; }
  }
  const normKelas = k => strip(k).replace(/kelas/g, '').replace(/[^a-z0-9]/g, '').replace(/viii/g, '8').replace(/vii/g, '7').replace(/ix/g, '9');
  const accKey = (role, name, school, kelas) => sha(role + '|' + normSchool(school) + '|' + (role === 'guru' ? '' : normKelas(kelas) + '|') + normName(name));
  const legacyKey = (role, name, school) => sha(role + '|' + normSchool(school) + '|' + normName(name));        // format lama (tanpa kelas)
  const schAll = school => sha('S|' + normSchool(school));                                                      // kunci sekolah untuk catatan akses & daftar akun
  const MODE = () => (window.PP_AKUN_MODE === 'masuk' ? 'masuk' : 'tolak');                                      // 'tolak' = pendaftaran ganda ditolak
  const schKey = (role, school) => sha('s|' + role + '|' + normSchool(school));
  function lev(a, b) {
    if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n); let p = Array.from({ length: n + 1 }, (_, i) => i);
    for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n];
  }
  const roleOf = d => (PP.profileRole && PP.profileRole(d)) || ((d && d.kelas === 'Guru') ? 'guru' : 'siswa');
  const nameOf = d => (roleOf(d) === 'guru' ? (d.guruNama || d.name) : d.name) || '';
  const kelasOf = d => (roleOf(d) === 'guru' ? '' : d.kelas || '');

  /* ---------- PIN opsional: data akun dienkripsi AES-GCM dengan kunci dari PIN (PBKDF2) ---------- */
  let aes = null, lastRec = null;                                 // aes = { key, salt } hanya ada di memori selama sesi
  const b64 = u => { let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const validPin = p => /^\d{4,8}$/.test(p || '');
  async function derive(pin, key, salt) {
    const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin + '|' + key), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 120000, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }
  async function newAes(pin, key) { const salt = crypto.getRandomValues(new Uint8Array(16)); return { key: await derive(pin, key, salt), salt }; }
  async function enc(obj) { const iv = crypto.getRandomValues(new Uint8Array(12)), ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aes.key, new TextEncoder().encode(JSON.stringify(obj)))); return 'v1.' + b64(aes.salt) + '.' + b64(iv) + '.' + b64(ct); }
  async function decWith(e, k) { const p = String(e).split('.'); const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(p[2]) }, k, unb64(p[3])); return JSON.parse(new TextDecoder().decode(pt)); }
  async function openRec(rec, key, pin) {                         // -> { d, aes } ; melempar bila PIN salah / data dipalsukan
    if (!rec.e) return { d: JSON.parse(rec.d), aes: null };
    const p = String(rec.e).split('.'), salt = unb64(p[1]), k = await derive(pin, key, salt);
    return { d: await decWith(rec.e, k), aes: { key: k, salt } };
  }

  /* ---------- sesi & salinan lokal (cadangan bila offline) ---------- */
  const hasSess = () => { try { return !!sessionStorage.getItem(SESS); } catch (e) { return true; } };
  const setSess = k => { try { sessionStorage.setItem(SESS, k); } catch (e) {} };
  const clrSess = () => { try { sessionStorage.removeItem(SESS); } catch (e) {} };
  const mir = () => jget(MIR, {});
  function mirPut(key, sk, role, d, u, rec) { const m = mir(); m[key] = { n: d.name, s: d.sekolah, role, sk, nn: normKelas(kelasOf(d)) + '|' + normName(nameOf(d)), u, d: rec && rec.e ? '' : JSON.stringify(d), e: rec && rec.e || '' }; jset(MIR, m); }
  const mirDel = key => { const m = mir(); delete m[key]; jset(MIR, m); };
  const purgeLocal = () => KEYS.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
  function archiveAndPurge() {                                  // simpan profil lama ke salinan lokal, lalu kosongkan agar wajib masuk
    const raws = KEYS.map(k => { try { return localStorage.getItem(k); } catch (e) { return null; } }).filter(Boolean);
    (async () => {
      for (const raw of raws) { try { const d = JSON.parse(raw); if (d && d.registered && d.name && d.sekolah && !(d._akun && d._akun.pin)) { const role = roleOf(d), key = d._akun && d._akun.key || await accKey(role, nameOf(d), d.sekolah, kelasOf(d)), sk = d._akun && d._akun.sk || await schKey(role, d.sekolah); d._akun = Object.assign({}, d._akun, { key, sk }); if (!mir()[key] || (mir()[key].u || 0) <= (d._akun.u || 0)) mirPut(key, sk, role, d, d._akun.u || Date.now()); } } catch (e) {} }
      purgeLocal();
    })();
  }
  const oload = S.load, osave = S.save, oreset = S.reset;
  S.load = function () { if (!hasSess()) { archiveAndPurge(); S.data = S.fresh(); S.ok = true; return; } return oload.apply(this, arguments); };

  /* ---------- kirim / terima ke Firebase ---------- */
  let pushT = 0, pushing = false;
  const canSync = () => !!(S.data.registered && S.data._akun && S.data._akun.key);
  async function build(d, a, u) {
    const role = roleOf(d), copy = Object.assign({}, d); copy._akun = { key: a.key, sk: a.sk, t: a.t, u, pin: aes ? 1 : 0 };
    const rec = { n: String(d.name || '').slice(0, 60), s: String(d.sekolah || '').slice(0, 60), k: String(d.kelas || '').slice(0, 20), role, av: String(d.avatar || '').slice(0, 40), xp: Math.max(0, Math.min(200000, d.xp | 0)), t: a.t || u, u, d: '' };
    if (aes) rec.e = await enc(copy); else rec.d = JSON.stringify(copy);
    return { role, copy, rec };
  }
  function schedule() { if (!canSync()) return; clearTimeout(pushT); pushT = setTimeout(() => push(), 2500); }
  async function push(keep) {
    if (!canSync() || pushing) return; const d = S.data, a = d._akun, u = Date.now(); pushing = true;
    try {
      const { role, copy, rec } = await build(d, a, u); lastRec = rec; mirPut(a.key, a.sk, role, copy, u, rec);
      if (!online() || (rec.d.length + (rec.e || '').length) > 170000) return;
      if (!keep) {
        const ru = await req('GET', 'akun/' + a.key + '/u');
        if (ru && ru > (a.base || 0)) { const rx = await req('GET', 'akun/' + a.key + '/xp'); if ((rx | 0) > rec.xp) { const full = await req('GET', 'akun/' + a.key); let pd = null; try { pd = full && (full.e ? (aes ? await decWith(full.e, aes.key) : null) : JSON.parse(full.d)); } catch (e) {} if (pd && applyData(pd, full, a.key, a.sk)) { PP.ui && PP.ui.toast('Data disinkronkan dari perangkat lain.'); return; } } }
      }
      await req('PUT', 'akun/' + a.key, rec, keep && (rec.d.length + (rec.e || '').length) < 60000);
      await req('PUT', 'sekolah/' + a.sk + '/' + a.key, normKelas(kelasOf(d)) + '|' + normName(nameOf(d)), keep);
      a.base = u; a.u = u; osave.call(S); rosterPut(false);
    } catch (e) { /* offline: salinan lokal sudah tersimpan, dicoba lagi saat simpan berikutnya */ }
    finally { pushing = false; }
  }
  function flushSync() {                                         // dipanggil saat tab ditutup / pindah
    if (!canSync()) return; const d = S.data, a = d._akun;
    if (aes) { const r = lastRec; if (r && online() && (r.e || '').length < 60000) { try { fetch(url('akun/' + a.key), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r), keepalive: true }).catch(() => {}); } catch (e) {} } return; }
    const u = Date.now(), copy = Object.assign({}, d); copy._akun = { key: a.key, sk: a.sk, t: a.t, u, pin: 0 };
    const rec = { n: String(d.name || '').slice(0, 60), s: String(d.sekolah || '').slice(0, 60), k: String(d.kelas || '').slice(0, 20), role: roleOf(d), av: String(d.avatar || '').slice(0, 40), xp: Math.max(0, Math.min(200000, d.xp | 0)), t: a.t || u, u, d: JSON.stringify(copy) };
    mirPut(a.key, a.sk, rec.role, copy, u, rec);
    if (online() && rec.d.length < 60000) { try { fetch(url('akun/' + a.key), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec), keepalive: true }).catch(() => {}); } catch (e) {} }
  }
  S.save = function () { const r = osave.apply(this, arguments); try { if (S.data.registered && S.data.name && S.data.sekolah) { if (!S.data._akun) { if (!hasSess()) setSess('pending'); ensure(); } else schedule(); } } catch (e) {} return r; };

  function applyData(d, rec, key, sk) {                           // pakai data akun lama (d sudah berupa objek)
    if (!d || typeof d !== 'object') return false;
    d._akun = { key, sk, t: rec.t || Date.now(), u: rec.u || 0, base: rec.u || 0, pin: aes ? 1 : 0 }; d.registered = true;
    S.adopt(d); osave.call(S); setSess(key); lastRec = rec.e ? rec : null; mirPut(key, sk, roleOf(d), d, rec.u || 0, rec);
    try { window.PPServer && PPServer.join && PPServer.join(); } catch (e) {}
    return true;
  }
  async function adopt(rec, key, sk, pin) {                       // true = berhasil, 'pin' = PIN diperlukan, 'salah' = PIN salah / data rusak
    let o; if (rec.e && !pin) return 'pin';
    try { o = await openRec(rec, key, pin); } catch (e) { return rec.e ? 'salah' : false; }
    aes = o.aes; return applyData(o.d, rec, key, sk);
  }
  let ensuring = false;
  async function ensure() {                                       // akun baru selesai mendaftar (sudah memilih karakter)
    if (ensuring) return; ensuring = true;
    try {
      const d = S.data, role = roleOf(d), key = await accKey(role, nameOf(d), d.sekolah, kelasOf(d)), sk = await schKey(role, d.sekolah); let remote = null;
      if (online() && !isPending(key)) { try { remote = await req('GET', 'akun/' + key); } catch (e) {} }
      if (remote && (remote.d || remote.e)) { const st0 = PP.ctx.akunStage, r = await adopt(remote, key, sk, st0 && st0.pin); if (r === true) { PP.ui.toast('Akun lamamu ditemukan, selamat datang kembali!'); logEvent('masuk', whoOf(S.data)); PP.go('menu'); return; } if (r === 'pin' || r === 'salah') { PP.ui.toast('Nama ini sudah dipakai akun berPIN. Masuk lewat layar Masuk.'); S.adopt(null); clrSess(); PP.go('splash'); return; } }
      const st = PP.ctx.akunStage; aes = null; if (st && validPin(st.pin)) { try { aes = await newAes(st.pin, key); } catch (e) { aes = null; } } PP.ctx.akunStage = null;
      if (!S.data._akun) { S.data._akun = { key, sk, t: Date.now(), u: 0, base: 0, pin: aes ? 1 : 0 }; setSess(key); osave.call(S); }
      await push(); logEvent('daftar', whoOf(S.data)); rosterPut(true);
    } finally { ensuring = false; }
  }

  /* ---------- cari akun ---------- */
  const isPending = key => jget(DELQ, []).some(x => x.key === key);
  async function flushDel() {
    const q = jget(DELQ, []), left = [];
    for (const it of q) {
      if (!online()) { left.push(it); continue; }
      try { await req('DELETE', 'akun/' + it.key); await req('DELETE', 'sekolah/' + it.sk + '/' + it.key); if (it.sa) await req('DELETE', 'daftar/' + it.sa + '/' + it.key); if (it.room && it.pid) await req('DELETE', 'rooms/' + it.room + '/players/' + it.pid); } catch (e) { left.push(it); }
    }
    jset(DELQ, left);
  }
  async function find(role, name, school, kelas) {
    const key = await accKey(role, name, school, kelas), sk = await schKey(role, school), sa = await schAll(school);
    if (isPending(key)) { await flushDel(); if (isPending(key)) return { key, sk, sa, none: true }; }
    let remote, reach = false; if (online()) { try { remote = await req('GET', 'akun/' + key); reach = true; } catch (e) {} }
    const m = mir(); let loc = m[key], rec = remote && (remote.d || remote.e) ? remote : null, useKey = key;
    if (!rec && role === 'siswa') {                                  // akun lama (dibuat sebelum kelas ikut identitas) dengan kelas yang sama
      const lk = await legacyKey(role, name, school), lr = reach ? await req('GET', 'akun/' + lk).catch(() => null) : null, ll = m[lk];
      if (lr && (lr.d || lr.e) && normKelas(lr.k) === normKelas(kelas)) { rec = lr; useKey = lk; loc = m[lk]; }
      else if (ll && normKelas(((JSON.parse(ll.d || 'null') || {}).kelas) || '') === normKelas(kelas)) { rec = { n: ll.n, s: ll.s, d: ll.d, e: ll.e || '', u: ll.u || 0, t: Date.now() }; useKey = lk; loc = ll; }
    }
    if (!rec && loc && (!reach || remote === null)) rec = { n: loc.n, s: loc.s, d: loc.d, e: loc.e || '', u: loc.u || 0, t: Date.now() };   // server menang bila terjangkau
    if (rec) return { key: useKey, sk, sa, rec, exact: true, reach, local: !!(mir()[useKey]) };
    const names = {}; if (reach) { try { Object.assign(names, (await req('GET', 'sekolah/' + sk)) || {}); } catch (e) {} }
    Object.keys(m).forEach(k => { if (m[k].sk === sk && m[k].nn) names[k] = m[k].nn; });
    const target = normName(name), nk = normKelas(kelas), lim = target.length >= 12 ? 2 : target.length >= 6 ? 1 : 0; let best = null;
    for (const k of Object.keys(names)) {
      if (k === key || typeof names[k] !== 'string' || isPending(k)) continue;
      const v = names[k], i = v.indexOf('|'), kk = i >= 0 ? v.slice(0, i) : '', nn = i >= 0 ? v.slice(i + 1) : v;
      if (role === 'siswa' && kk && kk !== nk) continue;            // nama mirip hanya dalam kelas yang sama
      const dist = lev(target, nn); if (dist <= lim && (!best || dist < best.dist)) best = { k, dist };
    }
    if (best) { let r2 = null; try { if (reach) r2 = await req('GET', 'akun/' + best.k); } catch (e) {} if (!(r2 && (r2.d || r2.e)) && m[best.k]) r2 = { n: m[best.k].n, s: m[best.k].s, d: m[best.k].d, e: m[best.k].e || '', u: m[best.k].u || 0 }; if (r2 && (r2.d || r2.e)) return { key, sk, sa, fuzzy: { key: best.k, rec: r2, local: !!m[best.k] }, reach }; }
    return { key, sk, sa, none: true, reach };
  }

  /* ---------- catatan akses & daftar akun (untuk guru) ---------- */
  const LOGQ = 'pp_akun_logq_v1';
  async function logEvent(ev, who) {
    const sa = await schAll(who.school || ''), ent = { t: Date.now(), n: String(who.name || '').slice(0, 60), k: String(who.kelas || '').slice(0, 20), r: who.role || 'siswa', e: ev };
    try { if (!online()) throw new Error('off'); await req('POST', 'log/' + sa, ent); } catch (e) { const q = jget(LOGQ, []); q.push({ sa, ent }); jset(LOGQ, q.slice(-60)); }
  }
  async function flushLogs() { const q = jget(LOGQ, []); if (!q.length || !online()) return; const left = []; for (const it of q) { try { await req('POST', 'log/' + it.sa, it.ent); } catch (e) { left.push(it); } } jset(LOGQ, left); }
  let rosterAt = 0;
  async function rosterPut(force) {
    if (!canSync() || !online()) return; const now = Date.now(); if (!force && now - rosterAt < 300000) return; rosterAt = now;
    const d = S.data, a = d._akun, sa = await schAll(d.sekolah), r = lastRec;
    try { await req('PUT', 'daftar/' + sa + '/' + a.key, { n: String(d.name || '').slice(0, 60), k: String(kelasOf(d)).slice(0, 20), r: roleOf(d), xp: Math.max(0, Math.min(200000, d.xp | 0)), t: a.t || now, u: now, l: a.l || now, z: r ? (r.d || '').length + (r.e || '').length : JSON.stringify(d).length }); } catch (e) {}
  }
  const whoOf = d => ({ name: nameOf(d), kelas: kelasOf(d), role: roleOf(d), school: d.sekolah || '' });
  /* ---------- layar masuk ---------- */
  const css = document.createElement('style');
  css.textContent = '.akun .ak-ask{background:#fff3c4;border:3px solid #e0a23a;border-radius:14px;padding:10px;margin:8px 0;text-align:center}.akun .ak-net{margin-top:8px;font-size:.85rem;opacity:.85;text-align:center}.akun .ak-ok{color:#1c7a34;font-weight:800}.akun .ak-off{color:#9a5a10;font-weight:800}.pp-akdel{border:3px solid #d5442f !important}.akun .ak-juri{background:#e8f6ff;border:3px dashed #2a9dc0;border-radius:14px;padding:8px 12px;margin:8px 0;font-size:.88rem;color:#17475c}.akun .ak-juri ul{margin:4px 0 4px 18px;padding:0}.akun .ak-juri li{margin:2px 0}.akun .ak-juri small{opacity:.8}';
  document.head.appendChild(css);
  { const c2 = document.createElement('style'); c2.id = 'ak2-css'; c2.textContent = `
  .akun .ak2-head{text-align:center;margin:0 0 6px}.akun .ak2-head .h-title{margin:0}.akun .ak2-head p{margin:2px 0 0;font-weight:700;color:#7a4a1f;font-size:clamp(.78rem,1.9vh,.95rem)}
  .akun .ak2-juri{margin:6px auto 8px;padding:5px 12px;max-width:560px;font-size:clamp(.74rem,1.8vh,.88rem);background:#eaf7ff;border:2px dashed #3aa6c8;border-radius:12px;color:#17475c}
  .akun .ak2-juri summary{cursor:pointer;font-weight:800;list-style:none}.akun .ak2-juri summary::-webkit-details-marker{display:none}.akun .ak2-juri p{margin:4px 0 0}
  .akun .ak2-grid{display:grid;grid-template-columns:minmax(190px,.9fr) 1.3fr;gap:clamp(8px,2vw,18px);align-items:start}
  .akun .ak2-pick{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px;border-radius:18px;border:3px solid #e0a23a;background:linear-gradient(#fff9e6,#ffe9b0);box-shadow:inset 0 2px 0 #fff,0 3px 0 rgba(120,70,20,.25)}
  .akun .ak2-stage{position:relative;width:100%;height:clamp(84px,19vh,150px);display:flex;align-items:flex-end;justify-content:center;border-radius:14px;background:radial-gradient(circle at 50% 70%,#fff 0,#cdeeff 42%,#8fd0f0 100%);overflow:hidden}
  .akun .ak2-pl{position:absolute;bottom:4px;left:50%;width:56%;height:12px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.3),transparent 70%)}
  .akun .ak2-big{position:relative;z-index:2;height:88%;display:flex;align-items:flex-end;animation:ak2Bob 2.6s ease-in-out infinite}
  .akun .ak2-big img{height:100%;width:auto;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(0,0,0,.2))}.akun .ak2-big.pop{animation:ak2Pop .5s cubic-bezier(.2,1.5,.4,1),ak2Bob 2.6s .5s ease-in-out infinite}
  .akun .ak2-q{font:900 clamp(2rem,8vh,3.4rem) Nunito,system-ui,sans-serif;color:#5aa7c9;align-self:center;animation:ak2Bob 2s ease-in-out infinite}
  .akun .ak2-sp{position:absolute;color:#ffd23d;font-style:normal;font-size:14px;animation:ak2Tw 2s ease-in-out infinite;z-index:1}.akun .s1{left:14%;top:16%}.akun .s2{right:14%;top:26%;animation-delay:.7s}.akun .s3{left:22%;top:52%;animation-delay:1.3s;color:#ff8fab}
  .akun .ak2-nm{font:900 clamp(.85rem,2.2vh,1.05rem) Nunito,system-ui,sans-serif;color:#7a2a12}
  .akun .ak2-pickbtn{margin-top:6px;font-weight:900}
  .akun .ak2-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
  .akun .ak2-chip{width:clamp(34px,7.6vh,46px);height:clamp(34px,7.6vh,46px);padding:2px;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle at 35% 25%,#fff,#bfe3f5);box-shadow:0 0 0 2px #6a9db8,0 3px 0 rgba(0,0,0,.2);cursor:pointer;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;transition:transform .15s}
  .akun .ak2-chip img{height:112%;width:auto;image-rendering:pixelated;margin-bottom:-4px}.akun .ak2-chip:hover{transform:translateY(-2px) scale(1.08)}
  .akun .ak2-chip.on{box-shadow:0 0 0 3px #ff8a1f,0 0 10px 2px rgba(255,160,40,.8);transform:scale(1.12);background:radial-gradient(circle at 35% 25%,#fffbe0,#ffd36e)}
  .akun .ak2-fields .fld{margin:0 0 7px}.akun .ak2-fields .fld>span{font-size:clamp(.8rem,2vh,.95rem)}.akun .ak2-fields input{padding:clamp(6px,1.4vh,10px) 12px}
  .akun .ak2-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.akun .ak2-two:has(label:only-child){grid-template-columns:1fr}.akun .ak2-fields small{font-weight:600;opacity:.7;margin-left:4px}
  .akun .ak2-go{min-width:130px;font-size:1.05rem}
  @keyframes ak2Bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes ak2Pop{0%{transform:scale(.4) translateY(10px)}100%{transform:none}}@keyframes ak2Tw{0%,100%{opacity:.3;transform:scale(.7)}50%{opacity:1;transform:scale(1.2)}}
  @media (max-width:640px){.akun .ak2-grid{grid-template-columns:1fr}.akun .ak2-stage{height:clamp(80px,16vh,120px)}}
  @media (prefers-reduced-motion:reduce){.akun .ak2-big,.akun .ak2-sp,.akun .ak2-q{animation:none!important}}`; document.head.appendChild(c2); }
  function stopTutor() { try { window.PPTutor && PPTutor.stop(); } catch (e) { } try { window.speechSynthesis && speechSynthesis.cancel(); } catch (e) { } try { window.PPA11y && PPA11y.stop && PPA11y.stop(); } catch (e) { } }

  const AK3CSS = `
  .akun .ak2-head{position:relative;text-align:center;padding:2px 0 6px}.akun .ak2-head p{margin:0}.akun .ak2-fields .fld>span{display:block;white-space:nowrap}.akun .ak2-fields .fld>span small{display:inline!important}
  .akun .ak3-ttl{margin:2px 0 4px;color:#1B5FB0!important;-webkit-text-fill-color:#1B5FB0;background:none!important;-webkit-text-stroke:0;text-shadow:0 2px 0 #fff,0 4px 0 rgba(255,159,28,.55),0 6px 10px rgba(14,47,90,.3);animation:ak3Tt 3s ease-in-out infinite}
  @keyframes ak3Tt{50%{transform:scale(1.04)}}
  @keyframes ak3Sh{to{background-position:250% 0}}
  .akun .ak3-fl{position:absolute;font-style:normal;font-size:clamp(16px,3.4vh,26px);animation:ak3Fl 4s ease-in-out infinite;opacity:.9;filter:drop-shadow(0 2px 2px rgba(0,0,0,.2))}
  .akun .ak3-fl.f1{left:4%;top:0}.akun .ak3-fl.f2{right:4%;top:2px;animation-delay:-1s}.akun .ak3-fl.f3{left:3%;top:46%;animation-delay:-2s}.akun .ak3-fl.f4{right:3%;top:48%;animation-delay:-3s}
  @keyframes ak3Fl{0%,100%{transform:translateY(0) rotate(-8deg)}50%{transform:translateY(-9px) rotate(10deg)}}
  .akun .ak2-pick{animation:ak3In .6s cubic-bezier(.2,1.3,.4,1) both}.akun .ak2-fields .fld{animation:ak3In .5s ease both}.akun .ak2-fields .fld:nth-child(2){animation-delay:.08s}.akun .ak2-fields .fld:nth-child(3){animation-delay:.16s}
  @keyframes akShake{0%,100%{transform:none}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}.ak-shake{animation:akShake .6s ease 1;outline:3px solid #ff5a5a;outline-offset:3px}
@keyframes ak3In{from{transform:translateY(14px) scale(.97)}to{transform:none}}
  .akun .ak3-i{font-style:normal;margin-right:5px;display:inline-block;animation:ak3Pop 3s ease-in-out infinite}
  @keyframes ak3Pop{0%,90%,100%{transform:scale(1)}95%{transform:scale(1.3) rotate(-8deg)}}
  .akun .ak2-fields input{border-radius:14px;transition:box-shadow .25s,transform .25s,border-color .25s}
  .akun .ak2-fields input:focus{outline:0;border-color:#ff9f1c;box-shadow:0 0 0 4px rgba(255,159,28,.28),0 6px 14px rgba(27,95,176,.18);transform:translateY(-1px)}
  .akun .ak3-guide{margin-top:8px;padding:9px 12px 10px;border-radius:16px;border:2px solid #7cc4f5;background:linear-gradient(160deg,#eaf6ff,#fff7d6);box-shadow:inset 0 2px 0 #fff,0 4px 0 rgba(27,95,176,.2);animation:ak3In .6s .25s ease both}
  .akun .ak3-gh{display:flex;align-items:center;gap:7px;color:#0E2F5A;font-size:clamp(.82rem,2vh,.98rem)}
  .akun .ak3-bulb{font-size:1.25em;animation:ak3Bulb 1.8s ease-in-out infinite;filter:drop-shadow(0 0 6px #ffd23f)}@keyframes ak3Bulb{50%{transform:scale(1.2) rotate(8deg);filter:drop-shadow(0 0 12px #ffb02e)}}
  .akun .ak3-badge{margin-left:auto;padding:2px 9px;border-radius:99px;background:#43a047;color:#fff;font-size:.68rem;font-weight:900;box-shadow:0 2px 0 #2d7a31}
  .akun .ak3-guide ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:5px}
  .akun .ak3-guide li{display:flex;gap:8px;align-items:flex-start;font-size:clamp(.72rem,1.75vh,.84rem);line-height:1.35;color:#23406b}
  .akun .ak3-guide li em{font-style:normal;flex:none;width:24px;height:24px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#fff;box-shadow:0 2px 0 rgba(27,95,176,.25);font-size:.95rem}
  .akun .ak3-guide li.rec em{background:#ffe27a;animation:ak3Bulb 2s ease-in-out infinite}
  .akun .ak3-juri{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:8px;padding:6px 8px 6px 10px;border-radius:12px;background:#fff;border:2px dashed #ff9f1c;font-size:clamp(.72rem,1.75vh,.84rem);color:#0E2F5A}
  .akun .ak3-juri code{padding:1px 7px;border-radius:7px;background:#0E2F5A;color:#ffe27a;font-weight:900;letter-spacing:1px}
  .akun .ak3-fill{position:relative;overflow:hidden;padding:5px 12px;border-radius:99px;border:2px solid #fff;cursor:pointer;color:#fff;font:900 .78rem Nunito,system-ui,sans-serif;background:linear-gradient(#ff9a4d,#f2570c);box-shadow:0 3px 0 #a8380a;animation:ak3Pu 1.6s ease-in-out infinite}
  .akun .ak3-fill::after{content:"";position:absolute;top:0;bottom:0;width:35%;left:-50%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent);transform:skewX(-20deg);animation:ak3Sw 2.2s linear infinite}
  .akun .ak3-fill.done{background:linear-gradient(#5fd068,#2f9a3c);box-shadow:0 3px 0 #1e6e28;animation:none}
  @keyframes ak3Pu{50%{transform:scale(1.07)}}@keyframes ak3Sw{to{left:120%}}
  .akun .ak2-go{box-shadow:0 5px 0 #1e6e28,0 10px 16px rgba(30,110,40,.35),inset 0 3px 0 rgba(255,255,255,.45);transition:transform .15s}.akun .ak2-go:hover{transform:translateY(-2px) scale(1.04)}
  @media (prefers-reduced-motion:reduce){.akun .ak3-ttl,.akun .ak3-fl,.akun .ak3-i,.akun .ak3-bulb,.akun .ak3-fill,.akun .ak3-guide li.rec em{animation:none!important}}`;
  function loginScreen(role) {
    const guru = role === 'guru';
    return {
      html: `<div class="wrap narrow"><div class="panel fill pad scrollbox reg akun">
        <div class="ak2-head"><i class="ak3-fl f1">⭐</i><i class="ak3-fl f2">📚</i><i class="ak3-fl f3">🌈</i><i class="ak3-fl f4">✏️</i><h2 class="h-title ak3-ttl">${guru ? '🎓' : '🧭'} Masuk ${guru ? 'Guru' : 'Penjelajah'}</h2><p>Isi nama &amp; sekolah, pilih karakter, lalu masuk.</p></div>

        <form id="akForm" autocomplete="off" novalidate>
         <div class="ak2-grid">
          <div class="ak2-pick" id="akPick">
            <div class="ak2-stage"><i class="ak2-sp s1">✦</i><i class="ak2-sp s2">✦</i><i class="ak2-sp s3">★</i><div class="ak2-big" id="akBig"><span class="ak2-q">?</span></div><div class="ak2-pl"></div></div>
            <div class="ak2-nm" id="akNm">Pilih karakter</div>
            <button type="button" class="btn ak2-pickbtn" id="akPickBtn">🎭 Pilih Karakter</button>
          </div>
          <div class="ak2-fields">
          <label class="fld"><span><em class="ak3-i">👤</em>${guru ? 'Nama guru' : 'Nama lengkap'} <b class="req">*</b></span><input id="akNama" maxlength="40" placeholder="Tulis namamu" required></label>
          ${guru ? '' : '<label class="fld"><span><em class="ak3-i">🎒</em>Kelas <b class="req">*</b></span><input id="akKelas" maxlength="12" placeholder="Contoh: 2A" required></label>'}
          <label class="fld"><span><em class="ak3-i">🏫</em>Nama sekolah <b class="req">*</b></span><input id="akSek" maxlength="60" placeholder="Contoh: SD Negeri 1 Pekanbaru" required></label>
          <div class="ak2-two">
          <label class="fld"><span><em class="ak3-i">🔐</em>PIN <small>opsional</small></span><input id="akPin" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="4–8 angka"></label>
          ${window.PPNet && PPNet.configured() ? `<label class="fld"><span><em class="ak3-i">🚪</em>Kode ruang <small>opsional</small></span><input id="akRoom" maxlength="10" value="${esc(PPNet.room() !== PPNet.defaultRoom() && PPNet.room() || PPNet.fromUrl())}" placeholder="Kosong = umum" autocapitalize="characters" spellcheck="false"></label>` : ''}
          </div>
          <div class="ak3-guide" id="akGuide">
            <div class="ak3-gh"><span class="ak3-bulb">💡</span><b>Panduan singkat</b><span class="ak3-badge">Boleh dikosongkan</span></div>
            <ul>
              <li><em>🔐</em><span><b>PIN</b> mengunci akunmu supaya aman. Tidak diisi pun <b>tetap bisa masuk</b>.</span></li>
              <li><em>🚪</em><span><b>Kode ruang</b> menyatukan satu kelas secara online. Yang kodenya sama <b>saling terhubung</b> (papan peringkat, tugas, dan lain-lain). Kosong = ruang umum.</span></li>
              <li class="rec"><em>⭐</em><span><b>Disarankan</b> mengisi kode ruang agar terhubung ke server online dengan teman satu kelas.</span></li>
            </ul>
            <div class="ak3-juri"><span>🎓 <b>Juri &amp; pengunjung:</b> PIN dan kode ruang <code>230297</code></span><button type="button" class="ak3-fill" id="akFill">✨ Isi otomatis</button></div>
          </div>
          </div></div>
          <p class="err" id="akErr" hidden></p><div class="ak-ask" id="akAsk" hidden></div>
          <div class="row center"><button class="btn green ak2-go" type="submit" id="akGo">Masuk ▶</button><button class="btn" type="button" data-go="splash">Kembali</button></div>
          <p class="ak-net" id="akNet"></p>
        </form></div></div>`,
      mount(root) {
        const $ = s => root.querySelector(s), err = m => { const e = $('#akErr'); e.textContent = m; e.hidden = !m; };
        $('#akNet').innerHTML = online() ? '<span class="ak-ok">☁ Terhubung ke server. Akunmu tersimpan aman di sana.</span>' : '<span class="ak-off">📴 Server belum aktif. Akun disimpan di perangkat ini.</span>';
        { const f = $('#akFill'); if (f) f.addEventListener('click', () => { $('#akPin').value = '230297'; const r = $('#akRoom'); if (r) r.value = '230297'; try { PPAudio.sfx('tick'); } catch (x) { } PP.ui.toast('PIN & kode ruang 230297 terisi ✓'); f.classList.add('done'); f.textContent = '✓ Terisi'; }); }
        if (!document.getElementById('ak3css')) { const c3 = document.createElement('style'); c3.id = 'ak3css'; c3.textContent = AK3CSS; document.head.appendChild(c3); }
        let pilih = '';   // karakter yang dipilih di formulir ini
        const AVS = guru ? PP.AV_GURU : PP.AV, big = $('#akBig'), nmEl = $('#akNm');
        const setAv = k => { pilih = k;           big.innerHTML = PP.img(AVS[k].idle); $('#akPickBtn').textContent = '🎭 Ganti Karakter'; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop'); nmEl.textContent = AVS[k].name; try { PPAudio.sfx('tick'); } catch (e) { } };
        const bukaPilih = async () => { if (!window.PPOXPick) return; const r = await PPOXPick.open({ guru, key: pilih || '', nama: $('#akNama').value }); if (!r) return; if (r.nama) { $('#akNama').value = r.nama; } setAv(r.key); };
        $('#akPickBtn').addEventListener('click', bukaPilih); big.style.cursor = 'pointer'; big.addEventListener('click', bukaPilih);
        { const cur = S.data.avatar; if (cur && AVS[cur] && !(/^(ox_|oxg_)/.test(cur) === false && false)) { setAv(cur); } }
        const rm = $('#akRoom'); if (rm) rm.addEventListener('input', e => { e.target.value = PPNet.normRoom(e.target.value); });
        const pakaiRuang = () => { if (rm) PPNet.setRoom(PPNet.normRoom(rm.value) || PPNet.defaultRoom()); try { window.PPServer && PPServer.join(); } catch (x) { } };   // dipakai setelah masuk / sebelum mendaftar
        const next = () => { const n = PP.ctx.afterProfile; PP.ctx.afterProfile = null; PP.go(n || 'menu'); };
        const enter = async (r, key, sk, who) => {
          const pin = $('#akPin').value.trim(), res = await adopt(r, key, sk, pin);
          if (res === true) { if (pilih && AVS[pilih]) { S.data.avatar = pilih; try { S.save(); } catch (x) { } } PP.ui.toast('Selamat datang kembali, ' + PP.nm() + '!'); S.data._akun.l = Date.now(); pakaiRuang(); logEvent('masuk', whoOf(S.data)); rosterPut(true); next(); }
          else if (res === 'pin') { err('Akun ini dilindungi PIN. Isi PIN-nya dulu.'); $('#akPin').focus(); }
          else if (res === 'salah') { logEvent('pin_salah', who || {}); err('PIN salah, atau data akun dipalsukan. Coba lagi.'); $('#akPin').select(); }
          else err('Data akun rusak. Daftar baru saja.');
        };
        $('#akForm').addEventListener('submit', async e => {
          e.preventDefault(); const nm = $('#akNama').value.trim(), sk0 = $('#akSek').value.trim(), kl = guru ? '' : ($('#akKelas').value.trim());
          if (!nm) { err('Nama belum diisi.'); $('#akNama').focus(); return; } if (!guru && !kl) { err('Kelas belum diisi.'); $('#akKelas').focus(); return; } if (!sk0) { err('Nama sekolah belum diisi.'); $('#akSek').focus(); return; }
          if (rm && rm.value && !PPNet.validRoom(PPNet.normRoom(rm.value))) { err('Kode ruangan harus 3–10 huruf atau angka.'); rm.focus(); return; }
          err(''); $('#akAsk').hidden = true; const go = $('#akGo'); go.disabled = true; go.textContent = 'Memeriksa…'; stopTutor();
          let res; try { res = await find(role, nm, sk0, kl); } catch (x) { res = null; }
          go.disabled = false; go.textContent = 'Masuk ▶'; if (!res) { err('Gagal memeriksa akun. Coba lagi.'); return; }
          const pin0 = $('#akPin').value.trim();
          const register = () => { if (!pilih || !AVS[pilih]) { err('Pilih karakter dulu, ya. Tekan tombol “Pilih Karakter”, baru bisa masuk.'); try { const pb = $('#akPickBtn'); pb.scrollIntoView({ block: 'center', behavior: 'smooth' }); pb.classList.remove('ak-shake'); void pb.offsetWidth; pb.classList.add('ak-shake'); setTimeout(() => pb.classList.remove('ak-shake'), 900); pb.focus(); } catch (x) { } return; } if (pin0 && !validPin(pin0)) { err('PIN harus 4 sampai 8 angka.'); $('#akPin').focus(); return; } PP.ctx.akunStage = { role, name: nm, school: sk0, kelas: kl, pin: pin0, av: pilih }; pakaiRuang(); PP.go(guru ? 'profil-guru' : 'profil'); };
          if (res.exact) {
            if (MODE() === 'tolak' && !res.rec.e && !res.local) {        // akun sudah ada & bukan dari perangkat ini → pendaftaran ganda ditolak
              logEvent('ditolak', { name: nm, kelas: kl, role, school: sk0 }); err('Akun dengan nama' + (guru ? '' : ' dan kelas') + ' ini sudah ada, jadi pendaftaran ganda ditolak. Kalau itu akunmu, masuk dari perangkat yang dulu dipakai, atau minta guru menghapus akun lama.'); return;
            }
            return enter(res.rec, res.key, res.sk, { name: nm, kelas: kl, role, school: sk0 });
          }
          if (res.fuzzy) {
            const f = res.fuzzy, a = $('#akAsk'); a.hidden = false;
            a.innerHTML = `<p>Ada akun yang mirip: <b>${esc(f.rec.n)}</b> (${esc(f.rec.s)}). Apakah itu kamu?</p><div class="row center"><button type="button" class="btn green" id="akYes">Ya, itu aku</button><button type="button" class="btn" id="akNo">Bukan, daftar baru</button></div>`;
            $('#akYes').onclick = () => { if (MODE() === 'tolak' && !f.rec.e && !f.local) { logEvent('ditolak', { name: nm, kelas: kl, role, school: sk0 }); err('Akun yang mirip itu sudah ada dan hanya bisa dibuka dari perangkat yang dulu dipakai. Minta guru menghapusnya bila perlu.'); return; } enter(f.rec, f.key, f.sk || res.sk, { name: nm, kelas: kl, role, school: sk0 }); }; $('#akNo').onclick = register; return;
          }
          register();
        });
      }
    };
  }
  function wrapProfile(name, role) {
    const o = PP.screens[name]; if (!o) return;
    PP.screens[name] = function () {
      if (!PP.registered()) {
        const st = PP.ctx.akunStage;
        if (!st || st.role !== role) return loginScreen(role);
        S.data.name = st.name; S.data.sekolah = st.school; if (role === 'guru') S.data.guruNama = st.name; else if (st.kelas) S.data.kelas = st.kelas;       // isi otomatis di formulir pendaftaran
      }
      const av0 = PP.ctx.akunStage && PP.ctx.akunStage.av; if (PP.ctx.akunStage) PP.ctx.akunStage.av = '';
      const r = o.apply(this, arguments);
      if (av0 && r && typeof r === 'object') { const om = r.mount; r.mount = function (root) {
        const out = om ? om.apply(this, arguments) : undefined;
        setTimeout(() => { try { const rad = root.querySelector('input[name=' + (role === 'guru' ? 'avG' : 'av') + '][value="' + av0 + '"]'); if (!rad) return;
          rad.checked = true; rad.dispatchEvent(new Event('change', { bubbles: true }));
          const f = root.querySelector(role === 'guru' ? '#pfGForm' : '#pfForm'); if (f && f.requestSubmit) f.requestSubmit(); } catch (e) { } }, 80);
        return out; }; }
      return r;
    };
  }
  wrapProfile('profil', 'siswa'); wrapProfile('profil-guru', 'guru');
  { const o = PP.screens.splash; if (o) PP.screens.splash = function () {
    PP.ctx.akunStage = null;
    /* Siapa pun (siswa atau guru) yang sudah masuk lalu kembali ke tampilan awal, WAJIB masuk lagi.
       Bila nama, kelas, dan sekolah yang diisi sama, akun lama dipakai otomatis. */
    try { if (S.data.registered && hasSess()) { try { window.PPServer && PPServer.leave && PPServer.leave(true); } catch (e) {} try { window.PPGuru && PPGuru.setRole && PPGuru.setRole(''); window.PPGuru && PPGuru.logout && PPGuru.logout(); } catch (e) {} try { PP.ctx.isGuru = false; } catch (e) {} logout(); } } catch (e) {}
    return o.apply(this, arguments);
  }; }

  /* ---------- hapus akun ---------- */
  function queueDelete(a) {
    if (!a || !a.key) return; const q = jget(DELQ, []); let room = '', pid = '';
    try { room = window.PPNet && PPNet.room() || ''; pid = window.PPNet && PPNet.id() || ''; } catch (e) {}
    if (!q.some(x => x.key === a.key)) q.push({ key: a.key, sk: a.sk, room, pid, sa: a.sa || '' }); jset(DELQ, q); mirDel(a.key);
  }
  async function removeAccount() {
    const who = whoOf(S.data); try { const a0 = S.data._akun; if (a0) a0.sa = await schAll(S.data.sekolah || ''); } catch (e) {} logEvent('hapus_sendiri', who);
    const a = S.data._akun; if (a && a.key) queueDelete(a); else { try { const d = S.data, role = roleOf(d), key = await accKey(role, nameOf(d), d.sekolah, kelasOf(d)), sk = await schKey(role, d.sekolah); queueDelete({ key, sk }); } catch (e) {} }
    try { window.PPServer && PPServer.leave && PPServer.leave(true); } catch (e) {}
    clearTimeout(pushT); clrSess(); aes = null; lastRec = null; purgeLocal(); try { oreset.call(S); } catch (e) {} purgeLocal(); S.adopt(null);
    try { window.PPNet && PPNet.leave && PPNet.leave(); } catch (e) {}
    try { PP.ctx.isGuru = false; window.PPGuru && PPGuru.setRole && PPGuru.setRole(''); window.PPGuru && PPGuru.logout && PPGuru.logout(); } catch (e) {}
    await flushDel(); PP.go('splash'); PP.ui.toast(isPendingAny() ? 'Akun dihapus di perangkat. Penghapusan di server menunggu koneksi.' : 'Akunmu sudah dihapus dari perangkat dan server.');
  }
  const isPendingAny = () => jget(DELQ, []).length > 0;
  S.reset = function () { const a = S.data._akun; if (a && a.key) { queueDelete(a); clrSess(); setTimeout(flushDel, 0); } return oreset.apply(this, arguments); };
  function injectPin(root) {
    const wrap = root.querySelector('.pgt-wrap') || root.querySelector('.panel'); if (!wrap || !S.data.registered || !S.data._akun || root.querySelector('#akPinBox')) return;
    const has = !!aes, box = document.createElement('div'); box.className = 'pgt-box'; box.id = 'akPinBox';
    box.innerHTML = '<h3 class="pgt-sec">🔐 PIN Akun</h3><p class="small">' + (has ? 'Akunmu <b>terkunci PIN</b>: datanya terenkripsi di server, tidak bisa dibaca atau dipalsukan orang lain.' : 'Belum ada PIN. Dengan PIN, datamu dienkripsi dan tidak bisa dibuka atau dipalsukan orang yang hanya tahu nama dan sekolahmu.') + '</p><div class="row"><button class="btn green" id="akPinSet" type="button">' + (has ? 'Ganti PIN' : 'Buat PIN') + '</button>' + (has ? '<button class="btn" id="akPinOff" type="button">Hapus PIN</button>' : '') + '</div>';
    const first = wrap.querySelector('#akDelBox'); first ? wrap.insertBefore(box, first) : wrap.appendChild(box);
    box.querySelector('#akPinSet').onclick = () => {
      PP.ui.modal('<h3 class="h-title">' + (has ? 'Ganti PIN' : 'Buat PIN') + '</h3><p class="modal-text">PIN 4 sampai 8 angka. <b>Jangan sampai lupa</b>: PIN yang hilang tidak bisa dipulihkan.</p><label class="fld"><span>PIN baru</span><input id="akP1" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></label><label class="fld"><span>Ulangi PIN</span><input id="akP2" type="password" inputmode="numeric" maxlength="8" autocomplete="off"></label><p class="err" id="akPe" hidden></p><div class="row end"><button class="btn" data-close>Batal</button><button class="btn green" id="akPok">Simpan PIN</button></div>');
      PP.$('#akPok').onclick = async () => { const p1 = PP.$('#akP1').value.trim(), p2 = PP.$('#akP2').value.trim(), e = PP.$('#akPe'); if (!validPin(p1)) { e.textContent = 'PIN harus 4 sampai 8 angka.'; e.hidden = false; return; } if (p1 !== p2) { e.textContent = 'Kedua PIN tidak sama.'; e.hidden = false; return; }
        try { aes = await newAes(p1, S.data._akun.key); S.data._akun.pin = 1; osave.call(S); await push(true); PP.ui.close(); PP.ui.toast('PIN tersimpan. Datamu sekarang terenkripsi.'); PP.go('pengaturan'); } catch (x) { e.textContent = 'Gagal membuat PIN di perangkat ini.'; e.hidden = false; } };
    };
    const off = box.querySelector('#akPinOff'); if (off) off.onclick = () => PP.ui.confirm('Hapus PIN? Data akunmu tidak lagi terenkripsi dan bisa dibuka oleh siapa pun yang tahu nama dan sekolahmu.', 'Ya, hapus PIN', async () => { aes = null; S.data._akun.pin = 0; osave.call(S); await push(true); PP.ui.toast('PIN dihapus.'); PP.go('pengaturan'); });
  }
  function injectDelete(root) {
    const wrap = root.querySelector('.pgt-wrap') || root.querySelector('.panel'); if (!wrap || !S.data.registered || root.querySelector('#akDelBox')) return;
    const box = document.createElement('div'); box.className = 'pgt-box pp-akdel'; box.id = 'akDelBox';
    box.innerHTML = '<h3 class="pgt-sec">🗑️ Hapus Akun Saya</h3><p class="small">Menghapus karakter, progres, nilai, dan koinmu dari perangkat ini <b>dan dari server</b>. Tidak bisa dikembalikan.</p><button class="btn red" id="akDel" type="button">Hapus Akun Saya</button>';
    wrap.appendChild(box);
    box.querySelector('#akDel').onclick = () => {
      PP.ui.modal('<h3 class="h-title">Hapus akun?</h3><p class="modal-text">Semua datamu akan dihapus permanen dari perangkat dan server. Ketik <b>HAPUS</b> untuk melanjutkan.</p><label class="fld"><span>Ketik HAPUS</span><input id="akTxt" autocomplete="off"></label><div class="row end"><button class="btn" data-close>Batal</button><button class="btn red" id="akOk" disabled>Hapus Akun</button></div>');
      const t = PP.$('#akTxt'), ok = PP.$('#akOk'); t.addEventListener('input', () => { ok.disabled = t.value.trim().toUpperCase() !== 'HAPUS'; });
      ok.onclick = () => { PP.ui.close(); removeAccount(); };
    };
  }
  { const o = PP.screens.pengaturan; if (o) PP.screens.pengaturan = function () { const r = o.apply(this, arguments); if (r && typeof r === 'object') { const om = r.mount; r.mount = function (root) { if (om) om.apply(this, arguments); try { injectDelete(root); injectPin(root); } catch (e) {} }; } return r; }; }

  /* ---------- keluar / tutup aplikasi → wajib masuk lagi ---------- */
  function logout() { flushSync(); clrSess(); purgeLocal(); S.adopt(null); aes = null; lastRec = null; }
  document.addEventListener('click', e => { if (e.target && e.target.closest && e.target.closest('#exitYes')) logout(); }, true);
  window.addEventListener('pagehide', () => { flushSync(); clrSess(); purgeLocal(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { clearTimeout(pushT); if (canSync()) push(true); } });
  PP.akun = { find, logout, removeAccount, normName, normSchool, normKelas, key: accKey, req, schAll, schKey, online, url, logEvent };
  if (online()) setTimeout(() => { flushDel(); flushLogs(); }, 1500);
})();
