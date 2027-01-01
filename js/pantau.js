/* =========================================================
   PPPantau — pantau siswa yang sedang terhubung (online) secara langsung.
   SISI SISWA/GURU: setiap akun yang sudah masuk mengirim "sinyal aktif" ke
     rooms/{KODE}/online/{id} = {n, k, sk, a (kegiatan), g (kelompok), r ('g'|'s'), h (1 = di latar belakang), x (1 = keluar), ts (waktu server)}
     - saat fitur apa pun dibuka (ikut PPJejak.buka, termasuk game, kuis, rumah ibadah di Desa)
     - tiap 25 detik selama aplikasi terbuka
     - saat aplikasi ke latar belakang / ditutup
   SISI GURU: tab "Pantau Langsung" di Rekap Nilai menampilkan semua siswa.
     Titik HIJAU = aktif, KUNING = aplikasi di latar belakang, ABU = tidak terhubung.
   Made by Didit Fakhrullah
   ========================================================= */
(function () {
  'use strict';
  const P = window.PPPantau = {};
  const C = () => window.PPCloud, S = () => window.PPStore;
  const now = () => Date.now();
  const BATAS = 75000;                          // lebih dari ini tanpa sinyal = tidak terhubung
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const isGuru = () => { try { return !!(window.PP && PP.isTeacher && PP.isTeacher()); } catch (e) { return false; } };
  let cur = { l: 'Menu Utama', g: '' }, off = null, timer = 0, beat = 0, sending = false;

  const ready = () => {
    try { return !!(S() && S().data && S().data.registered && window.PPNet && window.PPRapor && C() && C().online()); } catch (e) { return false; }
  };
  const rec = (extra) => {
    const m = PPRapor.mine();
    return Object.assign({
      n: String(m.n || 'Pemain').slice(0, 40), k: String(m.k || '').slice(0, 12), sk: String(m.sk || '').slice(0, 60),
      a: String(cur.l || '').slice(0, 60), g: String(cur.g || '').slice(0, 30), r: isGuru() ? 'g' : 's',
      h: document.hidden ? 1 : 0, ts: { '.sv': 'timestamp' }
    }, extra || {});
  };
  P.kirim = async function () {
    if (!ready() || sending) return false;
    sending = true;
    try {
      const id = PPNet.id(), ok = await C().put('online/' + id, rec());
      if (ok && isGuru() && off === null) P.sinkron();
      return ok;
    } catch (e) { return false; } finally { sending = false; }
  };
  /* selisih jam perangkat guru dengan jam server (agar "aktif" dihitung adil walau jam HP berbeda) */
  P.sinkron = async function () {
    try { const t = await C().get('online/' + PPNet.id() + '/ts'); if (typeof t === 'number') off = t - now(); } catch (e) { }
  };
  const tunda = () => { clearTimeout(timer); timer = setTimeout(P.kirim, 1200); };

  /* dipanggil tiap fitur dibuka (lewat PPJejak.buka) */
  P.aktif = function (label, grup) { try { if (label) { cur = { l: label, g: grup || '' }; tunda(); } } catch (e) { } };
  const verb = g => /Kuis|Game|Tugas|Asesmen|Station|Puzzle/i.test(g || '') ? 'Mengerjakan ' : 'Mengakses ';
  P.teks = (l, g) => l ? verb(g) + l : 'Sedang membuka aplikasi';

  /* ---- pasang ke pencatat fitur ---- */
  const pasang = () => {
    const J = window.PPJejak; if (!J || J._pantau) return !!(J && J._pantau);
    const asli = J.buka; J._pantau = 1;
    J.buka = function (id, l, g) { try { P.aktif(l, g); } catch (e) { } return asli.apply(this, arguments); };
    return true;
  };
  let tries = 0; const iv = setInterval(() => { if (pasang() || ++tries > 40) clearInterval(iv); }, 250);

  setInterval(() => { if (!document.hidden) P.kirim(); }, 25000);
  setTimeout(P.kirim, 3000);
  document.addEventListener('visibilitychange', () => { clearTimeout(timer); P.kirim(); });
  window.addEventListener('online', () => P.kirim());
  window.addEventListener('pagehide', () => {
    try {
      if (!ready()) return;
      fetch(C().url('online/' + PPNet.id()), { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(rec({ x: 1, h: 1 })) });
    } catch (e) { }
  });

  /* ---- TAMPILAN GURU ---- */
  const CSS = '.pt-sum{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:4px 0 10px}.pt-chip{padding:5px 12px;border-radius:999px;font-weight:800;font-size:.85rem;background:#fff4;border:1px solid #0002}.pt-chip.on{background:#dff7e3;color:#14702e;border-color:#14702e55}.pt-chip.aw{background:#fff3cd;color:#8a6100;border-color:#8a610055}.pt-chip.of{background:#eee;color:#666}' +
    '.pt-list{display:flex;flex-direction:column;gap:6px}.pt-row{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;background:#fff8;border:1px solid #0001}.pt-row.on{background:#eaf9ed;border-color:#2fa35566}.pt-row.aw{background:#fff9e0}' +
    '.pt-dot{flex:none;width:14px;height:14px;border-radius:50%;background:#b8b8b8;box-shadow:0 0 0 2px #fff}.pt-row.on .pt-dot{background:#21c24a;animation:ptp 1.6s infinite}.pt-row.aw .pt-dot{background:#f2b705}' +
    '@keyframes ptp{0%{box-shadow:0 0 0 2px #fff,0 0 0 2px #21c24a88}70%{box-shadow:0 0 0 2px #fff,0 0 0 9px #21c24a00}100%{box-shadow:0 0 0 2px #fff,0 0 0 2px #21c24a00}}' +
    '.pt-n{font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:0 1 auto}.pt-row.on .pt-n{color:#14702e}.pt-k{flex:none;font-size:.72rem;font-weight:800;padding:2px 7px;border-radius:8px;background:#0001}.pt-g{flex:none;font-size:.7rem;font-weight:800;padding:2px 7px;border-radius:8px;background:#7b3fb8;color:#fff}' +
    '.pt-a{margin-left:auto;text-align:right;font-size:.85rem;min-width:0;flex:1 1 40%;overflow:hidden;text-overflow:ellipsis}.pt-row.on .pt-a{color:#14702e;font-weight:700}.pt-row.of .pt-a{color:#888}' +
    '@media(max-width:560px){.pt-row{flex-wrap:wrap}.pt-a{flex:1 1 100%;text-align:left;margin-left:24px}}@media(prefers-reduced-motion:reduce){.pt-dot{animation:none!important}}';
  const css = () => { if (document.getElementById('pt-css')) return; const s = document.createElement('style'); s.id = 'pt-css'; s.textContent = CSS; document.head.appendChild(s); };
  const lalu = ms => { const m = Math.max(1, Math.round(ms / 60000)); if (m < 60) return m + ' menit lalu'; const j = Math.round(m / 60); if (j < 24) return j + ' jam lalu'; return Math.round(j / 24) + ' hari lalu'; };

  /* gabungkan daftar siswa (rapor) dengan sinyal aktif */
  P.gabung = function (rows, pres, offset) {
    const t = now() + (offset || 0), map = {};
    (rows || []).forEach(r => { map[r.id] = { id: r.id, n: r.n, k: r.k, guru: r.k === 'GURU', ts: 0, a: '', g: '', st: 'of', sinyal: false, rts: r.ts || 0 }; });
    Object.keys(pres || {}).forEach(id => {
      const p = pres[id]; if (!p || typeof p !== 'object') return;
      const m = map[id] || (map[id] = { id, n: p.n || 'Pemain', k: p.k || '', guru: p.r === 'g' || p.k === 'GURU', rts: 0 });
      m.n = p.n || m.n; m.k = p.k || m.k; m.guru = m.guru || p.r === 'g'; m.ts = +p.ts || 0; m.a = p.a || ''; m.g = p.g || ''; m.sinyal = true;
      const umur = t - m.ts;
      m.umur = umur; m.st = (!p.x && umur <= BATAS) ? (p.h ? 'aw' : 'on') : 'of';
    });
    return Object.keys(map).map(k => map[k]).filter(m => m.st !== 'of' || !m.sinyal || (t - m.ts) < 86400000 * 3 || m.rts);
  };

  P.draw = function (box, opt) {
    opt = opt || {}; css();
    let stop = false, rows = opt.rows || [], pres = {}, kf = '', q = '', last = '';
    box.innerHTML = '<div class="pt-sum" id="ptS"></div><div class="ab-bar"><label class="ab-f">Kelas<select id="ptK"></select></label><label class="ab-f">Cari nama<input id="ptQ" type="search" placeholder="Nama siswa"></label><button class="btn sm" id="ptR">↻ Muat ulang</button></div><div class="pt-list" id="ptL"></div><p class="small" style="margin:10px 2px 0">Hijau = sedang aktif. Kuning = aplikasi dibuka tetapi di latar belakang. Abu = tidak terhubung. Diperbarui otomatis tiap 8 detik.</p>';
    const $ = s => box.querySelector(s);
    const kelasList = () => Array.from(new Set(rows.concat(Object.keys(pres).map(i => pres[i])).map(r => r.k).filter(Boolean))).sort();
    const fillK = () => { const sel = $('#ptK'); if (!sel) return; const ks = kelasList(); sel.innerHTML = '<option value="">Semua kelas</option>' + ks.map(k => '<option ' + (k === kf ? 'selected' : '') + ' value="' + esc(k) + '">' + esc(k === 'GURU' ? 'Guru' : k) + '</option>').join(''); };
    const render = () => {
      if (stop) return;
      let list = P.gabung(rows, pres, off);
      if (kf) list = list.filter(m => m.k === kf);
      if (q) list = list.filter(m => String(m.n).toLowerCase().includes(q));
      const ord = { on: 0, aw: 1, of: 2 };
      list.sort((a, b) => ord[a.st] - ord[b.st] || String(a.n).localeCompare(String(b.n)));
      const on = list.filter(m => m.st === 'on').length, aw = list.filter(m => m.st === 'aw').length;
      $('#ptS').innerHTML = '<span class="pt-chip on">🟢 ' + on + ' aktif</span><span class="pt-chip aw">🟡 ' + aw + ' di latar belakang</span><span class="pt-chip of">⚪ ' + (list.length - on - aw) + ' tidak terhubung</span>';
      const html = list.length ? list.map(m => {
        let a;
        if (m.st === 'on') a = '● ' + esc(P.teks(m.a, m.g));
        else if (m.st === 'aw') a = 'Aplikasi di latar belakang · terakhir: ' + esc(m.a || 'menu utama');
        else a = m.sinyal ? 'Tidak terhubung · terakhir aktif ' + lalu(m.umur) + (m.a ? ' (' + esc(m.a) + ')' : '') : 'Belum pernah terlihat online';
        return '<div class="pt-row ' + m.st + '"><span class="pt-dot"></span><span class="pt-n">' + esc(m.n) + '</span>' + (m.guru ? '<span class="pt-g">Guru</span>' : (m.k ? '<span class="pt-k">' + esc(m.k) + '</span>' : '')) + '<span class="pt-a">' + a + '</span></div>';
      }).join('') : '<p class="small">Belum ada siswa yang masuk. Siswa yang login akan muncul di sini.</p>';
      if (html !== last) { last = html; $('#ptL').innerHTML = html; }
    };
    const ambil = async () => {
      if (stop) return;
      try {
        if (!C().online()) { $('#ptL').innerHTML = '<p class="small"><b>⚠️ Mode lokal:</b> Firebase belum tersambung, jadi siswa lain tidak bisa dipantau.</p>'; return; }
        if (off === null) await P.sinkron();
        const v = await C().get('online');
        if (v === undefined) { $('#ptS').innerHTML = '<span class="pt-chip of">⚠️ Gagal mengambil data (' + esc(C().lastError || 'koneksi') + ')</span>'; return; }
        pres = v || {}; fillK(); render();
      } catch (e) { }
    };
    P.kirim();
    fillK(); render(); ambil();
    const iv = setInterval(() => { if (!document.hidden) ambil(); }, 8000);
    $('#ptK').onchange = e => { kf = e.target.value; render(); };
    $('#ptQ').oninput = e => { q = e.target.value.trim().toLowerCase(); render(); };
    $('#ptR').onclick = () => { last = ''; ambil(); };
    const tick = setInterval(render, 5000);                 // umur sinyal terus berjalan walau data belum berubah
    return () => { stop = true; clearInterval(iv); clearInterval(tick); };
  };
  P._t = { BATAS };
})();
