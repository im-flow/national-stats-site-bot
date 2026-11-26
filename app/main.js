// Router + kontrol interaktif AngkaKita. Tanpa pustaka: hash routing,
// penyaring & pengurut tabel provinsi, pengalih grafik, kalkulator inflasi.

import {
  homeView, pendudukView, ekonomiView, hargaView, kerjaView, manusiaView,
  provinsiListView, provinceDetailView, sumberView, fmt,
} from './views.js';
import { barChart, lineChart } from './charts.js';
import { GDP_GROWTH, INFLATION } from './data-national.js';
import { PROVINCES, ipmClass } from './data-provinces.js';

const app = document.getElementById('app');
const NAV = [
  ['#/', 'Beranda'], ['#/penduduk', 'Penduduk'], ['#/ekonomi', 'Ekonomi'],
  ['#/harga', 'Harga'], ['#/kerja', 'Kerja'], ['#/manusia', 'Manusia'],
  ['#/provinsi', 'Provinsi'], ['#/sumber', 'Sumber'],
];

const TITLES = {
  home: 'AngkaKita — Indonesia dalam Angka',
  penduduk: 'Penduduk — AngkaKita',
  ekonomi: 'Ekonomi — AngkaKita',
  harga: 'Harga — AngkaKita',
  kerja: 'Kerja — AngkaKita',
  manusia: 'Manusia — AngkaKita',
  provinsi: 'Provinsi — AngkaKita',
  sumber: 'Sumber & metode — AngkaKita',
};

function setNav(route) {
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    const on = route === href || (route.startsWith('#/provinsi/') && href === '#/provinsi');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
}

function renderGrowthChart(kind) {
  const data = GDP_GROWTH.map((d) => ({ label: String(d.y), v: d.v }));
  const inner = kind === 'bar'
    ? barChart(data, (v) => fmt(v, 2), { aria: 'Grafik batang pertumbuhan PDB 2015 sampai 2024' })
    : lineChart(data, (v) => fmt(v, 2), { aria: 'Grafik garis pertumbuhan PDB 2015 sampai 2024' });
  const host = document.getElementById('growthChart');
  if (!host) return;
  host.innerHTML = `<section class="card"><h3>Pertumbuhan PDB 2015–2024 (%)</h3>${inner}`
    + `<p class="src">Sumber: BPS, Berita Resmi Statistik 5 Feb 2025: PDB 2024 Rp22.139,0 triliun.</p></section>`;
  const b = document.getElementById('gBar'), l = document.getElementById('gLine');
  if (b && l) {
    b.setAttribute('aria-pressed', String(kind === 'bar'));
    l.setAttribute('aria-pressed', String(kind === 'line'));
  }
}

function wireEkonomi() {
  const b = document.getElementById('gBar'), l = document.getElementById('gLine');
  if (b) b.addEventListener('click', () => renderGrowthChart('bar'));
  if (l) l.addEventListener('click', () => renderGrowthChart('line'));
}

function wireHarga() {
  const amt = document.getElementById('calcAmt');
  const from = document.getElementById('calcFrom');
  const to = document.getElementById('calcTo');
  const out = document.getElementById('calcOut');
  const go = document.getElementById('calcGo');
  if (!go) return;
  const rate = Object.fromEntries(INFLATION.map((d) => [d.y, d.v / 100]));
  const calc = () => {
    const a = Math.max(1, Number(amt.value) || 0);
    const y1 = Number(from.value), y2 = Number(to.value);
    let v = a;
    if (y2 > y1) for (let y = y1 + 1; y <= y2; y++) v *= 1 + (rate[y] ?? 0);
    if (y2 < y1) for (let y = y2 + 1; y <= y1; y++) v /= 1 + (rate[y] ?? 0);
    const dir = y2 === y1 ? 'sama dengan' : y2 > y1 ? 'setara dengan' : 'setara dengan (nilai waktu itu)';
    out.textContent = `Rp${fmt(a)} pada ${y1} ${dir} Rp${fmt(Math.round(v))} pada ${y2} (perkiraan dari inflasi y-on-y BPS).`;
  };
  go.addEventListener('click', calc);
  [amt, from, to].forEach((el) => el.addEventListener('change', calc));
  calc();
}

function renderProvinceRows() {
  const q = (document.getElementById('q').value || '').toLowerCase().trim();
  const island = document.getElementById('island').value;
  const sort = document.getElementById('sort').value;
  let list = PROVINCES.filter((p) =>
    (!island || p.island === island) &&
    (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const by = {
    name: (a, b) => a.name.localeCompare(b.name, 'id'),
    'pop-desc': (a, b) => b.pop - a.pop,
    'pop-asc': (a, b) => a.pop - b.pop,
    'ipm-desc': (a, b) => b.ipm - a.ipm,
    'ipm-asc': (a, b) => a.ipm - b.ipm,
  }[sort];
  list = [...list].sort(by);
  const rows = document.getElementById('rows');
  rows.innerHTML = list.map((p, i) => `<tr>
    <td>${i + 1}</td>
    <td><a href="#/provinsi/${p.slug}">${p.name}</a></td>
    <td>${p.capital}</td><td>${p.island}</td>
    <td class="num">${fmt(p.pop, 2)}</td>
    <td class="num">${fmt((p.pop / 281.6) * 100, 2)}</td>
    <td class="num">${fmt(p.ipm, 2)}</td>
    <td><span class="badge">${ipmClass(p.ipm)}</span></td></tr>`).join('');
  document.getElementById('count').textContent =
    `Menampilkan ${list.length} dari 38 provinsi.`;
}

function wireProvinsi() {
  ['q', 'island', 'sort'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderProvinceRows);
  });
  renderProvinceRows();
}

function route() {
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\//, '').split('/');
  const page = parts[0] || 'home';
  let html;
  let key = page;
  if (page === 'provinsi' && parts[1]) {
    const p = PROVINCES.find((x) => x.slug === parts[1]);
    if (p) {
      html = provinceDetailView(p);
      document.title = `${p.name} — AngkaKita`;
    } else {
      html = provinsiListView();
    }
  } else if (page === 'penduduk') html = pendudukView();
  else if (page === 'ekonomi') html = ekonomiView();
  else if (page === 'harga') html = hargaView();
  else if (page === 'kerja') html = kerjaView();
  else if (page === 'manusia') html = manusiaView();
  else if (page === 'provinsi') html = provinsiListView();
  else if (page === 'sumber') html = sumberView();
  else html = homeView();
  app.innerHTML = html;
  if (page !== 'provinsi' || !parts[1]) document.title = TITLES[key] || TITLES.home;
  setNav('#/' + (page === 'home' ? '' : page));
  if (page === 'ekonomi') wireEkonomi();
  if (page === 'harga') wireHarga();
  if (page === 'provinsi' && !parts[1]) wireProvinsi();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
