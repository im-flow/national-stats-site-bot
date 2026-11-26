// Angka nasional Indonesia — semua angka dari publikasi resmi BPS
// (Berita Resmi Statistik & Statistik Indonesia), tahun tercantum di tiap angka.
// Tidak ada angka yang dikarang: deret hanya memakai tahun yang terverifikasi.

export const SOURCES = {
  penduduk: 'BPS, Jumlah Penduduk Pertengahan Tahun 2024 (281.603.800 jiwa)',
  pdb: 'BPS, Berita Resmi Statistik 5 Feb 2025: PDB 2024 Rp22.139,0 triliun',
  inflasi: 'BPS, Berita Resmi Statistik 2 Jan 2025: inflasi 2024 1,57% (y-on-y)',
  kerja: 'BPS, Booklet Sakernas Agustus 2024',
  miskin: 'BPS, Berita Resmi Statistik Jan 2025: kemiskinan Sep 2024 8,57%',
  ipm: 'BPS, Berita Resmi Statistik 15 Nov 2024: IPM 2024 75,02',
  dagang: 'BPS, Statistik Perdagangan 2024 (rilis Jan 2025)',
};

// Penduduk pertengahan tahun (juta jiwa). 2020 = hasil Sensus Penduduk 2020.
export const POP_SERIES = [
  { y: 2020, v: 270.2 },
  { y: 2022, v: 275.77 },
  { y: 2023, v: 278.7 },
  { y: 2024, v: 281.6 },
];
export const POP_2024 = { total: 281.6, growth: 1.04, rankDunia: 4 };

// PDB atas dasar harga berlaku (Rp triliun) + pertumbuhan (%, c-to-c).
export const GDP_NOMINAL = [
  { y: 2022, v: 19588.5 },
  { y: 2023, v: 20892.3 },
  { y: 2024, v: 22139.0 },
];
export const GDP_GROWTH = [
  { y: 2015, v: 4.88 }, { y: 2016, v: 5.03 }, { y: 2017, v: 5.07 },
  { y: 2018, v: 5.17 }, { y: 2019, v: 5.02 }, { y: 2020, v: -2.07 },
  { y: 2021, v: 3.7 }, { y: 2022, v: 5.31 }, { y: 2023, v: 5.05 },
  { y: 2024, v: 5.03 },
];
export const GDP_PC_2024 = { rpJuta: 78.6, usd: 4960.3 };

// Inflasi y-on-y Desember (%, IHK).
export const INFLATION = [
  { y: 2020, v: 1.68 }, { y: 2021, v: 1.87 }, { y: 2022, v: 5.51 },
  { y: 2023, v: 2.61 }, { y: 2024, v: 1.57 },
];

// Tingkat Pengangguran Terbuka, Agustus (% angkatan kerja).
export const TPT = [
  { y: 2019, v: 5.23 }, { y: 2020, v: 7.07 }, { y: 2021, v: 6.49 },
  { y: 2022, v: 5.86 }, { y: 2023, v: 5.32 }, { y: 2024, v: 4.91 },
];
export const KERJA_2024 = { bekerjaJuta: 144.64, menganggurJuta: 7.47, tpak: 70.63, formalJuta: 56.2 };

// Persentase penduduk miskin (%). Mar 2023, Mar 2024, Sep 2024.
export const POVERTY = [
  { label: 'Mar 2023', v: 9.36, juta: 25.9 },
  { label: 'Mar 2024', v: 9.03, juta: 25.22 },
  { label: 'Sep 2024', v: 8.57, juta: 24.06 },
];
export const GINI = [
  { label: '2023', v: 0.388 },
  { label: 'Mar 2024', v: 0.379 },
];
export const EXTREME_POOR = [
  { label: '2023', v: 1.12 },
  { label: '2024', v: 0.83 },
];

// Indeks Pembangunan Manusia (BPS).
export const IPM = [
  { y: 2022, v: 73.77 }, { y: 2023, v: 74.39 }, { y: 2024, v: 75.02 },
];
export const IPM_2024 = { ipm: 75.02, uhh: 74.15, hls: 13.12 };

// Pertumbuhan 2024 menurut lapangan usaha (%, y-on-y) — BPS.
export const SECTOR_GROWTH_2024 = [
  { name: 'Konstruksi', v: 7.02 },
  { name: 'Pertambangan & penggalian', v: 4.9 },
  { name: 'Perdagangan', v: 4.89 },
  { name: 'Industri pengolahan', v: 4.43 },
  { name: 'Pertanian, kehutanan & perikanan', v: 0.68 },
];
export const SECTOR_NOTE =
  'Lapangan usaha tumbuh tercepat 2024: Jasa Lainnya 9,80%. Industri pengolahan tetap kontributor terbesar PDB (BPS, 2025).';

// Perdagangan luar negeri 2024 (US$ miliar).
export const TRADE_2024 = { ekspor: 264.7, impor: 233.66, surplus: 31.04 };

// Fakta wilayah (BPS).
export const WILAYAH = {
  pulau: 17508, provinsi: 38, kabKota: 514,
  luasKm2: 1916907, kepadatan: 147,
};
