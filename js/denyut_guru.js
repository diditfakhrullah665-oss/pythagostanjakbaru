/* Ikon menu berdenyut saat disebut tutor. Pakai: PPDenyut(elemenVideo) */
(function () {
<<<<<<< Updated upstream
  const C = [[7.27, 13.35, "planning"], [13.35, 19.94, "pendahuluan"], [19.94, 25.48, "tujuan"], [25.48, 30.5, "absen"], [30.5, 40.56, "rotasi"], [40.56, 47.18, "stasiun_hub"], [47.18, 51.52, "peta"], [51.52, 56.43, "materi_hub"], [56.43, 60.93, "video"], [60.93, 65.11, "eksplorasi"], [65.11, 68.46, "games"], [68.46, 72.25, "kuis"], [72.25, 76.74, "refleksi"], [76.74, 80.6, "nilai"], [80.6, 84.46, "integrasi"], [84.46, 89.0, "offline"], [89.0, 93.15, "lomba"], [93.15, 96.98, "presentasi"], [96.98, 100.48, "pengaturan"]];
=======
  const C = [[7.0, 12.7, "planning"], [12.7, 19.8, "pendahuluan"], [19.8, 25.1, "tujuan"], [25.1, 29.8, "absen"], [29.8, 39.5, "rotasi"], [39.5, 45.6, "stasiun_hub"], [45.6, 49.3, "peta"], [49.3, 55.1, "materi_hub"], [55.1, 58.7, "video"], [58.7, 61.25, "eksplorasi"], [61.25, 63.8, "games"], [63.8, 67.0, "kuis"], [67.0, 71.0, "refleksi"], [71.0, 74.1, "nilai"], [74.1, 77.3, "integrasi"], [77.3, 81.1, "offline"], [81.1, 84.4, "lomba"], [84.4, 87.5, "presentasi"], [87.5, 90.4, "pengaturan"]];
>>>>>>> Stashed changes
  const s = document.createElement('style');
  s.textContent = '.pp-denyut{animation:ppDenyut .7s ease-in-out infinite;box-shadow:0 0 0 4px #ffd54a}@keyframes ppDenyut{50%{transform:scale(1.08)}}';
  document.head.appendChild(s);
  window.PPDenyut = function (v) {
    const set = r => document.querySelectorAll('.menu-card[data-go]').forEach(c => c.classList.toggle('pp-denyut', c.dataset.go === r));
    v.addEventListener('timeupdate', () => { const h = C.find(c => v.currentTime >= c[0] && v.currentTime < c[1]); set(h && h[2]); });
    ['pause', 'ended', 'emptied'].forEach(e => v.addEventListener(e, () => set()));
  };
})();
