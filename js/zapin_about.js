/* =========================================================
   DI SAPA — Tentang, nilai jual & pantun pembuka
   1) Layar "Tentang DI SAPA" (tombol di layar pembuka + tautan di Panduan)
   2) Kalimat nilai jual (di Tentang & Panduan)
   3) Pantun pembuka — tampil SEKALI saat aplikasi pertama dibuka
   Mengubah teks? Cari bagian "ISI TEKS" di bawah. Dimuat setelah icons_pro.js.
   ========================================================= */
(function () {
  'use strict';
  if (!window.PP) return;

  /* ---------------- ISI TEKS (boleh diubah) ---------------- */
  const NILAI_JUAL = 'Belajar Bersama, Berteman Tanpa Membeda-bedakan! Hobi, ciri fisik, dan keberagaman agama.';
  const PANTUN = [
    'Burung serindit terbang ke taman,',
    'Hinggap sebentar di pohon jati.',
    'Walau berbeda kita berteman,',
    'Saling menyayangi sepenuh hati.'
  ];
  const PT_T = [3.3, 6.2, 9.15, 10.6];          // detik kemunculan tiap baris, selaras dengan suara pantun
  const KEPANJANGAN = [
    ['DI', 'Digital Interaktif', 'Dipakai lewat HP, tablet, atau komputer, dengan kuis, game, dan tantangan yang memberi umpan balik langsung.'],
    ['SA', 'Sahabat', 'Belajar bersama, berteman tanpa membeda-bedakan: setiap teman berharga.'],
    ['PA', 'Pancasila', 'Materi inti: hobi, ciri fisik, dan keberagaman agama (Pendidikan Pancasila Kelas II, Bab 3).']
  ];
  const BUDAYA = [
    ['🧒', 'Lima anak bergandengan', 'Lima anak dengan ciri berbeda saling berpegangan tangan: berbeda-beda tetapi tetap rukun, saling sayang, dan saling membantu.'],
    ['⭐', 'Bintang', 'Bintang emas melambangkan Ketuhanan Yang Maha Esa: cahaya yang menuntun anak-anak berbuat baik kepada teman.'],
    ['❤️', 'Hati', 'Hati merah melambangkan rasa sayang, tolong-menolong, dan menghargai teman.'],
    ['🌤️', 'Langit cerah dan rumput hijau', 'Semangat belajar yang riang dan lingkungan sekolah yang tumbuh dan damai bersama.']
  ];
  const WARNA = 'Biru langit (semangat belajar), kuning bintang (cahaya), merah hati (sayang teman), dan hijau rumput (tumbuh bersama).';
  const KREDIT = 'Dibuat oleh Didit Fakhrullah';
  /* --------------------------------------------------------- */

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- 1. Layar Tentang (modal) ---------- */
  function tentangHTML() {
    return `<div class="zp-about">
      <img class="zp-ab-logo" src="assets/img/disapa_logo_lengkap.svg" alt="DI SAPA — Digital Interaktif Sahabat Pancasila">
      <p class="zp-ab-tag">${esc(NILAI_JUAL)}</p>
      <h3 class="zp-ab-h">Arti nama DI SAPA</h3>
      <ul class="zp-ab-kp">${KEPANJANGAN.map(k => `<li><span class="zp-ab-l">${k[0]}</span><div><b>${esc(k[1])}</b><p>${esc(k[2])}</p></div></li>`).join('')}</ul>
      <h3 class="zp-ab-h">Makna lambang</h3>
      <ul class="zp-ab-bd">${BUDAYA.map(b => `<li><span class="zp-ab-e">${b[0]}</span><div><b>${esc(b[1])}</b><p>${esc(b[2])}</p></div></li>`).join('')}</ul>
      <p class="zp-ab-warna">🎨 ${esc(WARNA)}</p>
      <p class="zp-ab-kredit">${esc(KREDIT)} · DI SAPA</p>
      <div class="row end"><button class="btn green" data-act="zapin-lembar">📄 Lembar Identitas</button><button class="btn gold" data-close>Tutup</button></div>
    </div>`;
  }
  PP.acts = PP.acts || {};
  PP.acts['zapin-lembar'] = () => { try { PP.ui.close(); } catch (e) { } if (PP.zapinIdentitas) PP.zapinIdentitas(); };
  PP.acts['show-tentang'] = () => { PP.ui.modal(tentangHTML(), { cls: 'zp-about-card' }); setTimeout(() => { const c = document.querySelector('.zp-about-card'); if (c) c.scrollTop = 0; }, 0); };

  /* tombol "Tentang" di layar pembuka (sesudah tombol Suara) */
  try {
    const base = PP.screens.splash;
    PP.screens.splash = function () {
      const r = base.apply(this, arguments);
      if (r && typeof r.html === 'string' && r.html.indexOf('show-tentang') < 0) {
        const ic = '<span class="zi"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.500" fill="#ffd23f" stroke="#10181c" stroke-width="2.200"/><path d="M16 14.500V23" stroke="#10181c" stroke-width="3.400" stroke-linecap="round"/><circle cx="16" cy="9.800" r="2.200" fill="#10181c"/></svg></span>';
        r.html = r.html.replace(/(<button[^>]*data-act="audio-toggle"[\s\S]*?<\/button>)/, '$1<button class="btn zp-about" data-act="show-tentang">' + ic + '<span class="zt">Tentang</span></button>');
      }
      return r;
    };
  } catch (e) { }

  /* ---------- 2. Nilai jual & tautan Tentang di modal Panduan ---------- */
  function decoratePanduan(root) {
    const pm = root.querySelector && root.querySelector('.panduan-modal');
    if (!pm || pm.querySelector('.zp-nilai')) return;
    const h = pm.querySelector('h2'); if (!h) return;
    const box = document.createElement('div'); box.className = 'zp-nilai';
    box.innerHTML = '<p>' + esc(NILAI_JUAL) + '</p><button type="button" class="btn gold" data-act="show-tentang">ℹ️ Tentang DI SAPA</button>';
    h.insertAdjacentElement('afterend', box);
  }

  /* ---------- 3. Pantun pembuka (sekali saja) ---------- */
  const KEY = 'zapin_pantun_v1';
  let seen = false;                            // pantun tampil setiap aplikasi dibuka / kembali ke layar awal
  window.ZP_HOLD = true;            // tahan video tutor pembuka sampai pantun selesai
  const release = () => { window.ZP_HOLD = false; try { window.PPTutor && PPTutor.replay && PPTutor.replay('splash'); } catch (e) { } };

  function showPantun() {
    if (document.getElementById('zpPantun')) return;
    const el = document.createElement('div'); el.id = 'zpPantun'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Pantun pembuka');
    const BR = [['D', '#2f7fe0'], ['I', '#2f7fe0'], [' ', ''], ['S', '#ef4444'], ['A', '#f59e0b'], ['P', '#22a559'], ['A', '#2f7fe0']]
      .map((c, i) => c[1] ? `<span style="--c:${c[1]};--i:${i}">${c[0]}</span>` : '<span class="gap"></span>').join('');
    const SP = [8, 90, 16, 80, 50, 4].map((x, i) => `<i class="zp-sp" style="left:${x}%;top:${[6, 14, 70, 78, 92, 40][i]}%;--d:${i * .6}s">${['✦', '★', '✦', '★', '✦', '✨'][i]}</i>`).join('');
    el.innerHTML = `<div class="zp-stage"><div class="zp-pt-card">${SP}<div class="zp-pt-top" style="--d:.2s">Pantun Pembuka</div>
      <div class="zp-brand" style="--d:1.5s">${BR}</div>
      <div class="zp-pt-lines">${PANTUN.map((l, i) => `<p style="--d:${PT_T[i]}s">${esc(l)}</p>`).join('')}</div>
      <button class="btn xl gold zp-pt-go" type="button" style="--d:11.4s">▶ Mulai Belajar</button></div></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('on'));
    /* suara pantun: diputar begitu pantun tampil (pengguna sudah mengetuk "Mulai Belajar" di layar loading) */
    let au = null;
    try {
      au = new Audio('assets/audio/sfx/pantun_pembuka.mp3'); au.preload = 'auto'; au.volume = 1;
      const pr = au.play(); if (pr && pr.catch) pr.catch(() => { const once = () => { try { au.play(); } catch (e) { } removeEventListener('pointerdown', once, true); }; addEventListener('pointerdown', once, true); });
    } catch (e) { }
    const go = el.querySelector('.zp-pt-go');
    let armedGo = false; setTimeout(() => { armedGo = true; go.classList.add('rdy'); }, 11400);
    go.addEventListener('click', (ev) => { if (!armedGo) { ev.preventDefault(); return; } try { if (au) { au.pause(); au = null; } } catch (e) { } el.classList.remove('on'); setTimeout(() => el.remove(), 350); release(); });
    setTimeout(() => go.focus && go.focus(), 11600);
  }

  function ready() {
    return document.body.dataset.screen === 'splash' && !document.getElementById('ppLoad') && !document.querySelector('#modal:not([hidden])');
  }
  function init() {
    // modal Panduan
    const m = document.getElementById('modal');
    if (m) new MutationObserver(() => decoratePanduan(m)).observe(m, { childList: true });
    let armed = false;
    function arm() {
      if (armed) return; armed = true; window.ZP_HOLD = true; let tries = 0;
      const iv = setInterval(() => {
        tries++;
        if (ready()) { clearInterval(iv); armed = false; showPantun(); }
        else if (tries > 300) { clearInterval(iv); armed = false; release(); }      // 90 dtk: jangan menahan tutor selamanya
      }, 300);
    }
    arm();
    /* keluar (logout) lalu kembali ke layar awal: pantun muncul lagi */
    let prev = document.body.dataset.screen || '';
    setInterval(() => { const cur = document.body.dataset.screen || ''; if (prev && cur === 'splash' && !/^(splash|capaian|petunjuk|profil|profil-guru|masuk)$/.test(prev)) arm(); if (cur) prev = cur; }, 300);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
