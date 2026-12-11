/* ============ Ikon (SVG garis) ============ */
const IKON = {
  home:'<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/>',
  book:'<path d="M12 6.5C10.5 5 8 4.5 4 4.5v14c4 0 6.5.5 8 2 1.5-1.5 4-2 8-2v-14c-4 0-6.5.5-8 2Z"/><path d="M12 6.5v14"/>',
  user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 20.5c1-4 4-6 7-6s6 2 7 6"/>',
  users:'<circle cx="9" cy="8" r="3.3"/><path d="M2.5 20c.8-3.6 3.5-5.4 6.5-5.4s5.7 1.8 6.5 5.4"/><circle cx="17" cy="9" r="2.6"/><path d="M17 14.6c2.3.2 4 1.8 4.5 4.6"/>',
  doc:'<path d="M7 3h7l5 5v13H7Z"/><path d="M14 3v5h5"/><path d="M9.5 13h5M9.5 16.5h5"/>',
  clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M8.5 10h7M8.5 13.5h7M8.5 17h7"/>',
  back:'<path d="M9 14 4 9l5-5"/><path d="M4 9h9a6 6 0 0 1 6 6v4"/>',
  chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 13a7.5 7.5 0 0 0 0-2l2-1.5-2-3.4-2.3.9a7.5 7.5 0 0 0-1.7-1L15 3.5h-4l-.4 2.5a7.5 7.5 0 0 0-1.7 1l-2.3-.9-2 3.4 2 1.5a7.5 7.5 0 0 0 0 2l-2 1.5 2 3.4 2.3-.9c.5.4 1.1.7 1.7 1l.4 2.5h4l.4-2.5c.6-.3 1.2-.6 1.7-1l2.3.9 2-3.4Z"/>',
  out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash:'<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
  eye:'<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 10.6a3 3 0 0 0 4.2 4.2"/><path d="M9.9 5.1A11 11 0 0 1 12 5c7 0 11 7 11 7a13 13 0 0 1-3.2 3.9M6.6 6.6C4 8.1 2 10 1 12c0 0 4 7 11 7 1.3 0 2.6-.2 3.7-.6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  check:'<circle cx="12" cy="12" r="10" style="fill:currentColor;stroke:none"/><path d="m7 12.5 3.2 3.2L17 9" style="stroke:#fff;stroke-width:3"/>',
  question:'<path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1.1-1.5 2.4"/><path d="M12 17.5v.5" style="stroke-width:3"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5" style="stroke-width:2.4"/>'
};
const ico = n => `<svg viewBox="0 0 24 24">${IKON[n]}</svg>`;
const pasangIkon = root => root.querySelectorAll('i[data-i]').forEach(e => e.innerHTML = ico(e.dataset.i));

/* ============ Data (tersimpan di localStorage) ============ */
const KEY = 'pelita_ilmu_v1';
const awal = () => ({
  books: [
    {id:1, judul:'Laut Bercerita', penulis:'Leila S. Chudori', tahun:2017, stok:12, cover:'assets/cover-laut.png'},
    {id:2, judul:'Ayah', penulis:'Andrea Hirata', tahun:2015, stok:10, cover:'assets/cover-ayah.png'}],
  members: [
    {id:1, nis:'17083', nama:'Fia Syahfitri', kelas:'XII TJKT 1'},
    {id:2, nis:'17097', nama:'Nedjma Nadia B', kelas:'XII TJKT 1'}],
  loans: [
    {id:'24052001', anggota:1, buku:2, pinjam:'2025-06-10', kembali:'2025-06-17', ket:'-', status:'Dipinjam'},
    {id:'24051803', anggota:2, buku:1, pinjam:'2025-06-08', kembali:'2025-06-15', ket:'-', status:'Dikembalikan', aktual:'2025-06-15'}],
  akun: {nama:'Admin Perpustakaan', username:'nadia', email:'admin@smkn1cilacap.sch.id', hp:'0812xxxxxxx', password:'12345678'},
  theme: 'light'
});
let db;
try { db = JSON.parse(localStorage.getItem(KEY)) || awal(); } catch(e) { db = awal(); }
const simpan = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch(e) { toast('Penyimpanan penuh, sampul terlalu besar'); } };

/* ============ Helper ============ */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tgl = d => d ? d.split('-').reverse().join(' / ') : '-';
const hariIni = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return d.toISOString().slice(0,10); };
const namaAnggota = id => (db.members.find(m => m.id === id) || {nama:'(dihapus)'}).nama;
const judulBuku = id => (db.books.find(b => b.id === id) || {judul:'(dihapus)'}).judul;
const baru = arr => arr.reduce((m, x) => Math.max(m, x.id), 0) + 1;
let tmToast;
function toast(t){ const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tmToast); tmToast = setTimeout(() => e.classList.remove('on'), 2400); }
const bukaModal = id => $(id).classList.add('on');
const tutupModal = id => $(id).classList.remove('on');
document.querySelectorAll('[data-tutup]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('on'));
document.querySelectorAll('.modal').forEach(m => m.addEventListener('mousedown', e => { if (e.target === m) m.classList.remove('on'); }));

function konfirmasi({teks, label, info, aksi}){
  $('kf-ya').querySelector('i').hidden = !info; $('kf-teks').textContent = teks; $('kf-label').textContent = label; $('kf-info').hidden = !info;
  $('kf-ya').onclick = () => { tutupModal('m-konfirm'); aksi(); };
  bukaModal('m-konfirm');
}

/* ============ Tema ============ */
const pasangTema = t => document.documentElement.dataset.theme = t;
pasangTema(db.theme);

/* ============ Login & navigasi ============ */
pasangIkon(document);
$('btn-mata').onclick = () => {
  const p = $('l-pass'), tampil = p.type === 'password';
  p.type = tampil ? 'text' : 'password';
  $('btn-mata').innerHTML = ico(tampil ? 'eyeoff' : 'eye');
};
$('form-login').onsubmit = e => {
  e.preventDefault();
  const ok = $('l-user').value.trim() === db.akun.username && $('l-pass').value === db.akun.password;
  $('l-err').hidden = ok;
  if (ok) { sessionStorage.setItem('masuk', '1'); mulaiApp(); }
};
function mulaiApp(){
  $('login').hidden = true; $('app').hidden = false;
  $('l-user').value = ''; $('l-pass').value = '';
  if (innerWidth <= 860) document.body.classList.add('sb-hide');
  semuaRender(); isiPengaturan(); buka('dashboard');
}
$('nav-logout').onclick = () => konfirmasi({teks:'Apakah Anda yakin ingin logout?', label:'Logout', info:true,
  aksi:() => { sessionStorage.removeItem('masuk'); $('app').hidden = true; $('login').hidden = false; }});
$('btn-menu').onclick = () => document.body.classList.toggle('sb-hide');

function buka(p){
  document.querySelectorAll('.page').forEach(s => s.classList.toggle('on', s.id === 'p-' + p));
  document.querySelectorAll('nav a[data-p]').forEach(a => a.classList.toggle('on', a.dataset.p === p));
  if (p === 'pinjam') siapPinjam();
  if (p === 'dashboard') renderDash();
  if (innerWidth <= 860) document.body.classList.add('sb-hide');
}
document.querySelectorAll('nav a[data-p]').forEach(a => a.onclick = () => buka(a.dataset.p));
document.querySelectorAll('[data-go]').forEach(a => a.onclick = () => buka(a.dataset.go));

/* ============ Dashboard ============ */
function renderDash(){
  const tersedia = db.books.reduce((n, b) => n + b.stok, 0);
  const dipinjam = db.loans.filter(l => l.status === 'Dipinjam').length;
  $('s-buku').textContent = tersedia + dipinjam; $('s-anggota').textContent = db.members.length;
  $('s-pinjam').textContent = dipinjam; $('s-tersedia').textContent = tersedia;
  const bercover = db.books.filter(b => b.cover).slice(-3);
  $('d-sampul').innerHTML = bercover.length ? bercover.map(b => `<img src="${b.cover}" alt="Sampul ${esc(b.judul)}">`).join('') : '<p class="redup">Belum ada sampul buku.</p>';
  const terbaru = urut(db.loans).slice(0, 3);
  $('d-terbaru').innerHTML = terbaru.length ? terbaru.map(l => `<div class="item-pinjam"><i data-i="user"></i>
    <div><b>${esc(namaAnggota(l.anggota))}</b><br>Meminjam buku " ${esc(judulBuku(l.buku))} "</div><small>${tgl(l.pinjam)}</small></div>`).join('') : '<p class="redup">Belum ada peminjaman.</p>';
  pasangIkon($('d-terbaru'));
}

/* ============ Data Buku ============ */
function renderBuku(){
  const q = $('q-buku').value.trim().toLowerCase();
  const data = db.books.filter(b => (b.judul + ' ' + b.penulis).toLowerCase().includes(q));
  $('t-buku').innerHTML = data.length ? data.map((b, i) => `<tr><td>${i+1}</td>
    <td>${b.cover ? `<img class="thumb" src="${b.cover}" alt="">` : '<div class="thumb kosong">Kosong</div>'}</td>
    <td>${esc(b.judul)}</td><td>${esc(b.penulis)}</td><td>${b.tahun || '-'}</td><td>${b.stok}</td>
    <td><button class="ic" data-act="edit" data-id="${b.id}" aria-label="Edit"><i data-i="edit"></i></button>
    <button class="ic hapus" data-act="hapus" data-id="${b.id}" aria-label="Hapus"><i data-i="trash"></i></button></td></tr>`).join('')
    : '<tr><td colspan="7" class="kosong-baris">Tidak ada buku.</td></tr>';
  pasangIkon($('t-buku'));
}
$('q-buku').oninput = renderBuku;
let editBukuId = null, coverBaru = '';
function tampilCover(src){
  coverBaru = src || '';
  $('mb-img').hidden = !src; $('mb-ph').hidden = !!src; $('mb-hapus-cover').hidden = !src;
  if (src) $('mb-img').src = src;
}
function bukaFormBuku(b){
  editBukuId = b ? b.id : null;
  $('mb-judul').textContent = b ? 'Edit Buku' : 'Tambah Buku';
  $('mb-simpan').textContent = b ? 'Simpan Perubahan' : 'Simpan Buku';
  $('mb-jd').value = b ? b.judul : ''; $('mb-pn').value = b ? b.penulis : '';
  $('mb-th').value = b && b.tahun ? b.tahun : ''; $('mb-st').value = b ? b.stok : '';
  $('mb-file').value = ''; tampilCover(b ? b.cover : '');
  bukaModal('m-buku');
}
$('btn-tambah-buku').onclick = () => bukaFormBuku(null);
$('mb-cover').onclick = () => $('mb-file').click();
$('mb-hapus-cover').onclick = () => { tampilCover(''); $('mb-file').value = ''; };
$('mb-file').onchange = e => {           // sampul dikecilkan dulu supaya muat di penyimpanan
  const f = e.target.files[0]; if (!f) return;
  if (!f.type.startsWith('image/')) return toast('File harus berupa gambar');
  const r = new FileReader();
  r.onload = () => { const im = new Image(); im.onload = () => {
    const s = Math.min(1, 360 / im.height), c = document.createElement('canvas');
    c.width = im.width * s; c.height = im.height * s;
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    tampilCover(c.toDataURL('image/jpeg', .82));
  }; im.src = r.result; };
  r.readAsDataURL(f);
};
$('mb-simpan').onclick = () => {
  const judul = $('mb-jd').value.trim(), penulis = $('mb-pn').value.trim();
  if (!judul || !penulis) return toast('Judul dan penulis wajib diisi');
  const data = {judul, penulis, tahun:+$('mb-th').value || '', stok:Math.max(0, +$('mb-st').value || 0), cover:coverBaru};
  if (editBukuId) Object.assign(db.books.find(b => b.id === editBukuId), data);
  else db.books.push({id:baru(db.books), ...data});
  simpan(); tutupModal('m-buku'); semuaRender();
  toast(editBukuId ? 'Data buku diperbarui' : `Buku "${judul}" ditambahkan`);
};
$('t-buku').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const buku = db.books.find(x => x.id === +b.dataset.id);
  if (b.dataset.act === 'edit') return bukaFormBuku(buku);
  if (db.loans.some(l => l.buku === buku.id && l.status === 'Dipinjam')) return toast('Buku masih dipinjam, tidak bisa dihapus');
  konfirmasi({teks:`Hapus buku "${buku.judul}"?`, label:'Hapus', aksi:() => { db.books = db.books.filter(x => x.id !== buku.id); simpan(); semuaRender(); toast('Buku dihapus'); }});
};

/* ============ Data Anggota ============ */
function renderAnggota(){
  const q = $('q-anggota').value.trim().toLowerCase();
  const data = db.members.filter(m => (m.nis + ' ' + m.nama + ' ' + m.kelas).toLowerCase().includes(q));
  $('t-anggota').innerHTML = data.length ? data.map((m, i) => `<tr><td>${i+1}</td><td>${esc(m.nis)}</td><td>${esc(m.nama)}</td><td>${esc(m.kelas)}</td>
    <td><button class="ic" data-act="edit" data-id="${m.id}" aria-label="Edit"><i data-i="edit"></i></button>
    <button class="ic hapus" data-act="hapus" data-id="${m.id}" aria-label="Hapus"><i data-i="trash"></i></button></td></tr>`).join('')
    : '<tr><td colspan="5" class="kosong-baris">Tidak ada anggota.</td></tr>';
  pasangIkon($('t-anggota'));
}
$('q-anggota').oninput = renderAnggota;
let editAnggotaId = null;
function bukaFormAnggota(m){
  editAnggotaId = m ? m.id : null;
  $('ma-judul').textContent = m ? 'Edit Anggota' : 'Tambah Anggota';
  $('ma-nis').value = m ? m.nis : ''; $('ma-nama').value = m ? m.nama : ''; $('ma-kelas').value = m ? m.kelas : '';
  bukaModal('m-anggota');
}
$('btn-tambah-anggota').onclick = () => bukaFormAnggota(null);
$('ma-simpan').onclick = () => {
  const nis = $('ma-nis').value.trim(), nama = $('ma-nama').value.trim(), kelas = $('ma-kelas').value.trim();
  if (!nis || !nama) return toast('NIS dan nama wajib diisi');
  if (db.members.some(m => m.nis === nis && m.id !== editAnggotaId)) return toast('NIS sudah terdaftar');
  if (editAnggotaId) Object.assign(db.members.find(m => m.id === editAnggotaId), {nis, nama, kelas});
  else db.members.push({id:baru(db.members), nis, nama, kelas});
  simpan(); tutupModal('m-anggota'); semuaRender();
  toast(editAnggotaId ? 'Data anggota diperbarui' : `Anggota "${nama}" ditambahkan`);
};
$('t-anggota').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const m = db.members.find(x => x.id === +b.dataset.id);
  if (b.dataset.act === 'edit') return bukaFormAnggota(m);
  if (db.loans.some(l => l.anggota === m.id && l.status === 'Dipinjam')) return toast('Anggota masih meminjam buku');
  konfirmasi({teks:`Hapus anggota "${m.nama}"?`, label:'Hapus', aksi:() => { db.members = db.members.filter(x => x.id !== m.id); simpan(); semuaRender(); toast('Anggota dihapus'); }});
};

/* ============ Peminjaman ============ */
let semuaPinjam = false;
const idBaru = () => {
  const d = new Date(), awal = String(d.getFullYear()).slice(-2) + String(d.getMonth() + 1).padStart(2, '0');
  let n = db.loans.filter(l => l.id.startsWith(awal)).length + 1, id;
  do { id = awal + String(n++).padStart(4, '0'); } while (db.loans.some(l => l.id === id));
  return id;
};
const urut = arr => [...arr].sort((a, b) => (b.pinjam + b.id).localeCompare(a.pinjam + a.id));  // terbaru di atas
function siapPinjam(){
  $('pj-id').value = idBaru(); $('pj-pinjam').value = hariIni(); $('pj-kembali').value = hariIni(7); $('pj-ket').value = '';
  $('pj-anggota').innerHTML = db.members.length ? db.members.map(m => `<option value="${m.id}">${esc(m.nama)} (${esc(m.nis)})</option>`).join('') : '<option value="">Belum ada anggota</option>';
  $('pj-buku').innerHTML = db.books.length ? db.books.map(b => `<option value="${b.id}">${esc(b.judul)} - stok ${b.stok}</option>`).join('') : '<option value="">Belum ada buku</option>';
}
function renderPinjam(){
  const data = urut(db.loans).slice(0, semuaPinjam ? 999 : 5);
  $('t-pinjam').innerHTML = data.length ? data.map((l, i) => `<tr><td>${i+1}</td><td>${l.id}</td><td>${esc(namaAnggota(l.anggota))}</td><td>${esc(judulBuku(l.buku))}</td>
    <td>${tgl(l.pinjam)}</td><td>${tgl(l.kembali)}</td><td><span class="badge ${l.status}">${l.status}</span></td></tr>`).join('')
    : '<tr><td colspan="7" class="kosong-baris">Belum ada peminjaman.</td></tr>';
  $('lihat-semua').textContent = semuaPinjam ? 'Tampilkan 5 terbaru' : 'Lihat Semua';
}
$('lihat-semua').onclick = () => { semuaPinjam = !semuaPinjam; renderPinjam(); };
$('btn-baru').onclick = siapPinjam;
$('btn-simpan-pinjam').onclick = () => {
  const a = +$('pj-anggota').value, bk = db.books.find(b => b.id === +$('pj-buku').value);
  const p = $('pj-pinjam').value, k = $('pj-kembali').value;
  if (!a || !bk) return toast('Pilih anggota dan buku terlebih dahulu');
  if (bk.stok < 1) return toast('Stok buku habis');
  if (!p || !k || k < p) return toast('Tanggal kembali tidak boleh sebelum tanggal pinjam');
  bk.stok--;
  db.loans.push({id:$('pj-id').value, anggota:a, buku:bk.id, pinjam:p, kembali:k, ket:$('pj-ket').value.trim() || '-', status:'Dipinjam'});
  simpan(); semuaRender(); siapPinjam(); toast('Peminjaman berhasil disimpan');
};

/* ============ Pengembalian ============ */
let pinjamAktif = null;
function tampilDetail(){
  const l = pinjamAktif;
  $('kb-detail').innerHTML = l ? `<dt>ID Pinjam</dt><dd>${l.id}</dd><dt>Anggota</dt><dd>${esc(namaAnggota(l.anggota))}</dd>
    <dt>Buku</dt><dd>${esc(judulBuku(l.buku))}</dd><dt>Tgl Pinjam</dt><dd>${tgl(l.pinjam)}</dd><dt>Tgl Kembali</dt><dd>${tgl(l.kembali)}</dd>
    <dt>Status</dt><dd><span class="badge ${l.status}">${l.status}</span></dd>` : '<p class="redup">Cari ID peminjaman terlebih dahulu.</p>';
}
$('btn-cari').onclick = () => {
  pinjamAktif = db.loans.find(l => l.id === $('kb-id').value.trim()) || null;
  if (!pinjamAktif) toast('ID peminjaman tidak ditemukan');
  $('kb-aktual').value = hariIni(); $('kb-ket').value = ''; tampilDetail();
};
$('btn-proses').onclick = () => {
  const l = pinjamAktif;
  if (!l) return toast('Cari ID peminjaman terlebih dahulu');
  if (l.status === 'Dikembalikan') return toast('Buku ini sudah dikembalikan');
  if (!$('kb-aktual').value) return toast('Isi tanggal kembali aktual');
  l.status = 'Dikembalikan'; l.aktual = $('kb-aktual').value; l.ket = $('kb-ket').value.trim() || l.ket;
  const bk = db.books.find(b => b.id === l.buku); if (bk) bk.stok++;
  simpan(); semuaRender(); tampilDetail(); toast('Pengembalian berhasil diproses');
};

/* ============ Laporan ============ */
function renderLaporan(){
  const dari = $('lp-dari').value, sampai = $('lp-sampai').value;
  const data = urut(db.loans).filter(l => (!dari || l.pinjam >= dari) && (!sampai || l.pinjam <= sampai));
  $('t-laporan').innerHTML = data.length ? data.map((l, i) => `<tr><td>${i+1}.</td><td>${l.id}</td><td>${tgl(l.pinjam)}</td>
    <td>${esc(namaAnggota(l.anggota))}</td><td>${esc(judulBuku(l.buku))}</td><td class="teks-${l.status}">${l.status}</td></tr>`).join('')
    : '<tr><td colspan="6" class="kosong-baris">Tidak ada data pada rentang tanggal ini.</td></tr>';
}
$('btn-tampil').onclick = renderLaporan;

/* ============ Pengaturan ============ */
function isiPengaturan(){
  const a = db.akun;
  $('at-nama').value = a.nama; $('at-user').value = a.username; $('at-email').value = a.email; $('at-hp').value = a.hp;
  ['pw-lama','pw-baru','pw-konf'].forEach(id => $(id).value = '');
  document.querySelector(`input[name=tema][value=${db.theme}]`).checked = true;
  pasangTema(db.theme); $('nama-admin').textContent = a.nama; $('ak-nama').textContent = a.nama; $('ak-user').textContent = a.username;
}
document.querySelectorAll('input[name=tema]').forEach(r => r.onchange = () => pasangTema(r.value));  // pratinjau langsung
$('btn-batal-atur').onclick = isiPengaturan;
$('btn-simpan-atur').onclick = () => {
  const nama = $('at-nama').value.trim(), user = $('at-user').value.trim();
  if (!nama || !user) return toast('Nama dan username wajib diisi');
  const lama = $('pw-lama').value, baruPw = $('pw-baru').value, konf = $('pw-konf').value;
  if (lama || baruPw || konf){
    if (lama !== db.akun.password) return toast('Password lama salah');
    if (baruPw.length < 6) return toast('Password baru minimal 6 karakter');
    if (baruPw !== konf) return toast('Konfirmasi password tidak cocok');
    db.akun.password = baruPw;
  }
  Object.assign(db.akun, {nama, username:user, email:$('at-email').value.trim(), hp:$('at-hp').value.trim()});
  db.theme = document.querySelector('input[name=tema]:checked').value;
  simpan(); isiPengaturan(); toast('Perubahan disimpan');
};

/* ============ Mulai ============ */
function semuaRender(){ renderDash(); renderBuku(); renderAnggota(); renderPinjam(); renderLaporan(); }
if (sessionStorage.getItem('masuk')) mulaiApp();