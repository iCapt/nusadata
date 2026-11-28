// NusaData: render. Mengisi span statistik, menggambar grafik dari data.js,
// lalu menghidupkan Atlas (cari/urut/filter/detail) dan Bandingkan (dua provinsi).

import { YEARS, SERIES, PROVINCES, ISLANDS, URBAN_POVERTY, FACTS, fmt, fmtInt, seriesById, totalPop, totalPoor, changeStats, weightedPoverty } from "./data.js";
import { barChart, lineChart, barChartH, sparkline, donutChart } from "./charts.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/** Unduh data sebagai CSV (offline, via Blob). */
function downloadCSV(filename, header, rows) {
  const escCsv = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const text = [header, ...rows].map((r) => r.map(escCsv).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** Isi semua <span data-stat="seriesId" data-year="2024"> dengan angka dari deret. */
function renderStats() {
  $$("[data-stat]").forEach((el) => {
    const s = seriesById(el.dataset.stat);
    if (!s) return;
    const year = Number(el.dataset.year ?? 2024);
    const idx = YEARS.indexOf(year);
    const v = idx >= 0 ? s.values[idx] : null;
    el.textContent = fmt(v, Number(el.dataset.decimals ?? 2));
  });
}

/** Isi sparkline + perubahan periode sebelumnya pada kartu KPI cover. */
function renderTiles() {
  $$("[data-spark]").forEach((el) => {
    const s = seriesById(el.dataset.spark);
    if (!s) return;
    el.innerHTML = sparkline(s.values);
  });
  $$("[data-delta]").forEach((el) => {
    const s = seriesById(el.dataset.delta);
    if (!s) return;
    const cur = s.values[s.values.length - 1];
    const prev = s.values[s.values.length - 2];
    if (cur === null || prev === null) { el.textContent = "—"; return; }
    const d = cur - prev;
    const decimals = Number(el.dataset.decimals ?? 2);
    const unit = s.id === "hdi" ? "poin" : (s.unit.startsWith("%") ? "pp" : s.unit);
    el.textContent = `${d > 0 ? "+" : ""}${fmt(d, decimals)} ${unit} dari 2023`;
  });
}

/** Gambar semua <div class="chart" data-chart="bar:growth"> dan sejenisnya. */
function renderCharts() {
  $$("[data-chart]").forEach((el) => {
    const spec = el.dataset.chart;
    const [kind, id] = spec.split(":");
    if (kind === "bar" && id === "islands") {
      el.innerHTML = barChart(ISLANDS.map((x) => x.name), ISLANDS.map((x) => x.poverty), { decimals: 2 });
      return;
    }
    if (kind === "bar" && id === "provinces") {
      const rows = [...PROVINCES].sort((a, b) => b.pov24 - a.pov24).map((p) => ({ label: p.name, value: p.pov24 }));
      el.innerHTML = barChartH(rows, { decimals: 2 });
      return;
    }
    if (kind === "bar" && id === "urban") {
      el.innerHTML = barChart(["Perkotaan", "Perdesaan"], [URBAN_POVERTY.urban, URBAN_POVERTY.rural], { decimals: 2 });
      return;
    }
    if (kind === "bar" && id === "extremes") {
      const sorted = [...PROVINCES].sort((a, b) => b.pov24 - a.pov24);
      const rows = [...sorted.slice(0, 5), ...sorted.slice(-5).reverse()].map((p) => ({ label: p.name, value: p.pov24 }));
      el.innerHTML = barChartH(rows, { decimals: 2, highlightTop: 5 });
      return;
    }
    if (kind === "donut" && id === "urban") {
      const u = seriesById("urbanShare").values[5];
      el.innerHTML = donutChart([{ label: "Perkotaan", value: u, unit: "%" }, { label: "Perdesaan", value: 100 - u, unit: "%" }], { decimals: 1 });
      return;
    }
    const s = seriesById(id);
    if (!s) return;
    const labels = YEARS.map(String);
    if (kind === "bar") el.innerHTML = barChart(labels, s.values, { decimals: 2, color: "#15803d" });
    else if (kind === "line") el.innerHTML = lineChart(labels, s.values, { decimals: 2 });
  });
}

/** Isi tabel deret tahunan: <table data-series="growth" data-decimals="2">. */
function renderSeriesTables() {
  $$("[data-series]").forEach((table) => {
    const s = seriesById(table.dataset.series);
    if (!s) return;
    const decimals = Number(table.dataset.decimals ?? 2);
    const head = `<tr>${YEARS.map((y) => `<th>${y}</th>`).join("")}</tr>`;
    const row = `<tr>${s.values.map((v) => `<td>${fmt(v, decimals)}</td>`).join("")}</tr>`;
    table.innerHTML = `<thead>${head}</thead><tbody>${row}</tbody>`;
  });
}

/** Atlas: tabel 5 kolom (Provinsi | Pulau | Penduduk | Kemiskinan 2024 | Perubahan). */
function initAtlas() {
  const tbody = $("#atlas-body");
  if (!tbody) return;
  const search = $("#atlas-search");
  const islandSel = $("#atlas-island");
  const detail = $("#atlas-detail");
  let sortKey = "pov24";
  let sortDir = -1;

  const islands = [...new Set(PROVINCES.map((p) => p.island))].sort();
  islands.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    islandSel.appendChild(opt);
  });

  function filtered() {
    const q = (search.value || "").trim().toLowerCase();
    const island = islandSel.value;
    let rows = PROVINCES.filter((p) => (island === "" || p.island === island) && (q === "" || p.name.toLowerCase().includes(q)));
    rows = [...rows].sort((a, b) => {
      const val = (p, k) => (k === "change" ? changeStats(p) : p[k]);
      const av = val(a, sortKey);
      const bv = val(b, sortKey);
      if (av === null) return 1;
      if (bv === null) return -1;
      if (typeof av === "string") return av.localeCompare(bv) * sortDir;
      return (av - bv) * sortDir;
    });
    return rows;
  }

  function draw() {
    const rows = filtered();
    tbody.innerHTML = rows.map((p) => {
      const ch = changeStats(p);
      const chText = ch === null ? "—" : (ch > 0 ? "+" : "") + fmt(ch, 2) + " pp";
      return `<tr data-name="${p.name}"><td>${p.name}</td><td>${p.island}</td><td>${fmt(p.pop, 1)}</td><td>${fmt(p.pov24, 2)}%</td><td>${chText}</td></tr>`;
    }).join("");
    $$("#atlas-count").forEach((el) => { el.textContent = `${rows.length} dari 38 provinsi`; });
  }

  function showDetail(name) {
    const p = PROVINCES.find((x) => x.name === name);
    if (!p || !detail) return;
    const ch = changeStats(p);
    detail.innerHTML = `<h3>${p.name}</h3><dl>`
      + `<dt>Pulau</dt><dd>${p.island}</dd>`
      + `<dt>Penduduk 2024</dt><dd>${fmt(p.pop, 1)} ribu jiwa</dd>`
      + `<dt>Kemiskinan Maret 2024</dt><dd>${fmt(p.pov24, 2)}%</dd>`
      + `<dt>Kemiskinan Maret 2023</dt><dd>${p.pov23 === null ? "Tidak tersedia (daerah otonom baru)" : fmt(p.pov23, 2) + "%"}</dd>`
      + `<dt>Perubahan 2023 ke 2024</dt><dd>${ch === null ? "—" : (ch > 0 ? "+" : "") + fmt(ch, 2) + " poin persentase"}</dd>`
      + `<dt>Jumlah penduduk miskin Maret 2024</dt><dd>${fmt(p.poor, 2)} ribu orang</dd>`
      + `<dt>Garis kemiskinan Maret 2024</dt><dd>Rp${fmtInt(p.line)} per kapita per bulan</dd></dl>`
      + `<p class="src">Sumber: BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024.</p>`;
    detail.hidden = false;
  }

  $$("#atlas-table th[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
      draw();
    });
  });
  search.addEventListener("input", draw);
  islandSel.addEventListener("change", draw);
  tbody.addEventListener("click", (e) => {
    const tr = e.target.closest("tr[data-name]");
    if (tr) showDetail(tr.dataset.name);
  });

  const csvBtn = $("#atlas-csv");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      downloadCSV("nusadata-provinsi.csv",
        ["Provinsi", "Pulau", "Penduduk (ribu jiwa)", "Kemiskinan 2024 (%)", "Kemiskinan 2023 (%)", "Jumlah miskin (ribu orang)", "Garis kemiskinan (Rp/kapita/bulan)"],
        filtered().map((p) => [p.name, p.island, fmt(p.pop, 1), fmt(p.pov24, 2), p.pov23 === null ? "" : fmt(p.pov23, 2), fmt(p.poor, 2), fmtInt(p.line)]));
    });
  }

  /** Peta ubin 38 provinsi: ubin dikelompokkan per pulau, diwarnai menurut kemiskinan, klik = detail. */
  const tilemap = $("#tilemap");
  if (tilemap) {
    const order = ["Sumatera", "Jawa", "Bali-Nusa Tenggara", "Kalimantan", "Sulawesi", "Maluku-Papua"];
    const islands = [...new Set(PROVINCES.map((p) => p.island))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const color = (v) => {
      const t = Math.max(0, Math.min(1, (v - 4) / 29));
      const r = Math.round(15 + (185 - 15) * t);
      const g = Math.round(118 + (28 - 118) * t);
      const b = Math.round(110 + (28 - 110) * t);
      return `rgb(${r},${g},${b})`;
    };
    tilemap.innerHTML = islands.map((island) => {
      const rows = PROVINCES.filter((p) => p.island === island).sort((a, b) => b.pov24 - a.pov24);
      const tiles = rows.map((p) => `<button type="button" class="ptile" data-name="${p.name}" style="background:${color(p.pov24)}" title="${p.name}: ${fmt(p.pov24, 2)}% miskin">${p.name}<span>${fmt(p.pov24, 2)}%</span></button>`).join("");
      return `<div class="tilemap-island"><h4>${island}</h4><div class="ptiles">${tiles}</div></div>`;
    }).join("");
    tilemap.addEventListener("click", (e) => {
      const btn = e.target.closest("button.ptile[data-name]");
      if (btn) showDetail(btn.dataset.name);
    });
  }

  draw();
}

/** Bandingkan: dua provinsi berdampingan, pilih lewat dropdown. */
function initCompare() {
  const selA = $("#prov-a");
  const selB = $("#prov-b");
  const out = $("#compare-out");
  if (!selA || !selB || !out) return;
  [selA, selB].forEach((sel) => {
    PROVINCES.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.name;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });
  });
  selA.value = "Papua Pegunungan";
  selB.value = "Bali";

  function draw() {
    const a = PROVINCES.find((p) => p.name === selA.value);
    const b = PROVINCES.find((p) => p.name === selB.value);
    if (!a || !b) return;
    const row = (label, va, vb) => `<tr><th>${label}</th><td>${va}</td><td>${vb}</td></tr>`;
    const chA = changeStats(a);
    const chB = changeStats(b);
    out.innerHTML = `<table class="compare"><thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead><tbody>`
      + row("Pulau", a.island, b.island)
      + row("Penduduk 2024", fmt(a.pop, 1) + " ribu jiwa", fmt(b.pop, 1) + " ribu jiwa")
      + row("Kemiskinan Maret 2024", fmt(a.pov24, 2) + "%", fmt(b.pov24, 2) + "%")
      + row("Kemiskinan Maret 2023", a.pov23 === null ? "Tidak tersedia" : fmt(a.pov23, 2) + "%", b.pov23 === null ? "Tidak tersedia" : fmt(b.pov23, 2) + "%")
      + row("Perubahan 2023 ke 2024", chA === null ? "—" : fmt(chA, 2) + " pp", chB === null ? "—" : fmt(chB, 2) + " pp")
      + row("Jumlah penduduk miskin", fmt(a.poor, 2) + " ribu orang", fmt(b.poor, 2) + " ribu orang")
      + row("Garis kemiskinan", "Rp" + fmtInt(a.line) + " /kapita/bulan", "Rp" + fmtInt(b.line) + " /kapita/bulan")
      + `</tbody></table><p class="src">Sumber: BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024.</p>`;
    const chartEl = $("#compare-chart");
    if (chartEl) {
      chartEl.innerHTML = barChart([a.name, b.name], [a.pov24, b.pov24], { decimals: 2 });
    }
  }
  selA.addEventListener("change", draw);
  selB.addEventListener("change", draw);
  draw();
}

/** Isi angka ringkasan Atlas (total penduduk provinsi, total miskin, rata-rata tertimbang). */
function renderAtlasSummary() {
  const el = $("#atlas-summary");
  if (!el) return;
  el.innerHTML = `Jumlah penduduk 38 provinsi: <strong>${fmt(totalPop(), 1)} ribu jiwa</strong> (total BPS: 281.603,8 ribu jiwa). `
    + `Jumlah penduduk miskin: <strong>${fmt(totalPoor(), 2)} ribu orang</strong>. `
    + `Rata-rata kemiskinan provinsi tertimbang penduduk: <strong>${fmt(weightedPoverty(), 2)}%</strong>.`;
}

renderStats();
renderTiles();
renderCharts();
renderSeriesTables();
renderAtlasSummary();
initAtlas();
initCompare();

/** Pencari angka (sumber.html): katalog semua angka beserta nilai, periode, dan sumber. */
function initFinder() {
  const body = $("#finder-body");
  const search = $("#finder-search");
  const count = $("#finder-count");
  if (!body || !search) return;

  const figures = SERIES.map((s) => {
    let idx = s.values.length - 1;
    while (idx > 0 && s.values[idx] === null) idx--;
    return { label: s.label, value: `${fmt(s.values[idx], 2)} ${s.unit}`, period: `2019–2024 (nilai ${YEARS[idx]})`, source: s.source };
  });
  const byPov = [...PROVINCES].sort((a, b) => b.pov24 - a.pov24);
  const byPop = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  const byLine = [...PROVINCES].sort((a, b) => b.line - a.line);
  figures.push(
    { label: `Kemiskinan tertinggi: ${byPov[0].name}`, value: `${fmt(byPov[0].pov24, 2)}%`, period: "Maret 2024", source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024" },
    { label: `Kemiskinan terendah: ${byPov[byPov.length - 1].name}`, value: `${fmt(byPov[byPov.length - 1].pov24, 2)}%`, period: "Maret 2024", source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024" },
    { label: `Penduduk terbanyak: ${byPop[0].name}`, value: `${fmt(byPop[0].pop, 1)} ribu jiwa`, period: "2024", source: "BPS, proyeksi pertengahan tahun" },
    { label: `Penduduk paling sedikit: ${byPop[byPop.length - 1].name}`, value: `${fmt(byPop[byPop.length - 1].pop, 1)} ribu jiwa`, period: "2024", source: "BPS, proyeksi pertengahan tahun" },
    { label: `Garis kemiskinan tertinggi: ${byLine[0].name}`, value: `Rp${fmtInt(byLine[0].line)} /kapita/bulan`, period: "Maret 2024", source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024" },
    { label: `Garis kemiskinan terendah: ${byLine[byLine.length - 1].name}`, value: `Rp${fmtInt(byLine[byLine.length - 1].line)} /kapita/bulan`, period: "Maret 2024", source: "BPS BRS No. 50/07/Th. XXVII, 1 Juli 2024" },
  );

  function draw() {
    const q = search.value.trim().toLowerCase();
    const rows = figures.filter((f) => q === "" || `${f.label} ${f.value} ${f.period} ${f.source}`.toLowerCase().includes(q));
    body.innerHTML = rows.map((f) => `<tr><td>${f.label}</td><td>${f.value}</td><td>${f.period}</td><td>${f.source}</td></tr>`).join("");
    if (count) count.textContent = `${rows.length} dari ${figures.length} angka`;
  }
  search.addEventListener("input", draw);
  const csvBtn = $("#finder-csv");
  if (csvBtn) {
    csvBtn.addEventListener("click", () => {
      const q = search.value.trim().toLowerCase();
      const rows = figures.filter((f) => q === "" || `${f.label} ${f.value} ${f.period} ${f.source}`.toLowerCase().includes(q));
      downloadCSV("nusadata-angka.csv", ["Angka", "Nilai", "Periode", "Sumber"],
        rows.map((f) => [f.label, f.value, f.period, f.source]));
    });
  }
  draw();
}

initFinder();
