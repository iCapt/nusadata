// NusaData — hand-drawn SVG charts. No library: each chart is a small
// inline SVG built from a series in data.js, so the page needs no network.

import { YEARS, fmt } from "./data.js";

const W = 640;
const H = 300;
const PAD = { left: 58, right: 16, top: 18, bottom: 30 };

function niceTicks(min, max, count = 4) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + s * 0.01; v += s) ticks.push(v);
  return ticks;
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

// Line chart for one series. highlightYear marks one year with a bigger dot
// and a vertical guide line; null means no highlight.
export function lineChart(series, highlightYear = null, color = "#0e4f4a") {
  const points = YEARS.map((y) => ({ year: y, value: series.values[y] })).filter((p) => p.value !== null);
  if (points.length < 2) return "<p class='muted'>Data belum cukup untuk grafik.</p>";
  const vals = points.map((p) => p.value);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  const pad = (max - min) * 0.15 || Math.abs(max) * 0.1 || 1;
  min -= pad;
  max += pad;
  const x = (year) => PAD.left + ((year - YEARS[0]) / (YEARS[YEARS.length - 1] - YEARS[0])) * (W - PAD.left - PAD.right);
  const y = (v) => PAD.top + (1 - (v - min) / (max - min)) * (H - PAD.top - PAD.bottom);
  const ticks = niceTicks(min, max);
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik ${esc(series.label)} 2019-2024">`;
  for (const t of ticks) {
    svg += `<line x1="${PAD.left}" y1="${y(t)}" x2="${W - PAD.right}" y2="${y(t)}" stroke="#e3dcc8" stroke-width="1"/>`;
    svg += `<text x="${PAD.left - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5f6a66">${fmt(t, 0)}</text>`;
  }
  if (highlightYear !== null && series.values[highlightYear] !== null) {
    svg += `<line x1="${x(highlightYear)}" y1="${PAD.top}" x2="${x(highlightYear)}" y2="${H - PAD.bottom}" stroke="#c75b2b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  }
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(p.year).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  svg += `<path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (const [i, p] of points.entries()) {
    const big = p.year === highlightYear;
    svg += `<circle cx="${x(p.year).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="${big ? 6 : 4}" fill="${big ? "#c75b2b" : color}" stroke="#fff" stroke-width="1.5"/>`;
    // Edge points: anchor the value label inward so it never collides with
    // the y-axis tick labels (first point) or clips at the right edge (last).
    const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
    const dx = i === 0 ? 8 : i === points.length - 1 ? -8 : 0;
    svg += `<text x="${(x(p.year) + dx).toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="700" fill="#1c2420">${fmt(p.value)}</text>`;
    svg += `<text x="${x(p.year).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#5f6a66">${p.year}</text>`;
  }
  svg += "</svg>";
  return svg;
}

// Bar chart for one series (good for rates and balances).
export function barChart(series, highlightYear = null, color = "#0e4f4a") {
  const points = YEARS.map((y) => ({ year: y, value: series.values[y] })).filter((p) => p.value !== null);
  if (points.length < 2) return "<p class='muted'>Data belum cukup untuk grafik.</p>";
  const vals = points.map((p) => p.value);
  const lo = Math.min(0, ...vals);
  const hi = Math.max(0, ...vals);
  const min = lo - (hi - lo) * 0.08;
  const max = hi + (hi - lo) * 0.12;
  const slot = (W - PAD.left - PAD.right) / YEARS.length;
  const bw = Math.min(52, slot * 0.6);
  const x = (year) => PAD.left + (year - YEARS[0]) * slot + (slot - bw) / 2;
  const y = (v) => PAD.top + (1 - (v - min) / (max - min)) * (H - PAD.top - PAD.bottom);
  const y0 = y(0);
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagram batang ${esc(series.label)} 2019-2024">`;
  for (const t of niceTicks(min, max)) {
    svg += `<line x1="${PAD.left}" y1="${y(t)}" x2="${W - PAD.right}" y2="${y(t)}" stroke="#e3dcc8" stroke-width="1"/>`;
    svg += `<text x="${PAD.left - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5f6a66">${fmt(t, 0)}</text>`;
  }
  svg += `<line x1="${PAD.left}" y1="${y0}" x2="${W - PAD.right}" y2="${y0}" stroke="#1c2420" stroke-width="1"/>`;
  for (const p of points) {
    const top = Math.min(y(p.value), y0);
    const height = Math.abs(y(p.value) - y0);
    const fill = p.year === highlightYear ? "#c75b2b" : color;
    svg += `<rect x="${x(p.year).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(height, 1).toFixed(1)}" rx="3" fill="${fill}"/>`;
    const labelY = p.value >= 0 ? top - 6 : top + height + 14;
    svg += `<text x="${(x(p.year) + bw / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2420">${fmt(p.value)}</text>`;
    svg += `<text x="${(x(p.year) + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#5f6a66">${p.year}</text>`;
  }
  svg += "</svg>";
  return svg;
}

// Horizontal bars for one value per named item (provincial comparison).
// items: [{ label, value }], sorted by the caller. valueLabel formats the
// number at the end of each bar.
export function hbars(items, valueLabel, color = "#0e4f4a") {
  if (!items || items.length < 2) return "<p class='muted'>Data belum cukup untuk grafik.</p>";
  const W2 = 640;
  const ROW = 34;
  const LABEL_W = 150;
  const H2 = 16 + items.length * ROW + 12;
  const max = Math.max(...items.map((i) => i.value));
  const x0 = LABEL_W;
  const x1 = W2 - 90;
  const bw = (v) => Math.max(2, ((x1 - x0) * v) / max);
  let svg = `<svg viewBox="0 0 ${W2} ${H2}" role="img" aria-label="Diagram batang per provinsi">`;
  items.forEach((it, i) => {
    const y = 16 + i * ROW;
    const barY = y + 4;
    svg += `<text x="${x0 - 10}" y="${barY + 13}" text-anchor="end" font-size="12.5" fill="#1c2420">${esc(it.label)}</text>`;
    svg += `<rect x="${x0}" y="${barY}" width="${bw(it.value).toFixed(1)}" height="18" rx="3" fill="${color}"/>`;
    svg += `<text x="${x0 + bw(it.value) + 8}" y="${barY + 13}" font-size="12.5" font-weight="700" fill="#1c2420">${esc(valueLabel(it.value))}</text>`;
  });
  svg += "</svg>";
  return svg;
}

// Trade balance: exports minus imports, one bar per year, green for surplus.
export function balanceChart(expSeries, impSeries, highlightYear = null) {
  const points = YEARS.map((y) => ({
    year: y,
    value: expSeries.values[y] !== null && impSeries.values[y] !== null ? +(expSeries.values[y] - impSeries.values[y]).toFixed(1) : null,
  })).filter((p) => p.value !== null);
  const fake = { label: "Neraca perdagangan barang", values: Object.fromEntries(points.map((p) => [p.year, p.value])) };
  return barChart(fake, highlightYear, "#1e7a4c");
}
