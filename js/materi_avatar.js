/* =========================================================
   AVATAR ANAK (SVG) — karakter yang ciri fisiknya bisa diatur:
   kulit, rambut (bentuk + warna), mata, hidung, tinggi, ekspresi, jilbab.
   Dipakai oleh materi kartu (Bab 3) agar siswa memilih ciri fisik lewat gambar, bukan menulis.
   window.PPAvatar = { svg(o), head(o), CAST, OPSI }
   ========================================================= */
(function () {
  'use strict';
  const SKIN = { terang: ['#fde3cb', '#e8b48a'], kuning: ['#f3cba0', '#d79d6b'], sawo: ['#d9a36e', '#b57843'], gelap: ['#a56a43', '#7a4526'], legam: ['#70442b', '#4a2814'] };
  const HAIR = { hitam: ['#2a1c14', '#120a06'], cokelat: ['#7a4a22', '#4e2c10'], pirang: ['#e0b24c', '#b88628'], merah: ['#b5482a', '#7d2a12'], abu: ['#b9bcc4', '#7b7f89'] };
  const EYEC = { hitam: '#1b1b1b', cokelat: '#5c3418', abu: '#6b7280', hijau: '#3d7a4a' };
  const TALL = { tinggi: 1, sedang: .86, pendek: .72 };
  let UID = 0;

  function mix(h, p) { /* p>0 terang, p<0 gelap */
    const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255, f = c => Math.max(0, Math.min(255, Math.round(p >= 0 ? c + (255 - c) * p : c * (1 + p))));
    return '#' + ((1 << 24) + (f(r) << 16) + (f(g) << 8) + f(b)).toString(16).slice(1);
  }

  function svg(o, opt) {
    o = Object.assign({ kulit: 'sawo', rambut: 'lurus', wr: 'hitam', mata: 'bulat', wm: 'cokelat', hidung: 'mancung', tinggi: 'sedang', baju: '#3b82f6', celana: '#334155', cewek: false, mood: 'senang', aksi: '', jilbab: '', rok: '' }, o || {});
    opt = opt || {};
    const u = 'av' + (++UID), sk = SKIN[o.kulit] || SKIN.sawo, hc = HAIR[o.wr] || HAIR.hitam, ec = EYEC[o.wm] || EYEC.cokelat, s = opt.head ? 1 : (TALL[o.tinggi] || .86);
    const hairBack = [], hairFront = [];
    const hcol = `url(#${u}h)`;
    const circ = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${hcol}"/>`;
    let showHair = !o.jilbab;
    if (o.jilbab) o.rambut = 'jilbab';
    switch (o.rambut) {
      case 'ikal':
        hairBack.push([[34, 50, 9], [86, 50, 9], [32, 62, 8], [88, 62, 8]].filter(() => o.cewek).map(a => circ(...a)).join(''));
        hairFront.push([[38, 34, 9], [40, 22, 10], [50, 15, 10.5], [62, 14, 10.5], [74, 19, 10], [83, 30, 9], [46, 24, 9], [60, 21, 10], [72, 26, 9]].map(a => circ(...a)).join(''));
        break;
      case 'keriting':
        hairBack.push(`<ellipse cx="60" cy="30" rx="35" ry="29" fill="${hcol}"/>` + [[30, 44, 8], [90, 44, 8], [26, 32, 8], [94, 32, 8]].map(a => circ(...a)).join(''));
        hairFront.push([[43, 25, 6.5], [51, 20, 6.5], [60, 18, 6.5], [69, 20, 6.5], [77, 25, 6.5]].map(a => circ(...a)).join(''));
        break;
      case 'gelombang':
        hairBack.push(`<path d="M33 38C25 8 95 8 87 38C94 54 84 66 92 86C80 98 72 82 64 94L56 94C48 82 40 98 28 86C36 66 26 54 33 38Z" fill="${hcol}"/>`);
        hairFront.push(`<path d="M35 40C38 18 78 10 85 38C76 28 58 26 44 36C40 38 37 40 35 40Z" fill="${hcol}"/>`);
        break;
      case 'kuncir':
        hairBack.push(circ(29, 36, 8.5) + circ(91, 36, 8.5) + `<ellipse cx="26" cy="52" rx="6" ry="12" fill="${hcol}" transform="rotate(8 26 52)"/><ellipse cx="94" cy="52" rx="6" ry="12" fill="${hcol}" transform="rotate(-8 94 52)"/>`);
        hairFront.push(`<path d="M36 40C34 14 86 14 84 40C80 28 72 22 60 22C48 22 40 28 36 40Z" fill="${hcol}"/><circle cx="31" cy="38" r="2.6" fill="#ef4444"/><circle cx="89" cy="38" r="2.6" fill="#ef4444"/>`);
        break;
      default: /* lurus: cewek = panjang, cowok = pendek rapi */
        if (o.cewek && !o.jilbab) hairBack.push(`<path d="M34 38C30 10 90 10 86 38L89 94H31Z" fill="${hcol}"/>`);
        hairFront.push(`<path d="M35 46C31 10 89 10 85 46C82 32 73 23 60 22C47 23 38 32 35 46Z" fill="${hcol}"/><path d="M40 30C48 22 66 20 80 30" fill="none" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>`);
    }
    const eye = cx => {
      const mir = cx > 60;
      if (o.mata === 'sipit') return `<path d="M${cx - 6.5} 42Q${cx} 37.2 ${cx + 6.5} 42Q${cx} 45.2 ${cx - 6.5} 42Z" fill="#fff"/><ellipse cx="${cx}" cy="42" rx="2.6" ry="2.2" fill="${ec}"/><circle cx="${cx + 0.9}" cy="41.2" r=".8" fill="#fff"/><path d="M${cx - 7.2} 41.6Q${cx} 36.2 ${cx + 7.2} 41.6" fill="none" stroke="#1b1b1b" stroke-width="1.8" stroke-linecap="round"/>`;
      if (o.mata === 'besar') return `<ellipse cx="${cx}" cy="42" rx="6.2" ry="6.6" fill="#fff" stroke="#00000022"/><circle cx="${cx}" cy="42.6" r="4.4" fill="${ec}"/><circle cx="${cx}" cy="42.8" r="2.3" fill="#111"/><circle cx="${cx + 1.6}" cy="40.6" r="1.4" fill="#fff"/><circle cx="${cx - 1.6}" cy="44.2" r=".7" fill="#fff"/>` + (o.cewek ? `<path d="M${cx - 6.6} 40.6Q${cx} 34.6 ${cx + 6.6} 40.6" fill="none" stroke="#1b1b1b" stroke-width="1.6" stroke-linecap="round"/><path d="M${cx + (mir ? 6.6 : -6.6)} 40.6l${mir ? 2.4 : -2.4} -1.6" stroke="#1b1b1b" stroke-width="1.4" stroke-linecap="round"/>` : '');
      return `<ellipse cx="${cx}" cy="42" rx="5" ry="4.8" fill="#fff" stroke="#00000018"/><circle cx="${cx}" cy="42.4" r="3.5" fill="${ec}"/><circle cx="${cx}" cy="42.5" r="1.8" fill="#111"/><circle cx="${cx + 1.2}" cy="41.1" r="1.1" fill="#fff"/>`;
    };
    const top = o.mata === 'sipit' ? 40 : o.mata === 'besar' ? 36.4 : 37.4;
    const lid = cx => { const d = cx < 60 ? -1 : 1, ox = cx + d * 5.6; return `<circle cx="${cx}" cy="42.5" r="3.6" fill="url(#${u}i)" opacity="${o.mata === 'sipit' ? 0 : 1}"/><path d="M${cx - 6} ${top + 3.2}Q${cx} ${top - 1.4} ${cx + 6} ${top + 3.2}" fill="none" stroke="#24150c" stroke-width="1.6" stroke-linecap="round"/>${o.cewek ? `<path d="M${ox} ${top + 3}l${d * 2.4} -1.9M${ox - d * 1.6} ${top + 1.2}l${d * 2} -2.2" stroke="#24150c" stroke-width="1" stroke-linecap="round"/>` : ''}`; };
    const nose2 = `<ellipse cx="60" cy="55.2" rx="3.6" ry="1.1" fill="#000" opacity=".1"/>`;
    const lip = `<ellipse cx="62" cy="62.8" rx="3" ry=".8" fill="#fff" opacity=".28"/>`;
    const nose = o.hidung === 'pesek' ? `<ellipse cx="60" cy="52.6" rx="4.6" ry="2.7" fill="${sk[1]}" opacity=".6"/><circle cx="58" cy="53" r=".9" fill="#5a2e1a" opacity=".7"/><circle cx="62" cy="53" r=".9" fill="#5a2e1a" opacity=".7"/>`
      : o.hidung === 'bulat' ? `<circle cx="60" cy="51.6" r="3.8" fill="${sk[1]}" opacity=".55"/><ellipse cx="59" cy="50.4" rx="1.3" ry="1" fill="#fff" opacity=".45"/>`
        : `<path d="M60 43.5L57.2 53.5Q60 56 62.8 53.5" fill="none" stroke="${sk[1]}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 45L59 50" stroke="#fff" stroke-width="1.4" opacity=".4" stroke-linecap="round"/>`;
    const M = o.mood;
    const mouth = M === 'sedih' ? `<path d="M52.5 65.5Q60 58.5 67.5 65.5" fill="none" stroke="#7a2b2b" stroke-width="2.2" stroke-linecap="round"/><path d="M45 50c-2 4-2 6 0 7 2-1 2-3 0-7z" fill="#7dd3fc" class="pav-tear"/>`
      : M === 'marah' ? `<path d="M53 64.5H67" stroke="#7a2b2b" stroke-width="2.4" stroke-linecap="round"/>`
        : M === 'kaget' ? `<ellipse cx="60" cy="64" rx="4" ry="5" fill="#7a2b2b"/>`
          : M === 'girang' ? `<path d="M50.5 58.5Q60 72 69.5 58.5Z" fill="#8a2f3a" stroke="#7a2b2b" stroke-width="1.6" stroke-linejoin="round"/><path d="M53 59.4H67" stroke="#fff" stroke-width="2.4"/>`
            : `<path d="M52 60Q60 67.5 68 60" fill="none" stroke="#7a2b2b" stroke-width="2.2" stroke-linecap="round"/>`;
    const browY = M === 'kaget' ? 31 : 33;
    const brow = M === 'marah' ? `<path d="M43 32L55 36M77 32L65 36" stroke="${hc[1]}" stroke-width="2.6" stroke-linecap="round"/>`
      : M === 'sedih' ? `<path d="M43 36L54 32M77 36L66 32" stroke="${hc[1]}" stroke-width="2.2" stroke-linecap="round"/>`
        : `<path d="M43 ${browY + 1}Q49 ${browY - 2.5} 55 ${browY + .5}M65 ${browY + .5}Q71 ${browY - 2.5} 77 ${browY + 1}" fill="none" stroke="${hc[1]}" stroke-width="2.2" stroke-linecap="round"/>`;
    const baju = o.baju, cel = o.celana;
    const legs = o.rok
      ? `<rect x="44" y="132" width="11" height="28" rx="5" fill="url(#${u}k)"/><rect x="65" y="132" width="11" height="28" rx="5" fill="url(#${u}k)"/><path d="M38 108H82L93 160H27Z" fill="${o.rok}"/><path d="M38 108H82L84 114H36Z" fill="#fff" opacity=".18"/>`
      : `<rect x="43" y="112" width="13" height="48" rx="6" fill="${cel}"/><rect x="64" y="112" width="13" height="48" rx="6" fill="${cel}"/><path d="M60 114V132" stroke="#00000030" stroke-width="2"/>`;
    const shoes = `<ellipse cx="49" cy="162" rx="11" ry="5.4" fill="#2b2118"/><ellipse cx="71" cy="162" rx="11" ry="5.4" fill="#2b2118"/><ellipse cx="46" cy="160" rx="4" ry="1.6" fill="#fff" opacity=".25"/>`;
    const armR = `<g class="pav-armR${o.aksi === 'lambai' ? ' pav-lambai' : o.aksi === 'sorak' ? ' pav-sorak' : ''}" style="transform-origin:80px 76px"><rect x="78" y="70" width="11" height="40" rx="5.5" fill="${baju}"/><circle cx="83.5" cy="112" r="6.2" fill="url(#${u}k)"/></g>`;
    const armL = `<g class="pav-armL${o.aksi === 'sorak' ? ' pav-sorak2' : ''}" style="transform-origin:40px 76px"><rect x="31" y="70" width="11" height="40" rx="5.5" fill="${baju}"/><circle cx="36.5" cy="112" r="6.2" fill="url(#${u}k)"/></g>`;
    const torso = `<path d="M37 76Q37 68 46 68H74Q83 68 83 76V118H37Z" fill="url(#${u}b)"/><path d="M52 68Q60 76 68 68" fill="none" stroke="#00000028" stroke-width="2"/><rect x="37" y="110" width="46" height="5" fill="#00000026"/><path d="M40 72Q42 70 47 70L47 112H40Z" fill="#fff" opacity=".18"/><path d="M46 68Q60 80 74 68L72 66Q60 74 48 66Z" fill="#fff" opacity=".85"/>`;
    const hijab = o.jilbab ? `<path d="M33 46C28 6 92 6 87 46C90 62 82 72 72 76H48C38 72 30 62 33 46Z" fill="${o.jilbab}"/><path d="M31 80Q60 98 89 80L97 124Q60 134 23 124Z" fill="${o.jilbab}"/><path d="M40 90Q60 104 80 90" fill="none" stroke="#00000018" stroke-width="1.4"/><path d="M60 98V126" stroke="#00000014" stroke-width="1.2"/><path d="M33 84Q30 104 28 122" fill="none" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>` : '';
    const faceRx = o.jilbab ? 20 : 23;
    const head = `<g class="pav-head" style="transform-origin:60px 70px">
      ${hairBack.join('')}${hijab}
      <rect x="53" y="58" width="14" height="16" fill="${o.jilbab || sk[1]}"/><rect x="53" y="58" width="14" height="8" fill="#000" opacity="${o.jilbab ? 0 : .16}"/>
      ${o.jilbab ? '' : `<circle cx="37.5" cy="43" r="5.2" fill="url(#${u}k)"/><circle cx="82.5" cy="43" r="5.2" fill="url(#${u}k)"/><ellipse cx="38" cy="43.6" rx="2" ry="3" fill="${sk[1]}" opacity=".55"/><ellipse cx="82" cy="43.6" rx="2" ry="3" fill="${sk[1]}" opacity=".55"/>`}
      <ellipse cx="60" cy="41" rx="${faceRx}" ry="25" fill="url(#${u}f)"/><path d="M${60 - faceRx + 1.5} 50Q60 76 ${60 + faceRx - 1.5} 50Q60 66 ${60 - faceRx + 1.5} 50Z" fill="${sk[1]}" opacity=".28"/><ellipse cx="60" cy="31" rx="${faceRx - 2}" ry="5.5" fill="#000" opacity=".1"/><ellipse cx="51" cy="33" rx="8" ry="4" fill="#fff" opacity=".16" transform="rotate(-18 51 33)"/>
      ${o.jilbab ? `<path d="M36 60Q60 86 84 60L88 80H32Z" fill="${o.jilbab}"/><path d="M37 61Q60 80 83 61" fill="none" stroke="#00000020" stroke-width="1.6"/>` : ''}${showHair ? hairFront.join('') + `<ellipse cx="52" cy="21.5" rx="13" ry="3" fill="#fff" opacity=".22" filter="url(#${u}bl)" transform="rotate(-12 52 21.5)"/>${o.rambut === 'keriting' || o.rambut === 'ikal' ? '' : `<path d="M38 46C37 36 40 30 45 26" fill="none" stroke="${hc[1]}" stroke-width="1" opacity=".35"/>`}` : `<path d="M37 40C36 18 84 18 83 40C78 30 70 26 60 26C50 26 42 30 37 40Z" fill="${o.jilbab}"/><path d="M37 40C36 18 84 18 83 40" fill="none" stroke="#00000018" stroke-width="1.5"/>`}
      <circle cx="45" cy="54" r="6" fill="url(#${u}c)"/><circle cx="75" cy="54" r="6" fill="url(#${u}c)"/>
      ${brow}<g class="pav-eyes" style="transform-origin:60px 42px">${eye(49)}${eye(71)}${lid(49)}${lid(71)}</g>${nose}${nose2}${mouth}${M === 'sedih' || M === 'marah' || M === 'kaget' ? '' : lip}
    </g>`;
    const defs = `<defs><radialGradient id="${u}f" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="${mix(sk[0], .4)}"/><stop offset=".45" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></radialGradient>
      <radialGradient id="${u}c"><stop offset="0" stop-color="#ff6f86" stop-opacity=".5"/><stop offset="1" stop-color="#ff6f86" stop-opacity="0"/></radialGradient>
      <radialGradient id="${u}i" cx=".5" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></radialGradient>
      <filter id="${u}bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="1.1"/></filter>
      <linearGradient id="${u}k" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient>
      <linearGradient id="${u}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hc[0]}"/><stop offset="1" stop-color="${hc[1]}"/></linearGradient>
      <linearGradient id="${u}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(baju, .22)}"/><stop offset="1" stop-color="${mix(baju, -.2)}"/></linearGradient></defs>`;
    if (opt.head) return `<svg class="pav pav-h" viewBox="20 4 80 76" role="img" aria-label="${opt.alt || 'Wajah anak'}" xmlns="http://www.w3.org/2000/svg">${defs}${head}</svg>`;
    return `<svg class="pav${o.aksi ? ' av-' + o.aksi : ''}" viewBox="0 0 120 176" role="img" aria-label="${opt.alt || 'Anak'}" xmlns="http://www.w3.org/2000/svg">${defs}<ellipse cx="60" cy="168" rx="30" ry="5" fill="#000" opacity=".22"/>
      <g class="pav-body" transform="translate(60 166) scale(${s}) translate(-60 -166)">${legs}${shoes}${armL}${torso}${armR}${head}</g></svg>`;
  }
  const headOf = (o, alt) => svg(o, { head: true, alt });

  /* tokoh dalam cerita */
  const CAST = {
    ujang: { n: 'Ujang', kulit: 'sawo', rambut: 'lurus', wr: 'hitam', mata: 'bulat', wm: 'cokelat', hidung: 'bulat', tinggi: 'sedang', baju: '#f97316', celana: '#334155' },
    bela: { n: 'Bela', cewek: true, kulit: 'kuning', rambut: 'kuncir', wr: 'hitam', mata: 'besar', wm: 'cokelat', hidung: 'mancung', tinggi: 'sedang', baju: '#ec4899', celana: '#475569' },
    mario: { n: 'Mario', kulit: 'gelap', rambut: 'keriting', wr: 'hitam', mata: 'besar', wm: 'hitam', hidung: 'pesek', tinggi: 'tinggi', baju: '#22c55e', celana: '#1e3a5f' },
    marta: { n: 'Marta', cewek: true, kulit: 'gelap', rambut: 'ikal', wr: 'cokelat', mata: 'bulat', wm: 'cokelat', hidung: 'bulat', tinggi: 'sedang', baju: '#a855f7', rok: '#7c3aed' },
    rizal: { n: 'Rizal', kulit: 'sawo', rambut: 'lurus', wr: 'hitam', mata: 'bulat', wm: 'hitam', hidung: 'mancung', tinggi: 'tinggi', baju: '#0ea5e9', celana: '#1f2937' },
    chen: { n: 'Chen', kulit: 'terang', rambut: 'lurus', wr: 'hitam', mata: 'sipit', wm: 'hitam', hidung: 'bulat', tinggi: 'sedang', baju: '#ef4444', celana: '#1f2937' },
    yohana: { n: 'Yohana', cewek: true, kulit: 'sawo', rambut: 'ikal', wr: 'cokelat', mata: 'besar', wm: 'cokelat', hidung: 'bulat', tinggi: 'pendek', baju: '#f59e0b', rok: '#ea580c' },
    ferdinan: { n: 'Ayah', kulit: 'gelap', rambut: 'keriting', wr: 'hitam', mata: 'besar', wm: 'hitam', hidung: 'pesek', tinggi: 'tinggi', baju: '#2563eb', celana: '#1f2937' },
    roslinda: { n: 'Ibu', cewek: true, kulit: 'gelap', rambut: 'gelombang', wr: 'hitam', mata: 'besar', wm: 'hitam', hidung: 'bulat', tinggi: 'sedang', baju: '#dc2626', rok: '#991b1b' },
    samsul: { n: 'Ayah', kulit: 'sawo', rambut: 'lurus', wr: 'hitam', mata: 'bulat', wm: 'hitam', hidung: 'mancung', tinggi: 'tinggi', baju: '#0f766e', celana: '#1f2937' },
    cutmala: { n: 'Ibu', cewek: true, kulit: 'sawo', jilbab: '#f1f5f9', mata: 'bulat', wm: 'cokelat', hidung: 'mancung', tinggi: 'tinggi', baju: '#0ea5e9', rok: '#0369a1' },
    fatia: { n: 'Kak Fatia', cewek: true, kulit: 'sawo', jilbab: '#fde68a', mata: 'besar', wm: 'cokelat', hidung: 'mancung', tinggi: 'sedang', baju: '#14b8a6', rok: '#0f766e' }
  };
  const OPSI = {
    rambut: [['lurus', 'Lurus'], ['ikal', 'Ikal'], ['keriting', 'Keriting'], ['gelombang', 'Bergelombang']],
    wr: [['hitam', 'Hitam'], ['cokelat', 'Cokelat'], ['pirang', 'Pirang'], ['merah', 'Merah']],
    mata: [['bulat', 'Bulat'], ['sipit', 'Sipit'], ['besar', 'Besar']],
    wm: [['hitam', 'Hitam'], ['cokelat', 'Cokelat'], ['abu', 'Abu-abu']],
    hidung: [['mancung', 'Mancung'], ['pesek', 'Pesek'], ['bulat', 'Bulat']],
    kulit: [['terang', 'Terang'], ['kuning', 'Kuning langsat'], ['sawo', 'Sawo matang'], ['gelap', 'Gelap'], ['legam', 'Sangat gelap']],
    tinggi: [['tinggi', 'Tinggi'], ['sedang', 'Sedang'], ['pendek', 'Pendek']]
  };
  window.PPAvatar = { svg, head: headOf, CAST, OPSI, SKIN, HAIR, mix };
})();
