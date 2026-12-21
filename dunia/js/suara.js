/* =========================================================
   SUARA NPC — setiap NPC punya suara sendiri.
   1) Bila perangkat punya suara bahasa Indonesia (speechSynthesis), kalimat dibacakan dengan nada, kecepatan,
      dan pilihan suara berbeda untuk tiap NPC.
   2) Bila tidak ada, dipakai "suara gumam" ala game: bunyi bip bernada khas per NPC yang mengikuti huruf.
   Pemakaian: SUARA.bicara(npcId, teks, {onend}) · SUARA.henti() · SUARA.aktif (true/false)
   ========================================================= */
(function () {
  'use strict';
  const PRIA = new Set(['pak_tuju', 'pak_cerdas', 'pak_paham', 'pak_amat', 'pak_pantun', 'pak_jawab', 'mas_karya', 'kak_latih', 'kak_main', 'kiki_kunci', 'prof_kaya', 'tebak_teki']);
  /* nada, kecepatan, gelombang bip, dasar frekuensi bip (Hz) */
  const PROF = {
    bu_sapa: [1.25, .98, 'triangle', 520], pak_tuju: [.75, .92, 'square', 190], ceka_cek: [1.55, 1.08, 'triangle', 640], kiki_kunci: [.9, 1.0, 'square', 260],
    bu_profil: [1.1, .94, 'sine', 470], dina_gambar: [1.45, 1.02, 'triangle', 600], pak_cerdas: [.6, .86, 'sawtooth', 150], pak_paham: [.85, .96, 'square', 220],
    kak_cerita: [1.3, .95, 'sine', 560], bu_baca: [1.05, .9, 'triangle', 440], pak_amat: [.7, 1.0, 'sawtooth', 170], mas_karya: [.95, 1.05, 'square', 300],
    pasti_pasang: [1.5, 1.1, 'triangle', 660], kak_nada: [1.35, 1.0, 'sine', 600], mbak_puisi: [1.2, .88, 'sine', 500], pak_pantun: [.8, .9, 'triangle', 230],
    kak_main: [1.0, 1.12, 'square', 340], dik_simak: [1.7, 1.12, 'triangle', 720], bu_tuntas: [1.15, .94, 'triangle', 480], bu_refleksi: [1.3, .86, 'sine', 540],
    kak_latih: [.88, 1.08, 'square', 280], pak_jawab: [.65, .94, 'sawtooth', 160], kak_tahu: [1.4, 1.0, 'triangle', 580], bu_baca2: [1.1, 1, 'sine', 450]
  };
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const prof = id => { const p = PROF[id]; if (p) return { pitch: p[0], rate: p[1], wave: p[2], base: p[3] }; const h = hash(id); return { pitch: .7 + (h % 100) / 100, rate: .9 + (h % 20) / 100, wave: ['square', 'triangle', 'sine', 'sawtooth'][h % 4], base: 180 + h % 480 }; };
  const S = { aktif: true };
  const TTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let voices = [], AC = null, timers = [], curU = null;
  const load = () => { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } };
  if (TTS) { load(); try { speechSynthesis.addEventListener('voiceschanged', load); } catch (e) { } }
  const idVoices = () => voices.filter(v => /^id([-_]|$)/i.test(v.lang) || /indones/i.test(v.name));

  function pickVoice(id) {
    const v = idVoices(); if (!v.length) return null;
    const pria = PRIA.has(id), re = pria ? /(male|pria|laki|ardi|rizki|andika)/i : /(female|wanita|perempuan|gadis|damayanti)/i;
    const cocok = v.filter(x => re.test(x.name) && (pria ? !/female/i.test(x.name) : true));
    const pool = cocok.length ? cocok : v;
    return pool[hash(id) % pool.length];
  }
  function ac() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } }

  /* suara gumam: satu bip per 2 huruf, nada naik-turun mengikuti huruf, jeda di spasi/koma */
  function gumam(id, teks, onend) {
    const c = ac(), p = prof(id); let t = 0;
    const cs = [...teks]; const step = 0.052 / p.rate;
    cs.forEach((ch, i) => {
      if (/\s/.test(ch)) { t += step * .6; return; }
      if (/[.,!?;:]/.test(ch)) { t += step * 3; return; }
      if (i % 2) return;
      const f = p.base * (1 + ((ch.toLowerCase().charCodeAt(0) * 7) % 9) / 14) * (p.pitch > 1 ? 1.5 : 1);
      timers.push(setTimeout(() => bip(c, f, p.wave), t * 1000)); t += step;
    });
    timers.push(setTimeout(() => onend && onend(), t * 1000 + 150));
  }
  function bip(c, f, wave) {
    if (!c || !S.aktif) return;
    try { const o = c.createOscillator(), g = c.createGain(), n = c.currentTime; o.type = wave; o.frequency.value = f; g.gain.setValueAtTime(.05, n); g.gain.exponentialRampToValueAtTime(.0001, n + .06); o.connect(g); g.connect(c.destination); o.start(n); o.stop(n + .07); } catch (e) { }
  }

  S.henti = function () {
    timers.forEach(clearTimeout); timers = [];
    if (TTS) { try { curU = null; speechSynthesis.cancel(); } catch (e) { } }
  };
  S.bisaBicara = () => TTS && idVoices().length > 0;
  /* bicara(idNpc, teks, {onend, diam}) — onend dipanggil saat selesai (atau kira-kira selesai) */
  S.bicara = function (id, teks, opt) {
    opt = opt || {}; S.henti();
    const selesai = (() => { let d = false; return () => { if (d) return; d = true; opt.onend && opt.onend(); }; })();
    const bersih = String(teks).replace(/[✅▼▶◀🔊⭐★]/g, '').replace(/\s+/g, ' ').trim();
    if (!S.aktif || !bersih) { timers.push(setTimeout(selesai, Math.max(1800, bersih.length * 55))); return; }
    if (S.bisaBicara()) {
      try {
        const u = new SpeechSynthesisUtterance(bersih), p = prof(id), v = pickVoice(id);
        u.lang = 'id-ID'; if (v) u.voice = v; u.pitch = Math.max(.1, Math.min(2, p.pitch)); u.rate = Math.max(.6, Math.min(1.4, p.rate * (opt.rate || 1))); u.volume = 1;
        u.onend = selesai; u.onerror = selesai; curU = u;
        timers.push(setTimeout(selesai, bersih.length * 120 + 4000));   // jaring pengaman
        speechSynthesis.speak(u); return;
      } catch (e) { }
    }
    gumam(id, bersih, selesai);
  };
  /* bunyi pendek saat teks diketik (hanya bila memakai gumam per huruf TIDAK dipakai) */
  S.profil = prof;
  window.SUARA = S;
})();
