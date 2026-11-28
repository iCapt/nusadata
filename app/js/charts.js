// NusaData: grafik SVG digambar tangan dari data.js. Tanpa library, tanpa network.
// Semua grafik menampilkan nilai di atas batang/titik, dengan sumbu tahun.

import { fmt } from "./data.js";

const TEAL = "#1d4ed8";
const TEAL_LIGHT = "#14b8a6";
const INK = "#1c1917";
const MUTED = "#78716c";
const GRID = "#e7e5e4";
const RED = "#b91c1c";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Batas atas sumbu yang rapi: kelipatan 5 di atas nilai maksimum. */
function niceMax(values, step = 5) {
  const m = Math.max(...values.filter((v) => v !== null && v !== undefined));
  return Math.max(step, Math.ceil(m / step) * step);
}

/**
 * Bar chart vertikal. opts: labels (tahun), values, decimals, color, height, ymin (0 default).
 * Nilai ditulis di atas tiap batang; batang negatif digambar ke bawah dari garis nol.
 */
export function barChart(labels, values, opts = {}) {
  const decimals = opts.decimals ?? 1;
  const color = opts.color ?? TEAL;
  const height = opts.height ?? 240;
  const width = opts.width ?? 560;
  const padL = 44, padR = 8, padT = 24, padB = 28;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const nums = values.filter((v) => v !== null);
  const max = niceMax(nums);
  const min = Math.min(0, ...nums);
  const range = max - min || 1;
  const y = (v) => padT + ih - ((v - min) / range) * ih;
  const zeroY = y(0);
  const slot = iw / values.length;
  const barW = Math.min(44, slot * 0.62);
  let bars = "";
  let labelsOut = "";
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    if (v === null) {
      labelsOut += `<text x="${cx.toFixed(1)}" y="${(zeroY - 6).toFixed(1)}" text-anchor="middle" font-size="11" fill="${MUTED}">—</text>`;
    } else {
      const top = Math.min(y(v), zeroY);
      const h = Math.abs(zeroY - y(v));
      const fill = v < 0 ? RED : color;
      bars += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}" rx="3" fill="${fill}"/>`;
      labelsOut += `<text x="${cx.toFixed(1)}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${esc(fmt(v, decimals))}</text>`;
    }
    labelsOut += `<text x="${cx.toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
  });
  const gridLines = [0, 0.5, 1].map((f) => {
    const gy = padT + ih * (1 - f);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang">${gridLines}<line x1="${padL}" y1="${zeroY.toFixed(1)}" x2="${width - padR}" y2="${zeroY.toFixed(1)}" stroke="${MUTED}" stroke-width="1"/>${bars}${labelsOut}</svg>`;
}

/**
 * Bar chart horizontal berperingkat (untuk Atlas): satu baris per provinsi, tertinggi di atas.
 * opts: rows [{label, value}], decimals, color, height, maxLabel (lebar kolom nama).
 */
export function barChartH(rows, opts = {}) {
  const decimals = opts.decimals ?? 2;
  const color = opts.color ?? TEAL;
  const highlightTop = opts.highlightTop ?? 0;
  const rowH = 20;
  const height = opts.height ?? rows.length * rowH + 16;
  const width = opts.width ?? 560;
  const padL = opts.maxLabel ?? 170, padR = 52, padT = 8;
  const iw = width - padL - padR;
  const max = Math.max(...rows.map((r) => r.value));
  let out = "";
  rows.forEach((r, i) => {
    const y = padT + i * rowH;
    const w = Math.max(2, (r.value / max) * iw);
    out += `<text x="${padL - 8}" y="${y + 13}" text-anchor="end" font-size="11" fill="${INK}">${esc(r.label)}</text>`;
    const fill = i < highlightTop ? "#b91c1c" : color;
    out += `<rect x="${padL}" y="${y + 2}" width="${w.toFixed(1)}" height="13" rx="2" fill="${fill}"/>`;
    out += `<text x="${padL + w + 6}" y="${y + 13}" font-size="11" font-weight="600" fill="${INK}">${esc(fmt(r.value, decimals))}</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik batang horizontal">${out}</svg>`;
}

export function lineChart(labels, values, opts = {}) {
  const decimals = opts.decimals ?? 2;
  const color = opts.color ?? TEAL;
  const height = opts.height ?? 240;
  const width = opts.width ?? 560;
  const padL = 44, padR = 16, padT = 24, padB = 28;
  const iw = width - padL - padR;
  const ih = height - padT - padB;
  const nums = values.filter((v) => v !== null);
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const span = (max - min) || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const x = (i) => padL + (iw * i) / (labels.length - 1);
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  let path = "";
  let dots = "";
  let labelsOut = "";
  let started = false;
  values.forEach((v, i) => {
    labelsOut += `<text x="${x(i).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(labels[i])}</text>`;
    if (v === null) { started = false; return; }
    path += (started ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1) + " ";
    started = true;
    dots += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${color}"/>`;
    dots += `<text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="${INK}">${esc(fmt(v, decimals))}</text>`;
  });
  const gridLines = [0, 0.5, 1].map((f) => {
    const gy = padT + ih * (1 - f);
    return `<line x1="${padL}" y1="${gy.toFixed(1)}" x2="${width - padR}" y2="${gy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Grafik garis">${gridLines}<path d="${path.trim()}" fill="none" stroke="${color}" stroke-width="2.5"/>${dots}${labelsOut}</svg>`;
}

/** Sparkline kecil (untuk kartu KPI di cover): garis tren 2019–2024 + titik akhir. */
export function sparkline(values, opts = {}) {
  const width = opts.width ?? 120;
  const height = opts.height ?? 30;
  const color = opts.color ?? TEAL;
  const nums = values.filter((v) => v !== null && v !== undefined);
  if (nums.length < 2) return "";
  const max = Math.max(...nums);
  const min = Math.min(...nums);
  const span = (max - min) || 1;
  const padX = 3, padY = 4;
  const x = (i) => padX + ((width - padX * 2) * i) / (values.length - 1);
  const y = (v) => padY + (height - padY * 2) - ((v - min) / span) * (height - padY * 2);
  let path = "";
  let started = false;
  let lastX = 0, lastY = 0;
  values.forEach((v, i) => {
    if (v === null || v === undefined) { started = false; return; }
    path += (started ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1) + " ";
    started = true;
    lastX = x(i); lastY = y(v);
  });
  return `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Tren"><path d="${path.trim()}" fill="none" stroke="${color}" stroke-width="1.8"/><circle cx="${lastX.toFixed(1)}" cy="${lastY.toFixed(1)}" r="2.6" fill="${color}"/></svg>`;
}

/** Donut chart dua atau lebih bagian, dengan legenda nilai. */
export function donutChart(parts, opts = {}) {
  const size = opts.size ?? 180;
  const decimals = opts.decimals ?? 1;
  const colors = opts.colors ?? [TEAL, "#b91c1c", "#d97706", "#0e7490", "#65a30d"];
  const cx = size / 2, cy = size / 2, r = size / 2 - 10, inner = r * 0.62;
  const total = parts.reduce((n, p) => n + p.value, 0) || 1;
  let angle = -Math.PI / 2;
  let arcs = "";
  let legend = "";
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = (a1 - a0) > Math.PI ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    const c = colors[i % colors.length];
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${c}"/>`;
    legend += `<div class="donut-leg"><span class="sw" style="background:${c}"></span>${esc(p.label)}: <strong>${esc(fmt(p.value, decimals))}${p.unit ? " " + esc(p.unit) : ""}</strong></div>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Grafik donat">${arcs}</svg><div class="donut-legend">${legend}</div></div>`;
}
