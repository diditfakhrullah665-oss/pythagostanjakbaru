/* =========================================================
   NPC PEMANDU ANIMASI — mengganti maskot statis (Pak Guru / burung hantu) dengan
   tokoh pixel animasi (assets/pixel/npc/*.gif) yang berbicara di setiap layar.
   Nama tokoh dan GIF dari paket "Pixel Assets NPC Pembelajaran".
   ========================================================= */
(function () {
  'use strict';
  const PP = window.PP; if (!PP || !PP.guide) return;
  const NAMA = {"bu_sapa": "Bu Sapa", "pak_tuju": "Pak Tuju", "kiki_kunci": "Kiki Kunci", "bu_profil": "Bu Pancasila", "ceka_cek": "Ceka Cek", "dina_gambar": "Dina Gambar", "pak_cerdas": "Pak Cerdas", "pak_paham": "Pak Paham", "kak_cerita": "Kak Cerita", "bu_baca": "Bu Baca", "pak_amat": "Pak Amat", "mas_karya": "Mas Karya", "pasti_pasang": "Pasti Pasang", "kak_nada": "Kak Nada", "mbak_puisi": "Mbak Puisi", "pak_pantun": "Pak Pantun", "kak_main": "Kak Main", "dik_simak": "Dik Simak", "tebak_teki": "Tebak Teki", "prof_kaya": "Prof Kaya", "kak_tahu": "Kak Tahu", "bu_tuntas": "Bu Tuntas", "kak_latih": "Kak Latih", "bu_refleksi": "Bu Refleksi", "pak_jawab": "Pak Jawab"};
  const PER_LAYAR = { menu: 'bu_sapa', tujuan: 'pak_tuju', materi_hub: 'kak_cerita', materi: 'bu_baca', peta: 'pak_cerdas', kuis: 'kak_latih', games: 'kak_main', refleksi: 'bu_refleksi', nilai: 'bu_tuntas', finish: 'bu_tuntas', jelajah: 'prof_kaya', pendahuluan: 'bu_sapa', absen: 'ceka_cek', papan: 'kak_tahu', lomba: 'mas_karya', presentasi: 'mas_karya', pengaturan: 'kiki_kunci' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const route = () => String(location.hash || '').replace(/^#/, '').split('-')[0] || 'menu';
  const old = PP.guide;
  PP.guide = function (text, who) {
    try {
      const id = (who && NAMA[who]) ? who : (PER_LAYAR[route()] || 'bu_sapa');
      return `<div class="guide hide-short npc-guide"><div class="guide-pic npc-pic"><img class="npc-gif" src="assets/pixel/npc/${id}_bicara.gif" alt="${esc(NAMA[id])}" width="64" height="100" loading="lazy" decoding="async"></div>
        <div class="panel guide-bubble"><b class="guide-name">${esc(NAMA[id])}</b><p>${text}</p></div></div>`;
    } catch (e) { return old.apply(this, arguments); }
  };
  PP.NPC = { nama: NAMA, perLayar: PER_LAYAR };
  const st = document.createElement('style'); st.id = 'npc-css';
  st.textContent = `.npc-guide .guide-pic{display:flex;align-items:flex-end;justify-content:center}
  .npc-gif{height:clamp(64px,16vh,110px);width:auto;image-rendering:pixelated;filter:drop-shadow(0 4px 0 rgba(0,0,0,.18));animation:npcBob 2.4s ease-in-out infinite}
  @keyframes npcBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
  .npc-guide .guide-bubble{position:relative;animation:npcPop .5s cubic-bezier(.2,1.4,.4,1) both}
  @keyframes npcPop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}
  @media (prefers-reduced-motion:reduce){.npc-gif,.npc-guide .guide-bubble{animation:none}}`;
  document.head.appendChild(st);
  /* ---------- tokoh pemandu melayang di layar lain ---------- */
  const TIP = {
    materi_hub: ['Pilih satu bab. Baca pelan-pelan, ya!', 'Setiap pelajaran punya gambar dan kegiatan seru.'],
    materi: ['Geser ke bawah untuk membaca semuanya.', 'Ada kegiatan kecil di akhir. Ayo coba!'],
    tujuan: ['Ini hal-hal yang akan kamu pelajari.'],
    kuis: ['Baca soal dengan teliti, lalu pilih jawabanmu.', 'Tenang, kamu pasti bisa!'],
    games: ['Pilih permainan. Desa Teman-Temanku seru sekali!'],
    refleksi: ['Ceritakan apa yang kamu rasakan hari ini.'],
    nilai: ['Lihat bintang dan lencana yang sudah kamu kumpulkan!']
  };
  let tipI = 0;
  /* Maskot dipasang SEKALI di <body> (bukan di dalam #app yang dirender ulang), balon bicara tetap tampil,
     dan isinya hanya diganti saat pindah layar. Jadi tidak timbul-hilang lagi. */
  function mascot() {
    const sc = document.body.dataset.screen, app = document.getElementById('app');
    let d = document.getElementById('npcFloat');
    const sembunyi = !app || !TIP[sc] || document.body.classList.contains('dsa-on') || document.body.classList.contains('dn-on') || app.querySelector('.npc-gif');
    if (sembunyi) { if (d && !d.hidden) d.hidden = true; return; }
    const id = PER_LAYAR[sc] || 'bu_sapa';
    if (!d) {
      d = document.createElement('div'); d.id = 'npcFloat'; d.className = 'npc-float hide-short';
      d.innerHTML = '<div class="npc-say" role="status"></div><img class="npc-gif" width="64" height="100" decoding="async" alt="">';
      d.onclick = () => { const t = TIP[d.dataset.sc] || []; if (t.length) d.querySelector('.npc-say').textContent = t[tipI++ % t.length]; };
      document.body.appendChild(d);
    }
    if (d.hidden) d.hidden = false;
    if (d.dataset.sc !== sc) {
      d.dataset.sc = sc; const tips = TIP[sc];
      d.querySelector('.npc-say').textContent = tips[tipI++ % tips.length];
      const im = d.querySelector('img'); im.src = 'assets/pixel/npc/' + id + '_bicara.gif'; im.alt = NAMA[id];
    }
  }
  new MutationObserver(() => { clearTimeout(mascot._t); mascot._t = setTimeout(mascot, 160); }).observe(document.body, { attributes: true, attributeFilter: ['data-screen', 'class'] });
  window.addEventListener('hashchange', () => setTimeout(mascot, 300));
  setTimeout(mascot, 600);
  const st2 = document.createElement('style');
  st2.textContent = `.npc-float{position:fixed;left:calc(14px + env(safe-area-inset-left));bottom:calc(10px + env(safe-area-inset-bottom));z-index:35;display:flex;align-items:flex-end;gap:6px;pointer-events:auto;cursor:pointer}
  .npc-float .npc-gif{height:clamp(56px,13vh,92px)}
  .npc-say{max-width:190px;background:#fff8e1;color:#2b1a12;border:3px solid #2b1a12;border-radius:14px;padding:6px 10px;font:700 13px/1.25 inherit;box-shadow:0 3px 0 rgba(0,0,0,.25);margin-bottom:34px;order:2;transition:opacity .4s,transform .4s}
  .npc-float[hidden]{display:none!important}
  @media (max-height:520px){.npc-float{display:none}}`;
  document.head.appendChild(st2);
})();
