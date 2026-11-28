// NusaData: data. Semua angka dari sumber primer (BPS, Bank Dunia, Kemenkeu, BI, ESDM, PLN).
// Tahun 2019-2024. Nilai null berarti tidak tersedia pada tahun itu.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

/** Format angka cara Indonesia: koma desimal, titik ribuan. */
export function fmt(v, d = 1) {
  if (v === null || v === undefined || Number.isNaN(v)) return "—";
  const neg = v < 0;
  const s = Math.abs(v).toFixed(d);
  const parts = s.split(".");
  const ip = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (neg ? "-" : "") + ip + (d > 0 ? "," + parts[1] : "");
}

/** Format bilangan bulat cara Indonesia. */
export function fmtInt(v) {
  return fmt(v, 0);
}

/** Satu deret nasional: label, satuan, sumber, nilai 2019-2024. */
export const SERIES = [
  { id: "population", label: "Jumlah penduduk", unit: "juta jiwa", source: "BPS, proyeksi pertengahan tahun", values: [266.91, 270.2, 272.25, 275.77, 278.69, 281.6] },
  { id: "gdp", label: "PDB nominal", unit: "miliar US$", source: "Bank Dunia, World Development Indicators", values: [1119, 1059, 1186, 1319, 1371, 1396] },
  { id: "growth", label: "Pertumbuhan PDB", unit: "% per tahun", source: "BPS, Berita Resmi Statistik", values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03] },
  { id: "gdpPerCapita", label: "PDB per kapita", unit: "US$", source: "Bank Dunia, World Development Indicators", values: [4196, 3927, 4363, 4788, 4919, 4942] },
  { id: "inflation", label: "Inflasi (IHK, Desember yoy)", unit: "%", source: "BPS, Indeks Harga Konsumen", values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57] },
  { id: "unemployment", label: "Tingkat pengangguran terbuka (Agustus)", unit: "%", source: "BPS, Survei Angkatan Kerja Nasional (Sakernas)", values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91] },
  { id: "poverty", label: "Penduduk miskin (Maret)", unit: "%", source: "BPS, Survei Sosial Ekonomi Nasional", values: [9.41, 9.78, 10.14, 9.54, 9.36, 9.03] },
  { id: "poorCount", label: "Jumlah penduduk miskin (Maret)", unit: "juta orang", source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024", values: [25.14, 26.42, 27.54, 26.16, 25.9, 25.22] },
  { id: "exports", label: "Ekspor barang", unit: "miliar US$", source: "BPS / WTO, statistik perdagangan barang", values: [167.7, 163.2, 231.5, 292.0, 258.9, 264.7] },
  { id: "imports", label: "Impor barang", unit: "miliar US$", source: "BPS / WTO, statistik perdagangan barang", values: [170.7, 141.6, 196.2, 237.4, 221.9, 233.7] },
  { id: "tradeBalance", label: "Surplus perdagangan barang", unit: "miliar US$", source: "BPS / WTO, dihitung dari ekspor dikurangi impor", values: [-3.0, 21.6, 35.3, 54.6, 37.0, 31.0] },
  { id: "meanSchooling", label: "Rata-rata lama sekolah (25 tahun ke atas)", unit: "tahun", source: "BPS, Indeks Pembangunan Manusia", values: [8.34, 8.48, 8.54, 8.69, 8.77, 8.85] },
  { id: "hdi", label: "Indeks Pembangunan Manusia", unit: "skala 0-100", source: "BPS, Indeks Pembangunan Manusia", values: [null, 72.81, 73.16, 73.77, 74.39, 75.02] },
  { id: "lifeExpectancy", label: "Umur harapan hidup saat lahir", unit: "tahun", source: "Bank Dunia, World Development Indicators", values: [70.35, 68.82, 67.45, 70.93, 71.15, 71.29] },
  { id: "infantMortality", label: "Kematian bayi", unit: "per 1.000 kelahiran hidup", source: "Bank Dunia, World Development Indicators", values: [18.5, 17.7, 17.0, 16.3, 15.7, 15.2] },
  { id: "underFiveMortality", label: "Kematian balita", unit: "per 1.000 kelahiran hidup", source: "Bank Dunia, World Development Indicators", values: [21.8, 20.8, 19.9, 19.1, 18.4, 17.7] },
  { id: "electrification", label: "Rasio elektrifikasi", unit: "% rumah tangga berlistrik", source: "Kementerian ESDM", values: [98.89, 99.2, 99.45, 99.63, 99.7, 99.83] },
  { id: "powerPerCapita", label: "Konsumsi listrik per kapita", unit: "kWh per orang", source: "PLN / Kementerian ESDM", values: [1084, 1089, 1123, 1173, 1337, 1411] },
  { id: "renewableMix", label: "Energi baru terbarukan dalam bauran energi primer", unit: "%", source: "Kementerian ESDM", values: [null, null, null, 12.3, 13.29, 14.68] },
  { id: "apbnRevenue", label: "Pendapatan negara", unit: "Rp triliun", source: "Kementerian Keuangan, realisasi APBN", values: [1960.6, 1647.8, 2011.3, 2626.4, 2783.9, 2842.5] },
  { id: "apbnSpending", label: "Belanja negara", unit: "Rp triliun", source: "Kementerian Keuangan, realisasi APBN", values: [2309.3, 2595.5, 2786.4, 3090.8, 3121.9, 3350.3] },
  { id: "apbnDeficit", label: "Defisit APBN", unit: "Rp triliun", source: "Kementerian Keuangan, realisasi APBN", values: [348.7, 947.7, 775.1, 464.3, 347.6, 507.8] },
  { id: "deficitPct", label: "Defisit APBN terhadap PDB", unit: "% dari PDB", source: "Kementerian Keuangan, realisasi APBN", values: [2.2, 6.14, 4.57, 2.38, 1.65, 2.29] },
  { id: "debtStock", label: "Utang pemerintah (posisi akhir tahun)", unit: "Rp triliun", source: "Kementerian Keuangan, Buku APBN dan Statistik Utang", values: [4778.6, 6074.6, 6908.9, 7733.9, 8144.7, 8801.8] },
  { id: "debtRatio", label: "Rasio utang pemerintah terhadap PDB", unit: "% dari PDB", source: "Kementerian Keuangan, Buku APBN dan Statistik Utang", values: [30.2, 39.4, 40.7, 39.6, 38.7, 39.9] },
  { id: "biRate", label: "Suku bunga acuan Bank Indonesia (akhir tahun)", unit: "%", source: "Bank Indonesia, suku bunga acuan (BI Rate)", values: [5.0, 3.75, 3.5, 5.5, 6.0, 6.0] },
  { id: "urbanShare", label: "Penduduk tinggal di perkotaan", unit: "% dari total penduduk", source: "Bank Dunia, World Development Indicators", values: [56.6, 57.1, 57.6, 58.0, 58.4, 58.9] },
];

export function seriesById(id) {
  return SERIES.find((s) => s.id === id);
}

/** Fakta utama (bacaan satu tahun). */
export const FACTS = [
  { text: "Penduduk 2025: 284,44 juta jiwa (proyeksi BPS, SUPAS 2025).", page: "penduduk" },
  { text: "PDB 2024: Rp22.139 triliun (BPS).", page: "ekonomi" },
  { text: "Inflasi Desember 2024 sebesar 1,57% adalah yang terendah dalam sejarah pencatatan (BPS), setelah lima bulan deflasi Mei-September 2024.", page: "harga" },
  { text: "Ekspor 2024 tumbuh 2,7% dari 2023; surplus perdagangan barang 2024 sebesar US$31,0 miliar.", page: "dagang" },
  { text: "Harapan lama sekolah 2023: 13,15 tahun (BPS).", page: "pendidikan" },
  { text: "Target bauran EBT 23% dipindah ke 2029 (RPJMN 2025-2029).", page: "energi" },
  { text: "Penduduk miskin September 2024: 8,57% (BPS).", page: "kerja" },
  { text: "Defisit APBN 2024: Rp507,8 triliun, 2,29% PDB (Kemenkeu).", page: "apbn" },
  { text: "Rasio utang akhir 2024: 39,9% PDB (Kemenkeu).", page: "apbn" },
  { text: "Penerimaan pajak 2024: Rp1.932,4 triliun (Kemenkeu).", page: "apbn" },
];

/** Kemiskinan menurut pulau, Maret 2024 (%). Sumber: BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024. */
export const ISLANDS = [
  { name: "Sumatera", poverty: 8.97 },
  { name: "Jawa", poverty: 8.48 },
  { name: "Bali-Nusa Tenggara", poverty: 12.72 },
  { name: "Kalimantan", poverty: 5.44 },
  { name: "Sulawesi", poverty: 9.59 },
  { name: "Maluku-Papua", poverty: 19.39 },
];

/** Kemiskinan menurut wilayah, Maret 2024 (%). Sumber: BPS. */
export const URBAN_POVERTY = { urban: 7.09, rural: 11.79 };

/**
 * 38 provinsi: nama | pulau | penduduk 2024 (ribu jiwa, proyeksi pertengahan tahun BPS) |
 * kemiskinan Maret 2024 (%) | kemiskinan Maret 2023 (%) | jumlah miskin Maret 2024 (ribu orang) |
 * garis kemiskinan Maret 2024 (Rp/kapita/bulan). Sumber: BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024.
 * pov23 null untuk 6 daerah otonom baru Papua (tidak ada angka Maret 2023).
 */
export const PROVINCES = [
  { name: "Aceh", island: "Sumatera", pop: 5554.8, pov24: 14.23, pov23: 14.45, poor: 804.53, line: 661227 },
  { name: "Sumatera Utara", island: "Sumatera", pop: 15588.5, pov24: 7.99, pov23: 8.15, poor: 1228.01, line: 642423 },
  { name: "Sumatera Barat", island: "Sumatera", pop: 5836.2, pov24: 5.97, pov23: 5.95, poor: 345.73, line: 708416 },
  { name: "Riau", island: "Sumatera", pop: 6728.1, pov24: 6.67, pov23: 6.68, poor: 492.25, line: 697296 },
  { name: "Jambi", island: "Sumatera", pop: 3724.3, pov24: 7.10, pov23: 7.58, poor: 265.42, line: 650115 },
  { name: "Sumatera Selatan", island: "Sumatera", pop: 8837.3, pov24: 10.97, pov23: 11.78, poor: 984.24, line: 554197 },
  { name: "Bengkulu", island: "Sumatera", pop: 2112.2, pov24: 13.56, pov23: 14.04, poor: 281.36, line: 671095 },
  { name: "Lampung", island: "Sumatera", pop: 9419.6, pov24: 10.69, pov23: 11.11, poor: 941.23, line: 586551 },
  { name: "Kepulauan Bangka Belitung", island: "Sumatera", pop: 1531.5, pov24: 4.55, pov23: 4.52, poor: 69.95, line: 908397 },
  { name: "Kepulauan Riau", island: "Sumatera", pop: 2183.3, pov24: 5.37, pov23: 5.69, poor: 138.30, line: 787211 },
  { name: "DKI Jakarta", island: "Jawa", pop: 10684.9, pov24: 4.30, pov23: 4.44, poor: 464.93, line: 825288 },
  { name: "Jawa Barat", island: "Jawa", pop: 50345.2, pov24: 7.46, pov23: 7.62, poor: 3848.67, line: 524052 },
  { name: "Jawa Tengah", island: "Jawa", pop: 37892.3, pov24: 10.47, pov23: 10.77, poor: 3704.33, line: 507001 },
  { name: "DI Yogyakarta", island: "Jawa", pop: 3759.5, pov24: 10.83, pov23: 11.04, poor: 445.55, line: 602437 },
  { name: "Jawa Timur", island: "Jawa", pop: 41814.5, pov24: 9.79, pov23: 10.35, poor: 3982.69, line: 536122 },
  { name: "Banten", island: "Jawa", pop: 12431.4, pov24: 5.84, pov23: 6.17, poor: 791.61, line: 654213 },
  { name: "Bali", island: "Bali-Nusa Tenggara", pop: 4433.3, pov24: 4.00, pov23: 4.25, poor: 184.43, line: 568510 },
  { name: "Nusa Tenggara Barat", island: "Bali-Nusa Tenggara", pop: 5646.0, pov24: 12.91, pov23: 13.85, poor: 709.01, line: 534703 },
  { name: "Nusa Tenggara Timur", island: "Bali-Nusa Tenggara", pop: 5656.0, pov24: 19.48, pov23: 19.96, poor: 1127.57, line: 527275 },
  { name: "Kalimantan Barat", island: "Kalimantan", pop: 5695.5, pov24: 6.32, pov23: 6.71, poor: 336.08, line: 595509 },
  { name: "Kalimantan Tengah", island: "Kalimantan", pop: 2809.7, pov24: 5.17, pov23: 5.11, poor: 145.63, line: 623954 },
  { name: "Kalimantan Selatan", island: "Kalimantan", pop: 4273.4, pov24: 4.11, pov23: 4.29, poor: 183.31, line: 632739 },
  { name: "Kalimantan Timur", island: "Kalimantan", pop: 4045.9, pov24: 5.78, pov23: 6.11, poor: 221.34, line: 833955 },
  { name: "Kalimantan Utara", island: "Kalimantan", pop: 739.8, pov24: 6.32, pov23: 6.45, poor: 47.83, line: 854294 },
  { name: "Sulawesi Utara", island: "Sulawesi", pop: 2701.8, pov24: 7.25, pov23: 7.38, poor: 186.85, line: 490719 },
  { name: "Sulawesi Tengah", island: "Sulawesi", pop: 3121.8, pov24: 11.77, pov23: 12.41, poor: 379.76, line: 600872 },
  { name: "Sulawesi Selatan", island: "Sulawesi", pop: 9463.4, pov24: 8.06, pov23: 8.70, poor: 736.48, line: 459226 },
  { name: "Sulawesi Tenggara", island: "Sulawesi", pop: 2793.1, pov24: 11.21, pov23: 11.43, poor: 319.71, line: 462715 },
  { name: "Gorontalo", island: "Sulawesi", pop: 1227.8, pov24: 14.57, pov23: 15.15, poor: 177.99, line: 473006 },
  { name: "Sulawesi Barat", island: "Sulawesi", pop: 1503.2, pov24: 11.21, pov23: 11.49, poor: 162.19, line: 454879 },
  { name: "Maluku", island: "Maluku-Papua", pop: 1945.6, pov24: 16.05, pov23: 16.42, poor: 297.68, line: 713503 },
  { name: "Maluku Utara", island: "Maluku-Papua", pop: 1355.6, pov24: 6.32, pov23: 6.46, poor: 83.09, line: 604460 },
  { name: "Papua Barat", island: "Maluku-Papua", pop: 578.7, pov24: 21.66, pov23: null, poor: 110.16, line: 793804 },
  { name: "Papua Barat Daya", island: "Maluku-Papua", pop: 627.1, pov24: 18.13, pov23: null, poor: 102.27, line: 756237 },
  { name: "Papua", island: "Maluku-Papua", pop: 1060.6, pov24: 17.26, pov23: null, poor: 152.91, line: 674371 },
  { name: "Papua Selatan", island: "Maluku-Papua", pop: 542.1, pov24: 17.44, pov23: null, poor: 92.20, line: 519979 },
  { name: "Papua Tengah", island: "Maluku-Papua", pop: 1472.9, pov24: 29.76, pov23: null, poor: 308.48, line: 764115 },
  { name: "Papua Pegunungan", island: "Maluku-Papua", pop: 1467.0, pov24: 32.97, pov23: null, poor: 365.43, line: 1007060 },
];

/** Total penduduk 38 provinsi (ribu jiwa) — dihitung dari data, bukan angka ketik. */
export function totalPop() {
  return PROVINCES.reduce((n, p) => n + p.pop, 0);
}

/** Total penduduk miskin 38 provinsi (ribu orang) — dihitung dari data. */
export function totalPoor() {
  return PROVINCES.reduce((n, p) => n + p.poor, 0);
}

/** Perubahan kemiskinan 2023 ke 2024 (poin persentase); null bila pov23 tidak ada. */
export function changeStats(p) {
  return p.pov23 === null ? null : p.pov24 - p.pov23;
}

/** Rata-rata kemiskinan provinsi tertimbang penduduk (%). */
export function weightedPoverty() {
  return totalPoor() / totalPop() * 100;
}
