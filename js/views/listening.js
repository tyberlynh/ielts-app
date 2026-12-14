import { html } from '../util.js';
import { setTitle } from '../app.js';
import { get } from '../store.js';
import { LISTENING } from '../../data/listening.js';
import { ttsAvailable, englishVoices } from '../tts.js';

export function render(el) {
  setTitle('Listening');
  const res = get().results.filter((r) => r.kind === 'listening');
  const nVoices = englishVoices().length;
  el.innerHTML = html`
    <p class="muted">Bài nghe được iPhone đọc bằng giọng tiếng Anh có sẵn trong máy. Mỗi người nói một giọng khác nhau (nếu máy có đủ giọng). Hãy đeo tai nghe và làm như thi thật: <b>chỉ nghe 1 lần</b>, nộp bài rồi mới xem transcript.</p>
    ${!ttsAvailable() ? html`<div class="card" style="border-color:var(--bad)">Trình duyệt này không hỗ trợ đọc văn bản. Hãy mở bằng Safari trên iPhone.</div>` : ''}
    ${ttsAvailable() && nVoices < 2 ? html`<div class="card"><b>Mẹo:</b> tải thêm giọng tiếng Anh cho tự nhiên hơn: <i>Cài đặt iPhone → Trợ năng → Nội dung được đọc → Giọng nói → English</i>, chọn giọng UK/Australia bản "Nâng cao".</div>` : ''}
    ${[1, 2, 3, 4].map((part) => html`
      <h2>Part ${part}</h2>
      <div class="list">
        ${LISTENING.filter((l) => l.part === part).map((l) => {
          const mine = res.filter((r) => r.id === l.id);
          const best = mine.length ? Math.max(...mine.map((r) => r.score)) : null;
          const total = l.groups.reduce((s, g) => s + g.items.length, 0);
          return html`<a class="row" href="#/listening/${l.id}">
            <span class="ico">🎧</span>
            <span class="grow"><span class="title">${l.title.replace(/^Part \d · /, '')}</span><span class="sub">${l.desc} · ${total} câu</span></span>
            ${best != null ? html`<span class="tag ${best / total >= 0.8 ? 'good' : best / total >= 0.6 ? 'warn' : 'bad'}">${best}/${total}</span>` : html`<span class="chev">›</span>`}
          </a>`;
        })}
      </div>`)}
  `;
}
