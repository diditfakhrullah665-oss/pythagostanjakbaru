/* =========================================================
   LAYAR: PAPAN PERINGKAT BERSAMA (rute #papan)
   Data dari PPNet.board(); diperbarui otomatis tiap 6 detik.
   ========================================================= */
(function () {
  const N = window.PPNet;
  PP.screens.papan = function () {
    let timer = 0, alive = true, busy = false, adm = false, last = [];
    const html = `<div class="wrap"><div class="panel fill pad lb">
      <div class="lb-top"><h2 class="h-title" style="margin:0">Papan Peringkat</h2>
        <div class="lb-room" id="lbRoom" hidden><span>Ruangan</span><b id="lbCode"></b><button class="btn sm nosfx" id="lbCopy" aria-label="Salin tautan ruangan">Salin</button></div></div>
      <p class="lb-st" id="lbSt" role="status">Memuat…</p>
      <div class="lb-head" id="lbHead" hidden><span>#</span><span>Pemain</span><span>Kuis</span><span>Akhir</span></div>
      <ol class="lb-list" id="lbList" hidden></ol>
      <div class="lb-msg" id="lbMsg" hidden></div>
      <div class="lb-me" id="lbMe" hidden></div>
      <div class="row center lb-act"><button class="btn green sm" id="lbRef">Perbarui</button><button class="btn sm" data-go="profil" id="lbEdit">Ubah Ruangan</button><button class="btn sm" id="lbMng">🗑️ Kelola</button><button class="btn sm" data-go="menu">Menu</button></div>
      <div class="lb-adm" id="lbAdm" hidden><span>Mode guru: ketuk 🗑️ pada nama untuk menghapus.</span><button class="btn red sm" id="lbAll">Hapus Semua</button><button class="btn sm" id="lbDone">Selesai</button></div>
    </div></div>`;
    return {
      html,
      mount(root) {
        const $ = id => root.querySelector('#' + id);
        const setSt = (t, cls) => { const e = $('lbSt'); e.textContent = t; e.className = 'lb-st ' + (cls || ''); };
        const showMsg = (title, body, btn) => {
          $('lbList').hidden = $('lbHead').hidden = $('lbMe').hidden = true;
          const m = $('lbMsg'); m.hidden = false;
          m.innerHTML = `<b>${title}</b><p>${body}</p>${btn || ''}`;
        };
        const medal = r => r === 1 ? 'star_gold' : r === 2 ? 'star_silver' : r === 3 ? 'star_bronze' : '';
        function draw(rows) {
          last = rows;
          $('lbMsg').hidden = true;
          if (!rows.length) { showMsg('Belum ada pemain', 'Bagikan kode ruangan ke teman sekelas. Nama muncul di sini setelah mereka menyimpan profil.'); return; }
          $('lbHead').hidden = false; $('lbHead').classList.toggle('adm', adm); const ul = $('lbList'); ul.hidden = false;
          ul.innerHTML = rows.map(p => {
            const av = (PP.AV[p.avatar] || PP.AV.boy).idle;
            return `<li class="lb-row ${adm ? 'adm ' : ''}${p.isMe ? 'me' : ''} ${p.rank <= 3 && p.hasQuiz ? 'top' : ''}"><span class="lb-r">${medal(p.rank) && p.hasQuiz ? PP.img(medal(p.rank), 'lb-medal') : p.rank}</span>
              <span class="lb-p">${PP.img(av, 'lb-av')}<span class="lb-n"><b>${PP.esc(p.name)}</b>${p.kelas ? `<small>${PP.esc(p.kelas)}</small>` : ''}</span></span>
              <span class="lb-s">${p.hasQuiz ? p.quiz : '–'}</span><span class="lb-s sub">${p.f}</span>${adm ? `<button class="lb-del" data-del="${PP.esc(p.id)}" aria-label="Hapus ${PP.esc(p.name)}">🗑️</button>` : ''}</li>`;
          }).join('');
          const me = rows.find(p => p.isMe);
          const mb = $('lbMe'); mb.hidden = false;
          mb.innerHTML = me ? `Peringkatmu <b>#${me.rank}</b> dari ${rows.length} pemain${me.hasQuiz ? ' · nilai kuis <b>' + me.quiz + '</b>' : ' · ayo kerjakan kuis untuk masuk peringkat'}` : `${rows.length} pemain di ruangan. Simpan profilmu agar namamu muncul.`;
          const mine = ul.querySelector('.me'); if (mine && rows.length > 6) mine.scrollIntoView({ block: 'nearest' });
        }
        async function load(manual) {
          if (busy) return; busy = true;
          if (!N.configured()) {
            setSt('Fitur online belum disambungkan.', 'warn');
            showMsg('Online belum aktif', 'Guru perlu mengisi alamat Firebase di <code>js/firebase-config.js</code>. Panduannya ada di <code>PETUNJUK_FIREBASE.md</code>. Game tetap bisa dimainkan seperti biasa.');
            busy = false; return;
          }
          if (!N.room()) {
            setSt('Kamu belum masuk ruangan.', 'warn');
            showMsg('Masukkan kode ruangan', 'Tanyakan kode ruangan ke gurumu, lalu isi di halaman profil.', '<div class="row center"><button class="btn green" data-go="profil">Isi Kode Ruangan</button></div>');
            $('lbEdit').hidden = true; busy = false; return;
          }
          $('lbRoom').hidden = false; $('lbCode').textContent = N.room();
          if (manual) setSt('Memperbarui…');
          try {
            if (N.pending()) await N.sync();
            const rows = await N.board();
            if (!alive) return;
            draw(rows); setSt(rows.length + ' pemain · diperbarui ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + (N.pending() ? ' · skormu belum terkirim' : ''), N.pending() ? 'warn' : 'ok');
          } catch (e) {
            if (!alive) return;
            setSt('Tidak dapat terhubung ke server.', 'bad');
            if (!$('lbList').children.length) showMsg('Koneksi bermasalah', (e && e.status === 401) || (e && e.status === 403) ? 'Database menolak akses. Guru perlu memeriksa aturan (Rules) Firebase.' : 'Periksa internetmu lalu ketuk Perbarui. Skor yang belum terkirim akan dicoba lagi otomatis.');
          }
          busy = false;
        }
        const ask = (judul, isi, ok) => new Promise(res => {
          const d = document.createElement('div'); d.className = 'lb-dlg';
          d.innerHTML = `<div class="lb-box"><b>${judul}</b><p>${isi}</p>${ok === 'kode' ? '<input id="lbKode" type="password" inputmode="numeric" autocomplete="off" placeholder="Kode guru">' : ''}<div class="row center"><button class="btn sm" data-r="0">Batal</button><button class="btn red sm" data-r="1">${ok === 'kode' ? 'Buka' : 'Ya, hapus'}</button></div></div>`;
          d.onclick = e => { const b = e.target.closest('[data-r]'); if (!b && e.target !== d) return; const v = b && b.dataset.r === '1' ? (ok === 'kode' ? d.querySelector('#lbKode').value.trim() : true) : null; d.remove(); res(v); };
          root.appendChild(d); const i = d.querySelector('input'); if (i) i.focus();
        });
        const setAdm = v => { adm = v; $('lbAdm').hidden = !v; $('lbMng').hidden = v; draw(last); };
        $('lbMng').onclick = async () => {
          const k = await ask('Kelola Papan Peringkat', 'Masukkan kode guru untuk menghapus nama.', 'kode');
          if (k === null) return;
          if (k === '230297' || (window.PPGuru && PPGuru.cek && PPGuru.cek(k))) setAdm(true); else PP.ui.toast('Kode salah.');
        };
        $('lbDone').onclick = () => setAdm(false);
        $('lbList').addEventListener('click', async e => {
          const b = e.target.closest('[data-del]'); if (!b) return;
          const row = last.find(p => p.id === b.dataset.del); if (!row) return;
          if (!await ask('Hapus nama ini?', `<b>${PP.esc(row.name)}</b> akan dihapus dari papan peringkat.`)) return;
          try { await N.remove(row.id); PP.ui.toast('Nama dihapus.'); load(true); } catch (er) { PP.ui.toast('Gagal menghapus. Periksa internet / aturan Firebase.'); }
        });
        $('lbAll').onclick = async () => {
          if (!await ask('Hapus SEMUA nama?', `Seluruh ${last.length} pemain di ruangan <b>${PP.esc(N.room())}</b> akan dihapus. Tidak bisa dibatalkan.`)) return;
          try { await N.removeAll(); PP.ui.toast('Semua nama dihapus.'); load(true); } catch (er) { PP.ui.toast('Gagal menghapus. Periksa internet / aturan Firebase.'); }
        };
        $('lbRef').onclick = () => load(true);
        $('lbCopy').onclick = () => {
          const url = N.shareLink(), done = () => PP.ui.toast('Tautan ruangan disalin.');
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, () => PP.ui.toast('Kode ruangan: ' + N.room())); else PP.ui.toast('Kode ruangan: ' + N.room());
        };
        load(false);
        timer = setInterval(() => { if (!document.hidden) load(false); }, 6000);
        this._stop = () => { alive = false; clearInterval(timer); };
      },
      unmount() { alive = false; clearInterval(timer); }
    };
  };
})();
