/* =========================================================
   LATAR "BUKU" — pemandangan bertema anak, mengikuti ilustrasi Buku Siswa Bab 3:
   pita pasir bergelombang di atas, langit tosca berpusar, awan putih, bukit hijau berlapis,
   tanaman berdaun lebar. Semua gambar vektor buatan sendiri (bukan salinan gambar buku).
   Dipakai oleh latar_tema.js (tema 'buku').
   ========================================================= */
(function () {
  'use strict';
  const leaf = (x, y, s, c1, c2, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M0 0C-70 -40 -78 -190 -14 -300C40 -200 60 -70 0 0Z" fill="${c1}"/><path d="M0 0C-14 -90 -6 -190 -14 -300C40 -200 60 -70 0 0Z" fill="${c2}"/>
    <path d="M0 0C-8 -100 -12 -200 -14 -296" stroke="rgba(20,70,30,.35)" stroke-width="4" fill="none"/>
    <path d="M30 0C-30 -30 -150 -110 -150 -210C-90 -190 -20 -110 30 0Z" fill="${c1}" opacity=".92"/>
    <path d="M-30 0C20 -30 130 -90 150 -180C80 -170 10 -100 -30 0Z" fill="${c2}" opacity=".92"/></g>`;
  function svg() {
    let sw = '';
    [[120, .30, 14, 55], [250, .22, 10, 70], [380, .26, 12, 62], [520, .18, 9, 80]].forEach((b, i) => {
      sw += `<path class="bk-sw s${i}" d="M-200 ${b[0] + 90} C 200 ${b[0] - 90}, 520 ${b[0] + 160}, 860 ${b[0] + 20} S 1420 ${b[0] - 120}, 1800 ${b[0] + 60}" fill="none" stroke="#fff" stroke-opacity="${b[1]}" stroke-width="${b[2] * 4}" stroke-linecap="round"/>`;
    });
    const cloud = (x, y, s, cls) => `<g class="${cls}" transform="translate(${x} ${y}) scale(${s})"><g fill="#fff"><ellipse cx="0" cy="0" rx="120" ry="38"/><ellipse cx="-70" cy="-12" rx="62" ry="40"/><ellipse cx="20" cy="-34" rx="74" ry="48"/><ellipse cx="86" cy="-6" rx="58" ry="34"/></g><ellipse cx="0" cy="22" rx="112" ry="14" fill="#cfe9ee" opacity=".7"/></g>`;
    let stripes = ''; for (let i = 0; i < 16; i++) stripes += `<path d="M${-60 + i * 120} 900 L${20 + i * 120} 600 L${44 + i * 120} 600 L${-36 + i * 120} 900Z" fill="#2f7f3d" opacity=".22"/>`;
    let dia = ''; for (let x = 0; x < 1700; x += 46) for (let y = 14; y < 120; y += 46) dia += `<path d="M${x} ${y} l12 12 l-12 12 l-12 -12z" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>`;
    return `<svg class="bk-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs><linearGradient id="bkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcfd6"/><stop offset=".55" stop-color="#b8e6e8"/><stop offset="1" stop-color="#e6f6ef"/></linearGradient>
    <linearGradient id="bkH1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a7da72"/><stop offset="1" stop-color="#6fb94f"/></linearGradient>
    <linearGradient id="bkH2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#67b24a"/><stop offset="1" stop-color="#3f8f40"/></linearGradient>
    <linearGradient id="bkH3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f9042"/><stop offset="1" stop-color="#2a6f37"/></linearGradient>
    <linearGradient id="bkSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c78d"/><stop offset="1" stop-color="#d4ad6c"/></linearGradient></defs>
    <rect width="1600" height="900" fill="url(#bkSky)"/>
    ${sw}
    <g class="bk-cl1">${cloud(260, 300, 1.05, 'c')}${cloud(1180, 250, .85, 'c')}</g><g class="bk-cl2">${cloud(720, 400, .7, 'c')}${cloud(1500, 420, .9, 'c')}</g>
    <circle cx="1380" cy="270" r="74" fill="#fff6bd" opacity=".9"/><circle cx="1380" cy="270" r="118" fill="#fff6bd" opacity=".25"/>
    <path d="M-20 640 Q220 500 520 580 T1060 560 T1640 600 V900 H-20Z" fill="url(#bkH1)"/>
    <path d="M-20 700 Q330 590 700 660 T1300 640 T1640 690 V900 H-20Z" fill="url(#bkH2)"/>
    <clipPath id="bkClip"><path d="M-20 700 Q330 590 700 660 T1300 640 T1640 690 V900 H-20Z"/></clipPath><g clip-path="url(#bkClip)">${stripes}</g>
    <path d="M-20 790 Q420 720 900 770 T1640 760 V900 H-20Z" fill="url(#bkH3)"/>
    <g class="bk-lf">${leaf(70, 760, 1.05, '#58b04a', '#3e9a3f')}${leaf(190, 790, .72, '#7dc65a', '#58b04a', true)}${leaf(1530, 760, 1.05, '#58b04a', '#3e9a3f', true)}${leaf(1410, 790, .72, '#7dc65a', '#58b04a')}</g>
    <path d="M0 0 H1600 V110 C1380 190 1130 70 860 126 S330 196 0 118Z" fill="url(#bkSand)"/>
    <path d="M0 0 H1600 V110 C1380 190 1130 70 860 126 S330 196 0 118Z" fill="none" stroke="#b98c4a" stroke-opacity=".5" stroke-width="3"/>
    <clipPath id="bkSc"><path d="M0 0 H1600 V110 C1380 190 1130 70 860 126 S330 196 0 118Z"/></clipPath><g clip-path="url(#bkSc)">${dia}</g>
    <path d="M0 872 Q400 852 800 868 T1600 862 V900 H0Z" fill="#e6c78d"/>
    </svg>`;
  }
  window.PPBuku = { svg };
})();
