import { html, $, countWords, fmtTime, toast } from '../util.js';
import { setTitle, setFocusMode } from '../app.js';
import { draft, addWriting, markTask } from '../store.js';
import { TASK1, TASK2, TASK2_TYPES, TASK2_MODELS } from '../../data/writing.js';
import { chartHTML } from '../charts.js';

export const CHECKLIST = {
  1: [
    'Câu mở bài paraphrase lại đề (không chép nguyên văn)',
    'Có đoạn Overview nêu 2 đặc điểm nổi bật nhất, không kèm số liệu',
    'Có so sánh số liệu, không chỉ liệt kê',
    'Dùng đúng thì (quá khứ cho dữ liệu đã qua; bị động cho quy trình)',
    'Đủ từ 150 từ trở lên',
    'Không đưa ý kiến cá nhân hay giải thích nguyên nhân',
  ],
  2: [
    'Trả lời đúng và đủ mọi phần của câu hỏi',
    'Quan điểm rõ ràng ở mở bài và nhất quán đến kết bài',
    'Mỗi thân bài có 1 ý chính + giải thích + ví dụ cụ thể',
    'Từ nối đa dạng, dùng đúng (không lạm dụng Moreover/Furthermore)',
    'Đủ từ 250 từ trở lên',
    'Đã soát lỗi mạo từ, số nhiều, chia động từ',
    'Không lặp lại nguyên văn các cụm từ trong đề',
  ],
};

export function render(el, [taskStr, id]) {
  const task = +taskStr;
  const p = (task === 1 ? TASK1 : TASK2).find((x) => x.id === id);
  if (!p) { location.hash = '#/writing'; return; }
  setTitle(task === 1 ? `Task 1 · ${p.title}` : `Task 2 · ${TASK2_TYPES[p.type]}`);
  setFocusMode(true);

  const key = `w${task}:${id}`;
  const minWords = task === 1 ? 150 : 250;
  const target = task === 1 ? 20 : 40;
  const model = task === 1 ? p.model : TASK2_MODELS[id];
  let tab = 'prompt';
  let submitted = false;
  let sec = +(draft(key + ':t') || 0);
  const timer = setInterval(() => {
    if (tab !== 'write') return;
    sec++;
    const t = $('#timer', el);
    if (t) { t.textContent = fmtTime(sec); t.classList.toggle('low', sec > target * 60); }
    if (sec % 10 === 0) draft(key + ':t', String(sec));
  }, 1000);

  function promptHTML() {
    return html`
      <div class="prompt-box" style="white-space:pre-line">${p.prompt}</div>
      ${task === 1 ? html`<div class="card" style="padding:10px">${chartHTML(p)}</div>` : ''}
      ${task === 2 && p.ideas ? html`<details><summary>💡 Gợi ý ý tưởng (tiếng Việt)</summary><div><ul>${p.ideas.map((i) => html`<li>${i}</li>`)}</ul></div></details>` : ''}
      <details><summary>🧱 Dàn bài gợi ý</summary><div class="prose">${task === 1
        ? html`<ol><li><b>Introduction</b>: paraphrase đề (1 câu)</li><li><b>Overview</b>: 2 đặc điểm chính, không số liệu</li><li><b>Body 1</b>: nhóm số liệu 1 + so sánh</li><li><b>Body 2</b>: nhóm số liệu 2 + so sánh</li></ol>`
        : html`<ol><li><b>Mở bài</b>: paraphrase đề + thesis trả lời thẳng câu hỏi</li><li><b>Thân bài 1</b>: topic sentence → giải thích → ví dụ</li><li><b>Thân bài 2</b>: topic sentence → giải thích → ví dụ</li><li><b>Kết bài</b>: nhắc lại quan điểm (2 câu)</li></ol><p class="muted">Xem chi tiết từng dạng đề trong Cẩm nang → Writing Task 2.</p>`}</div></details>
      <details><summary>✅ Checklist tự kiểm tra</summary><div><ul>${CHECKLIST[task].map((c) => html`<li>${c}</li>`)}</ul></div></details>
      ${model ? html`<details><summary>📄 Bài mẫu band 7 (nên xem sau khi viết)</summary><div class="model-answer">${model}</div><div class="muted">${countWords(model)} từ</div></details>` : ''}
      <button class="btn primary block" data-tab="write" style="margin-top:12px">Bắt đầu viết →</button>`;
  }

  function writeHTML() {
    const text = draft(key);
    return html`
      <details><summary>Xem lại đề bài</summary><div style="white-space:pre-line">${p.prompt}</div>${task === 1 ? html`<div style="margin-top:8px">${chartHTML(p)}</div>` : ''}</details>
      <textarea id="essay" placeholder="Viết bài của bạn ở đây… (tự động lưu nháp)" autocapitalize="sentences" spellcheck="false" style="min-height:52vh">${text}</textarea>
      <p class="kbd-hint">Tắt tự sửa chính tả của bàn phím iPhone khi luyện (Cài đặt → Cài đặt chung → Bàn phím → Tự động sửa) để giống phòng thi.</p>`;
  }

  function draw() {
    el.innerHTML = html`
      <div class="segmented">
        <button data-tab="prompt" class="${tab === 'prompt' ? 'active' : ''}">Đề bài</button>
        <button data-tab="write" class="${tab === 'write' ? 'active' : ''}">Bài viết</button>
      </div>
      ${tab === 'prompt' ? promptHTML() : writeHTML()}
      ${tab === 'write' ? html`<div class="sticky-actions">
        <span class="timer" id="timer" title="Mục tiêu ${target} phút">${fmtTime(sec)}</span>
        <span class="wordcount" id="wc"></span>
        <button class="btn primary" id="done">Nộp bài</button>
      </div>` : ''}`;
    el.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { tab = b.dataset.tab; draw(); window.scrollTo(0, 0); }));
    const ta = $('#essay', el);
    if (ta) {
      const upd = () => {
        const n = countWords(ta.value);
        const wc = $('#wc', el);
        wc.textContent = `${n}/${minWords} từ`;
        wc.classList.toggle('ok', n >= minWords);
      };
      ta.oninput = () => { draft(key, ta.value); upd(); };
      upd();
      $('#done', el).onclick = () => {
        const text = ta.value.trim();
        const n = countWords(text);
        if (n < 40) { toast('Bài viết quá ngắn để nộp.'); return; }
        if (n < minWords && !confirm(`Bài mới có ${n} từ (yêu cầu ≥${minWords}). Thiếu từ sẽ bị trừ điểm Task Achievement/Response. Vẫn nộp?`)) return;
        const w = addWriting({ task, promptId: id, text, words: n, seconds: sec });
        markTask('writing');
        draft(key, '');
        draft(key + ':t', '');
        submitted = true;
        location.hash = `#/writing-result/${w.id}`;
      };
    }
  }

  draw();
  return () => { clearInterval(timer); if (!submitted) draft(key + ':t', String(sec)); };
}
