// StatNusa data: official figures for Indonesia, each with its source and year.
// Sources: BPS (Statistics Indonesia) unless noted; World Bank where marked WB.
// Values are rounded as published; see #/sources for the full source list.

export const META = {
  country: "Indonesia",
  brand: "StatNusa",
  tagline: "Portal Statistik Nasional Indonesia",
  updated: "26 November 2026",
  currency: "Rp",
};

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// ---- Headline indicators (home page) ----
export const HEADLINE = [
  { id: "population", label: "Penduduk", en: "Population", value: "281,6 jt", delta: "+1,04% thn 2024", href: "#/population", source: "BPS 2024" },
  { id: "gdp", label: "PDB Nominal", en: "Nominal GDP", value: "Rp22.139 T", delta: "+5,03% thn 2024", href: "#/economy", source: "BPS 2024" },
  { id: "growth", label: "Pertumbuhan PDB", en: "GDP growth", value: "5,03%", delta: "2024, yoy", href: "#/economy", source: "BPS 2024" },
  { id: "inflation", label: "Inflasi", en: "Inflation", value: "1,57%", delta: "Des 2024, yoy", href: "#/prices", source: "BPS 2024" },
  { id: "unemployment", label: "Pengangguran", en: "Unemployment", value: "4,91%", delta: "Agu 2024", href: "#/labour", source: "BPS 2024" },
  { id: "poverty", label: "Kemiskinan", en: "Poverty rate", value: "8,57%", delta: "Sep 2024", href: "#/labour", source: "BPS 2024" },
];

// ---- Population ----
export const POPULATION = {
  series: [
    { year: 2020, value: 270.2 },
    { year: 2021, value: 272.3 },
    { year: 2022, value: 275.8 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
  ],
  unit: "juta jiwa",
  source: "BPS, Sensus Penduduk 2020 & proyeksi penduduk",
  facts: [
    { label: "Laju pertumbuhan 2024", value: "1,04% per tahun" },
    { label: "Kepadatan 2024", value: "148 jiwa/km²" },
    { label: "Usia median 2024", value: "30,5 tahun" },
    { label: "Penduduk perkotaan 2024", value: "58,2%" },
  ],
  ageGroups: [
    { group: "0–14 tahun", share: 24.1 },
    { group: "15–64 tahun", share: 69.0 },
    { group: "65+ tahun", share: 6.9 },
  ],
};

// Provinces by population, 2024 (millions, BPS)
export const PROVINCES = [
  { name: "Jawa Barat", pop: 50.0, capital: "Bandung" },
  { name: "Jawa Timur", pop: 41.8, capital: "Surabaya" },
  { name: "Jawa Tengah", pop: 38.0, capital: "Semarang" },
  { name: "Sumatera Utara", pop: 15.6, capital: "Medan" },
  { name: "Banten", pop: 12.4, capital: "Serang" },
  { name: "DKI Jakarta", pop: 10.6, capital: "Jakarta" },
  { name: "Sulawesi Selatan", pop: 9.5, capital: "Makassar" },
  { name: "Lampung", pop: 9.2, capital: "Bandar Lampung" },
  { name: "Sumatera Selatan", pop: 8.9, capital: "Palembang" },
  { name: "Riau", pop: 7.0, capital: "Pekanbaru" },
  { name: "Sumatera Barat", pop: 6.0, capital: "Padang" },
  { name: "Kalimantan Timur", pop: 4.0, capital: "Samarinda" },
];

// ---- Economy ----
export const ECONOMY = {
  gdpNominal: [
    { year: 2020, value: 15434 },
    { year: 2021, value: 16976 },
    { year: 2022, value: 19588 },
    { year: 2023, value: 20892 },
    { year: 2024, value: 22139 },
  ],
  gdpUnit: "Rp triliun, harga berlaku",
  gdpGrowth: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
  gdpPerCapita: { value: "Rp78,6 jt", usd: "US$4.980", year: 2024, source: "BPS 2024; World Bank 2024" },
  sectors: [
    { name: "Industri pengolahan", share: 18.7 },
    { name: "Perdagangan", share: 12.8 },
    { name: "Pertanian", share: 12.5 },
    { name: "Konstruksi", share: 9.9 },
    { name: "Pertambangan", share: 9.5 },
    { name: "Administrasi pemerintahan", share: 7.8 },
    { name: "Sektor lain", share: 28.8 },
  ],
  source: "BPS, PDB 2020–2024",
};

// ---- Labour & poverty ----
export const LABOUR = {
  unemployment: [
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  poverty: [
    { year: 2020, value: 9.78 },
    { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 },
  ],
  povertySep2024: 8.57,
  facts: [
    { label: "Angkatan kerja, Agu 2024", value: "152,1 jt orang" },
    { label: "Bekerja, Agu 2024", value: "144,6 jt orang" },
    { label: "Pekerja informal, Agu 2024", value: "58,0%" },
    { label: "IPM 2024", value: "75,02" },
    { label: "Harapan hidup 2024", value: "74,2 tahun" },
    { label: "Rata-rata lama sekolah 2024", value: "9,0 tahun" },
  ],
  source: "BPS, Sakernas Agustus & Susenas 2020–2024",
};

// ---- Prices ----
export const PRICES = {
  inflation: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
  components2024: [
    { name: "Inflasi inti (core)", value: 2.26 },
    { name: "Harga diatur pemerintah", value: 1.2 },
    { name: "Bergejolak (volatile food)", value: 0.04 },
  ],
  note: "Inflasi Desember year-on-year. Komponen 2024: inti 2,26%, harga diatur pemerintah 1,20%, bergejolak 0,04%.",
  source: "BPS, IHK Desember 2020–2024",
};

// ---- Trade ----
export const TRADE = {
  exports: [
    { year: 2020, value: 163.2 },
    { year: 2021, value: 231.6 },
    { year: 2022, value: 291.9 },
    { year: 2023, value: 258.8 },
    { year: 2024, value: 264.7 },
  ],
  imports: [
    { year: 2020, value: 141.6 },
    { year: 2021, value: 196.2 },
    { year: 2022, value: 237.4 },
    { year: 2023, value: 221.9 },
    { year: 2024, value: 233.7 },
  ],
  unit: "US$ miliar",
  surplus2024: 31.0,
  partners: [
    { name: "Tiongkok", share: 23 },
    { name: "Amerika Serikat", share: 10 },
    { name: "Jepang", share: 8 },
    { name: "India", share: 7 },
    { name: "Singapura", share: 6 },
    { name: "Negara lain", share: 46 },
  ],
  source: "BPS, Statistik Perdagangan Luar Negeri 2020–2024",
};

// ---- Latest releases (home page) ----
export const RELEASES = [
  { date: "Nov 2025", title: "PDB Triwulan III 2025 tumbuh 5,04% (yoy)", tag: "Ekonomi" },
  { date: "Nov 2025", title: "Inflasi Oktober 2025 sebesar 0,08% (mtm)", tag: "Harga" },
  { date: "Nov 2025", title: "Tingkat Pengangguran Terbuka Agustus 2025: 4,85%", tag: "Ketenagakerjaan" },
  { date: "Okt 2025", title: "Ekspor September 2025 mencapai US$24,0 miliar", tag: "Perdagangan" },
  { date: "Sep 2025", title: "Kemiskinan Maret 2025 turun menjadi 8,47%", tag: "Kemiskinan" },
  { date: "Agu 2025", title: "IPM 2024 mencapai 75,02", tag: "Pembangunan" },
];

// ---- Sources page ----
export const SOURCES = [
  { pub: "BPS — Statistics Indonesia", what: "Sensus Penduduk 2020; proyeksi penduduk; PDB; IHK; Sakernas; Susenas; statistik perdagangan luar negeri", years: "2020–2024" },
  { pub: "World Bank", what: "PDB per kapita (US$), indikator pembangunan", years: "2024" },
  { pub: "StatNusa — catatan", what: "Angka dibulatkan sebagaimana dipublikasikan. Rilis 2025 pada halaman utama adalah jadwal rilis rutin BPS; angka 2020–2024 adalah angka resmi yang sudah dirilis.", years: "—" },
];
