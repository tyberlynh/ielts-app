import { html, $, fmtTime } from '../util.js';
import { setTitle } from '../app.js';
import { get, updateWriting } from '../store.js';
import { TASK1, TASK2, chartToText } from '../../data/writing.js';
import { CHECKLIST } from './writing-task.js';
import { mountAIGrader } from '../feedback.js';
import { gradeWriting } from '../ai.js';

export function render(el, [wid]) {
  const w = get().writing.find((x) => x.id === wid);
  if (!w) { location.hash = '#/writing'; return; }
  const p = (w.task === 1 ? TASK1 : TASK2).find((x) => x.id === w.promptId);
  setTitle(`Kết quả Task ${w.task}`);
  const self = w.self || {};
  const list = CHECKLIST[w.task];

  el.innerHTML = html`
    <div class="card">
      <small class="muted">${w.date} · ${w.words} từ${w.seconds ? ` · ${fmtTime(w.seconds)}` : ''}</small>
      ${w.words < (w.task === 1 ? 150 : 250) ? html`<p><span class="tag bad">Thiếu từ</span> Yêu cầu tối thiểu ${w.task === 1 ? 150 : 250} từ.</p>` : ''}
      <details><summary>Đề bài</summary><div style="white-space:pre-line">${p?.prompt}</div></details>
      <details open><summary>Bài của bạn</summary><div class="model-answer">${w.text}</div></details>
    </div>

    <h2>1. Tự kiểm tra</h2>
    <div class="list" id="self">${list.map((c, i) => html`
      <button class="row ${self[i] ? 'done' : ''}" data-i="${i}" style="min-height:48px"><span class="check">${self[i] ? '✓' : ''}</span><span class="grow" style="font-size:.95rem">${c}</span></button>`)}</div>
    <p class="muted" id="self-sum"></p>

    <h2>2. AI chấm & sửa lỗi</h2>
    <div id="ai"></div>

    <div class="btn-row" style="margin-top:20px">
      <a class="btn" href="#/writing/${w.task}/${w.promptId}">Viết lại đề này</a>
      <a class="btn" href="#/writing">Đề khác</a>
    </div>`;

  const sum = () => {
    const n = Object.values(self).filter(Boolean).length;
    $('#self-sum', el).textContent = `Đạt ${n}/${list.length} tiêu chí. ${n === list.length ? 'Tốt lắm! Giờ cho AI chấm để phát hiện lỗi bạn chưa thấy.' : 'Những mục chưa đạt là thứ cần sửa trước tiên.'}`;
  };
  el.querySelectorAll('#self [data-i]').forEach((b) => (b.onclick = () => {
    const i = b.dataset.i;
    self[i] = !self[i];
    b.classList.toggle('done', self[i]);
    b.querySelector('.check').textContent = self[i] ? '✓' : '';
    updateWriting(w.id, { self });
    sum();
  }));
  sum();

  mountAIGrader($('#ai', el), {
    existing: w.ai,
    run: () => gradeWriting({ task: w.task, prompt: p?.prompt || '', chartText: w.task === 1 && p ? chartToText(p) : '', essay: w.text }),
    onDone: (r) => updateWriting(w.id, { ai: r }),
  });
}
