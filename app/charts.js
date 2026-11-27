// charts.js — small SVG chart builders, no dependencies.
// Every chart is drawn from the data passed in: bar, line and donut.
// All output is plain SVG strings; the site never fetches anything.

const TEAL = "#0b3d3a";
const TEAL_LIGHT = "#1e6b64";
const AMBER = "#e8a33d";
const SAND = "#e9e2d5";
const GRID = "#d8d2c4";
const INK = "#1a2b2a";
const MUTED = "#6b7a78";

function fmt(n) {
  return String(n).replace(".", ",");
}

function svgOpen(w, h, label) {
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">`;
}

// Vertical bar chart. series: [{year, value}], opts: {unit, color, decimals}
export function barChart(series, opts = {}) {
  const w = 640, h = 300, padL = 56, padR = 16, padT = 28, padB = 36;
  const color = opts.color || TEAL;
  const dec = opts.decimals ?? 1;
  const vals = series.map((d) => d.value);
  const min = Math.min(0, ...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const iw = w - padL - padR, ih = h - padT - padB;
  const bw = Math.min(56, (iw / series.length) * 0.58);
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  const zeroY = y(0);
  let s = svgOpen(w, h, opts.label || "Diagram batang");
  s += `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + ih}" stroke="${GRID}" />`;
  s += `<line x1="${padL}" y1="${zeroY}" x2="${w - padR}" y2="${zeroY}" stroke="${INK}" stroke-width="1.5" />`;
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-dasharray="3 3" />`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmt(v.toFixed(dec))}</text>`;
  }
  series.forEach((d, i) => {
    const cx = padL + (iw * (i + 0.5)) / series.length;
    const top = y(Math.max(d.value, 0));
    const bot = d.value >= 0 ? zeroY : y(d.value);
    const height = Math.abs(bot - top);
    const fill = d.value < 0 ? "#b3543f" : color;
    s += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(height, 2).toFixed(1)}" rx="3" fill="${fill}" />`;
    s += `<text x="${cx.toFixed(1)}" y="${(top - 7).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(d.value.toFixed(dec))}</text>`;
    s += `<text x="${cx.toFixed(1)}" y="${(padT + ih + 22).toFixed(1)}" text-anchor="middle" font-size="12" fill="${MUTED}">${d.year}</text>`;
  });
  if (opts.unit) {
    s += `<text x="${padL}" y="16" font-size="12" fill="${MUTED}">${opts.unit}</text>`;
  }
  s += "</svg>";
  return s;
}

// Line chart with dots. series: [{year, value}]
export function lineChart(series, opts = {}) {
  const w = 640, h = 300, padL = 56, padR = 20, padT = 28, padB = 36;
  const color = opts.color || TEAL_LIGHT;
  const dec = opts.decimals ?? 1;
  const vals = series.map((d) => d.value);
  let min = Math.min(...vals), max = Math.max(...vals);
  const pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  const span = max - min || 1;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (iw * i) / (series.length - 1);
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  let s = svgOpen(w, h, opts.label || "Diagram garis");
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-dasharray="3 3" />`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmt(v.toFixed(dec))}</text>`;
  }
  const pts = series.map((d, i) => `${x(i).toFixed(1)},${y(d.value).toFixed(1)}`).join(" ");
  s += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />`;
  series.forEach((d, i) => {
    s += `<circle cx="${x(i).toFixed(1)}" cy="${y(d.value).toFixed(1)}" r="5" fill="#fff" stroke="${color}" stroke-width="2.5" />`;
    s += `<text x="${x(i).toFixed(1)}" y="${(y(d.value) - 12).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(d.value.toFixed(dec))}</text>`;
    s += `<text x="${x(i).toFixed(1)}" y="${(padT + ih + 22).toFixed(1)}" text-anchor="middle" font-size="12" fill="${MUTED}">${d.year}</text>`;
  });
  if (opts.unit) {
    s += `<text x="${padL}" y="16" font-size="12" fill="${MUTED}">${opts.unit}</text>`;
  }
  s += "</svg>";
  return s;
}

// Horizontal bar list (shares). items: [{name, share}]
export function shareBars(items, opts = {}) {
  const colors = [TEAL, TEAL_LIGHT, "#2f8f83", "#63a89e", AMBER, "#c98a2e", "#8a9a97"];
  let s = `<div class="sharebars" role="img" aria-label="${opts.label || "Pembagian"}">`;
  items.forEach((d, i) => {
    const c = colors[i % colors.length];
    s += `<div class="share-row"><span class="share-name">${d.name}</span><span class="share-track"><span class="share-fill" style="width:${d.share}%;background:${c}"></span></span><span class="share-val">${fmt(String(d.share))}%</span></div>`;
  });
  s += "</div>";
  return s;
}

// Grouped vertical bars: two series side by side per year.
// a: [{year, value}], b: [{year, value}] (same years, same order)
export function groupedBarChart(a, b, opts = {}) {
  const w = 640, h = 300, padL = 56, padR = 16, padT = 28, padB = 56;
  const dec = opts.decimals ?? 0;
  const vals = [...a.map((d) => d.value), ...b.map((d) => d.value)];
  const min = 0;
  const max = Math.max(...vals);
  const span = max - min || 1;
  const iw = w - padL - padR, ih = h - padT - padB;
  const y = (v) => padT + ih - ((v - min) / span) * ih;
  const groupW = iw / a.length;
  const bw = Math.min(26, groupW * 0.36);
  let s = svgOpen(w, h, opts.label || "Diagram batang berkelompok");
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    s += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" stroke="${GRID}" stroke-dasharray="3 3" />`;
    s += `<text x="${padL - 8}" y="${yy + 4}" text-anchor="end" font-size="12" fill="${MUTED}">${fmt(v.toFixed(dec))}</text>`;
  }
  s += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1.5" />`;
  a.forEach((d, i) => {
    const cx = padL + groupW * (i + 0.5);
    const hA = y(0) - y(d.value);
    const hB = y(0) - y(b[i].value);
    s += `<rect x="${(cx - bw - 2).toFixed(1)}" y="${y(d.value).toFixed(1)}" width="${bw}" height="${Math.max(hA, 2).toFixed(1)}" rx="3" fill="${TEAL}" />`;
    s += `<rect x="${(cx + 2).toFixed(1)}" y="${y(b[i].value).toFixed(1)}" width="${bw}" height="${Math.max(hB, 2).toFixed(1)}" rx="3" fill="${AMBER}" />`;
    s += `<text x="${cx.toFixed(1)}" y="${(padT + ih + 22).toFixed(1)}" text-anchor="middle" font-size="12" fill="${MUTED}">${d.year}</text>`;
  });
  if (opts.unit) {
    s += `<text x="${padL}" y="16" font-size="12" fill="${MUTED}">${opts.unit}</text>`;
  }
  s += `<g font-size="12" fill="${INK}"><rect x="${padL}" y="${h - 16}" width="12" height="12" fill="${TEAL}" /><text x="${padL + 18}" y="${h - 5}">${opts.labelA || "A"}</text><rect x="${padL + 130}" y="${h - 16}" width="12" height="12" fill="${AMBER}" /><text x="${padL + 148}" y="${h - 5}">${opts.labelB || "B"}</text></g>`;
  s += "</svg>";
  return s;
}

// Donut chart (SVG). items: [{name, share}]
export function donutChart(items, opts = {}) {
  const colors = [TEAL, TEAL_LIGHT, "#2f8f83", "#63a89e", AMBER, "#c98a2e", "#8a9a97"];
  const size = 260, cx = size / 2, cy = size / 2, r = 96, sw = 34;
  const total = items.reduce((a, d) => a + d.share, 0) || 1;
  let s = svgOpen(size, size, opts.label || "Diagram donat");
  let acc = 0;
  items.forEach((d, i) => {
    const frac = d.share / total;
    const a0 = acc * Math.PI * 2 - Math.PI / 2;
    const a1 = (acc + frac) * Math.PI * 2 - Math.PI / 2;
    acc += frac;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    if (frac >= 0.999) {
      s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${sw}" />`;
    } else {
      s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="${sw}" />`;
    }
  });
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${items[0] ? fmt(String(items[0].share)) + "%" : ""}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${items[0] ? items[0].name : ""}</text>`;
  s += "</svg>";
  return s;
}
