// Small DOM + formatting helpers shared by every view.

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

/** Tagged template that escapes interpolations unless wrapped in raw(). */
export function html(strings, ...vals) {
  let out = '';
  strings.forEach((s, i) => {
    out += s;
    if (i < vals.length) out += toHTML(vals[i]);
  });
  return new Raw(out);
}
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = (s) => new Raw(s);
function toHTML(v) {
  if (v == null || v === false) return '';
  if (v instanceof Raw) return v.s;
  if (Array.isArray(v)) return v.map(toHTML).join('');
  return esc(v);
}

export function toast(msg, ms = 2200) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove('show'), ms);
}

export const todayStr = (d = new Date()) => {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
};
export const addDays = (dateStr, n) => {
  const [y, m, d] = dateStr.split('-').map(Number);
  return todayStr(new Date(y, m - 1, d + n));
};
export const daysBetween = (a, b) => {
  const pa = a.split('-').map(Number), pb = b.split('-').map(Number);
  return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 86400000);
};

export const fmtTime = (sec) => {
  sec = Math.max(0, Math.round(sec));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
};

export const countWords = (t) => (t.trim().match(/[A-Za-z0-9'’-]+/g) || []).length;

/** Normalise a typed answer for comparison: case, spaces, punctuation, articles. */
export function normAnswer(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[.,;:!?"()]/g, ' ')
    .replace(/\b(a|an|the)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
/** answer may be "x" or "x|y" (alternatives). Numbers like "1,500" == "1500". */
export function answerMatches(given, answer) {
  const g = normAnswer(given).replace(/(\d),(\d)/g, '$1$2');
  if (!g) return false;
  return String(answer).split('|').some((a) => normAnswer(a).replace(/(\d),(\d)/g, '$1$2') === g);
}

/** Convert a raw score to an IELTS Academic band, scaling partial tests to /40. */
export function rawToBand(score, total, kind = 'reading') {
  if (!total) return null;
  const s = Math.round((score / total) * 40);
  const tables = {
    listening: [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
    reading: [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5]],
  };
  for (const [min, band] of tables[kind]) if (s >= min) return band;
  return 2;
}

export const roundBand = (x) => Math.round(x * 2) / 2;

export function shuffle(arr, seed) {
  const a = [...arr];
  let r = seed ?? Math.random() * 1e9;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
