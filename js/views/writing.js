import { html } from '../util.js';
import { setTitle } from '../app.js';
import { get } from '../store.js';
import { TASK1, TASK2, TASK2_TYPES, TASK2_MODELS } from '../../data/writing.js';

export function render(el) {
  setTitle('Writing');
  const ws = get().writing;
  const last = (task, id) => ws.filter((w) => w.task === task && w.promptId === id).at(-1);
  const badge = (w) => (w ? (w.ai ? html`<span class="tag good">${w.ai.overall}</span>` : html`<span class="tag">đã viết</span>`) : html`<span class="chev">›</span>`);

  const mine = ws.slice(-5).reverse();
  el.innerHTML = html`
    ${mine.length ? html`<h2>Bài đã viết gần đây</h2><div class="list">${mine.map((w) => html`
      <a class="row" href="#/writing-result/${w.id}"><span class="grow"><span class="title">Task ${w.task} · ${w.date}</span><span class="sub">${w.words} từ · ${w.ai ? `AI chấm ${w.ai.overall}` : 'chưa chấm bằng AI'}</span></span><span class="chev">›</span></a>`)}</div>` : ''}

    <h2>Task 1 · Mô tả biểu đồ (≥150 từ, 20 phút)</h2>
    <div class="list">${TASK1.map((t) => html`
      <a class="row" href="#/writing/1/${t.id}"><span class="ico">📊</span><span class="grow"><span class="title">${t.title}</span><span class="sub">${t.model ? 'Có bài mẫu' : 'Tự luyện'}</span></span>${badge(last(1, t.id))}</a>`)}</div>

    ${Object.entries(TASK2_TYPES).map(([type, name]) => html`
      <h2>Task 2 · ${name}</h2>
      <div class="list">${TASK2.filter((t) => t.type === type).map((t) => html`
        <a class="row" href="#/writing/2/${t.id}"><span class="grow"><span class="title" style="font-weight:500;font-size:.95rem">${t.prompt}</span><span class="sub">${t.topic}${TASK2_MODELS[t.id] ? ' · có bài mẫu' : ''}</span></span>${badge(last(2, t.id))}</a>`)}</div>`)}
  `;
}
