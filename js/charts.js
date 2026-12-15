// Draws Task 1 visuals as SVG/HTML that fits a phone screen.
import { html, esc, raw } from './util.js';

const COLORS = ['#0a9e99', '#f59e0b', '#2563eb', '#e11d48', '#7c3aed', '#84cc16'];

export function chartHTML(t) {
  const c = t.chart;
  switch (t.kind) {
    case 'line': return lineSVG(c);
    case 'bar': return barSVG(c);
    case 'pie': return html`<div class="grid2">${c.pies.map((p) => pieSVG(p))}</div>${legend(c.pies[0].data.map((d) => d[0]))}`;
    case 'table': return html`<table class="data"><tr>${c.head.map((h) => html`<th>${h}</th>`)}</tr>${c.rows.map((r) => html`<tr>${r.map((v) => html`<td>${v}</td>`)}</tr>`)}</table>`;
    case 'process': return html`<div class="process">${c.steps.map((s, i) => html`${i ? html`<div class="arrow">↓</div>` : ''}<div class="step"><b>${i + 1}.</b> ${s}</div>`)}</div>`;
    case 'map': return html`${c.maps.map((m) => mapSVG(m))}`;
    default: return '';
  }
}

function legend(names) {
  return html`<div style="display:flex;flex-wrap:wrap;gap:6px 14px;font-size:.82rem;margin-top:8px">${names.map((n, i) => html`<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${COLORS[i % COLORS.length]};margin-right:5px"></i>${n}</span>`)}</div>`;
}

function lineSVG(c) {
  const W = 340, H = 220, L = 36, R = 22, T = 26, B = 28;
  const pw = W - L - R, ph = H - T - B;
  const x = (i) => L + (pw * i) / (c.x.length - 1);
  const y = (v) => T + ph - (ph * v) / c.max;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(c.max * f));
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">`;
  s += `<text x="${W / 2}" y="15" text-anchor="middle" font-size="12" font-weight="700">${esc(c.title)}</text>`;
  for (const v of ticks) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 5}" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  c.x.forEach((lab, i) => (s += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="10">${esc(lab)}</text>`));
  c.series.forEach((se, k) => {
    const col = COLORS[k % COLORS.length];
    s += `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${se.data.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>`;
    se.data.forEach((v, i) => (s += `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${col}"/>`));
  });
  s += '</svg>';
  return html`${raw(s)}${legend(c.series.map((x) => x.name))}`;
}

function barSVG(c) {
  const W = 340, H = 230, L = 30, R = 8, T = 26, B = 40;
  const pw = W - L - R, ph = H - T - B;
  const gw = pw / c.x.length, bw = (gw * 0.78) / c.series.length;
  const y = (v) => T + ph - (ph * v) / c.max;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => Math.round(c.max * f));
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(c.title)}">`;
  s += `<text x="${W / 2}" y="15" text-anchor="middle" font-size="12" font-weight="700">${esc(c.title)}</text>`;
  for (const v of ticks) s += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 5}" y="${y(v) + 4}" text-anchor="end" font-size="10">${v}</text>`;
  c.x.forEach((lab, i) => {
    const gx = L + gw * i + gw * 0.11;
    c.series.forEach((se, k) => {
      const v = se.data[i];
      s += `<rect x="${gx + k * bw}" y="${y(v)}" width="${bw - 2}" height="${T + ph - y(v)}" rx="2" fill="${COLORS[k % COLORS.length]}"/>`;
      s += `<text x="${gx + k * bw + (bw - 2) / 2}" y="${y(v) - 3}" text-anchor="middle" font-size="8.5">${v}</text>`;
    });
    const words = lab.split(/[ /]/);
    words.forEach((w, j) => (s += `<text x="${L + gw * i + gw / 2}" y="${H - 26 + j * 11}" text-anchor="middle" font-size="9.5">${esc(w)}</text>`));
  });
  s += '</svg>';
  return html`${raw(s)}${legend(c.series.map((x) => x.name))}`;
}

function pieSVG(p) {
  const r = 70, cx = 80, cy = 90;
  const total = p.data.reduce((a, [, v]) => a + v, 0);
  let a0 = -Math.PI / 2;
  let s = `<svg class="chart" viewBox="0 0 160 175" role="img" aria-label="${esc(p.name)}"><text x="80" y="13" text-anchor="middle" font-size="12" font-weight="700">${esc(p.name)}</text>`;
  p.data.forEach(([, v], i) => {
    const a1 = a0 + (2 * Math.PI * v) / total;
    const large = a1 - a0 > Math.PI ? 1 : 0;
    s += `<path d="M${cx},${cy} L${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 ${large} 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)} Z" fill="${COLORS[i % COLORS.length]}" stroke="var(--surface)" stroke-width="1.5"/>`;
    const am = (a0 + a1) / 2;
    if (v / total > 0.07) s += `<text x="${cx + r * 0.65 * Math.cos(am)}" y="${cy + r * 0.65 * Math.sin(am) + 4}" text-anchor="middle" font-size="10" font-weight="700" style="fill:#fff">${v}%</text>`;
    a0 = a1;
  });
  return raw(s + '</svg>');
}

function mapSVG(m) {
  const W = 340, H = 240, pad = 10, sx = (W - 2 * pad) / 100, sy = (H - 30 - pad) / 100;
  const fill = { water: '#7dd3fc', b: '#cbd5e1', p: '#e5e7eb', g: '#86efac', road: '#9ca3af' };
  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Map ${esc(m.name)}" style="margin-bottom:10px"><text x="${W / 2}" y="16" text-anchor="middle" font-size="13" font-weight="700">Riverton · ${esc(m.name)}</text>`;
  s += `<text x="${W - 12}" y="16" text-anchor="end" font-size="11" font-weight="700">↑ N</text>`;
  for (const it of m.items) {
    const x = pad + it.x * sx, y = 26 + it.y * sy, w = it.w * sx, h = it.h * sy;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill[it.kind]}" stroke="#64748b" stroke-width=".6"/>`;
    s += `<text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="${it.label.length > 18 ? 9.5 : 11}" style="fill:#111827">${esc(it.label)}</text>`;
  }
  return raw(s + '</svg>');
}

