// views.js — one renderer per route. Each returns an HTML string for #app.
// Controls (search, sort, chart switch) are wired here after render.

import { META, HEADLINE, POPULATION, PROVINCES, ECONOMY, LABOUR, PRICES, TRADE, RELEASES, SOURCES } from "./data.js";
import { barChart, lineChart, shareBars, donutChart, groupedBarChart } from "./charts.js";

function kpiCards() {
  return `<section class="kpis" aria-label="Indikator utama">` +
    HEADLINE.map((k) => `
      <a class="kpi" href="${k.href}">
        <span class="kpi-label">${k.label} <em>${k.en}</em></span>
        <span class="kpi-value">${k.value}</span>
        <span class="kpi-delta">${k.delta}</span>
        <span class="kpi-source">Sumber: ${k.source}</span>
      </a>`).join("") +
    `</section>`;
}

function factGrid(facts) {
  return `<dl class="facts">` +
    facts.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd></div>`).join("") +
    `</dl>`;
}

function sourceNote(text) {
  return `<p class="source-note">Sumber: ${text}. Angka dibulatkan sebagaimana dipublikasikan.</p>`;
}

function sectionHead(title, en, intro) {
  return `<header class="page-head"><h1>${title}</h1><p class="en">${en}</p><p class="intro">${intro}</p></header>`;
}

// ---------- Home ----------
export function viewHome() {
  return `
  <section class="hero">
    <p class="eyebrow">Statistik resmi Indonesia · diperbarui ${META.updated}</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, ketenagakerjaan, harga, dan perdagangan luar negeri — angka resmi dengan sumber dan tahun yang jelas, dalam satu tempat.</p>
    <nav class="quicklinks" aria-label="Bagian utama">
      <a href="#/population">Penduduk</a><a href="#/economy">Ekonomi</a><a href="#/labour">Ketenagakerjaan</a><a href="#/prices">Harga</a><a href="#/trade">Perdagangan</a><a href="#/sources">Sumber Data</a>
    </nav>
  </section>
  ${kpiCards()}
  <div class="grid-2">
    <section class="card">
      <h2>Pertumbuhan PDB, 2020–2024</h2>
      ${barChart(ECONOMY.gdpGrowth, { label: "Pertumbuhan PDB", unit: "Persen, yoy", decimals: 2 })}
      ${sourceNote(ECONOMY.source)}
    </section>
    <section class="card">
      <h2>Penduduk, 2020–2024</h2>
      ${lineChart(POPULATION.series, { label: "Penduduk Indonesia", unit: "Juta jiwa", decimals: 1 })}
      ${sourceNote(POPULATION.source)}
    </section>
  </div>
  <section class="card">
    <h2>Rilis terbaru</h2>
    <ul class="releases">
      ${RELEASES.map((r) => `<li><span class="rel-date">${r.date}</span><span class="rel-tag">${r.tag}</span><span class="rel-title">${r.title}</span></li>`).join("")}
    </ul>
    <p class="source-note">Jadwal rilis rutin BPS. Angka 2020–2024 pada situs ini adalah angka resmi yang sudah dirilis.</p>
  </section>`;
}

// ---------- Population ----------
export function viewPopulation() {
  return `
  ${sectionHead("Penduduk", "Population", "Siapa, berapa, dan di mana penduduk Indonesia tinggal — dari Sensus 2020 sampai proyeksi 2024.")}
  ${factGrid(POPULATION.facts)}
  <div class="grid-2">
    <section class="card">
      <h2>Jumlah penduduk, 2020–2024</h2>
      ${lineChart(POPULATION.series, { label: "Jumlah penduduk", unit: "Juta jiwa", decimals: 1 })}
      ${sourceNote(POPULATION.source)}
    </section>
    <section class="card">
      <h2>Struktur umur, 2024</h2>
      ${shareBars(POPULATION.ageGroups.map((g) => ({ name: g.group, share: g.share })), { label: "Kelompok umur" })}
      <p class="source-note">Sumber: BPS 2024. Dua dari tiga penduduk berada pada usia produktif (15–64 tahun).</p>
    </section>
  </div>
  <section class="card">
    <h2>Provinsi terbanyak penduduknya, 2024</h2>
    <p class="hint">Ketik untuk mencari provinsi, klik judul kolom untuk mengurutkan.</p>
    <label class="search">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
    <table class="data-table" id="prov-table">
      <thead><tr>
        <th data-sort="name" tabindex="0">Provinsi ↕</th>
        <th data-sort="pop" tabindex="0">Penduduk (juta) ↕</th>
        <th>Ibu kota</th>
        <th>Pangsa nasional</th>
      </tr></thead>
      <tbody></tbody>
    </table>
    ${sourceNote("BPS 2024. Pangsa = penduduk provinsi dibagi total 281,6 juta.")}
  </section>`;
}

export function wirePopulation(root) {
  const input = root.querySelector("#prov-search");
  const tbody = root.querySelector("#prov-table tbody");
  const headers = root.querySelectorAll("#prov-table th[data-sort]");
  let query = "";
  let sortKey = "pop";
  let sortDir = -1;
  function render() {
    const rows = PROVINCES
      .filter((p) => p.name.toLowerCase().includes(query))
      .sort((a, b) => (sortKey === "name" ? a.name.localeCompare(b.name) * sortDir : (a.pop - b.pop) * sortDir));
    tbody.innerHTML = rows.map((p) => `
      <tr><td>${p.name}</td><td class="num">${String(p.pop).replace(".", ",")}</td><td>${p.capital}</td><td class="num">${String(((p.pop / 281.6) * 100).toFixed(1)).replace(".", ",")}%</td></tr>`).join("") ||
      `<tr><td colspan="4">Tidak ada provinsi yang cocok dengan “${query}”.</td></tr>`;
  }
  input.addEventListener("input", () => { query = input.value.trim().toLowerCase(); render(); });
  headers.forEach((th) => {
    const go = () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir; else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
      render();
    };
    th.addEventListener("click", go);
    th.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
  });
  render();
}

// ---------- Economy ----------
export function viewEconomy() {
  return `
  ${sectionHead("Ekonomi", "Economy", "Seberapa besar ekonomi Indonesia, seberapa cepat ia tumbuh, dan sektor apa yang menggerakkannya.")}
  <section class="card">
    <h2>PDB per kapita, 2024</h2>
    <p class="big-stat">${ECONOMY.gdpPerCapita.value} <span>(${ECONOMY.gdpPerCapita.usd})</span></p>
    ${sourceNote(ECONOMY.gdpPerCapita.source)}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Pertumbuhan PDB, 2020–2024</h2>
      <div class="toggle" role="group" aria-label="Jenis grafik">
        <button type="button" data-chart="bar" class="active">Batang</button>
        <button type="button" data-chart="line">Garis</button>
      </div>
      <div id="growth-chart">${barChart(ECONOMY.gdpGrowth, { label: "Pertumbuhan PDB", unit: "Persen, yoy", decimals: 2 })}</div>
      ${sourceNote(ECONOMY.source)}
    </section>
    <section class="card">
      <h2>PDB nominal, 2020–2024</h2>
      ${barChart(ECONOMY.gdpNominal, { label: "PDB nominal", unit: ECONOMY.gdpUnit, decimals: 0, color: "#1e6b64" })}
      ${sourceNote(ECONOMY.source)}
    </section>
  </div>
  <div class="grid-2">
    <section class="card">
      <h2>Pangsa sektor terhadap PDB, 2024</h2>
      ${donutChart(ECONOMY.sectors.slice(0, 6), { label: "Pangsa sektor" })}
      ${sourceNote(ECONOMY.source)}
    </section>
    <section class="card">
      <h2>Semua sektor, 2024</h2>
      ${shareBars(ECONOMY.sectors, { label: "Pangsa sektor terhadap PDB" })}
      ${sourceNote(ECONOMY.source)}
    </section>
  </div>`;
}

export function wireEconomy(root) {
  const box = root.querySelector("#growth-chart");
  const buttons = root.querySelectorAll(".toggle button");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      box.innerHTML = btn.dataset.chart === "line"
        ? lineChart(ECONOMY.gdpGrowth, { label: "Pertumbuhan PDB", unit: "Persen, yoy", decimals: 2 })
        : barChart(ECONOMY.gdpGrowth, { label: "Pertumbuhan PDB", unit: "Persen, yoy", decimals: 2 });
    });
  });
}

// ---------- Labour ----------
export function viewLabour() {
  return `
  ${sectionHead("Ketenagakerjaan & Kemiskinan", "Labour & poverty", "Siapa yang bekerja, siapa yang mencari kerja, dan berapa banyak penduduk yang hidup di bawah garis kemiskinan.")}
  ${factGrid(LABOUR.facts)}
  <div class="grid-2">
    <section class="card">
      <h2>Pengangguran, 2020–2024</h2>
      ${lineChart(LABOUR.unemployment, { label: "Tingkat pengangguran terbuka", unit: "Persen, Agustus", decimals: 2 })}
      ${sourceNote(LABOUR.source)}
    </section>
    <section class="card">
      <h2>Kemiskinan, 2020–2024</h2>
      ${lineChart(LABOUR.poverty, { label: "Tingkat kemiskinan", unit: "Persen, Maret", decimals: 2 })}
      <p class="source-note">Sumber: ${LABOUR.source}. September 2024: ${String(LABOUR.povertySep2024).replace(".", ",")}%.</p>
    </section>
  </div>
  <section class="card">
    <h2>Membaca angka ini</h2>
    <p>Pengangguran diukur tiap Agustus lewat Survei Angkatan Kerja Nasional (Sakernas); kemiskinan diukur tiap Maret dan September lewat Susenas. Keduanya turun bersama sejak 2021: lapangan kerja pulih pascapandemi sementara garis kemiskinan naik lebih lambat daripada upah nominal.</p>
  </section>`;
}

// ---------- Prices ----------
export function viewPrices() {
  return `
  ${sectionHead("Harga", "Prices", "Seberapa cepat harga naik — inflasi tahunan dan apa yang menggerakkannya.")}
  <div class="grid-2">
    <section class="card">
      <h2>Inflasi, 2020–2024</h2>
      ${barChart(PRICES.inflation, { label: "Inflasi tahunan", unit: "Persen, Desember yoy", decimals: 2 })}
      ${sourceNote(PRICES.source)}
    </section>
    <section class="card">
      <h2>Komponen inflasi, Desember 2024</h2>
      ${shareBars(PRICES.components2024, { label: "Komponen inflasi" })}
      <p class="source-note">Sumber: ${PRICES.source}. ${PRICES.note}</p>
    </section>
  </div>
  <section class="card">
    <h2>Membaca angka ini</h2>
    <p>Inflasi 2022 melonjak ke 5,51% setelah harga BBM disesuaikan pada September 2022, lalu turun ke 2,61% pada 2023 dan 1,57% pada 2024 — terendah dalam lima tahun. Inflasi inti, yang mengecualikan harga bergejolak dan harga yang diatur pemerintah, tercatat 2,26% pada Desember 2024.</p>
  </section>`;
}

// ---------- Trade ----------
export function viewTrade() {
  return `
  ${sectionHead("Perdagangan Luar Negeri", "Foreign trade", "Apa yang dijual Indonesia ke dunia, apa yang dibelinya, dan ke mana barang itu pergi.")}
  <section class="card">
    <h2>Surplus perdagangan, 2024</h2>
    <p class="big-stat">US$${String(TRADE.surplus2024).replace(".", ",")} miliar <span>ekspor dikurangi impor</span></p>
    ${sourceNote(TRADE.source)}
  </section>
  <div class="grid-2">
    <section class="card">
      <h2>Ekspor vs impor, 2020–2024</h2>
      ${groupedBarChart(TRADE.exports, TRADE.imports, { label: "Ekspor dan impor", unit: TRADE.unit, decimals: 0, labelA: "Ekspor", labelB: "Impor" })}
      ${sourceNote(TRADE.source)}
    </section>
    <section class="card">
      <h2>Tujuan ekspor utama, 2024</h2>
      ${donutChart(TRADE.partners.slice(0, 5), { label: "Tujuan ekspor" })}
      ${shareBars(TRADE.partners, { label: "Pangsa tujuan ekspor" })}
      <p class="source-note">Sumber: ${TRADE.source}. Pangsa adalah perkiraan dari nilai ekspor 2024.</p>
    </section>
  </div>`;
}

// ---------- Sources ----------
export function viewSources() {
  return `
  ${sectionHead("Sumber Data & Metode", "Sources & methods", "Dari mana setiap angka di situs ini berasal, dan bagaimana ia dihitung.")}
  <section class="card">
    <table class="data-table">
      <thead><tr><th>Publikasi</th><th>Isi</th><th>Tahun</th></tr></thead>
      <tbody>
        ${SOURCES.map((s) => `<tr><td>${s.pub}</td><td>${s.what}</td><td>${s.years}</td></tr>`).join("")}
      </tbody>
    </table>
  </section>
  <section class="card">
    <h2>Metode</h2>
    <p>Semua angka adalah statistik resmi yang sudah dipublikasikan. Nilai dibulatkan sebagaimana dipublikasikan oleh sumbernya; persentase dihitung dari nilai yang tidak dibulatkan. “yoy” berarti dibandingkan dengan periode yang sama tahun sebelumnya; “mtm” berarti dibandingkan bulan sebelumnya. Situs ini tidak mengambil data dari jaringan: semua angka tersimpan di berkas situs sendiri.</p>
    <p>StatNusa adalah situs peraga independen dan bukan situs resmi Badan Pusat Statistik.</p>
  </section>`;
}
