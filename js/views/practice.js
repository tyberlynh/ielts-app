import { html } from '../util.js';
import { setTitle } from '../app.js';
import { get } from '../store.js';
import { READING } from '../../data/reading.js';
import { LISTENING } from '../../data/listening.js';
import { TASK1, TASK2 } from '../../data/writing.js';
import { PART1, PART2 } from '../../data/speaking.js';

export function render(el) {
  setTitle('Luyện 4 kỹ năng');
  const s = get();
  const doneR = new Set(s.results.filter((r) => r.kind === 'reading').map((r) => r.id)).size;
  const doneL = new Set(s.results.filter((r) => r.kind === 'listening').map((r) => r.id)).size;
  const doneW = s.writing.length;
  const doneS = new Set(s.speaking.map((x) => `${x.part}:${x.promptId}`)).size;
  const tile = (href, emoji, name, sub, done, total) => html`
    <a class="tile" href="${href}"><span class="emoji">${emoji}</span><b>${name}</b><small>${sub}</small>
      <span class="progress" style="margin-top:auto"><i style="width:${Math.min(100, (done / total) * 100)}%"></i></span>
      <small>${done}/${total}</small></a>`;
  el.innerHTML = html`
    <div class="grid2">
      ${tile('#/listening', '🎧', 'Listening', '4 part · nghe 1 lần', doneL, LISTENING.length)}
      ${tile('#/reading', '📖', 'Reading', 'TFNG, Headings, MCQ…', doneR, READING.length)}
      ${tile('#/writing', '✍️', 'Writing', 'Task 1 & 2 · AI chấm', doneW, TASK1.length + TASK2.length)}
      ${tile('#/speaking', '🗣️', 'Speaking', 'Part 1–3 · ghi âm', doneS, PART1.length + PART2.length)}
    </div>
    <h2>Học từ vựng</h2>
    <div class="list"><a class="row" href="#/vocab/study"><span class="ico">🗂️</span><span class="grow"><span class="title">Flashcard hôm nay</span><span class="sub">AWL 570 từ + collocation theo chủ đề</span></span><span class="chev">›</span></a></div>
    <h2>Mẹo làm bài</h2>
    <div class="list">
      <a class="row" href="#/guide/listening"><span class="ico">🎧</span><span class="grow"><span class="title">Bẫy Listening thường gặp</span></span><span class="chev">›</span></a>
      <a class="row" href="#/guide/reading"><span class="ico">📖</span><span class="grow"><span class="title">Chiến thuật theo dạng câu hỏi Reading</span></span><span class="chev">›</span></a>
      <a class="row" href="#/guide/task2"><span class="ico">✍️</span><span class="grow"><span class="title">5 dạng đề Writing Task 2</span></span><span class="chev">›</span></a>
      <a class="row" href="#/guide/speaking"><span class="ico">🗣️</span><span class="grow"><span class="title">Kéo dài câu trả lời Speaking</span></span><span class="chev">›</span></a>
    </div>`;
}
