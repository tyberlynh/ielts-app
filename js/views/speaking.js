import { html } from '../util.js';
import { setTitle } from '../app.js';
import { get } from '../store.js';
import { PART1, PART2, PART2_MODELS } from '../../data/speaking.js';

export function render(el) {
  setTitle('Speaking');
  const sp = get().speaking;
  const did = (part, id) => sp.some((s) => s.part === part && s.promptId === id);
  el.innerHTML = html`
    <p class="muted">Đọc to câu hỏi (hoặc bấm 🔊 để nghe giám khảo hỏi), ghi âm câu trả lời rồi nghe lại. Muốn AI chấm, hãy chuyển lời nói thành chữ bằng nút micro trên bàn phím iPhone.</p>
    <h2>Part 2 + 3 · Nói 2 phút & thảo luận</h2>
    <div class="list">${PART2.map((p) => html`
      <a class="row" href="#/speaking/2/${p.id}"><span class="ico">🎤</span><span class="grow"><span class="title">${p.title}</span><span class="sub">${p.cue}${PART2_MODELS[p.id] ? ' · có bài mẫu' : ''}</span></span>${did(2, p.id) ? html`<span class="tag good">✓</span>` : html`<span class="chev">›</span>`}</a>`)}</div>
    <h2>Part 1 · Câu hỏi về bản thân</h2>
    <div class="list">${PART1.map((p) => html`
      <a class="row" href="#/speaking/1/${p.id}"><span class="ico">💬</span><span class="grow"><span class="title">${p.topic}</span><span class="sub">${p.qs[0]}</span></span>${did(1, p.id) ? html`<span class="tag good">✓</span>` : html`<span class="chev">›</span>`}</a>`)}</div>
  `;
}
