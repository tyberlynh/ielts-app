import { html } from '../util.js';
import { setTitle } from '../app.js';
import { GUIDE } from '../../data/guide.js';

export function render(el) {
  setTitle('Cẩm nang');
  el.innerHTML = html`
    <p class="muted">Tổng hợp từ format đề chính thức, band descriptors công khai và các phương pháp học đã được nghiên cứu, viết gọn cho người đang ở band 5–6 muốn lên 6.5.</p>
    <div class="list">${GUIDE.map((g) => html`
      <a class="row" href="#/guide/${g.id}"><span class="ico">${g.icon}</span><span class="grow"><span class="title">${g.title}</span><span class="sub">${g.sub}</span></span><span class="chev">›</span></a>`)}
    </div>`;
}
