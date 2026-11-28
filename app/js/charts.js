// NusaData — grafik SVG digambar tangan, tanpa library.
// Semua grafik dihitung dari data.js; tidak ada angka yang ditulis di sini.

import { fmt } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// Grafik garis: deret tahunan dengan titik dan label nilai.
export function lineChart(el, { labels, values, color = "#0e4f4a", height = 220 }) {
  const W = 640, H = height, PL = 46, PR = 12, PT = 14, PB = 28;
  const nums = values.filter((v) => v !== null && v !== undefined);
  let min = Math.min(...nums), max = Math.max(...nums);
  if (min === max) { min -= 1; max += 1; }
  const pad = (max - min) * 0.12;
  min -= pad; max += pad;
  const x = (i) => PL + (i * (W - PL - PR)) / (labels.length - 1);
  const y = (v) => PT + (1 - (v - min) / (max - min)) * (H - PT - PB);
  const pts = labels.map((_, i) => (values[i] === null ? null : [x(i), y(values[i])]));
  let path = "";
  pts.forEach((p, i) => {
    if (!p) return;
    path += (path === "" ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1);
  });
  const grid = [0, 0.5, 1].map((f) => {
    const v = min + f * (max - min);
    const yy = y(v);
    return `<line x1="${PL}" y1="${yy.toFixed(1)}" x2="${W - PR}" y2="${yy.toFixed(1)}" stroke="#e3dcc8" stroke-width="1"/>`
      + `<text x="${PL - 6}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5f6a66">${fmt(v, 1)}</text>`;
  }).join("");
  const dots = pts.map((p, i) => {
    if (!p) return "";
    return `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${color}"/>`
      + `<text x="${p[0].toFixed(1)}" y="${(p[1] - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="#0a3833">${fmt(values[i])}</text>`;
  }).join("");
  const xs = labels.map((l, i) => `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="12" fill="#5f6a66">${esc(l)}</text>`).join("");
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik garis">${grid}`
    + `<path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`
    + dots + xs + `</svg>`;
}

// Grafik batang horizontal: label kiri, batang, nilai kanan.
export function barChart(el, { items, color = "#0e4f4a", max = null }) {
  const W = 640, rowH = 30, PL = 150, PR = 64, PT = 6;
  const H = PT + items.length * rowH + 8;
  const top = max === null ? Math.max(...items.map((d) => d.value)) : max;
  const rows = items.map((d, i) => {
    const y = PT + i * rowH;
    const w = Math.max(2, ((d.value / top) * (W - PL - PR)));
    return `<text x="${PL - 8}" y="${y + 15}" text-anchor="end" font-size="13" fill="#1c2420">${esc(d.label)}</text>`
      + `<rect x="${PL}" y="${y + 4}" width="${w.toFixed(1)}" height="14" rx="3" fill="${d.color || color}"/>`
      + `<text x="${(PL + w + 6).toFixed(1)}" y="${y + 15}" font-size="13" font-weight="700" fill="#0a3833">${fmt(d.value, d.decimals ?? 2)}${d.suffix || ""}</text>`;
  }).join("");
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik batang">${rows}</svg>`;
}
