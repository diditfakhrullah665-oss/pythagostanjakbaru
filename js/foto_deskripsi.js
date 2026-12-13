/* Deskripsi otomatis foto di Presentasi Kelas.
   Cara kerja: foto yang tampil di slide dibaca dengan OCR (Tesseract.js, berjalan di peramban, tanpa server/akun)
   lalu isinya dirangkum menjadi keterangan: nomor kartu, judul, skenario, ukuran, tugas, topik.
   Hasil disimpan di perangkat (localStorage) per foto, jadi pembacaan kedua kali langsung muncul.
   Catatan: ini PEMBACA TEKS pada foto, bukan AI pengenal gambar. Foto tanpa tulisan hanya diberi keterangan umum.
   Dimuat SETELAH presentasi_pro.js. Berkas pustaka: lib/ocr/ (tesseract.min.js, worker.min.js, core, lang/). */
(function () {
  'use strict';
  if (window.PPFotoDesk) return;
  const BASE = new URL('lib/ocr/', document.baseURI).href;
  const LS = 'pp_fotodesk_v2';
  let cache = {}; try { cache = JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { cache = {}; }
  const save = () => { try { const k = Object.keys(cache); if (k.length > 60) k.slice(0, k.length - 60).forEach(x => delete cache[x]); localStorage.setItem(LS, JSON.stringify(cache)); } catch (e) { } };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hash = s => { let h = 5381; const n = s.length, st = Math.max(1, (n / 4000) | 0); for (let i = 0; i < n; i += st) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return n + ':' + (h >>> 0).toString(36); };

  /* ---------- OCR ---------- */
  let libP = null, worker = null, wP = null, onProg = null;
  const loadLib = () => libP || (libP = new Promise((res, rej) => {
    if (window.Tesseract) return res();
    const s = document.createElement('script'); s.src = BASE + 'tesseract.min.js'; s.onload = res; s.onerror = () => { libP = null; rej(new Error('Pustaka baca foto gagal dimuat')); }; document.head.appendChild(s);
  }));
  const getWorker = () => wP || (wP = loadLib().then(() => window.Tesseract.createWorker(['ind', 'eng'], 1, {
    workerPath: BASE + 'worker.min.js', corePath: BASE, langPath: BASE + 'lang', gzip: true, workerBlobURL: false,
    logger: m => { if (onProg && m && m.status) onProg(m); }
  })).then(w => (worker = w)).catch(e => { wP = null; throw e; }));

  async function prep(url) {
    const img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('Foto tidak bisa dibaca')); i.src = url; });
    const W = img.naturalWidth, H = img.naturalHeight, sc = Math.min(2, 1800 / Math.max(W, H)), c = document.createElement('canvas');
    c.width = Math.round(W * sc); c.height = Math.round(H * sc);
    const x = c.getContext('2d'); x.filter = 'grayscale(1) contrast(1.35)'; x.drawImage(img, 0, 0, c.width, c.height);
    return { c, W, H };
  }

  /* ---------- rangkum teks hasil OCR ---------- */
  const letters = s => (s.match(/[a-zA-Z]/g) || []).length;
  const clean = s => s.replace(/[|_~=<>«»\\]+/g, ' ').replace(/\s+/g, ' ').trim();
  function ringkas(text, W, H) {
    const lines = String(text || '').split(/\n+/).map(clean).filter(l => letters(l) >= 3 || /\d/.test(l) && l.length > 3);
    const all = lines.join('\n'), chips = [], out = { chips, rows: [], teks: lines.filter(l => letters(l) >= 4).slice(0, 6).join(' · ') };
    const kasus = /kasus\s*#?\s*(\d{1,2})/i.exec(all); if (kasus) chips.push('📁 Berkas Kasus #' + String(kasus[1]).padStart(2, '0'));
    const misi = /\bmisi\s*([1-9])\b/i.exec(all); if (misi) chips.push('🎯 Misi ' + misi[1]);
    let judul = '';
    { let on = !kasus; for (const l of lines) { if (/kasus/i.test(l)) { on = true; continue; } if (!on) continue; if (/skenario|tugas|data\s*bukti|yang\s*harus/i.test(l)) break; if (/soal|aplikasi|misi\s*\d?$/i.test(l)) continue; if (letters(l) >= 4 && l.length <= 40) { judul += (judul ? ' ' : '') + l.replace(/^[^a-zA-Z]+/, ''); if (judul.length > 22) break; } } }
    { let t = judul.split(/\s+/).filter(w => /^[A-Za-z][A-Za-z-]*$/.test(w) && w.length >= 2); while (t.length > 1 && /^[a-z]/.test(t[0])) t.shift(); judul = t.join(' '); }
    const sk = /skenario:?\s*([^\n]+)(?:\n([^\n]+))?/i.exec(all);
    let skenario = ''; if (sk) { skenario = clean(sk[1]); if (sk[2] && letters(sk[2]) >= 4 && !/\d{2,}/.test(sk[2]) && sk[2].length < 60) skenario += ' ' + clean(sk[2]); skenario = skenario.replace(/[ .]+$/, ''); }
    const ukur = []; (all.match(/\d+(?:[.,]\d+)?\s*(?:cm|m|mm)\b/gi) || []).forEach(u => { u = u.replace(/\s+/g, ' ').toLowerCase().replace(/(\d)(cm|m|mm)/, '$1 $2'); if (ukur.indexOf(u) < 0) ukur.push(u); });
    const ts = /\b(cari|tentukan|hitung\w*|buktikan|carilah)\b:?\s*([^\n]+)(?:\n([^\n]+))?/i.exec(all);
    let tugas = ts ? clean(ts[1] + ': ' + ts[2]) : ''; if (ts && ts[3] && letters(ts[3]) >= 3 && ts[3].length < 40 && !/\d/.test(ts[3])) tugas += ' ' + clean(ts[3]); tugas = tugas.replace(/[ .]+$/, '');
    const topik = []; const lo = all.toLowerCase();
    if (/segitiga\s*siku|siku-siku/.test(lo)) topik.push('Segitiga siku-siku'); if (/sisi\s*miring|hipotenusa/.test(lo)) topik.push('Sisi miring');
    if (/pythag|phytag|teorema/.test(lo)) topik.push('Teorema Pythagoras'); if (/luas|keliling/.test(lo)) topik.push('Luas/keliling'); if (/akar|√/.test(lo)) topik.push('Akar kuadrat');
    topik.forEach(t => chips.push('📐 ' + t));
    const o = (H >= W * 1.15) ? 'potret' : (W >= H * 1.15 ? 'lanskap' : 'persegi');
    let isi = 'Foto ' + o + (kasus ? ' ini memuat kartu <b>Berkas Kasus #' + String(kasus[1]).padStart(2, '0') + '</b>' : ' ini');
    if (judul) isi += (kasus ? ' berjudul' : ' bertuliskan') + ' <b>“' + esc(judul) + '”</b>';
    isi += '.'; out.isi = isi;
    if (skenario) out.rows.push(['🧩', 'Skenario', skenario]);
    if (ukur.length) out.rows.push(['📏', 'Ukuran terbaca', ukur.slice(0, 5).join(', ')]);
    if (tugas) out.rows.push(['❓', 'Tugas', tugas]);
    out.kosong = !kasus && !judul && !skenario && !ukur.length && !tugas && out.teks.length < 8;
    out.ukuran = W + '×' + H;
    return out;
  }

  const cacheKey = url => hash(url);
  async function describe(url, prog) {
    const k = cacheKey(url); if (cache[k]) return cache[k];
    onProg = prog || null;
    const w = await getWorker(), p = await prep(url);
    const r = await w.recognize(p.c); onProg = null;
    const res = ringkas(r.data && r.data.text, p.W, p.H); res.conf = Math.round((r.data && r.data.confidence) || 0);
    cache[k] = res; save(); return res;
  }

  /* ---------- tampilan: panel di kartu keterangan Presentasi Kelas ---------- */
  function render(box, r) {
    if (r.kosong) {
      box.innerHTML = '<div class="fd-h">✨ Deskripsi otomatis</div><p class="fd-p">Tidak ada tulisan yang bisa dibaca pada foto ini (' + esc(r.ukuran) + '). Tambahkan keterangan saat mengunggah agar teman-teman paham isi foto.</p>';
      return;
    }
    box.innerHTML = '<div class="fd-h">✨ Deskripsi otomatis</div>' +
      (r.chips.length ? '<div class="fd-chips">' + r.chips.map(c => '<span>' + esc(c) + '</span>').join('') + '</div>' : '') +
      '<p class="fd-p">' + r.isi + '</p>' +
      r.rows.map(x => '<div class="fd-row"><i>' + x[0] + '</i><div><b>' + esc(x[1]) + '</b><span>' + esc(x[2]) + '</span></div></div>').join('') +
      '<small class="fd-note">Dibuat otomatis dari tulisan yang terbaca di foto. Periksa kembali.</small>';
  }
  function attach(info) {
    if (!info || info.dataset.fd) return; info.dataset.fd = '1';
    const img = info.closest('.ppp-mat') && info.closest('.ppp-mat').querySelector('img.ppp-ph'); if (!img || !img.src) return;
    const box = document.createElement('div'); box.className = 'fd-box'; box.innerHTML = '<div class="fd-h">✨ Deskripsi otomatis</div><p class="fd-p fd-load">⏳ Membaca foto…</p>';
    const who = info.querySelector('.ppp-who'); who ? info.insertBefore(box, who) : info.appendChild(box);
    const url = img.currentSrc || img.src, k = cacheKey(url);
    if (cache[k]) { render(box, cache[k]); return; }
    describe(url, m => { const p = box.querySelector('.fd-load'); if (p) p.textContent = '⏳ ' + (/load|init/i.test(m.status) ? 'Menyiapkan pembaca foto…' : 'Membaca foto… ' + Math.round((m.progress || 0) * 100) + '%'); })
      .then(r => { if (box.isConnected) render(box, r); })
      .catch(() => { if (box.isConnected) box.innerHTML = '<div class="fd-h">✨ Deskripsi otomatis</div><p class="fd-p">Foto belum bisa dibaca otomatis (pustaka belum termuat). Tambahkan keterangan manual.</p>'; });
  }
  const scan = () => document.querySelectorAll('#ppp .ppp-info:not([data-fd])').forEach(attach);
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  window.PPFotoDesk = { describe, ringkas };
})();
