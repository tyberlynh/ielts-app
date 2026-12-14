import { html, raw } from '../util.js';
import { setTitle } from '../app.js';
import { markTask } from '../store.js';
import { GUIDE } from '../../data/guide.js';

export function render(el, [id]) {
  const i = GUIDE.findIndex((g) => g.id === id);
  if (i < 0) { location.hash = '#/guide'; return; }
  const g = GUIDE[i];
  setTitle(g.title);
  markTask('guide');
  const next = GUIDE[i + 1];
  el.innerHTML = html`
    <div class="prose">${raw(g.body)}</div>
    ${next ? html`<a class="list row" href="#/guide/${next.id}" style="margin-top:24px"><span class="ico">${next.icon}</span><span class="grow"><span class="sub">Bài tiếp theo</span><span class="title">${next.title}</span></span><span class="chev">›</span></a>` : ''}`;
}
