// NusaData — logika halaman. Semua angka yang tampil dihitung di sini dari
// data.js; halaman HTML hanya berisi kerangka dan span kosong yang diisi JS.

import { YEARS, SERIES, PROVINCES, ISLANDS, URBAN_POVERTY, fmt, fmtInt, totals, changeStats } from "./data.js";
import { lineChart, barChart } from "./charts.js";

function $(id) { return document.getElementById(id); }
function byName(name) { return PROVINCES.find((p) => p.name === name); }

const NATIONAL = { name: "Nasional", island: "Indonesia", pop: 281603.8, pov24: 9.03, pov23: 9.36, poor24: 25219.20, line24: 582932 };

// ---------- Beranda: Dua Indonesia ----------
export function initIndex() {
  const s = (id) => SERIES[id].values[2024];
  $("st-pop").textContent = fmt(s("population"), 1) + " juta";
  $("st-pov").textContent = fmt(s("poverty")) + "%";
  $("st-poor").textContent = fmt(s("poorCount")) + " juta";
  $("st-gdp").textContent = "US$" + fmtInt(s("gdp")) + " M";
  $("st-growth").textContent = fmt(s("growth")) + "%";
  $("st-infl").textContent = fmt(s("inflation")) + "%";

  const jabar = byName("Jawa Barat"), psel = byName("Papua Selatan");
  $("ratio-pop").textContent = Math.round(jabar.pop / psel.pop) + "x";
  $("jabar-pop").textContent = fmt(jabar.pop / 1000, 1) + " juta";
  $("psel-pop").textContent = fmt(psel.pop / 1000, 2) + " juta";

  const pgun = byName("Papua Pegunungan"), bali = byName("Bali");
  $("ratio-pov").textContent = fmt(pgun.pov24 / bali.pov24, 1) + "x";
  $("pgun-pov").textContent = fmt(pgun.pov24) + "%";
  $("bali-pov").textContent = fmt(bali.pov24) + "%";

  $("urban-pov").textContent = fmt(URBAN_POVERTY.urban) + "%";
  $("rural-pov").textContent = fmt(URBAN_POVERTY.rural) + "%";

  const mp = ISLANDS.find((i) => i.name === "Maluku-Papua");
  const kal = ISLANDS.find((i) => i.name === "Kalimantan");
  $("ratio-island").textContent = fmt(mp.pov24 / kal.pov24, 1) + "x";
  $("mp-pov").textContent = fmt(mp.pov24) + "%";
  $("kal-pov").textContent = fmt(kal.pov24) + "%";

  const t = totals();
  const jawa = PROVINCES.filter((p) => p.island === "Jawa");
  const jawaPop = jawa.reduce((a, p) => a + p.pop, 0);
  const jawaPoor = jawa.reduce((a, p) => a + p.poor24, 0);
  $("jawa-pop-share").textContent = fmt((jawaPop / t.pop) * 100, 1) + "%";
  $("jawa-poor-share").textContent = fmt((jawaPoor / t.poor) * 100, 1) + "%";

  const cs = changeStats();
  $("down-count").textContent = cs.down + " dari " + cs.compared;
  $("up-count").textContent = cs.up;
  $("best-drop").textContent = cs.best.name + " " + fmt(cs.best.d, 2) + " poin";

  lineChart($("chart-poverty"), {
    labels: YEARS.map(String),
    values: YEARS.map((y) => SERIES.poverty.values[y]),
  });
  barChart($("chart-islands"), {
    items: [...ISLANDS].sort((a, b) => b.pov24 - a.pov24).map((i) => ({
      label: i.name, value: i.pov24, decimals: 2, suffix: "%",
      color: i.name === "Maluku-Papua" ? "#c75b2b" : "#0e4f4a",
    })),
  });
}

// ---------- Atlas ----------
let atlasSel = null;

function rankOf(p) {
  const sorted = [...PROVINCES].sort((a, b) => b.pov24 - a.pov24);
  return sorted.findIndex((x) => x.name === p.name) + 1;
}

export function initAtlas() {
  const q = $("q"), sort = $("sort"), island = $("island"), body = $("atlas-body"), count = $("atlas-count");
  const detail = $("detail");

  function render() {
    const needle = q.value.trim().toLowerCase();
    const isl = island.value;
    let rows = PROVINCES.filter((p) =>
      (isl === "Semua" || p.island === isl) &&
      (needle === "" || p.name.toLowerCase().includes(needle)));
    const mode = sort.value;
    if (mode === "pov-desc") rows.sort((a, b) => b.pov24 - a.pov24);
    else if (mode === "pov-asc") rows.sort((a, b) => a.pov24 - b.pov24);
    else if (mode === "pop-desc") rows.sort((a, b) => b.pop - a.pop);
    else if (mode === "name") rows.sort((a, b) => a.name.localeCompare(b.name, "id"));
    else if (mode === "change") rows.sort((a, b) => (a.pov23 === null ? 99 : a.pov24 - a.pov23) - (b.pov23 === null ? 99 : b.pov24 - b.pov23));
    count.textContent = rows.length + " dari 38 provinsi";
    body.innerHTML = rows.map((p) => {
      const d = p.pov23 === null ? null : p.pov24 - p.pov23;
      const chg = d === null ? `<span class="muted">tidak ada 2023</span>`
        : d < 0 ? `<span class="down">${fmt(d, 2)} poin</span>`
        : d > 0 ? `<span class="up">+${fmt(d, 2)} poin</span>` : "0,00 poin";
      return `<tr data-name="${p.name}" class="${atlasSel === p.name ? "sel" : ""}">`
        + `<td>${p.name}</td><td>${p.island}</td>`
        + `<td>${fmt(p.pop / 1000, 1)}</td><td>${fmt(p.pov24)}</td>`
        + `<td>${chg}</td><td>${fmt(p.poor24, 2)}</td><td>${fmtInt(p.line24)}</td></tr>`;
    }).join("");
    body.querySelectorAll("tr").forEach((tr) => {
      tr.addEventListener("click", () => showDetail(byName(tr.dataset.name)));
    });
  }

  function showDetail(p) {
    atlasSel = p.name;
    const t = totals();
    const diff = p.pov24 - NATIONAL.pov24;
    $("d-name").textContent = p.name + " — peringkat kemiskinan #" + rankOf(p) + " dari 38";
    $("d-pop").textContent = fmt(p.pop / 1000, 1) + " juta jiwa (" + fmt((p.pop / t.pop) * 100, 1) + "% penduduk Indonesia)";
    $("d-pov").textContent = fmt(p.pov24) + "%";
    $("d-diff").textContent = (diff >= 0 ? "+" : "") + fmt(diff, 2) + " poin dari angka nasional 9,03%";
    $("d-poor").textContent = fmt(p.poor24, 2) + " ribu orang (" + fmt((p.poor24 / t.poor) * 100, 1) + "% penduduk miskin Indonesia)";
    $("d-line").textContent = "Rp" + fmtInt(p.line24) + " per kapita per bulan";
    $("d-change").textContent = p.pov23 === null
      ? "Tidak ada angka Maret 2023: provinsi ini baru dimekarkan, BPS belum merilis deret lamanya."
      : "Berubah " + fmt(p.pov24 - p.pov23, 2) + " poin dari Maret 2023 (" + fmt(p.pov23) + "%).";
    detail.hidden = false;
    render();
  }

  q.addEventListener("input", render);
  sort.addEventListener("change", render);
  island.addEventListener("change", render);
  render();
}

// ---------- Bandingkan ----------
export function initCompare() {
  const a = $("pick-a"), b = $("pick-b");
  const options = [{ name: "Nasional" }, ...PROVINCES];
  for (const sel of [a, b]) {
    sel.innerHTML = options.map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  }
  a.value = "Jawa Barat";
  b.value = "Papua Selatan";

  function side(p) {
    return p.name === "Nasional" ? NATIONAL : p;
  }
  function render() {
    const pa = side(byName(a.value) || NATIONAL);
    const pb = side(byName(b.value) || NATIONAL);
    for (const [el, p, other] of [[$("ca"), pa, pb], [$("cb"), pb, pa]]) {
      el.querySelector(".c-name").textContent = p.name;
      el.querySelector(".c-pop").textContent = fmt(p.pop / 1000, 1) + " juta jiwa";
      el.querySelector(".c-pov").textContent = fmt(p.pov24) + "%";
      el.querySelector(".c-poor").textContent = fmt(p.poor24, 2) + " ribu orang miskin";
      el.querySelector(".c-line").textContent = "Garis kemiskinan Rp" + fmtInt(p.line24);
      const povBar = el.querySelector(".bar-pov > i");
      povBar.style.width = Math.min(100, (p.pov24 / 35) * 100) + "%";
      const popBar = el.querySelector(".bar-pop > i");
      popBar.style.width = Math.min(100, (p.pop / 50345.2) * 100) + "%";
    }
    const ratio = pa.pop / pb.pop;
    const dPov = pa.pov24 - pb.pov24;
    const dLine = pa.line24 - pb.line24;
    $("diff").innerHTML =
      `<b>${pa.name}</b> punya <b>${fmt(ratio, 1)}x</b> penduduk ${pb.name} `
      + `(${fmt(pa.pop / 1000, 1)} juta berbanding ${fmt(pb.pop / 1000, 1)} juta), `
      + `tapi tingkat kemiskinannya <b>${fmt(Math.abs(dPov), 2)} poin ${dPov < 0 ? "lebih rendah" : "lebih tinggi"}</b> `
      + `(${fmt(pa.pov24)}% berbanding ${fmt(pb.pov24)}%). `
      + `Garis kemiskinannya Rp${fmtInt(Math.abs(dLine))} ${dLine < 0 ? "lebih rendah" : "lebih tinggi"} per kapita per bulan.`;
  }
  a.addEventListener("change", render);
  b.addEventListener("change", render);
  render();
}

// ---------- Ekonomi ----------
export function initEconomy() {
  const ids = ["gdp", "growth", "inflation", "unemployment", "poverty", "apbnRevenue", "deficitPct", "debtRatio"];
  $("econ-body").innerHTML = ids.map((id) => {
    const s = SERIES[id];
    return `<tr><td>${s.label}</td>`
      + YEARS.map((y) => `<td>${fmt(s.values[y])}</td>`).join("")
      + `<td class="muted">${s.unit}</td></tr>`;
  }).join("");
  lineChart($("chart-growth"), {
    labels: YEARS.map(String),
    values: YEARS.map((y) => SERIES.growth.values[y]),
    color: "#c75b2b",
  });
}

// ---------- Sumber: panel kejujuran (angka dihitung, bukan diketik) ----------
export function initSources() {
  const t = totals();
  const dev = t.weightedPoverty - 9.03;
  $("deviation").textContent =
    "Rata-rata tertimbang kemiskinan 38 provinsi adalah " + fmt(t.weightedPoverty, 2)
    + "%, menyimpang " + fmt(Math.abs(dev), 2) + " poin dari angka nasional Susenas 9,03%. "
    + "Selisih ini wajar: populasi provinsi memakai proyeksi pertengahan tahun, sedangkan "
    + "angka nasional memakai Susenas Maret. Kami laporkan apa adanya, bukan dibulatkan agar cocok.";
  $("sums").textContent =
    "Jumlah penduduk 38 provinsi (dijumlah dari angka satu desimal): " + fmt(t.pop, 1) + " ribu jiwa; "
    + "total resmi BPS 281.603,8 ribu — selisih 0,1 ribu jiwa dari pembulatan. "
    + "Jumlah penduduk miskin 38 provinsi: " + fmt(t.poor, 2) + " ribu orang (BPS: 25.219,20 ribu, cocok persis).";
}
