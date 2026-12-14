import { html } from '../util.js';
import { setTitle } from '../app.js';
import { vocabStats, get, settings, day } from '../store.js';
import { SETS, WORDS } from '../../data/vocab.js';

export function render(el) {
  setTitle('Từ vựng');
  const vs = vocabStats();
  const cards = get().cards;
  const newLeft = Math.max(0, settings().newPerDay - day().newCount);

  const setProgress = (id) => {
    const ws = WORDS.filter((w) => w.set === id);
    const seen = ws.filter((w) => cards[w.id]).length;
    const learned = ws.filter((w) => cards[w.id]?.interval >= 21).length;
    return { total: ws.length, seen, learned };
  };

  const block = (title, filter) => html`
    <h2>${title}</h2>
    <div class="list">
      ${SETS.filter(filter).map((s) => {
        const p = setProgress(s.id);
        return html`<a class="row" href="#/vocab/list/${s.id}">
          <span class="grow"><span class="title">${s.name}</span>
            <span class="sub">${p.seen}/${p.total} đã học · ${p.learned} đã thuộc</span>
            <span class="progress" style="margin-top:6px"><i style="width:${(p.seen / p.total) * 100}%"></i></span>
          </span><span class="chev">›</span></a>`;
      })}
    </div>`;

  el.innerHTML = html`
    <div class="card">
      <div class="stats">
        <div class="stat"><b>${vs.due}</b><small>cần ôn hôm nay</small></div>
        <div class="stat"><b>${newLeft}</b><small>từ mới còn lại</small></div>
        <div class="stat"><b>${vs.learned}</b><small>đã thuộc (≥21 ngày)</small></div>
      </div>
      <a class="btn primary block" style="margin-top:14px" href="#/vocab/study">${vs.due || newLeft ? 'Bắt đầu học' : 'Học thêm từ mới'}</a>
      <p class="muted" style="margin-bottom:0">Ôn theo lịch lặp lại ngắt quãng: từ bạn nhớ tốt sẽ quay lại sau vài ngày rồi vài tuần, từ hay quên sẽ quay lại sớm hơn. ${settings().focusSet ? html`Đang ưu tiên bộ <b>${SETS.find((s) => s.id === settings().focusSet)?.name}</b>.` : ''}</p>
    </div>
    ${block('Theo chủ đề (Writing & Speaking)', (s) => !s.id.startsWith('awl'))}
    ${block('Academic Word List (570 từ)', (s) => s.id.startsWith('awl'))}
  `;
}
