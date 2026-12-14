import { html } from '../util.js';
import { setTitle } from '../app.js';
import { get } from '../store.js';
import { READING } from '../../data/reading.js';

export function render(el) {
  setTitle('Reading');
  const res = get().results.filter((r) => r.kind === 'reading');
  el.innerHTML = html`
    <p class="muted">Mỗi bài tương đương 1 passage trong đề thật: khoảng 700 từ, 13 câu, 20 phút. Trên điện thoại, dùng nút <b>Bài đọc / Câu hỏi</b> ở trên cùng để chuyển qua lại.</p>
    <div class="list">
      ${READING.map((p) => {
        const mine = res.filter((r) => r.id === p.id);
        const best = mine.length ? Math.max(...mine.map((r) => r.score)) : null;
        const types = [...new Set(p.groups.map((g) => ({ tfng: 'TFNG', mcq: 'MCQ', gap: 'Điền từ', headings: 'Headings', match: 'Matching' }[g.type])))].join(' · ');
        return html`<a class="row" href="#/reading/${p.id}">
          <span class="ico">📖</span>
          <span class="grow"><span class="title">${p.title}</span><span class="sub">${p.topic} · ${p.level} · ${types}</span></span>
          ${best != null ? html`<span class="tag ${best >= 10 ? 'good' : best >= 8 ? 'warn' : 'bad'}">${best}/13</span>` : html`<span class="chev">›</span>`}
        </a>`;
      })}
    </div>
    <p class="muted">Muốn luyện thêm, hãy dùng sách Cambridge IELTS 15–20 (xem Cẩm nang → Tài liệu nên dùng thêm).</p>
  `;
}
