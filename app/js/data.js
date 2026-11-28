// NusaData — lompatan R3/R4: Atlas 38 provinsi + cerita Dua Indonesia.
//
// Semua angka dari sumber primer yang dikutip di sumber.html:
// - 38 provinsi: BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024 (Tabel 7 jumlah
//   miskin, Tabel 8 persentase, Tabel 9 garis kemiskinan) + proyeksi penduduk
//   BPS pertengahan tahun 2024 (total 281.603,8 ribu jiwa).
// - Deret nasional 2019-2024: BPS, Bank Dunia WDI, Kemenkeu (realisasi APBN),
//   Bank Indonesia. Deret kemiskinan memakai Maret konsisten.
// - Kemiskinan per pulau Maret 2024: BRS 50/07/2024 Tabel 2.
// Tidak ada angka karangan: yang belum diketahui ditulis null dan dijelaskan
// di panel kejujuran (sumber.html).

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// Deret nasional: { id, label, unit, source, values: { year: number|null } }
export const SERIES = {
  population: {
    label: "Jumlah penduduk", unit: "juta jiwa",
    source: "BPS, proyeksi pertengahan tahun",
    values: { 2019: 266.91, 2020: 270.2, 2021: 272.25, 2022: 275.77, 2023: 278.69, 2024: 281.6 },
  },
  gdp: {
    label: "PDB nominal", unit: "miliar US$",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 1119, 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1396 },
  },
  growth: {
    label: "Pertumbuhan PDB", unit: "% per tahun",
    source: "BPS, Berita Resmi Statistik",
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  gdpPerCapita: {
    label: "PDB per kapita", unit: "US$",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 4196, 2020: 3927, 2021: 4363, 2022: 4788, 2023: 4919, 2024: 4942 },
  },
  inflation: {
    label: "Inflasi (IHK, Desember yoy)", unit: "%",
    source: "BPS, Indeks Harga Konsumen",
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: "Tingkat pengangguran terbuka (Agustus)", unit: "%",
    source: "BPS, Survei Angkatan Kerja Nasional (Sakernas)",
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  poverty: {
    label: "Penduduk miskin (Maret)", unit: "%",
    source: "BPS, Survei Sosial Ekonomi Nasional",
    values: { 2019: 9.41, 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
  },
  poorCount: {
    label: "Jumlah penduduk miskin (Maret)", unit: "juta orang",
    source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024",
    values: { 2019: 25.14, 2020: 26.42, 2021: 27.54, 2022: 26.16, 2023: 25.9, 2024: 25.22 },
  },
  exports: {
    label: "Ekspor barang", unit: "miliar US$",
    source: "BPS / WTO, statistik perdagangan barang",
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.5, 2022: 292.0, 2023: 258.9, 2024: 264.7 },
  },
  imports: {
    label: "Impor barang", unit: "miliar US$",
    source: "BPS / WTO, statistik perdagangan barang",
    values: { 2019: 170.7, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
  apbnRevenue: {
    label: "Pendapatan negara", unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 1960.6, 2020: 1647.8, 2021: 2011.3, 2022: 2626.4, 2023: 2783.9, 2024: 2842.5 },
  },
  apbnSpending: {
    label: "Belanja negara", unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 2309.3, 2020: 2595.5, 2021: 2786.4, 2022: 3090.8, 2023: 3121.9, 2024: 3350.3 },
  },
  apbnDeficit: {
    label: "Defisit APBN", unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 348.7, 2020: 947.7, 2021: 775.1, 2022: 464.3, 2023: 347.6, 2024: 507.8 },
  },
  deficitPct: {
    label: "Defisit APBN terhadap PDB", unit: "% dari PDB",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 2.2, 2020: 6.14, 2021: 4.57, 2022: 2.38, 2023: 1.65, 2024: 2.29 },
  },
  debtRatio: {
    label: "Rasio utang pemerintah terhadap PDB", unit: "% dari PDB",
    source: "Kementerian Keuangan, Buku APBN dan Statistik Utang",
    values: { 2019: 30.2, 2020: 39.4, 2021: 40.7, 2022: 39.6, 2023: 38.7, 2024: 39.9 },
  },
};

// 38 provinsi. pop = penduduk 2024 (ribu jiwa, proyeksi BPS).
// pov24 = kemiskinan Maret 2024 (%), pov23 = Maret 2023 (%),
// poor24 = jumlah penduduk miskin Maret 2024 (ribu orang),
// line24 = garis kemiskinan Maret 2024 (Rp/kapita/bulan).
// pov23 null untuk 6 daerah otonom baru Papua: tidak ada angka Maret 2023.
export const PROVINCES = [
  { name: "Aceh", island: "Sumatera", pop: 5554.8, pov24: 14.23, pov23: 14.45, poor24: 804.53, line24: 661227 },
  { name: "Sumatera Utara", island: "Sumatera", pop: 15588.5, pov24: 7.99, pov23: 8.15, poor24: 1228.01, line24: 642423 },
  { name: "Sumatera Barat", island: "Sumatera", pop: 5836.2, pov24: 5.97, pov23: 5.95, poor24: 345.73, line24: 708416 },
  { name: "Riau", island: "Sumatera", pop: 6728.1, pov24: 6.67, pov23: 6.68, poor24: 492.25, line24: 697296 },
  { name: "Jambi", island: "Sumatera", pop: 3724.3, pov24: 7.10, pov23: 7.58, poor24: 265.42, line24: 650115 },
  { name: "Sumatera Selatan", island: "Sumatera", pop: 8837.3, pov24: 10.97, pov23: 11.78, poor24: 984.24, line24: 554197 },
  { name: "Bengkulu", island: "Sumatera", pop: 2112.2, pov24: 13.56, pov23: 14.04, poor24: 281.36, line24: 671095 },
  { name: "Lampung", island: "Sumatera", pop: 9419.6, pov24: 10.69, pov23: 11.11, poor24: 941.23, line24: 586551 },
  { name: "Kepulauan Bangka Belitung", island: "Sumatera", pop: 1531.5, pov24: 4.55, pov23: 4.52, poor24: 69.95, line24: 908397 },
  { name: "Kepulauan Riau", island: "Sumatera", pop: 2183.3, pov24: 5.37, pov23: 5.69, poor24: 138.30, line24: 787211 },
  { name: "DKI Jakarta", island: "Jawa", pop: 10684.9, pov24: 4.30, pov23: 4.44, poor24: 464.93, line24: 825288 },
  { name: "Jawa Barat", island: "Jawa", pop: 50345.2, pov24: 7.46, pov23: 7.62, poor24: 3848.67, line24: 524052 },
  { name: "Jawa Tengah", island: "Jawa", pop: 37892.3, pov24: 10.47, pov23: 10.77, poor24: 3704.33, line24: 507001 },
  { name: "DI Yogyakarta", island: "Jawa", pop: 3759.5, pov24: 10.83, pov23: 11.04, poor24: 445.55, line24: 602437 },
  { name: "Jawa Timur", island: "Jawa", pop: 41814.5, pov24: 9.79, pov23: 10.35, poor24: 3982.69, line24: 536122 },
  { name: "Banten", island: "Jawa", pop: 12431.4, pov24: 5.84, pov23: 6.17, poor24: 791.61, line24: 654213 },
  { name: "Bali", island: "Bali-Nusa Tenggara", pop: 4433.3, pov24: 4.00, pov23: 4.25, poor24: 184.43, line24: 568510 },
  { name: "Nusa Tenggara Barat", island: "Bali-Nusa Tenggara", pop: 5646.0, pov24: 12.91, pov23: 13.85, poor24: 709.01, line24: 534703 },
  { name: "Nusa Tenggara Timur", island: "Bali-Nusa Tenggara", pop: 5656.0, pov24: 19.48, pov23: 19.96, poor24: 1127.57, line24: 527275 },
  { name: "Kalimantan Barat", island: "Kalimantan", pop: 5695.5, pov24: 6.32, pov23: 6.71, poor24: 336.08, line24: 595509 },
  { name: "Kalimantan Tengah", island: "Kalimantan", pop: 2809.7, pov24: 5.17, pov23: 5.11, poor24: 145.63, line24: 623954 },
  { name: "Kalimantan Selatan", island: "Kalimantan", pop: 4273.4, pov24: 4.11, pov23: 4.29, poor24: 183.31, line24: 632739 },
  { name: "Kalimantan Timur", island: "Kalimantan", pop: 4045.9, pov24: 5.78, pov23: 6.11, poor24: 221.34, line24: 833955 },
  { name: "Kalimantan Utara", island: "Kalimantan", pop: 739.8, pov24: 6.32, pov23: 6.45, poor24: 47.83, line24: 854294 },
  { name: "Sulawesi Utara", island: "Sulawesi", pop: 2701.8, pov24: 7.25, pov23: 7.38, poor24: 186.85, line24: 490719 },
  { name: "Sulawesi Tengah", island: "Sulawesi", pop: 3121.8, pov24: 11.77, pov23: 12.41, poor24: 379.76, line24: 600872 },
  { name: "Sulawesi Selatan", island: "Sulawesi", pop: 9463.4, pov24: 8.06, pov23: 8.70, poor24: 736.48, line24: 459226 },
  { name: "Sulawesi Tenggara", island: "Sulawesi", pop: 2793.1, pov24: 11.21, pov23: 11.43, poor24: 319.71, line24: 462715 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1227.8, pov24: 14.57, pov23: 15.15, poor24: 177.99, line24: 473006 },
  { name: "Sulawesi Barat", island: "Sulawesi", pop: 1503.2, pov24: 11.21, pov23: 11.49, poor24: 162.19, line24: 454879 },
  { name: "Maluku", island: "Maluku-Papua", pop: 1945.6, pov24: 16.05, pov23: 16.42, poor24: 297.68, line24: 713503 },
  { name: "Maluku Utara", island: "Maluku-Papua", pop: 1355.6, pov24: 6.32, pov23: 6.46, poor24: 83.09, line24: 604460 },
  { name: "Papua Barat", island: "Maluku-Papua", pop: 578.7, pov24: 21.66, pov23: null, poor24: 110.16, line24: 793804 },
  { name: "Papua Barat Daya", island: "Maluku-Papua", pop: 627.1, pov24: 18.13, pov23: null, poor24: 102.27, line24: 756237 },
  { name: "Papua", island: "Maluku-Papua", pop: 1060.6, pov24: 17.26, pov23: null, poor24: 152.91, line24: 674371 },
  { name: "Papua Selatan", island: "Maluku-Papua", pop: 542.1, pov24: 17.44, pov23: null, poor24: 92.20, line24: 519979 },
  { name: "Papua Tengah", island: "Maluku-Papua", pop: 1472.9, pov24: 29.76, pov23: null, poor24: 308.48, line24: 764115 },
  { name: "Papua Pegunungan", island: "Maluku-Papua", pop: 1467.0, pov24: 32.97, pov23: null, poor24: 365.43, line24: 1007060 },
];

// Kemiskinan per pulau, Maret 2024 (%), BRS 50/07/2024 Tabel 2.
export const ISLANDS = [
  { name: "Sumatera", pov24: 8.97 },
  { name: "Jawa", pov24: 8.48 },
  { name: "Bali-Nusa Tenggara", pov24: 12.72 },
  { name: "Kalimantan", pov24: 5.44 },
  { name: "Sulawesi", pov24: 9.59 },
  { name: "Maluku-Papua", pov24: 19.39 },
];

export const URBAN_POVERTY = { urban: 7.09, rural: 11.79 };

// Format angka cara Indonesia (koma desimal, titik ribuan).
export function fmt(value, decimals = 2) {
  if (value === null || value === undefined) return "—";
  const d = Number.isInteger(value) ? 0 : decimals;
  return value.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function fmtInt(value) {
  if (value === null || value === undefined) return "—";
  return value.toLocaleString("id-ID", { maximumFractionDigits: 0 });
}

// Jumlah penduduk (ribu jiwa) dan jumlah miskin (ribu orang) seluruh provinsi.
export function totals() {
  let pop = 0, poor = 0;
  for (const p of PROVINCES) { pop += p.pop; poor += p.poor24; }
  return { pop, poor, weightedPoverty: (poor / pop) * 100 };
}

// Perubahan kemiskinan Maret 2023 ke Maret 2024, hanya provinsi yang punya
// kedua angka (32 provinsi; 6 DOB Papua tidak punya Maret 2023).
export function changeStats() {
  let down = 0, up = 0, best = null;
  for (const p of PROVINCES) {
    if (p.pov23 === null) continue;
    const d = p.pov24 - p.pov23;
    if (d < 0) { down++; if (!best || d < best.d) best = { name: p.name, d }; }
    else if (d > 0) up++;
  }
  return { down, up, compared: down + up, best };
}
