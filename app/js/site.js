// NusaData — page boot: navigation, year selector, stat cards, charts and
// tables. Every figure comes from data.js; the HTML pages only name which
// series they show, so a figure is written once and shown everywhere.

import { YEARS, SERIES, SECTIONS, FACTS, PROVINCES, fmt, fmtInt } from "./data.js";
import { lineChart, barChart, balanceChart, hbars } from "./charts.js";

let selectedYear = 2024;

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function yearLabel(year) {
  return String(year);
}

// ---- navigation: highlight the page the visitor is on ----
function markNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  for (const a of document.querySelectorAll(".nav a")) {
    const href = a.getAttribute("href");
    if (href === page || (page === "index.html" && href === "index.html")) a.classList.add("active");
  }
}

// ---- stat cards: latest-year value of each named series ----
function renderStats() {
  for (const el of document.querySelectorAll("[data-stats]")) {
    const ids = el.dataset.stats.split(",").map((s) => s.trim());
    el.innerHTML = ids
      .map((id, i) => {
        const s = SERIES[id];
        const latest = YEARS.filter((y) => s.values[y] !== null).pop();
        const warm = i % 3 === 1 ? " warm" : i % 3 === 2 ? " gold" : "";
        return `<div class="stat${warm}"><div class="v">${fmt(s.values[latest])}</div><div class="l">${esc(s.label)} (${esc(s.unit)})</div><div class="s">${latest} · ${esc(shortSource(s.source))}</div></div>`;
      })
      .join("");
  }
}

function shortSource(source) {
  return source.split(",")[0];
}

// ---- home section cards ----
function renderSections() {
  for (const el of document.querySelectorAll("[data-sections]")) {
    el.innerHTML = SECTIONS.map((sec) => {
      const first = SERIES[sec.series[0]];
      const latest = YEARS.filter((y) => first.values[y] !== null).pop();
      return `<a class="card" href="${sec.file}"><div class="n">${esc(sec.title)}</div><div class="d">${esc(sec.blurb)}</div><div class="f">${esc(first.label)} ${latest}: ${fmt(first.values[latest])} ${esc(first.unit)}</div></a>`;
    }).join("");
  }
}

// ---- provincial bars + table (one source: PROVINCES in data.js) ----
function renderProvinces() {
  for (const el of document.querySelectorAll("[data-hbars]")) {
    const key = el.dataset.hbars;
    const items = [...PROVINCES].sort((a, b) => b[key] - a[key]).map((p) => ({ label: p.name, value: p[key] }));
    if (key === "poverty") {
      el.innerHTML = hbars(items, (v) => fmt(v) + "%", "#b3372a");
    } else {
      el.innerHTML = hbars(items, (v) => fmt(v) + " jt", "#0e4f4a");
    }
  }
  for (const el of document.querySelectorAll("[data-province-table]")) {
    let html = `<table class="data"><thead><tr><th>Provinsi</th><th>Penduduk 2024 (juta)</th><th>Kemiskinan Mar 2024 (%)</th></tr></thead><tbody>`;
    for (const p of [...PROVINCES].sort((a, b) => b.poverty - a.poverty)) {
      html += `<tr><td>${esc(p.name)}</td><td>${fmt(p.pop, 1)}</td><td>${fmt(p.poverty)}</td></tr>`;
    }
    html += `</tbody></table>`;
    el.innerHTML = html;
  }
}

// ---- charts ----
function renderCharts() {
  for (const el of document.querySelectorAll("[data-chart]")) {
    const [kind, id] = el.dataset.chart.split(":");
    if (kind === "balance") {
      el.innerHTML = balanceChart(SERIES.exports, SERIES.imports, selectedYear);
    } else if (kind === "bar") {
      el.innerHTML = barChart(SERIES[id], selectedYear);
    } else {
      el.innerHTML = lineChart(SERIES[id], selectedYear);
    }
  }
}

// ---- tables: one row per series, one column per year ----
function renderTables() {
  for (const el of document.querySelectorAll("[data-table]")) {
    const ids = el.dataset.table.split(",").map((s) => s.trim());
    let html = `<table class="data"><thead><tr><th>Indikator</th>`;
    for (const y of YEARS) html += `<th class="${y === selectedYear ? "sel" : ""}">${y}</th>`;
    html += "</tr></thead><tbody>";
    for (const id of ids) {
      const s = SERIES[id];
      html += `<tr><td>${esc(s.label)} <span class="small">(${esc(s.unit)})</span></td>`;
      for (const y of YEARS) {
        html += `<td class="${y === selectedYear ? "sel" : ""}">${s.values[y] === null ? "—" : fmt(s.values[y])}</td>`;
      }
      html += "</tr>";
    }
    html += "</tbody></table>";
    el.innerHTML = html;
  }
}

// ---- year selector + readout ----
function renderYears() {
  for (const el of document.querySelectorAll("[data-years]")) {
    el.innerHTML =
      `<span class="lbl">Pilih tahun:</span>` +
      YEARS.map((y) => `<button type="button" class="year-btn${y === selectedYear ? " on" : ""}" data-year="${y}">${y}</button>`).join("");
    for (const btn of el.querySelectorAll(".year-btn")) {
      btn.addEventListener("click", () => {
        selectedYear = Number(btn.dataset.year);
        renderAll();
      });
    }
  }
  for (const el of document.querySelectorAll("[data-year-read]")) {
    const ids = el.dataset.yearRead.split(",").map((s) => s.trim());
    const parts = ids.map((id) => {
      const s = SERIES[id];
      const v = s.values[selectedYear];
      return `${esc(s.label)}: <b>${v === null ? "belum tersedia" : fmt(v) + " " + esc(s.unit)}</b>`;
    });
    el.innerHTML = `Tahun <b>${selectedYear}</b> — ${parts.join(" · ")}`;
  }
}

// ---- home hero facts (single-year readings) ----
function renderFacts() {
  for (const el of document.querySelectorAll("[data-fact]")) {
    const f = FACTS[el.dataset.fact];
    if (f) el.innerHTML = `<div class="v">${esc(f.value)}</div><div class="l">${esc(f.label)}</div>`;
  }
}

function renderAll() {
  renderStats();
  renderSections();
  renderCharts();
  renderProvinces();
  renderTables();
  renderYears();
  renderFacts();
}

document.addEventListener("DOMContentLoaded", () => {
  markNav();
  renderAll();
});
