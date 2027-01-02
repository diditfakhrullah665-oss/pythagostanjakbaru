/* =========================================================
   PPRekapX — pelengkap Rekap Nilai
   1. Data jejak fitur (✓ + soal/dijawab/benar/skor) ikut terkirim ke rapor siswa (kunci jj)
   2. Kolom Rekap dinamis: kolom yang tidak punya data di siapa pun disembunyikan (mis. LKPD Proyek)
   3. Tab "Rincian Fitur": satu baris per siswa per fitur, bisa diedit dan dihapus guru
   4. Unduh Excel (.xlsx) rapi siap cetak (judul, garis tabel, lebar kolom, landscape, header berulang)
   Koreksi guru disimpan di koreksi/{idSiswa}/{idFitur} dan tidak tertimpa kiriman perangkat siswa
   kecuali siswa mengerjakan lagi sesudahnya.
   ========================================================= */
(function () {
  'use strict';
  const X = {};
  const R = window.PPRapor; if (!R) return;
  const S = () => window.PPStore, C = () => window.PPCloud;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const xe = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');

  /* ---------- 1. jj di rapor ---------- */
  const m0 = R.mine;
  R.mine = function () {
    const o = m0.apply(this, arguments);
    try {
      const j = (S().data && S().data.jejak) || {}, jj = {};
      Object.keys(j).slice(0, 120).forEach(k => { const x = j[k]; jj[k] = { l: String(x.l || k).slice(0, 60), g: String(x.g || '').slice(0, 24), a: +x.a || 0, t: +x.t || 0, c: x.c | 0, s: x.s | 0, d: x.d | 0, b: x.b | 0, k: x.k | 0, bk: x.bk | 0, q: x.q ? 1 : 0, n: x.n | 0 }; });
      if (Object.keys(jj).length) o.jj = jj;
    } catch (e) { }
    return o;
  };
  /* koreksi guru diterapkan saat rapor seluruh kelas dimuat */
  const a0 = R.all;
  R.all = async function () {
    const r = await a0.apply(this, arguments);
    /* data perangkat ini (guru atau siswa) selalu yang terbaru: gantikan baris lama di server, atau tambahkan bila belum ada */
    try {
      if (window.PP && PP.registered && PP.registered() && window.PPNet && PPNet.id()) {
        const me = Object.assign({ id: PPNet.id() }, R.mine()), i = r.rows.findIndex(x => x.id === me.id);
        if (i >= 0) r.rows[i] = Object.assign({}, r.rows[i], me); else r.rows.push(me);
      }
    } catch (e) { }
    try {
      const ko = await C().get('koreksi');
      if (ko && typeof ko === 'object') r.rows.forEach(row => X.apply(row, ko[row.id]));
    } catch (e) { }
    return r;
  };
  X.apply = function (row, k) {
    if (!row || !k || !row.jj) return;
    Object.keys(k).forEach(fid => {
      const o = row.jj[fid], c = k[fid]; if (!o || !c || typeof c !== 'object') return;
      if ((+o.t || 0) > (+c.ts || 0)) return;                    // siswa mengerjakan lagi setelah dikoreksi
      if (c.del) { delete row.jj[fid]; return; }
      ['s', 'd', 'b', 'k', 'q'].forEach(f => { if (c[f] != null) o[f] = c[f]; }); o.ed = 1;
    });
  };

  /* ---------- 2. kolom dinamis ---------- */
  const statusTxt = o => o.q ? 'Selesai' : (o.d > 0 ? 'Belum selesai' : '');   /* fitur tanpa penilaian: cukup tanda ✓ */
  const jjCell = o => {
    if (!o) return '';
    if (o.s > 0 || o.d > 0) return '✓ ' + o.d + '/' + o.s + ' dijawab · ' + o.b + ' benar · skor ' + o.k + (o.q ? '' : ' (belum selesai)');
    return '✓';
  };
  const c0 = R.cell;
  R.cell = function (r, k) {
    if (k === 'fj') return Object.keys(r.jj || {}).length || '';
    if (typeof k === 'string' && k.slice(0, 2) === 'j:') return jjCell(r.jj && r.jj[k.slice(2)]) || '—';
    return c0.apply(this, arguments);
  };
  const ALWAYS = { n: 1, k: 1, pr: 1, fn: 1 };
  const empty = v => v === '' || v == null || v === 0 || v === '0';
  /* fitur utama selalu tampil di Rekap Kelas (— = belum dibuka), supaya guru melihat cakupan data walau belum ada yang mengerjakan */
  const CORE = [['materi_hub', 'Materi Pembelajaran'], ['buku', 'Buku Digital'], ['kuis', 'Kuis Interaktif'], ['puzzle_bab', 'Puzzle Seru'], ['jelajah', 'Jelajah Dunia'],
    ['lkpd_detektif', 'LKPD Detektif'], ['kj', 'Kartu Jawab Gambar'], ['ms', 'Monopoli Sahabat'], ['tb', 'Tebak Siapa Aku'], ['asm', 'Asesmen Sumatif'], ['tv', 'TV Belajar'],
    ['ibd-masjid', 'Rumah Ibadah: Masjid'], ['ibd-gereja', 'Rumah Ibadah: Gereja'], ['ibd-pura', 'Rumah Ibadah: Pura'], ['ibd-klenteng', 'Rumah Ibadah: Klenteng'], ['misi_mandiri', 'Stasiun 1'], ['puzzle_stasiun', 'Stasiun 2']];
  X.CORE = CORE;
  X.cols = function (rows) {
    rows = rows || [];
    const base = R.HEAD.filter(c => ALWAYS[c[0]] || rows.some(r => !empty(R.cell(r, c[0]))));
    const seen = {}, lab = {}, core = {}; CORE.forEach(c => core[c[0]] = 1);
    rows.forEach(r => Object.keys(r.jj || {}).forEach(k => { seen[k] = (seen[k] || 0) + 1; lab[k] = r.jj[k]; }));
    const fi = base.findIndex(c => c[0] === 'fn'), dyn = [['fj', 'Fitur dibuka (jumlah)']].concat(CORE.map(c => ['j:' + c[0], '✓ ' + c[1]]))
      .concat(Object.keys(seen).filter(k => !core[k]).sort((a, b) => ((lab[a].g || '').localeCompare(lab[b].g || '')) || a.localeCompare(b, 'id', { numeric: true }))
      .map(k => ['j:' + k, '✓ ' + (lab[k].l || k)]));
    const out = base.slice(); out.splice(fi < 0 ? out.length : fi, 0, ...dyn); return out;
  };

  /* ---------- 3. rincian per fitur ---------- */
  X.flat = function (rows) {
    const out = [];
    (rows || []).forEach(r => Object.keys(r.jj || {}).forEach(fid => { const o = r.jj[fid]; out.push({ uid: r.id, n: r.n, k: r.k, fid, o }); }));
    out.sort((a, b) => a.k.localeCompare(b.k) || a.n.localeCompare(b.n, 'id') || (a.o.g || '').localeCompare(b.o.g || '') || a.fid.localeCompare(b.fid, 'id', { numeric: true }));
    return out;
  };
  const tgl = t => t ? new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
  const kLbl = k => k ? k.slice(0, 1) + ' ' + k.slice(1) : '';
  const tblRows = list => [['No', 'Nama', 'Kelas', 'Kelompok', 'Fitur', 'Diakses', 'Kali dibuka', 'Jumlah soal', 'Dijawab', 'Benar', 'Skor', 'Status', 'Terakhir']]
    .concat(list.map((x, i) => [i + 1, x.n, kLbl(x.k), x.o.g || '', x.o.l || x.fid, '✓', x.o.c || 1, x.o.s || '', (x.o.s || x.o.d) ? x.o.d : '', (x.o.s || x.o.d) ? x.o.b : '', (x.o.s || x.o.d) ? x.o.k : '', statusTxt(x.o) + (x.o.ed ? ' (diedit guru)' : ''), tgl(x.o.t)]));

  X.drawRinci = function (host, ctx) {
    const st = X._st = X._st || { kf: '', q: '' };
    const guru = !!ctx.guru, all = X.flat(ctx.rows);
    const list = all.filter(x => (!st.kf || x.k === st.kf) && (!st.q || (x.n + ' ' + (x.o.l || '')).toLowerCase().includes(st.q)));
    const K = (window.PPAbsen && PPAbsen.KELAS) || [];
    host.innerHTML = `<div class="ab-bar">${guru ? `<label class="ab-f">Kelas<select id="rxK"><option value="">Semua kelas</option>${K.map(k => `<option value="${k}" ${k === st.kf ? 'selected' : ''}>${window.PPAbsen ? PPAbsen.kelasLabel(k) : k}</option>`).join('')}</select></label>` : ''}
        <label class="ab-f">Cari<input id="rxQ" type="search" placeholder="Nama atau fitur" value="${esc(st.q)}"></label></div>
      <div class="rk-sum small">${list.length} catatan fitur · ✓ = fitur sudah dibuka${guru ? ' · gunakan ✎ untuk mengedit atau 🗑 untuk menghapus bila ada yang salah' : ''}</div>
      <div class="rk-scroll"><table class="rk-tbl" id="rxT"><thead><tr><th>No</th><th>Nama</th><th>Kelas</th><th>Fitur</th><th>✓</th><th>Soal</th><th>Dijawab</th><th>Benar</th><th>Skor</th><th>Status</th>${guru ? '<th class="no-print">Aksi</th>' : ''}</tr></thead><tbody>
      ${list.length ? list.map((x, i) => `<tr><td>${i + 1}</td><td>${esc(x.n)}</td><td>${esc(kLbl(x.k))}</td><td>${esc(x.o.l || x.fid)}<br><small>${esc(x.o.g || '')}</small></td><td>✓</td><td>${x.o.s || ''}</td><td>${(x.o.s || x.o.d) ? x.o.d : ''}</td><td>${(x.o.s || x.o.d) ? x.o.b : ''}</td><td>${(x.o.s || x.o.d) ? x.o.k : ''}</td><td>${statusTxt(x.o)}${x.o.ed ? ' ✎' : ''}</td>${guru ? `<td class="no-print"><button class="btn sm" data-ed="${i}" aria-label="Edit">✎</button> <button class="btn sm red" data-del="${i}" aria-label="Hapus">🗑</button></td>` : ''}</tr>`).join('') : `<tr><td colspan="${guru ? 11 : 10}" class="small" style="text-align:center;padding:18px">Belum ada fitur yang dibuka.</td></tr>`}
      </tbody></table></div>
      <div class="rk-act no-print"><button class="btn sm green" data-rx="xlsx">Excel rapi (.xlsx)</button><button class="btn sm gold" data-rx="pdf">PDF / Cetak</button><button class="btn sm" data-rx="csv">CSV</button></div>`;
    const redraw = () => X.drawRinci(host, ctx);
    const k = host.querySelector('#rxK'); if (k) k.onchange = e => { st.kf = e.target.value; redraw(); };
    const q = host.querySelector('#rxQ'); q.oninput = e => { st.q = e.target.value.trim().toLowerCase(); const p = e.target.selectionStart; redraw(); const n = host.querySelector('#rxQ'); n.focus(); try { n.setSelectionRange(p, p); } catch (x) { } };
    host.querySelectorAll('[data-ed]').forEach(b => b.onclick = () => X.edit(list[+b.dataset.ed], ctx));
    host.querySelectorAll('[data-del]').forEach(b => b.onclick = () => X.del(list[+b.dataset.del], ctx));
    host.querySelectorAll('[data-rx]').forEach(b => b.onclick = () => {
      const kind = b.dataset.rx, rows = tblRows(list), base = 'rincian_fitur_' + (st.kf || 'semua') + '_' + new Date().toISOString().slice(0, 10);
      if (rows.length < 2) return PP.ui.toast('Belum ada data untuk diekspor.');
      try {
        if (kind === 'xlsx') X.save(X.xlsx([{ name: 'Rincian Fitur', title: 'Rincian Akses dan Hasil Fitur · DI SAPA', sub: ctx.sub, rows, widths: [5, 26, 9, 18, 34, 9, 11, 12, 10, 8, 8, 22, 20], center: [0, 2, 5, 6, 7, 8, 9, 10] }]), base + '.xlsx');
        else if (kind === 'csv') X.save(new Blob(['\ufeff' + rows.map(r => r.map(v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"').join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }), base + '.csv');
        else X.print('Rincian Akses dan Hasil Fitur', ctx.sub, rows);
      } catch (e) { console.error(e); PP.ui.toast('Ekspor gagal: ' + (e.message || e)); }
    });
  };
  const writeK = async (x, val) => {
    const ok = await C().put('koreksi/' + x.uid + '/' + x.fid, Object.assign({ ts: Date.now() }, val));
    return ok !== false;
  };
  X.edit = function (x, ctx) {
    if (!x) return; const o = x.o;
    PP.ui.modal(`<h3 class="h-title">Edit hasil fitur</h3><p class="modal-text small"><b>${esc(x.n)}</b> · ${esc(o.l || x.fid)}</p>
      <div class="rx-form" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <label class="ab-f">Jumlah soal<input type="number" id="exS" min="0" max="999" value="${o.s || 0}"></label>
        <label class="ab-f">Dijawab<input type="number" id="exD" min="0" max="999" value="${o.d || 0}"></label>
        <label class="ab-f">Benar<input type="number" id="exB" min="0" max="999" value="${o.b || 0}"></label>
        <label class="ab-f">Skor (0-100)<input type="number" id="exK" min="0" max="100" value="${o.k || 0}"></label>
        <label class="ab-f" style="grid-column:1/3">Status<select id="exQ"><option value="0" ${o.q ? '' : 'selected'}>Belum selesai</option><option value="1" ${o.q ? 'selected' : ''}>Selesai</option></select></label></div>
      <div class="row end" style="margin-top:10px"><button class="btn" data-close>Batal</button><button class="btn green" id="exOk">Simpan</button></div>`);
    const num = (id, mx) => Math.max(0, Math.min(mx, Math.round(+document.getElementById(id).value || 0)));
    document.getElementById('exOk').onclick = async () => {
      const s = num('exS', 999), d = Math.min(num('exD', 999), s || 999), b = Math.min(num('exB', 999), d || 999), k = num('exK', 100), q = +document.getElementById('exQ').value ? 1 : 0;
      const v = { s: Math.max(s, d), d, b, k, q };
      if (!(await writeK(x, v))) return PP.ui.toast('Gagal menyimpan. Periksa koneksi.');
      Object.assign(x.o, v, { ed: 1 }); PP.ui.close(); PP.ui.toast('Data diperbarui.'); ctx.reload ? ctx.reload() : X.drawRinci(ctx.host, ctx);
    };
  };
  X.del = function (x, ctx) {
    if (!x) return;
    PP.ui.modal(`<h3 class="h-title">Hapus catatan?</h3><p class="modal-text"><b>${esc(x.n)}</b> · ${esc(x.o.l || x.fid)}<br>Catatan ini dihapus dari rekap. Akan muncul lagi hanya bila siswa mengerjakan fitur itu lagi.</p><div class="row end"><button class="btn" data-close>Batal</button><button class="btn red" id="dlOk">Hapus</button></div>`);
    document.getElementById('dlOk').onclick = async () => {
      if (!(await writeK(x, { del: 1 }))) return PP.ui.toast('Gagal menghapus. Periksa koneksi.');
      PP.ui.close(); PP.ui.toast('Catatan dihapus.'); ctx.reload ? ctx.reload() : X.drawRinci(ctx.host, ctx);
    };
  };

  /* ---------- 4. Excel rapi ---------- */
  const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = crcT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    const u16 = v => [v & 255, (v >> 8) & 255], u32 = v => [v & 255, (v >> 8) & 255, (v >> 16) & 255, (v >>> 24) & 255];
    files.forEach(f => {
      const nm = enc.encode(f.name), d = enc.encode(f.data), crc = crc32(d);
      const h = new Uint8Array([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(d.length), ...u32(d.length), ...u16(nm.length), ...u16(0)]);
      parts.push(h, nm, d);
      cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(d.length), ...u32(d.length), ...u16(nm.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off), ...nm]));
      off += h.length + nm.length + d.length;
    });
    const cl = cen.reduce((a, b) => a + b.length, 0);
    const end = new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cl), ...u32(off), 0, 0]);
    return new Blob([...parts, ...cen, end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  const col = i => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  /* gaya: 0 biasa, 1 header, 2 teks bergaris, 3 tengah bergaris, 4 judul, 5 subjudul, 6 teks zebra, 7 tengah zebra */
  const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="4"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><b/><sz val="15"/><color rgb="FF1F3A5F"/><name val="Calibri"/></font><font><i/><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/></font></fonts>
<fills count="4"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF2F6FD0"/><bgColor indexed="64"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFEAF2FD"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FF9AA7B8"/></left><right style="thin"><color rgb="FF9AA7B8"/></right><top style="thin"><color rgb="FF9AA7B8"/></top><bottom style="thin"><color rgb="FF9AA7B8"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="8"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="3" borderId="1" xfId="0" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf></cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
  function sheetXml(sh) {
    const rows = sh.rows, nc = rows[0].length, ctr = new Set(sh.center || []), HR = 4;     // baris judul 1, sub 2, kosong 3, header 4
    const w = sh.widths || rows[0].map(h => Math.max(8, Math.min(28, String(h).length + 4)));
    const cell = (v, ref, s) => (v === '' || v == null) ? `<c r="${ref}" s="${s}"/>` : (typeof v === 'number' && isFinite(v) ? `<c r="${ref}" s="${s}"><v>${v}</v></c>` : `<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xe(v)}</t></is></c>`);
    let x = `<row r="1" ht="24" customHeight="1">${cell(sh.title || '', 'A1', 4)}</row><row r="2">${cell(sh.sub || '', 'A2', 5)}</row>`;
    x += `<row r="${HR}" ht="34" customHeight="1">${rows[0].map((h, ci) => cell(h, col(ci) + HR, 1)).join('')}</row>`;
    rows.slice(1).forEach((r, ri) => { const rn = HR + 1 + ri, z = ri % 2 === 1; x += `<row r="${rn}">${r.map((v, ci) => cell(v, col(ci) + rn, ctr.has(ci) || typeof v === 'number' ? (z ? 7 : 3) : (z ? 6 : 2))).join('')}</row>`; });
    const last = HR + rows.length - 1;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${col(nc - 1)}${last}"/><sheetViews><sheetView workbookViewId="0" showGridLines="0"><pane ${nc > 2 ? 'xSplit="2" ' : ''}ySplit="${HR}" topLeftCell="${nc > 2 ? 'C' : 'A'}${HR + 1}" activePane="${nc > 2 ? 'bottomRight' : 'bottomLeft'}" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${w.map((v, i) => `<col min="${i + 1}" max="${i + 1}" width="${v}" customWidth="1"/>`).join('')}</cols><sheetData>${x}</sheetData><autoFilter ref="A${HR}:${col(nc - 1)}${last}"/><pageMargins left="0.4" right="0.4" top="0.6" bottom="0.6" header="0.3" footer="0.3"/><pageSetup paperSize="9" orientation="landscape" fitToWidth="1" fitToHeight="0"/><headerFooter><oddFooter>&amp;LDI SAPA · Made by Didit Fakhrullah&amp;RHalaman &amp;P dari &amp;N</oddFooter></headerFooter></worksheet>`;
  }
  X.xlsx = function (sheets) {
    const nm = (s, i) => xe(String(s.name || 'Sheet' + (i + 1)).replace(/[\\\/\?\*\[\]:]/g, ' ').slice(0, 31));
    const files = [
      { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>` },
      { name: '_rels/.rels', data: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${nm(s, i)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${sheets.map((s, i) => `<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${nm(s, i)}'!$4:$4</definedName><definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${nm(s, i)}'!$A$4:$${col(s.rows[0].length - 1)}$${3 + s.rows.length}</definedName>`).join('')}</definedNames></workbook>` },
      { name: 'xl/_rels/workbook.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>` },
      { name: 'xl/styles.xml', data: STYLES }
    ];
    sheets.forEach((s, i) => files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: sheetXml(s) }));
    return zip(files);
  };
  /* ekspor lengkap dari Rekap: ringkasan + rincian fitur (+ absensi) */
  X.exportXlsx = function (o) {
    const tbl = o.tbl, sheets = [{ name: 'Ringkasan Nilai', title: o.title, sub: o.sub, rows: tbl, widths: tbl[0].map((h, i) => i === 0 ? 5 : i === 1 ? 26 : Math.max(9, Math.min(26, String(h).length + 3))), center: tbl[0].map((h, i) => i).filter(i => i !== 1) }];
    const det = tblRows(X.flat(o.rows));
    if (det.length > 1) sheets.push({ name: 'Rincian Fitur', title: 'Rincian Akses dan Hasil Fitur · DI SAPA', sub: o.sub, rows: det, widths: [5, 26, 9, 18, 34, 9, 11, 12, 10, 8, 8, 22, 20], center: [0, 2, 5, 6, 7, 8, 9, 10] });
    if (o.abs && o.abs.length > 1) sheets.push({ name: 'Absensi', title: 'Rekap Kehadiran · DI SAPA', sub: o.sub, rows: o.abs, center: o.abs[0].map((h, i) => i).filter(i => i > 1) });
    return X.xlsx(sheets);
  };
  X.save = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 3000); };
  X.print = function (title, sub, rows) {
    const d = document.createElement('div'); d.className = 'rk-printroot';
    d.innerHTML = `<h2>${esc(title)}</h2><p>${esc(sub)}</p><table class="rk-tbl"><thead><tr>${rows[0].map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table><p class="small">Dicetak dari DI SAPA · Made by Didit Fakhrullah</p>`;
    document.body.appendChild(d); document.body.classList.add('rk-printing');
    const done = () => { document.body.classList.remove('rk-printing'); d.remove(); removeEventListener('afterprint', done); };
    addEventListener('afterprint', done);
    setTimeout(() => { try { window.print(); } catch (e) { PP.ui.toast('Cetak tidak tersedia di sini.'); done(); } setTimeout(done, 60000); }, 120);
  };
  window.PPRekapX = X;
})();
