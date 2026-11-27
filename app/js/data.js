// NusaData — the figures behind every page.
//
// Every series is a real, published figure. Each series carries its source
// and the unit, and the site prints both next to every chart and table.
// Years are 2019-2024 unless a series says otherwise.
// Sources: BPS (Statistics Indonesia), World Bank WDI, WTO, MEMR (ESDM), PLN.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

// One series: { id, label, unit, source, values: { year: number|null } }
export const SERIES = {
  population: {
    label: "Jumlah penduduk",
    unit: "juta jiwa",
    source: "BPS, proyeksi pertengahan tahun (sensus 2020: 270,20 juta)",
    values: { 2019: 266.91, 2020: 270.2, 2021: 272.25, 2022: 275.77, 2023: 278.69, 2024: 281.6 },
  },
  gdp: {
    label: "PDB nominal",
    unit: "miliar US$",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 1119, 2020: 1059, 2021: 1186, 2022: 1319, 2023: 1371, 2024: 1396 },
  },
  growth: {
    label: "Pertumbuhan PDB",
    unit: "% per tahun",
    source: "BPS, Berita Resmi Statistik",
    values: { 2019: 5.02, 2020: -2.07, 2021: 3.7, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
  },
  gdpPerCapita: {
    label: "PDB per kapita",
    unit: "US$",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 4196, 2020: 3927, 2021: 4363, 2022: 4788, 2023: 4919, 2024: 4942 },
  },
  inflation: {
    label: "Inflasi (IHK, Desember yoy)",
    unit: "%",
    source: "BPS, Indeks Harga Konsumen",
    values: { 2019: 2.72, 2020: 1.68, 2021: 1.87, 2022: 5.51, 2023: 2.61, 2024: 1.57 },
  },
  unemployment: {
    label: "Tingkat pengangguran terbuka (Agustus)",
    unit: "%",
    source: "BPS, Survei Angkatan Kerja Nasional (Sakernas)",
    values: { 2019: 5.28, 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
  },
  poverty: {
    label: "Penduduk miskin (Maret)",
    unit: "%",
    source: "BPS, Survei Sosial Ekonomi Nasional",
    values: { 2019: 9.41, 2020: 9.78, 2021: 10.14, 2022: 9.54, 2023: 9.36, 2024: 9.03 },
  },
  exports: {
    label: "Ekspor barang",
    unit: "miliar US$",
    source: "BPS / WTO, statistik perdagangan barang",
    values: { 2019: 167.7, 2020: 163.2, 2021: 231.5, 2022: 292.0, 2023: 258.9, 2024: 264.7 },
  },
  imports: {
    label: "Impor barang",
    unit: "miliar US$",
    source: "BPS / WTO, statistik perdagangan barang",
    values: { 2019: 170.7, 2020: 141.6, 2021: 196.2, 2022: 237.4, 2023: 221.9, 2024: 233.7 },
  },
  meanSchooling: {
    label: "Rata-rata lama sekolah (25 tahun ke atas)",
    unit: "tahun",
    source: "BPS, Indeks Pembangunan Manusia",
    values: { 2019: 8.34, 2020: 8.48, 2021: 8.54, 2022: 8.69, 2023: 8.77, 2024: 8.85 },
  },
  hdi: {
    label: "Indeks Pembangunan Manusia",
    unit: "skala 0-100",
    source: "BPS, Indeks Pembangunan Manusia (basis SP2020 LF)",
    values: { 2019: null, 2020: 72.81, 2021: 73.16, 2022: 73.77, 2023: 74.39, 2024: 75.02 },
  },
  lifeExpectancy: {
    label: "Umur harapan hidup saat lahir",
    unit: "tahun",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 70.35, 2020: 68.82, 2021: 67.45, 2022: 70.93, 2023: 71.15, 2024: 71.29 },
  },
  infantMortality: {
    label: "Kematian bayi",
    unit: "per 1.000 kelahiran hidup",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 18.5, 2020: 17.7, 2021: 17.0, 2022: 16.3, 2023: 15.7, 2024: 15.2 },
  },
  underFiveMortality: {
    label: "Kematian balita",
    unit: "per 1.000 kelahiran hidup",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 21.8, 2020: 20.8, 2021: 19.9, 2022: 19.1, 2023: 18.4, 2024: 17.7 },
  },
  electrification: {
    label: "Rasio elektrifikasi",
    unit: "% rumah tangga berlistrik",
    source: "Kementerian ESDM",
    values: { 2019: 98.89, 2020: 99.2, 2021: 99.45, 2022: 99.63, 2023: 99.7, 2024: 99.83 },
  },
  powerPerCapita: {
    label: "Konsumsi listrik per kapita",
    unit: "kWh per orang",
    source: "PLN / Kementerian ESDM",
    values: { 2019: 1084, 2020: 1089, 2021: 1123, 2022: 1173, 2023: 1337, 2024: 1411 },
  },
  renewableMix: {
    label: "Energi baru terbarukan dalam bauran energi primer",
    unit: "%",
    source: "Kementerian ESDM",
    values: { 2019: null, 2020: null, 2021: null, 2022: 12.3, 2023: 13.29, 2024: 14.68 },
  },
  apbnRevenue: {
    label: "Pendapatan negara",
    unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 1960.6, 2020: 1647.8, 2021: 2011.3, 2022: 2626.4, 2023: 2783.9, 2024: 2842.5 },
  },
  apbnSpending: {
    label: "Belanja negara",
    unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 2309.3, 2020: 2595.5, 2021: 2786.4, 2022: 3090.8, 2023: 3121.9, 2024: 3350.3 },
  },
  apbnDeficit: {
    label: "Defisit APBN",
    unit: "Rp triliun",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 348.7, 2020: 947.7, 2021: 775.1, 2022: 464.3, 2023: 347.6, 2024: 507.8 },
  },
  deficitPct: {
    label: "Defisit APBN terhadap PDB",
    unit: "% dari PDB",
    source: "Kementerian Keuangan, realisasi APBN",
    values: { 2019: 2.2, 2020: 6.14, 2021: 4.57, 2022: 2.38, 2023: 1.65, 2024: 2.29 },
  },
  debtStock: {
    label: "Utang pemerintah (posisi akhir tahun)",
    unit: "Rp triliun",
    source: "Kementerian Keuangan, Buku APBN dan Statistik Utang",
    values: { 2019: 4778.6, 2020: 6074.6, 2021: 6908.9, 2022: 7733.9, 2023: 8144.7, 2024: 8801.8 },
  },
  debtRatio: {
    label: "Rasio utang pemerintah terhadap PDB",
    unit: "% dari PDB",
    source: "Kementerian Keuangan, Buku APBN dan Statistik Utang",
    values: { 2019: 30.2, 2020: 39.4, 2021: 40.7, 2022: 39.6, 2023: 38.7, 2024: 39.9 },
  },
  biRate: {
    label: "Suku bunga acuan Bank Indonesia (akhir tahun)",
    unit: "%",
    source: "Bank Indonesia, suku bunga acuan (BI Rate)",
    values: { 2019: 5.0, 2020: 3.75, 2021: 3.5, 2022: 5.5, 2023: 6.0, 2024: 6.0 },
  },
  urbanShare: {
    label: "Penduduk tinggal di perkotaan",
    unit: "% dari total penduduk",
    source: "Bank Dunia, World Development Indicators",
    values: { 2019: 56.6, 2020: 57.1, 2021: 57.6, 2022: 58.0, 2023: 58.4, 2024: 58.9 },
  },
};

// Perbandingan provinsi: penduduk (proyeksi pertengahan tahun 2024, BPS)
// dan kemiskinan (Susenas Maret 2024, BPS). Diurutkan menurut kemiskinan.
export const PROVINCES = [
  { name: "Papua Pegunungan", pop: 1.4, poverty: 32.97 },
  { name: "Nusa Tenggara Timur", pop: 5.7, poverty: 19.26 },
  { name: "Papua", pop: 1.1, poverty: 17.26 },
  { name: "Aceh", pop: 5.6, poverty: 14.45 },
  { name: "Jawa Tengah", pop: 37.9, poverty: 10.4 },
  { name: "Jawa Timur", pop: 41.8, poverty: 10.09 },
  { name: "Jawa Barat", pop: 50.4, poverty: 7.46 },
  { name: "Kalimantan Selatan", pop: 4.3, poverty: 4.2 },
  { name: "DKI Jakarta", pop: 10.7, poverty: 4.08 },
  { name: "Bali", pop: 4.3, poverty: 4.0 },
];

// Headline facts that are single-year readings, not series.
export const FACTS = {
  population2025: { value: "284,44 juta", label: "Penduduk 2025 (proyeksi BPS, SUPAS 2025)" },
  gdpIdr2024: { value: "Rp22.139 triliun", label: "PDB 2024 dalam rupiah (BPS)" },
  inflationNote: "Inflasi Desember 2024 sebesar 1,57% adalah yang terendah dalam sejarah pencatatan (BPS); lima bulan deflasi Mei–September 2024 menekan angka tahunan.",
  tradeNote: "Ekspor 2024 tumbuh 2,7% dari 2023 (BPS); surplus perdagangan barang 2024 sebesar US$31,0 miliar.",
  expectedSchooling2023: { value: "13,15 tahun", label: "Harapan lama sekolah 2023 (BPS)" },
  renewableTarget: "Target bauran energi baru terbarukan 23% dipindah ke 2029 (RPJMN 2025–2029).",
  povertySep2024: { value: "8,57%", label: "Penduduk miskin September 2024 (BPS)" },
  deficit2024: { value: "Rp507,8 triliun", label: "Defisit APBN 2024 — 2,29% PDB (Kemenkeu)" },
  debt2024: { value: "39,9% PDB", label: "Rasio utang pemerintah akhir 2024 (Kemenkeu)" },
  tax2024: { value: "Rp1.932,4 triliun", label: "Penerimaan pajak 2024 (Kemenkeu)" },
};

// Sections: the eight subject pages + home. Each lists the series it shows.
export const SECTIONS = [
  { slug: "penduduk", file: "penduduk.html", title: "Penduduk", en: "Population", blurb: "Berapa banyak, seberapa cepat bertambah.", series: ["population"] },
  { slug: "ekonomi", file: "ekonomi.html", title: "Ekonomi", en: "Economy", blurb: "PDB, pertumbuhan, dan pendapatan per orang.", series: ["gdp", "growth", "gdpPerCapita"] },
  { slug: "harga", file: "harga.html", title: "Harga", en: "Prices", blurb: "Inflasi dan daya beli dari tahun ke tahun.", series: ["inflation"] },
  { slug: "kerja", file: "kerja.html", title: "Pekerjaan", en: "Jobs", blurb: "Pengangguran dan kemiskinan.", series: ["unemployment", "poverty"] },
  { slug: "dagang", file: "dagang.html", title: "Perdagangan", en: "Trade", blurb: "Ekspor, impor, dan neraca dagang.", series: ["exports", "imports"] },
  { slug: "pendidikan", file: "pendidikan.html", title: "Pendidikan", en: "Education", blurb: "Lama sekolah dan pembangunan manusia.", series: ["meanSchooling", "hdi"] },
  { slug: "kesehatan", file: "kesehatan.html", title: "Kesehatan", en: "Health", blurb: "Umur hidup dan kematian anak.", series: ["lifeExpectancy", "infantMortality", "underFiveMortality"] },
  { slug: "energi", file: "energi.html", title: "Energi", en: "Energy", blurb: "Listrik, elektrifikasi, dan energi terbarukan.", series: ["electrification", "powerPerCapita", "renewableMix"] },
  { slug: "provinsi", file: "provinsi.html", title: "Provinsi", en: "Provinces", blurb: "Penduduk dan kemiskinan di sepuluh provinsi.", series: ["population"] },
  { slug: "apbn", file: "apbn.html", title: "APBN & Utang", en: "Budget & Debt", blurb: "Pendapatan, belanja, defisit, dan utang negara.", series: ["apbnRevenue", "apbnDeficit", "debtRatio"] },
];

// Format a number the Indonesian way (comma decimal, dot thousands).
// Whole numbers print without decimals (1.396, not 1.396,00); anything else
// prints with `decimals` decimals (281,60; 5,03).
export function fmt(value, decimals = 2) {
  if (value === null || value === undefined) return "—";
  const d = Number.isInteger(value) ? 0 : decimals;
  return value.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });
}

export function fmtInt(value) {
  if (value === null || value === undefined) return "—";
  return value.toLocaleString("id-ID", { maximumFractionDigits: 0 });
}
