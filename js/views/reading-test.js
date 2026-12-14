import { html, $, fmtTime, rawToBand, toast } from '../util.js';
import { setTitle, setFocusMode } from '../app.js';
import { addResult, markTask, draft } from '../store.js';
import { READING } from '../../data/reading.js';
import { groupsHTML, bindAnswers, score, allItems, TYPE_NAMES } from '../questions.js';

export function render(el, [id]) {
  const p = READING.find((x) => x.id === id);
  if (!p) { location.hash = '#/reading'; return; }
  setTitle(p.title);
  setFocusMode(true);

  const key = `reading:${id}`;
  let saved = {};
  try { saved = JSON.parse(draft(key) || '{}'); } catch { /* ignore */ }
  const ans = saved.ans || {};
  let left = saved.left ?? p.minutes * 60;
  let tab = 'passage';
  let checked = false;
  let result = null;
  const nQ = allItems(p.groups).length;

  const timer = setInterval(() => {
    if (checked) return;
    left--;
    const t = $('#timer', el);
    if (t) { t.textContent = left >= 0 ? fmtTime(left) : `+${fmtTime(-left)}`; t.classList.toggle('low', left < 120); }
    if (left === 0) toast('Hết 20 phút! Trong phòng thi bạn phải chuyển sang bài tiếp. Cứ làm nốt rồi nộp nhé.', 4000);
    if (left % 5 === 0) persist();
  }, 1000);

  const persist = () => !checked && draft(key, JSON.stringify({ ans, left }));
  const answered = () => Object.values(ans).filter((v) => String(v).trim()).length;

  function passageHTML() {
    return html`<div class="passage">
      <h3>${p.title}</h3>
      ${p.paras.map((x) => html`<p><span class="para-label">${x.l}</span>${x.t}</p>`)}
    </div>`;
  }

  function draw() {
    const scrollY = window.scrollY;
    el.innerHTML = html`
      <div class="segmented">
        <button data-tab="passage" class="${tab === 'passage' ? 'active' : ''}">Bài đọc</button>
        <button data-tab="questions" class="${tab === 'questions' ? 'active' : ''}">Câu hỏi (${answered()}/${nQ})</button>
      </div>
      ${result ? resultHTML() : ''}
      <div ${tab !== 'passage' ? 'hidden' : ''}>${passageHTML()}
        ${!checked ? html`<button class="btn block" data-tab="questions">Sang phần câu hỏi →</button>` : ''}</div>
      <div ${tab !== 'questions' ? 'hidden' : ''} id="qs">${groupsHTML(p.groups, ans, checked)}</div>
      <div class="sticky-actions">
        ${checked
          ? html`<button class="btn" id="retry">Làm lại</button><a class="btn primary" href="#/reading">Xong</a>`
          : html`<span class="timer" id="timer">${fmtTime(left)}</span><button class="btn primary" id="submit">Nộp bài</button>`}
      </div>`;
    el.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; draw(); window.scrollTo(0, 0); }));
    if (!checked) {
      bindAnswers($('#qs', el), ans, () => {
        persist();
        const seg = el.querySelector('[data-tab="questions"]');
        if (seg) seg.textContent = `Câu hỏi (${answered()}/${nQ})`;
      });
      $('#submit', el).onclick = submit;
    } else {
      $('#retry', el).onclick = () => { for (const k in ans) delete ans[k]; left = p.minutes * 60; checked = false; result = null; tab = 'passage'; draw(); window.scrollTo(0, 0); };
    }
    if (tab === 'questions' || checked) window.scrollTo(0, scrollY);
  }

  function resultHTML() {
    const { right, total, byType } = result;
    const band = rawToBand(right, total, 'reading');
    const used = p.minutes * 60 - left;
    return html`<div class="card center">
      <div class="score-big">${right}/${total}</div>
      <p>Ước tính tương đương <b>band ${band}</b> nếu cả bài thi đều ở mức này · thời gian ${fmtTime(used)}</p>
      <div style="text-align:left">${Object.entries(byType).map(([t, v]) => html`
        <div style="display:flex;justify-content:space-between;margin:6px 0"><span>${TYPE_NAMES[t]}</span><span class="tag ${v.right === v.total ? 'good' : v.right / v.total >= 0.6 ? 'warn' : 'bad'}">${v.right}/${v.total}</span></div>`)}</div>
      <p class="muted" style="text-align:left">Xem lời giải thích dưới từng câu. Với câu sai, quay lại bài đọc tìm đúng câu chứa đáp án và gạch chân phần paraphrase.</p>
    </div>`;
  }

  function submit() {
    const missing = nQ - answered();
    if (missing && !confirm(`Bạn còn ${missing} câu bỏ trống. Vẫn nộp bài?`)) return;
    checked = true;
    result = score(p.groups, ans);
    addResult({ kind: 'reading', id, score: result.right, total: result.total, band: rawToBand(result.right, result.total, 'reading'), byType: result.byType });
    markTask('reading');
    draft(key, '');
    tab = 'questions';
    draw();
    window.scrollTo(0, 0);
  }

  draw();
  return () => { clearInterval(timer); persist(); };
}
