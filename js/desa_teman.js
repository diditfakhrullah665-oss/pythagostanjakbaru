/* =========================================================
   DESA TEMAN-TEMANKU + PETUALANGAN BAB 3 — dua game mandiri di dalam DI SAPA
   Pilihan: game tetap berdiri sendiri (folder desa/ dan petualangan/), dimuat lewat
   <iframe> layar penuh. Alasan: kode game memakai canvas + variabel global sendiri,
   sehingga tidak bentrok dengan namespace PP; guru cukup mengganti desa/data/materi.js;
   dan game masih bisa dibuka sendiri (tanpa aplikasi). Komunikasi lewat postMessage:
     aplikasi -> game : {src:'pp', type:'identity', nama, kelas, sekolah, progres}
     game -> aplikasi : {src:'desa'|'petualangan', type:'ready'|'progress', ...}
   Progres Desa: lokal S.data.desa, bersama PPCloud 'desa/players/{id}' (dibaca guru).
   Rute: #desa, #petualangan, #desa_rekap (khusus guru).
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP) return;
  const S = () => window.PPStore;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TOTAL = 10;                     // jumlah misi di desa/data/materi.js
  const XP_PER_MISI = 5;

  /* ---------- data lokal ---------- */
  function D() {
    const d = S().data; const x = d.desa = d.desa || {};
    x.done = x.done || {}; x.xpDone = x.xpDone || {};
    x.koin = x.koin | 0; x.benar = x.benar | 0; x.total = x.total | 0; x.updated = +x.updated || 0;
    return x;
  }
  const nDone = () => Object.keys(D().done).length;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, +v || 0));

  /* ---------- kirim ke cloud (ringan, ditunda) ---------- */
  let pushT = null;
  function pushCloud() {
    clearTimeout(pushT);
    pushT = setTimeout(() => {
      try {
        const C = window.PPCloud, N = window.PPNet; if (!C || !N) return;
        const d = D(), me = S().data;
        const body = {
          name: String(me.name || 'Siswa').slice(0, 40),
          kelas: String(me.kelas || '').slice(0, 20),
          selesai: clamp(nDone(), 0, TOTAL),
          koin: clamp(d.koin, 0, 1000),
          benar: clamp(d.benar, 0, 100),
          total: clamp(d.total, 0, 100),
          updated: Date.now()
        };
        C.patch('desa/players/' + N.id(), body);
      } catch (e) { }
    }, 1200);
  }

  /* ---------- terima progres dari game ---------- */
  function onProgress(m) {
    const d = D(); let fresh = 0;
    const done = m.done && typeof m.done === 'object' ? m.done : {};
    Object.keys(done).forEach(k => {
      if (!/^[\w-]{1,30}$/.test(k)) return;
      if (!d.done[k]) d.done[k] = 1;
      if (!d.xpDone[k]) { d.xpDone[k] = 1; fresh++; }
    });
    d.koin = Math.max(d.koin, clamp(m.koin, 0, 1000));
    d.benar = Math.max(d.benar, clamp(m.benar, 0, 100));
    d.total = Math.max(d.total, clamp(m.total, 0, 100));
    d.updated = Date.now();
    if (fresh) {
      try { S().addXP(XP_PER_MISI * fresh, true); } catch (e) { }
      try { PP.ui.toast('Misi desa selesai! +' + (XP_PER_MISI * fresh) + ' XP'); } catch (e) { }
    }
    if (nDone() >= TOTAL) { try { S().award('desa10', false); } catch (e) { } }
    try { S().save(); } catch (e) { }
    pushCloud();
  }

  /* ---------- lencana ---------- */
  if (Array.isArray(PP.BADGES) && !PP.BADGES.some(b => b.id === 'desa10'))
    PP.BADGES.push({ id: 'desa10', name: 'Warga Desa Teman', desc: 'Selesaikan 10 misi di Desa Teman-Temanku', icon: 'star_gold' });
  if (Array.isArray(PP.BADGES) && !PP.BADGES.some(b => b.id === 'petualang25'))
    PP.BADGES.push({ id: 'petualang25', name: 'Petualang Keberagaman', desc: 'Selesaikan semua kegiatan Petualangan Bab 3', icon: 'star_gold' });

  /* ---------- layar iframe ---------- */
  function gameScreen(cfg) {
    return function () {
      let onMsg = null, bgm = null, ifr = null;
      return {
        html: `<div class="dsa-wrap" data-ttl="${esc(cfg.title)}"><iframe class="dsa-frame" title="${esc(cfg.title)}" src="${cfg.url}" allow="autoplay; fullscreen" loading="eager"></iframe>
          <button class="dsa-back" id="dsaBack" type="button">← Kembali</button></div>`,
        mount(root) {
          ifr = root.querySelector('.dsa-frame');
          document.body.classList.add('dsa-on');
          try { const A = window.PPAudio; bgm = A && A.curId; if (A && A.stopBgm) A.stopBgm(); } catch (e) { }
          const sendId = () => {
            try {
              const me = S().data, d = D();
              ifr.contentWindow.postMessage({ src: 'pp', type: 'identity', nama: me.name || 'Siswa', kelas: me.kelas || '', sekolah: me.sekolah || '', progres: cfg.key === 'desa' ? { done: d.done, koin: d.koin, benar: d.benar, total: d.total } : {} }, location.origin === 'null' ? '*' : location.origin);
            } catch (e) { }
          };
          onMsg = e => {
            if (!ifr || e.source !== ifr.contentWindow) return;
            if (location.origin !== 'null' && e.origin !== location.origin) return;
            const m = e.data; if (!m || m.src !== cfg.key) return;
            if (m.type === 'ready') sendId();
            else if (m.type === 'refocus') { try { ifr.focus(); ifr.contentWindow.focus(); } catch (e) { } }
            else if (m.type === 'progress') cfg.onProgress(m);
          };
          window.addEventListener('message', onMsg);
          ifr.addEventListener('load', () => { setTimeout(sendId, 80); setTimeout(sendId, 700); });
          root.querySelector('#dsaBack').onclick = () => PP.go('menu');
        },
        unmount() {
          if (onMsg) window.removeEventListener('message', onMsg);
          document.body.classList.remove('dsa-on');
          try { if (ifr) ifr.src = 'about:blank'; } catch (e) { }
          try { const A = window.PPAudio; if (A && A.playBgm) A.playBgm(bgm || (A.curId) || 'menu'); } catch (e) { }
        }
      };
    };
  }
  PP.screens.desa = gameScreen({ key: 'desa', title: 'Desa Teman-Temanku', url: 'desa/index.html', onProgress });
  PP.screens.petualangan = gameScreen({
    key: 'petualangan', title: 'Petualangan Aku dan Teman-Temanku', url: 'petualangan/index.html',
    onProgress(m) {
      const x = S().data.petualangan = S().data.petualangan || {};
      x.selesai = Math.max(x.selesai | 0, clamp(m.selesai, 0, 25)); x.bintang = Math.max(x.bintang | 0, clamp(m.bintang, 0, 100)); x.updated = Date.now();
      if (x.selesai >= 25) { try { S().award('petualang25', false); } catch (e) { } }
      try { S().save(); } catch (e) { }
    }
  });

  /* ---------- rekap guru ---------- */
  PP.screens.desa_rekap = function () {
    let stop = null, rows = [], kf = '';
    const teacher = () => { try { return PP.isTeacher(); } catch (e) { return false; } };
    const ago = t => { if (!t) return '-'; const m = Math.round((Date.now() - t) / 60000); if (m < 1) return 'baru saja'; if (m < 60) return m + ' mnt lalu'; const h = Math.round(m / 60); if (h < 48) return h + ' jam lalu'; return new Date(t).toLocaleDateString('id-ID'); };
    const pct = r => r.total > 0 ? Math.round(r.benar / r.total * 100) : 0;
    const view = () => rows.filter(r => !kf || r.kelas === kf);
    function table(root) {
      const v = view(), kl = Array.from(new Set(rows.map(r => r.kelas).filter(Boolean))).sort();
      root.querySelector('#drBody').innerHTML = `
        <div class="dr-bar"><label>Kelas <select id="drK"><option value="">Semua</option>${kl.map(k => `<option ${k === kf ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></label>
        <span class="small">${v.length} siswa · diperbarui otomatis</span><button class="btn sm" id="drCsv" type="button">Unduh CSV</button></div>
        <div class="dr-scroll"><table class="dr-tbl"><thead><tr><th>No</th><th>Nama</th><th>Kelas</th><th>Misi</th><th>Koin</th><th>Benar percobaan 1</th><th>Diperbarui</th></tr></thead><tbody>
        ${v.length ? v.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.name)}</td><td>${esc(r.kelas)}</td><td><b>${r.selesai}/${TOTAL}</b><div class="dr-bar2"><i style="width:${r.selesai / TOTAL * 100}%"></i></div></td><td>${r.koin}</td><td>${pct(r)}%</td><td>${ago(r.updated)}</td></tr>`).join('') : '<tr><td colspan="7" class="small">Belum ada siswa yang bermain.</td></tr>'}
        </tbody></table></div>`;
      const k = root.querySelector('#drK'); if (k) k.onchange = () => { kf = k.value; table(root); };
      const b = root.querySelector('#drCsv'); if (b) b.onclick = () => {
        const q = x => '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"';
        const csv = '\ufeff' + [['Nama', 'Kelas', 'Misi selesai', 'Koin', 'Benar percobaan pertama (%)', 'Diperbarui']].concat(view().map(r => [r.name, r.kelas, r.selesai + '/' + TOTAL, r.koin, pct(r), r.updated ? new Date(r.updated).toLocaleString('id-ID') : ''])).map(r => r.map(q).join(',')).join('\r\n');
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'rekap_desa_teman_' + new Date().toISOString().slice(0, 10) + '.csv';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      };
    }
    return {
      html: `<div class="wrap narrowish"><div class="panel fill pad"><h2 class="h-title">Rekap Desa Teman-Temanku</h2><div id="drBody"><p class="small">Memuat…</p></div>
        <div class="row center"><button class="btn" data-go="menu" type="button">Kembali ke Menu</button></div></div></div>`,
      mount(root) {
        if (!teacher()) { root.querySelector('#drBody').innerHTML = '<p>Halaman ini khusus guru.</p>'; return; }
        stop = PPCloud.watch('desa/players', v => {
          rows = Object.keys(v || {}).map(id => { const r = v[id] || {}; return { id, name: r.name || '-', kelas: r.kelas || '', selesai: clamp(r.selesai, 0, TOTAL), koin: clamp(r.koin, 0, 1000), benar: clamp(r.benar, 0, 100), total: clamp(r.total, 0, 100), updated: +r.updated || 0 }; })
            .sort((a, b) => (a.kelas || '').localeCompare(b.kelas || '') || a.name.localeCompare(b.name));
          table(root);
        });
      },
      unmount() { if (stop) { stop(); stop = null; } }
    };
  };

  /* ---------- gaya ---------- */
  const css = document.createElement('style'); css.id = 'dsa-css';
  css.textContent = `
  .dsa-wrap{position:fixed;inset:0;z-index:900;background:#8fd16a}
  .dsa-frame{position:absolute;left:0;right:0;bottom:0;top:calc(46px + env(safe-area-inset-top));width:100%;height:calc(100% - 46px - env(safe-area-inset-top));border:0;background:#8fd16a}
  .dsa-wrap::before{content:'';position:absolute;left:0;right:0;top:0;height:calc(46px + env(safe-area-inset-top));background:linear-gradient(#7a4a22,#5c3516);border-bottom:3px solid #2b1a12}
  .dsa-wrap::after{content:attr(data-ttl);position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 15px);font:900 .82rem/1.2 Nunito,system-ui,sans-serif;color:#ffe9b0;pointer-events:none;padding:0 8px 0 118px;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .dsa-back{position:absolute;left:8px;transform:translate3d(0,0,0);top:calc(5px + env(safe-area-inset-top));z-index:2;z-index:2147483000;display:block!important;visibility:visible!important;opacity:1!important;will-change:transform;isolation:isolate;font:800 14px/1 inherit;min-height:36px;padding:0 12px;border-radius:12px;border:3px solid #2b1a12;background:#ffd23d;color:#2b1a12;box-shadow:0 3px 0 #2b1a12;cursor:pointer}
  .dsa-back:active{transform:translate3d(0,2px,0);box-shadow:0 1px 0 #2b1a12}
  body.dsa-on #hud,body.dsa-on #dock,body.dsa-on #calcDock,body.dsa-on #jba-host,body.dsa-on #audioBtn,body.dsa-on #a11yRead,body.dsa-on #wm{display:none!important}
  body.dsa-on #app{position:fixed;inset:0;z-index:50}
  .dr-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0}
  .dr-scroll{overflow:auto;max-height:60vh}
  .dr-tbl{width:100%;border-collapse:collapse;font-size:14px}.dr-tbl th,.dr-tbl td{padding:6px 8px;border-bottom:1px solid rgba(0,0,0,.12);text-align:left}
  .dr-bar2{height:6px;background:rgba(0,0,0,.12);border-radius:4px;margin-top:3px}.dr-bar2 i{display:block;height:100%;background:#38b24a;border-radius:4px}
  .mc-px{width:78%;height:78%;object-fit:contain;image-rendering:pixelated}`;
  document.head.appendChild(css);

  /* ---------- ikon kartu menu (pixel, animasi) ---------- */
  const pxIcon = (src, alt) => `<img class="mc-px" src="${src}" alt="${alt}" loading="lazy">`;
  PP.ICONS = PP.ICONS || {};
  PP.ICONS.m_desa = pxIcon('assets/pixel/karakter/ujang_jalan.gif', 'Desa Teman-Temanku');
  PP.ICONS.m_petualangan = pxIcon('assets/pixel/karakter/bela_jalan.gif', 'Petualangan Bab 3');
  PP.ICONS.m_desa_rekap = pxIcon('assets/pixel/efek/koin_berputar.gif', 'Rekap Desa');
  PP.DESA = { total: TOTAL, data: D, done: nDone };
})();
