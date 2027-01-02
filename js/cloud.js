/* =========================================================
   PPCloud — penyimpanan bersama per ruangan (absen, QR, soal buatan, dll.)
   Path: {root}/rooms/{KODE}/{path}.
   - Bila Firebase diisi: REST (GET/PUT/PATCH/DELETE) + polling ringan.
   - Bila belum diisi: simpanan lokal di perangkat (localStorage) + BroadcastChannel
     antar-tab, supaya fitur tetap bisa dicoba tanpa server.
   Semua galat ditelan; fungsi selalu mengembalikan nilai aman.
   ========================================================= */
(function () {
  'use strict';
  const LK = 'pp_cloud_local_v1';
  const CFG = () => window.PP_FIREBASE || {};
  const N = () => window.PPNet;
  const C = {};
  const bc = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('pp_cloud') : null;
  let local = {};
  try { local = JSON.parse(localStorage.getItem(LK) || '{}') || {}; } catch (e) { local = {}; }
  const saveLocal = () => { try { localStorage.setItem(LK, JSON.stringify(local)); return true; } catch (e) { return false; } };
  C.online = () => !!(N() && N().configured());
  C.room = () => { const n = N(); if (!n) return 'LOKAL'; return n.room() || (n.configured() ? n.defaultRoom() : 'LOKAL'); };
  const clean = p => String(p || '').replace(/^\/+|\/+$/g, '');
  const url = p => `${String(CFG().databaseURL).trim().replace(/\/+$/, '')}/${encodeURIComponent(CFG().root || 'pythagoras')}/rooms/${C.room()}/${clean(p)}.json`;
  C.url = url;
  async function req(method, u, body) {
    const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const t = setTimeout(() => ctl && ctl.abort(), 12000);
    try {
      const r = await fetch(u, { method, headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined, body: body !== undefined ? JSON.stringify(body) : undefined, signal: ctl ? ctl.signal : undefined });
      if (!r.ok) { let tx = ''; try { const raw = await r.text(); try { const j = JSON.parse(raw); tx = String(j && j.error != null ? (typeof j.error === 'object' ? JSON.stringify(j.error) : j.error) : raw); } catch (x) { tx = raw; } } catch (x) { } throw Object.assign(new Error('HTTP ' + r.status), { status: r.status, detail: (tx || '(badan kosong)').slice(0, 90) }); }
      return await r.json();
    } finally { clearTimeout(t); }
  }
  /* ---- simpanan lokal berbentuk pohon ---- */
  const lget = p => { let o = local[C.room()]; for (const k of clean(p).split('/')) { if (!k) continue; if (o == null || typeof o !== 'object') return null; o = o[k]; } return o === undefined ? null : o; };
  const lset = (p, v, merge) => {
    const r = C.room(); local[r] = local[r] || {}; const ks = clean(p).split('/').filter(Boolean);
    if (!ks.length) { local[r] = v || {}; return; }
    let o = local[r]; for (let i = 0; i < ks.length - 1; i++) { if (typeof o[ks[i]] !== 'object' || o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; }
    const k = ks[ks.length - 1];
    if (v === null) delete o[k]; else if (merge && typeof v === 'object' && typeof o[k] === 'object' && o[k]) Object.assign(o[k], v); else o[k] = v;
  };
  /* ---- API ---- */
  C.get = async p => { if (!C.online()) return lget(p); try { return await req('GET', url(p)); } catch (e) { return undefined; } };   // undefined = gagal jaringan
  C.put = async (p, v) => { if (!C.online()) { lset(p, v); const ok = saveLocal(); bc && bc.postMessage({ p }); return ok; } const u = url(p); try { await req('PUT', u, v); C.lastError = ''; return true; } catch (e) { let uji = ''; if (e && e.status === 401 && /^rapor\//.test(clean(p))) { try { const q = 'rapor/pdiag' + Math.random().toString(36).slice(2, 9); await req('PUT', url(q), { n: 'uji', ts: Date.now() }); uji = ' | uji kecil: BERHASIL'; if (v && typeof v === 'object' && !C._bis) { C._bis = 1; const bad = []; for (const kk of Object.keys(v)) { const o = { n: 'uji', ts: Date.now() }; o[kk] = v[kk]; try { await req('PUT', url(q), o); } catch (e3) { bad.push(kk + '=' + JSON.stringify(v[kk]).slice(0, 25)); } } uji += ' | kolom ditolak: ' + (bad.length ? bad.join(', ') : 'tidak ada satu pun') + ' | isi: ' + JSON.stringify(v).slice(0, 120); } req('PUT', url(q), null).catch(() => { }); } catch (e2) { uji = ' | uji kecil: gagal ' + (e2 && e2.status || '?'); } uji += ' | ukuran data ' + JSON.stringify(v).length; } C.lastError = e && e.status ? 'server menolak (kode ' + e.status + (e.detail ? ': ' + e.detail : '') + ' di ' + u.replace(/^https?:\/\//, '').replace(/-default-rtdb\.[^/]+/, '').replace(/\.json$/, '') + uji + ')' : (e && e.name === 'AbortError' ? 'koneksi terlalu lambat' : 'tidak ada koneksi internet'); return false; } };
  C.patch = async (p, v) => { if (!C.online()) { lset(p, v, true); const ok = saveLocal(); bc && bc.postMessage({ p }); return ok; } try { await req('PATCH', url(p), v); return true; } catch (e) { return false; } };
  C.del = async p => { if (!C.online()) { lset(p, null); const ok = saveLocal(); bc && bc.postMessage({ p }); return ok; } try { await req('DELETE', url(p)); return true; } catch (e) { return false; } };
  C.keys = async p => {               // hanya nama kunci (hemat kuota), untuk daftar besar seperti galeri QR
    if (!C.online()) { const o = lget(p); return o && typeof o === 'object' ? Object.keys(o) : []; }
    try { const o = await req('GET', url(p) + '?shallow=true'); return o ? Object.keys(o) : []; } catch (e) { return undefined; }
  };
  /* watch: panggil cb(nilai) saat pertama dan setiap berubah. Mengembalikan fungsi berhenti. */
  C.watch = function (p, cb, ms) {
    let stop = false, last = '\u0000', busy = false, t = null;
    const tick = async () => {
      if (stop || busy) return; busy = true;
      try { const v = await C.get(p); if (v !== undefined) { const s = JSON.stringify(v); if (s !== last) { last = s; if (!stop) cb(v); } } } catch (e) { }
      busy = false;
    };
    tick(); t = setInterval(() => { if (!document.hidden) tick(); }, ms || 4000);
    const onMsg = () => tick(); bc && bc.addEventListener('message', onMsg);
    const onStore = e => { if (e.key === LK) { try { local = JSON.parse(e.newValue || '{}') || {}; } catch (x) { } tick(); } };
    window.addEventListener('storage', onStore);
    return () => { stop = true; clearInterval(t); bc && bc.removeEventListener('message', onMsg); window.removeEventListener('storage', onStore); };
  };
  C.uid = () => 'k' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  window.PPCloud = C;
})();
