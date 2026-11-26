// Halaman-halaman AngkaKita. Setiap halaman mengembalikan HTML lengkap
// (string) yang disuntikkan router ke #app. Semua angka datang dari data-*.js.

import { barChart, lineChart, hbarChart } from './charts.js';
import {
  POP_SERIES, POP_2024, GDP_NOMINAL, GDP_GROWTH, GDP_PC_2024, INFLATION,
  TPT, KERJA_2024, POVERTY, GINI, EXTREME_POOR, IPM, IPM_2024,
  SECTOR_GROWTH_2024, SECTOR_NOTE, TRADE_2024, WILAYAH, SOURCES,
} from './data-national.js';
import { PROVINCES, ISLANDS, ipmClass } from './data-provinces.js';

// Format angka ala Indonesia: ribuan pakai titik, desimal pakai koma.
export function fmt(n, dec = 0) {
  const s = Number(n).toFixed(dec);
  const [a, b] = s.split('.');
  const t = a.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return b === undefined ? t : `${t},${b}`;
}
const pct = (v) => `${fmt(v, 2)}%`;
const pct1 = (v) => `${fmt(v, 1)}%`;
const jt = (v) => `${fmt(v, 2)} juta`;
const rpT = (v) => `Rp${fmt(v, 1)} triliun`;

function kpi(value, label, note = '') {
  return `<div class="kpi"><b>${value}</b><span>${label}</span>${note ? `<em>${note}</em>` : ''}</div>`;
}
function srcLine(key) {
  return `<p class="src">Sumber: ${SOURCES[key]}.</p>`;
}
function card(title, inner, srcKey) {
  return `<section class="card"><h3>${title}</h3>${inner}${srcKey ? srcLine(srcKey) : ''}</section>`;
}
function navLink(href, label) {
  return `<a href="${href}">${label}</a>`;
}

export function homeView() {
  const top5 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
  <section class="hero">
    <h1>Indonesia dalam angka, 2024</h1>
    <p class="lede">281,6 juta penduduk. Ekonomi Rp22.139 triliun. IPM 75,02. Situs ini merangkum
    angka-angka resmi Indonesia — penduduk, ekonomi, harga, kerja, dan pembangunan manusia —
    dari publikasi Badan Pusat Statistik (BPS), lengkap dengan sumber dan tahun tiap angka.</p>
    <p class="small">Berjalan penuh offline dari file-nya sendiri. Tanpa akun, tanpa iklan, tanpa pelacak.</p>
  </section>
  <div class="kpis">
    ${kpi('281,6 juta', 'Penduduk, pertengahan 2024', 'Tumbuh 1,04% dari 2023')}
    ${kpi('Rp22.139 T', 'PDB 2024 (harga berlaku)', 'Tumbuh 5,03%')}
    ${kpi('1,57%', 'Inflasi 2024 (y-on-y)', 'Terendah sejak 2020')}
    ${kpi('75,02', 'IPM 2024', 'Naik 0,63 poin dari 2023')}
  </div>
  <div class="grid2">
    ${card('Pertumbuhan ekonomi 2015–2024 (%)',
      lineChart(GDP_GROWTH.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik garis pertumbuhan PDB 2015 sampai 2024' }), 'pdb')}
    ${card('Penduduk Indonesia (juta jiwa)',
      barChart(POP_SERIES.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 1), { aria: 'Grafik batang penduduk 2020 sampai 2024' }), 'penduduk')}
  </div>
  <h2>Jelajahi angka</h2>
  <div class="grid2">
    ${card('Provinsi terpadat 2024 (juta jiwa)',
      hbarChart(top5.map((p) => ({ label: p.name, v: p.pop })), (v) => fmt(v, 2), { aria: 'Lima provinsi terpadat' })
      + `<p>${navLink('#/provinsi', 'Lihat semua 38 provinsi →')}</p>`, 'penduduk')}
    ${card('Fakta wilayah',
      `<p><b>${fmt(WILAYAH.pulau)}</b> pulau · <b>${WILAYAH.provinsi}</b> provinsi · <b>${WILAYAH.kabKota}</b> kabupaten/kota</p>
       <p>Luas daratan ±${fmt(WILAYAH.luasKm2)} km², kepadatan ±${WILAYAH.kepadatan} jiwa/km² (dihitung dari penduduk 2024).</p>
       <p>Provinsi termuda: Papua Pegunungan, Papua Tengah, Papua Selatan, dan Papua Barat Daya — dimekarkan 2022.</p>`, 'penduduk')}
  </div>
  <h2>Bagian situs ini</h2>
  <p>${navLink('#/penduduk', 'Penduduk')} · ${navLink('#/ekonomi', 'Ekonomi')} · ${navLink('#/harga', 'Harga')} ·
  ${navLink('#/kerja', 'Kerja')} · ${navLink('#/manusia', 'Manusia')} · ${navLink('#/provinsi', 'Provinsi')} ·
  ${navLink('#/sumber', 'Sumber & metode')}</p>`;
}

export function pendudukView() {
  const top10 = [...PROVINCES].sort((a, b) => b.pop - a.pop).slice(0, 10);
  return `
  <h1>Penduduk</h1>
  <p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Separuh lebih penduduknya
  tinggal di Pulau Jawa — 156,6 juta jiwa, atau 56% dari total nasional.</p>
  <div class="kpis">
    ${kpi('281,6 juta', 'Penduduk, pertengahan 2024', 'Naik 2,9 juta dari 2023')}
    ${kpi('1,04%', 'Laju tumbuh 2024', '2023: 1,04%')}
    ${kpi('±147', 'Jiwa per km²', 'Kepadatan nasional')}
    ${kpi('4', 'Terbesar di dunia', 'Setelah India, Tiongkok, AS')}
  </div>
  <div class="grid2">
    ${card('Penduduk pertengahan tahun (juta jiwa)',
      barChart(POP_SERIES.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 1), { aria: 'Grafik batang penduduk 2020 sampai 2024' }), 'penduduk')}
    ${card('Sepuluh provinsi terpadat (juta jiwa)',
      hbarChart(top10.map((p) => ({ label: p.name, v: p.pop })), (v) => fmt(v, 2), { aria: 'Sepuluh provinsi terpadat' }), 'penduduk')}
  </div>
  <p>${navLink('#/provinsi', 'Buka penjelajah 38 provinsi →')}</p>`;
}

export function ekonomiView() {
  return `
  <h1>Ekonomi</h1>
  <p class="lede">PDB Indonesia 2024 mencapai Rp22.139,0 triliun dengan pertumbuhan 5,03% —
  tahun kelima berturut-turut ekonomi tumbuh di atas 5% setelah kontraksi pandemi 2020.</p>
  <div class="kpis">
    ${kpi('Rp22.139 T', 'PDB 2024 (harga berlaku)', '2023: Rp20.892,3 T')}
    ${kpi('5,03%', 'Pertumbuhan 2024', '2023: 5,05%')}
    ${kpi('Rp78,6 jt', 'PDB per kapita 2024', 'US$4.960,3')}
    ${kpi('US$31,04 M', 'Surplus dagang 2024', 'Ekspor US$264,70 M')}
  </div>
  <div class="controls" role="group" aria-label="Jenis grafik pertumbuhan">
    <span class="small">Grafik pertumbuhan:</span>
    <button id="gBar" aria-pressed="false">Batang</button>
    <button id="gLine" aria-pressed="true">Garis</button>
  </div>
  <div class="grid2">
    <div id="growthChart">${card('Pertumbuhan PDB 2015–2024 (%)',
      lineChart(GDP_GROWTH.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik garis pertumbuhan PDB 2015 sampai 2024' }), 'pdb')}</div>
    ${card('PDB harga berlaku (Rp triliun)',
      barChart(GDP_NOMINAL.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 0), { aria: 'Grafik batang PDB 2022 sampai 2024' }), 'pdb')}
  </div>
  <h2>Menurut lapangan usaha</h2>
  <div class="grid2">
    ${card('Pertumbuhan 2024 menurut lapangan usaha (%)',
      hbarChart(SECTOR_GROWTH_2024.map((s) => ({ label: s.name, v: s.v })), (v) => fmt(v, 2), { aria: 'Pertumbuhan 2024 lima lapangan usaha' }), 'pdb')}
    ${card('Perdagangan luar negeri 2024',
      `<p>Ekspor <b>US$${fmt(TRADE_2024.ekspor, 2)} miliar</b> · Impor <b>US$${fmt(TRADE_2024.impor, 2)} miliar</b></p>
       <p>Neraca perdagangan surplus <b>US$${fmt(TRADE_2024.surplus, 2)} miliar</b> — tahun kelima surplus berturut-turut.</p>
       <p>${SECTOR_NOTE}</p>`, 'dagang')}
  </div>
  <p class="small">PDB per kapita 2024: Rp78,6 juta atau US$4.960,3 (BPS, 2025).</p>`;
}

export function hargaView() {
  return `
  <h1>Harga</h1>
  <p class="lede">Inflasi 2024 tercatat 1,57% (y-on-y, Desember) — terendah dalam lima tahun terakhir,
  setelah lonjakan 5,51% pada 2022 saat harga energi dunia naik.</p>
  <div class="kpis">
    ${kpi('1,57%', 'Inflasi Des 2024 (y-on-y)', '2023: 2,61%')}
    ${kpi('5,51%', 'Inflasi tertinggi 5 tahun', 'Des 2022')}
    ${kpi('1,68%', 'Inflasi 2020', 'Tahun pandemi')}
    ${kpi('2,61%', 'Inflasi 2023', 'Kembali ke sasaran')}
  </div>
  <div class="grid2">
    ${card('Inflasi y-on-y Desember (%)',
      lineChart(INFLATION.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik garis inflasi 2020 sampai 2024' }), 'inflasi')}
    ${card('Kalkulator nilai uang',
      `<p>Berapa nilai uang dari tahun ke tahun, dihitung dari inflasi y-on-y BPS (IHK)?</p>
       <div class="controls">
         <label>Rp <input id="calcAmt" type="number" min="1" value="100000" step="1000"></label>
         <label>dari <select id="calcFrom">${INFLATION.map((d) => `<option>${d.y}</option>`).join('')}</select></label>
         <label>ke <select id="calcTo">${INFLATION.map((d) => `<option ${d.y === 2024 ? 'selected' : ''}>${d.y}</option>`).join('')}</select></label>
         <button id="calcGo">Hitung</button>
       </div>
       <div id="calcOut" class="result" aria-live="polite">Rp100.000 pada 2020 setara dengan Rp112.000-an pada 2024 (perkiraan, lihat cara hitung).</div>
       <p class="small">Cara hitung: nilai dikalikan (1 + inflasi) tiap tahun di antara kedua tahun.
       Misalnya 2020→2024: ×1,0187 ×1,0551 ×1,0261 ×1,0157. Ini perkiraan dari inflasi tahunan, bukan IHK bulanan.</p>`, 'inflasi')}
  </div>`;
}

export function kerjaView() {
  return `
  <h1>Kerja</h1>
  <p class="lede">Pengangguran turun ke 4,91% pada Agustus 2024 — terendah sejak sebelum pandemi.
  Dari 215,37 juta penduduk usia kerja, 144,64 juta bekerja dan 7,47 juta menganggur.</p>
  <div class="kpis">
    ${kpi('4,91%', 'TPT Agustus 2024', 'Turun dari 5,32% (2023)')}
    ${kpi('144,64 jt', 'Penduduk bekerja', 'Agustus 2024')}
    ${kpi('70,63%', 'TPAK Agustus 2024', 'Tingkat partisipasi angkatan kerja')}
    ${kpi('56,2 jt', 'Pekerja formal', '39% dari yang bekerja')}
  </div>
  <div class="grid2">
    ${card('Tingkat pengangguran terbuka, Agustus (%)',
      lineChart(TPT.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik garis pengangguran 2019 sampai 2024' }), 'kerja')}
    ${card('Tiga lapangan usaha penyerap tenaga kerja terbanyak',
      `<p>Pertanian, perdagangan, dan industri pengolahan menyerap tenaga kerja terbanyak
       (Sakernas Agustus 2024).</p>
       <p>Penambahan pekerja setahun terakhir terbesar: pertanian +0,49 juta, akomodasi &amp; makan-minum
       +0,42 juta, industri pengolahan +0,30 juta.</p>
       <p>Proporsi pekerja formal naik menjadi 42,05% pada Agustus 2024.</p>`, 'kerja')}
  </div>
  <h2>TPT tertinggi &amp; terendah (Agustus 2024)</h2>
  <div class="grid2">
    ${card('Tertinggi',
      `<p>Jawa Barat <b>6,75%</b> · Banten <b>6,68%</b> · Papua Barat Daya <b>6,48%</b></p>`, 'kerja')}
    ${card('Terendah',
      `<p>Papua Pegunungan <b>1,32%</b> · Bali <b>1,79%</b> · Sulawesi Barat <b>2,68%</b></p>`, 'kerja')}
  </div>`;
}

export function manusiaView() {
  const topIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm).slice(0, 5);
  const botIpm = [...PROVINCES].sort((a, b) => a.ipm - b.ipm).slice(0, 5);
  return `
  <h1>Manusia</h1>
  <p class="lede">IPM Indonesia 2024 mencapai 75,02 (kategori tinggi), naik 0,63 poin dari 2023.
  Umur harapan hidup 74,15 tahun dan harapan lama sekolah 13,12 tahun.</p>
  <div class="kpis">
    ${kpi('75,02', 'IPM 2024', 'Kategori tinggi')}
    ${kpi('74,15 th', 'Umur harapan hidup 2024', 'Naik dari 73,93 (2023)')}
    ${kpi('13,12 th', 'Harapan lama sekolah 2024', 'Rata-rata lama sekolah 8,85 th')}
    ${kpi('8,57%', 'Penduduk miskin Sep 2024', '24,06 juta jiwa')}
  </div>
  <div class="grid2">
    ${card('IPM Indonesia',
      barChart(IPM.map((d) => ({ label: String(d.y), v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik batang IPM 2022 sampai 2024', base: 70 }), 'ipm')}
    ${card('Kemiskinan (%)',
      lineChart(POVERTY.map((d) => ({ label: d.label, v: d.v })), (v) => fmt(v, 2), { aria: 'Grafik garis kemiskinan 2023 sampai 2024' }), 'miskin')}
  </div>
  <div class="grid2">
    ${card('IPM tertinggi 2024',
      hbarChart(topIpm.map((p) => ({ label: p.name, v: p.ipm })), (v) => fmt(v, 2), { aria: 'Lima provinsi IPM tertinggi' }), 'ipm')}
    ${card('IPM terendah 2024',
      hbarChart(botIpm.map((p) => ({ label: p.name, v: p.ipm })), (v) => fmt(v, 2), { aria: 'Lima provinsi IPM terendah' }), 'ipm')}
  </div>
  <div class="grid2">
    ${card('Ketimpangan',
      `<p>Gini Maret 2024: <b>${fmt(GINI[1].v, 3)}</b> (2023: ${fmt(GINI[0].v, 3)}).</p>
       <p>Kemiskinan ekstrem 2024: <b>${fmt(EXTREME_POOR[1].v, 2)}%</b> (2023: ${fmt(EXTREME_POOR[0].v, 2)}%).</p>`, 'miskin')}
    ${card('Kesenjangan antarprovinsi',
      `<p>IPM tertinggi DKI Jakarta <b>84,15</b> (sangat tinggi); terendah Papua Pegunungan <b>54,43</b> (rendah).
       Selisihnya <b>29,72 poin</b> — kesenjangan pembangunan antarprovinsi masih lebar.</p>
       <p>30 provinsi berkategori tinggi, 5 sedang, 1 rendah (Papua Pegunungan).</p>`, 'ipm')}
  </div>`;
}

export function provinsiListView() {
  return `
  <h1>Penjelajah provinsi</h1>
  <p class="lede">38 provinsi: penduduk pertengahan 2024 dan IPM 2024 (BPS). Cari, saring menurut pulau,
  dan urutkan menurut kolom mana pun. Klik nama provinsi untuk halaman detailnya.</p>
  <div class="controls">
    <input id="q" type="search" placeholder="Cari provinsi atau ibukota…" aria-label="Cari provinsi">
    <label>Pulau <select id="island"><option value="">Semua</option>${ISLANDS.map((i) => `<option>${i}</option>`).join('')}</select></label>
    <label>Urutkan <select id="sort">
      <option value="name">Nama (A–Z)</option>
      <option value="pop-desc" selected>Penduduk (terbanyak)</option>
      <option value="pop-asc">Penduduk (tersedikit)</option>
      <option value="ipm-desc">IPM (tertinggi)</option>
      <option value="ipm-asc">IPM (terendah)</option>
    </select></label>
  </div>
  <p class="small" id="count"></p>
  <div class="tablewrap"><table>
    <thead><tr><th>#</th><th>Provinsi</th><th>Ibukota</th><th>Pulau</th>
    <th class="num">Penduduk (jt)</th><th class="num">Pangsa (%)</th><th class="num">IPM 2024</th><th>Kategori</th></tr></thead>
    <tbody id="rows"></tbody>
  </table></div>
  <p class="src">Sumber: ${SOURCES.penduduk}; IPM: ${SOURCES.ipm}. Penduduk provinsi dibulatkan ke 0,01 juta,
  sehingga jumlahnya (±280,8 juta) sedikit di bawah total nasional 281,6 juta.</p>`;
}

export function provinceDetailView(p) {
  const byPop = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const byIpm = [...PROVINCES].sort((a, b) => b.ipm - a.ipm);
  const rankPop = byPop.findIndex((x) => x.slug === p.slug) + 1;
  const rankIpm = byIpm.findIndex((x) => x.slug === p.slug) + 1;
  const share = (p.pop / 281.6) * 100;
  const top = byPop[0];
  return `
  <p><a href="#/provinsi">← Semua provinsi</a></p>
  <h1>${p.name}</h1>
  <p class="lede">Ibukota: <b>${p.capital}</b> · Gugus pulau: <b>${p.island}</b> · Peringkat penduduk ke-${rankPop} dari 38, peringkat IPM ke-${rankIpm} dari 38.</p>
  <div class="kpis">
    ${kpi(fmt(p.pop, 2) + ' jt', 'Penduduk 2024', `${fmt(share, 2)}% dari Indonesia`)}
    ${kpi(fmt(p.ipm, 2), 'IPM 2024', 'Kategori ' + ipmClass(p.ipm))}
    ${kpi('#' + rankPop, 'Peringkat penduduk', 'dari 38 provinsi')}
    ${kpi('#' + rankIpm, 'Peringkat IPM', 'dari 38 provinsi')}
  </div>
  <div class="grid2">
    ${card('Penduduk vs provinsi terpadat (juta jiwa)',
      hbarChart([{ label: top.name, v: top.pop }, { label: p.name, v: p.pop }], (v) => fmt(v, 2), { aria: 'Penduduk provinsi ini dibanding provinsi terpadat' }), 'penduduk')}
    ${card('IPM vs nasional',
      hbarChart([{ label: 'Nasional', v: 75.02 }, { label: p.name, v: p.ipm }], (v) => fmt(v, 2), { aria: 'IPM provinsi ini dibanding nasional' }), 'ipm')}
  </div>
  <p class="src">Sumber: ${SOURCES.penduduk}; IPM: ${SOURCES.ipm}.</p>`;
}

export function sumberView() {
  return `
  <h1>Sumber &amp; metode</h1>
  <p class="lede">Semua angka di situs ini berasal dari publikasi resmi Badan Pusat Statistik (BPS).
  Tiap halaman mencantumkan sumber dan tahunnya di bawah grafik atau tabel terkait.</p>
  <h2>Daftar sumber</h2>
  <ol class="sources">
    <li>${SOURCES.penduduk}.</li>
    <li>${SOURCES.pdb}.</li>
    <li>${SOURCES.inflasi}.</li>
    <li>${SOURCES.kerja}.</li>
    <li>${SOURCES.miskin}.</li>
    <li>${SOURCES.ipm}.</li>
    <li>${SOURCES.dagang}.</li>
    <li>IPM menurut provinsi 2024 — BPS, diolah dari dataset terbuka OpenData Aceh (lisensi CC Attribution).</li>
  </ol>
  <h2>Metode &amp; catatan</h2>
  <p>Angka dibulatkan ke 2 desimal dan ditampilkan dengan format Indonesia (titik ribuan, koma desimal).
  Kepadatan penduduk dihitung dari penduduk 2024 dibagi luas daratan 1.916.907 km².
  Kalkulator nilai uang memakai inflasi y-on-y tahunan (IHK) — perkiraan, bukan angka IHK bulanan.
  Angka provinsi dibulatkan ke 0,01 juta jiwa; jumlahnya bisa sedikit berbeda dari total nasional.</p>
  <h2>Tentang situs ini</h2>
  <p>AngkaKita adalah situs statis: HTML, CSS, dan JavaScript biasa, tanpa pustaka eksternal dan
  tanpa permintaan jaringan. Semua data tersimpan di file situs ini, jadi situs tetap berjalan
  penuh meski dibuka tanpa internet, dari file-nya sendiri, di desktop maupun di ponsel.
  Dibuat November 2026 sebagai entri orisinal untuk kompetisi situs statistik nasional.</p>`;
}
