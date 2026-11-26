// Grafik SVG buatan tangan — tanpa pustaka. Semua fungsi mengembalikan string SVG
// dengan viewBox tetap sehingga tampil tajam di layar apa pun.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(v) {
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
}

function gridLines(max, h, top, bottom) {
  const steps = 4;
  let out = '';
  for (let i = 0; i <= steps; i++) {
    const val = (max / steps) * i;
    const y = bottom - ((bottom - top) * i) / steps;
    out += `<line x1="44" y1="${y}" x2="628" y2="${y}" class="grid"/>`;
    out += `<text x="38" y="${y + 4}" class="axis" text-anchor="end">${val}</text>`;
  }
  return out;
}

// Grafik batang vertikal. data: [{label, v}], fmt: fungsi format nilai.
export function barChart(data, fmt, opts = {}) {
  const W = 640, H = 360, top = 24, bottom = 320, base = opts.base ?? 0;
  const max = niceMax(Math.max(...data.map((d) => d.v)) * 1.08);
  const min = Math.min(0, ...data.map((d) => d.v));
  const lo = Math.min(base, min);
  const span = max - lo;
  const bw = (W - 64) / data.length;
  let bars = '';
  data.forEach((d, i) => {
    const x = 52 + i * bw + bw * 0.16;
    const w = bw * 0.68;
    const yTop = bottom - ((d.v - lo) / span) * (bottom - top);
    const yZero = bottom - ((0 - lo) / span) * (bottom - top);
    const y = Math.min(yTop, yZero);
    const h = Math.abs(yZero - yTop);
    const cls = i === data.length - 1 ? 'bar hi' : 'bar';
    bars += `<rect class="${cls}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${Math.max(h, 2).toFixed(1)}"><title>${esc(d.label)}: ${fmt(d.v)}</title></rect>`;
    bars += `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" class="val" text-anchor="middle">${fmt(d.v)}</text>`;
    bars += `<text x="${(x + w / 2).toFixed(1)}" y="340" class="axis" text-anchor="middle">${esc(d.label)}</text>`;
  });
  const yZero = bottom - ((0 - lo) / span) * (bottom - top);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Grafik batang')}">`
    + gridLines(max, H, top, bottom)
    + `<line x1="44" y1="${yZero}" x2="628" y2="${yZero}" class="zero"/>`
    + bars + '</svg>';
}

// Grafik garis dengan titik dan label nilai.
export function lineChart(data, fmt, opts = {}) {
  const W = 640, H = 360, top = 28, bottom = 316;
  const vals = data.map((d) => d.v);
  const hi = Math.max(...vals), lo = Math.min(...vals);
  const pad = (hi - lo) * 0.18 || 1;
  const max = hi + pad, min = lo - pad;
  const span = max - min;
  const x = (i) => 52 + (i * (W - 96)) / (data.length - 1);
  const y = (v) => bottom - ((v - min) / span) * (bottom - top);
  const pts = data.map((d, i) => `${x(i).toFixed(1)},${y(d.v).toFixed(1)}`).join(' ');
  let dots = '';
  data.forEach((d, i) => {
    dots += `<circle cx="${x(i)}" cy="${y(d.v)}" r="5" class="dot"><title>${esc(d.label)}: ${fmt(d.v)}</title></circle>`;
    // Label titik terendah diletakkan di bawah titik agar tidak menabrak garis.
    const ly = d.v === lo ? y(d.v) + 20 : y(d.v) - 12;
    dots += `<text x="${x(i)}" y="${ly}" class="val" text-anchor="middle">${fmt(d.v)}</text>`;
    dots += `<text x="${x(i)}" y="340" class="axis" text-anchor="middle">${esc(d.label)}</text>`;
  });
  const gridMax = niceMax(max);
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Grafik garis')}">`
    + gridLines(gridMax, H, top, bottom)
    + `<polyline points="${pts}" class="line" fill="none"/>`
    + dots + '</svg>';
}

// Grafik batang horizontal — untuk peringkat dan perbandingan kategori.
export function hbarChart(data, fmt, opts = {}) {
  const rowH = 34, top = 8, W = 640;
  const H = top + data.length * rowH + 8;
  const max = niceMax(Math.max(...data.map((d) => Math.abs(d.v))) * 1.1);
  const min = Math.min(0, ...data.map((d) => d.v));
  const lo = Math.min(0, min);
  const span = max - lo;
  const labelW = opts.labelW ?? 190;
  const plotW = W - labelW - 70;
  const x0 = labelW;
  const xZero = x0 + ((0 - lo) / span) * plotW;
  let rows = '';
  data.forEach((d, i) => {
    const y = top + i * rowH;
    const v = d.v;
    const w = (Math.abs(v) / span) * plotW;
    const x = v >= 0 ? xZero : xZero - w;
    const cls = v < 0 ? 'bar neg' : 'bar';
    rows += `<text x="${x0 - 8}" y="${y + 21}" class="axis" text-anchor="end">${esc(d.label)}</text>`;
    rows += `<rect class="${cls}" x="${x.toFixed(1)}" y="${y + 6}" width="${Math.max(w, 2).toFixed(1)}" height="18" rx="2"><title>${esc(d.label)}: ${fmt(v)}</title></rect>`;
    rows += `<text x="${(v >= 0 ? x + w + 6 : x - 6).toFixed(1)}" y="${y + 21}" class="val" text-anchor="${v >= 0 ? 'start' : 'end'}">${fmt(v)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.aria || 'Grafik batang horizontal')}">${rows}</svg>`;
}
