// 38 provinsi — penduduk pertengahan 2024 (juta jiwa, dibulatkan 2 desimal)
// dan IPM 2024 (BPS, rilis 15 Nov 2024). Urutan: barat ke timur, sesuai tabel BPS.
// Jumlah penduduk provinsi dibulatkan, jadi totalnya (±280,8 juta) sedikit di
// bawah total nasional 281,6 juta; total nasional yang dipakai situs ini.
// Ibukota dan gugus pulau adalah fakta administratif resmi.

export const PROVINCES = [
  { slug: 'aceh', name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatera', pop: 5.55, ipm: 75.36 },
  { slug: 'sumatera-utara', name: 'Sumatera Utara', capital: 'Medan', island: 'Sumatera', pop: 15.59, ipm: 75.76 },
  { slug: 'sumatera-barat', name: 'Sumatera Barat', capital: 'Padang', island: 'Sumatera', pop: 5.76, ipm: 76.43 },
  { slug: 'riau', name: 'Riau', capital: 'Pekanbaru', island: 'Sumatera', pop: 6.74, ipm: 75.67 },
  { slug: 'jambi', name: 'Jambi', capital: 'Jambi', island: 'Sumatera', pop: 3.63, ipm: 74.36 },
  { slug: 'sumatera-selatan', name: 'Sumatera Selatan', capital: 'Palembang', island: 'Sumatera', pop: 8.84, ipm: 73.84 },
  { slug: 'bengkulu', name: 'Bengkulu', capital: 'Bengkulu', island: 'Sumatera', pop: 2.06, ipm: 74.91 },
  { slug: 'lampung', name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatera', pop: 9.45, ipm: 73.13 },
  { slug: 'kepulauan-bangka-belitung', name: 'Kep. Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatera', pop: 1.49, ipm: 74.55 },
  { slug: 'kepulauan-riau', name: 'Kepulauan Riau', capital: 'Tanjung Pinang', island: 'Sumatera', pop: 2.28, ipm: 79.89 },
  { slug: 'dki-jakarta', name: 'DKI Jakarta', capital: 'Jakarta', island: 'Jawa', pop: 10.72, ipm: 84.15 },
  { slug: 'jawa-barat', name: 'Jawa Barat', capital: 'Bandung', island: 'Jawa', pop: 49.94, ipm: 74.92 },
  { slug: 'jawa-tengah', name: 'Jawa Tengah', capital: 'Semarang', island: 'Jawa', pop: 37.89, ipm: 73.87 },
  { slug: 'di-yogyakarta', name: 'DI Yogyakarta', capital: 'Yogyakarta', island: 'Jawa', pop: 3.77, ipm: 81.62 },
  { slug: 'jawa-timur', name: 'Jawa Timur', capital: 'Surabaya', island: 'Jawa', pop: 41.81, ipm: 75.35 },
  { slug: 'banten', name: 'Banten', capital: 'Serang', island: 'Jawa', pop: 12.43, ipm: 76.35 },
  { slug: 'bali', name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', pop: 4.36, ipm: 78.63 },
  { slug: 'nusa-tenggara-barat', name: 'Nusa Tenggara Barat', capital: 'Mataram', island: 'Bali & Nusa Tenggara', pop: 5.65, ipm: 73.1 },
  { slug: 'nusa-tenggara-timur', name: 'Nusa Tenggara Timur', capital: 'Kupang', island: 'Bali & Nusa Tenggara', pop: 5.66, ipm: 69.14 },
  { slug: 'kalimantan-barat', name: 'Kalimantan Barat', capital: 'Pontianak', island: 'Kalimantan', pop: 5.82, ipm: 71.19 },
  { slug: 'kalimantan-tengah', name: 'Kalimantan Tengah', capital: 'Palangka Raya', island: 'Kalimantan', pop: 2.74, ipm: 74.28 },
  { slug: 'kalimantan-selatan', name: 'Kalimantan Selatan', capital: 'Banjarmasin', island: 'Kalimantan', pop: 4.22, ipm: 75.19 },
  { slug: 'kalimantan-timur', name: 'Kalimantan Timur', capital: 'Samarinda', island: 'Kalimantan', pop: 3.89, ipm: 78.79 },
  { slug: 'kalimantan-utara', name: 'Kalimantan Utara', capital: 'Tanjung Selor', island: 'Kalimantan', pop: 0.73, ipm: 73.41 },
  { slug: 'sulawesi-utara', name: 'Sulawesi Utara', capital: 'Manado', island: 'Sulawesi', pop: 2.72, ipm: 75.68 },
  { slug: 'sulawesi-tengah', name: 'Sulawesi Tengah', capital: 'Palu', island: 'Sulawesi', pop: 3.14, ipm: 72.24 },
  { slug: 'sulawesi-selatan', name: 'Sulawesi Selatan', capital: 'Makassar', island: 'Sulawesi', pop: 9.36, ipm: 75.18 },
  { slug: 'sulawesi-tenggara', name: 'Sulawesi Tenggara', capital: 'Kendari', island: 'Sulawesi', pop: 2.78, ipm: 73.62 },
  { slug: 'gorontalo', name: 'Gorontalo', capital: 'Gorontalo', island: 'Sulawesi', pop: 1.24, ipm: 72.01 },
  { slug: 'sulawesi-barat', name: 'Sulawesi Barat', capital: 'Mamuju', island: 'Sulawesi', pop: 1.57, ipm: 70.46 },
  { slug: 'maluku', name: 'Maluku', capital: 'Ambon', island: 'Maluku', pop: 1.99, ipm: 73.4 },
  { slug: 'maluku-utara', name: 'Maluku Utara', capital: 'Sofifi', island: 'Maluku', pop: 1.41, ipm: 71.84 },
  { slug: 'papua-barat', name: 'Papua Barat', capital: 'Manokwari', island: 'Papua', pop: 0.57, ipm: 67.69 },
  { slug: 'papua-barat-daya', name: 'Papua Barat Daya', capital: 'Sorong', island: 'Papua', pop: 0.62, ipm: 69.65 },
  { slug: 'papua-selatan', name: 'Papua Selatan', capital: 'Merauke', island: 'Papua', pop: 0.54, ipm: 68.86 },
  { slug: 'papua', name: 'Papua', capital: 'Jayapura', island: 'Papua', pop: 1.06, ipm: 73.83 },
  { slug: 'papua-tengah', name: 'Papua Tengah', capital: 'Nabire', island: 'Papua', pop: 1.35, ipm: 60.25 },
  { slug: 'papua-pegunungan', name: 'Papua Pegunungan', capital: 'Wamena', island: 'Papua', pop: 1.47, ipm: 54.43 },
];

export const ISLANDS = ['Sumatera', 'Jawa', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku', 'Papua'];

export function ipmClass(ipm) {
  if (ipm >= 80) return 'sangat tinggi';
  if (ipm >= 70) return 'tinggi';
  if (ipm >= 60) return 'sedang';
  return 'rendah';
}
