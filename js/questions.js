// Renders IELTS question groups, collects answers and marks them.
import { html, answerMatches } from './util.js';

const LETTERS = 'ABCDEFGH';

export function allItems(groups) { return groups.flatMap((g) => g.items.map((it) => ({ ...it, g }))); }

function itemHTML(g, it, ans, checked) {
  const a = ans[it.n] ?? '';
  const ok = checked ? isRight(g, it, a) : null;
  const fb = checked ? html`<div class="feedback ${ok ? 'right' : 'wrong'}">
      ${ok ? '✓ Đúng' : html`✗ Đáp án: <b>${displayAnswer(g, it)}</b>${a ? html` · Bạn chọn: ${a}` : ' · Bạn bỏ trống'}`}
      <div class="muted" style="margin-top:4px">${it.why}</div></div>` : '';

  if (g.type === 'tfng') {
    const opts = ['TRUE', 'FALSE', 'NOT GIVEN'];
    return html`<div class="q" data-n="${it.n}"><span class="num">${it.n}</span>${it.q}
      <div class="opts row3">${opts.map((o) => html`<button class="opt ${a === o ? 'sel' : ''} ${checked && o === it.a ? 'right' : ''} ${checked && a === o && !ok ? 'wrong' : ''}" data-set="${o}" ${checked ? 'disabled' : ''}>${o}</button>`)}</div>${fb}</div>`;
  }
  if (g.type === 'mcq') {
    return html`<div class="q" data-n="${it.n}"><span class="num">${it.n}</span>${it.q}
      <div class="opts">${it.opts.map((o, i) => {
        const L = LETTERS[i];
        return html`<button class="opt ${a === L ? 'sel' : ''} ${checked && L === it.a ? 'right' : ''} ${checked && a === L && !ok ? 'wrong' : ''}" data-set="${L}" ${checked ? 'disabled' : ''}><b>${L}</b><span>${o}</span></button>`;
      })}</div>${fb}</div>`;
  }
  if (g.type === 'gap') {
    const [before, after = ''] = it.q.split('___');
    return html`<div class="q" data-n="${it.n}"><span class="num">${it.n}</span>${before}<input class="inline-input" data-gap value="${a}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${checked ? 'disabled' : ''} aria-label="Câu ${it.n}">${after}${fb}</div>`;
  }
  // headings / match: a select from options
  const opts = g.type === 'headings' ? g.options.map((o) => o.split('.')[0].trim()) : g.options;
  return html`<div class="q" data-n="${it.n}"><span class="num">${it.n}</span>${it.q}<br>
    <select class="inline" data-sel ${checked ? 'disabled' : ''} aria-label="Câu ${it.n}"><option value="">— chọn —</option>${opts.map((o) => html`<option ${a === o ? 'selected' : ''}>${o}</option>`)}</select>${fb}</div>`;
}

function displayAnswer(g, it) {
  if (g.type === 'gap') return it.a.split('|')[0];
  if (g.type === 'mcq') return `${it.a}. ${it.opts[LETTERS.indexOf(it.a)]}`;
  if (g.type === 'headings') return g.options.find((o) => o.startsWith(it.a + '.')) || it.a;
  return it.a;
}

export function isRight(g, it, a) {
  if (g.type === 'gap') return answerMatches(a, it.a);
  return String(a).trim().toLowerCase() === String(it.a).trim().toLowerCase();
}

export function groupsHTML(groups, ans, checked) {
  return html`${groups.map((g) => html`<div class="q-group">
    <div class="instr">${g.instr}${g.type === 'headings' ? html`<div style="margin-top:8px;font-size:.92rem">${g.options.map((o) => html`<div>${o}</div>`)}</div>` : ''}</div>
    ${g.items.map((it) => itemHTML(g, it, ans, checked))}
  </div>`)}`;
}

/** Wire answer inputs inside root; onChange(n, value). */
export function bindAnswers(root, ans, onChange) {
  root.querySelectorAll('.q').forEach((q) => {
    const n = +q.dataset.n;
    q.querySelectorAll('[data-set]').forEach((b) => (b.onclick = () => {
      ans[n] = b.dataset.set;
      q.querySelectorAll('[data-set]').forEach((x) => x.classList.toggle('sel', x === b));
      onChange?.(n, ans[n]);
    }));
    const inp = q.querySelector('[data-gap]');
    if (inp) inp.oninput = () => { ans[n] = inp.value; onChange?.(n, ans[n]); };
    const sel = q.querySelector('[data-sel]');
    if (sel) sel.onchange = () => { ans[n] = sel.value; onChange?.(n, ans[n]); };
  });
}

export function score(groups, ans) {
  const items = allItems(groups);
  const right = items.filter((it) => isRight(it.g, it, ans[it.n] ?? '')).length;
  const byType = {};
  for (const it of items) {
    const t = it.g.type;
    byType[t] ??= { right: 0, total: 0 };
    byType[t].total++;
    if (isRight(it.g, it, ans[it.n] ?? '')) byType[t].right++;
  }
  return { right, total: items.length, byType };
}

export const TYPE_NAMES = {
  tfng: 'True/False/Not Given', mcq: 'Trắc nghiệm', gap: 'Điền từ', headings: 'Matching Headings', match: 'Matching',
};
