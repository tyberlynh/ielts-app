// Renders an AI grading result (Writing or Speaking) and the "grade with AI" control.
import { html, $ } from './util.js';
import { settings } from './store.js';
import { AIError } from './ai.js';

export function aiResultHTML(r) {
  return html`
    <div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between">
        <div><small class="muted">AI ước tính</small><div class="score-big">${r.overall}</div></div>
        <span class="tag">Chỉ để tham khảo</span>
      </div>
      <div class="criteria" style="margin-top:12px">${r.criteria.map((c) => html`
        <b style="font-size:.95rem">${c.name}</b><span class="band-pill">${c.band}</span>
        <div class="muted" style="grid-column:1/-1;margin-bottom:8px">${c.comment}</div>`)}
      </div>
    </div>
    ${r.priorities?.length ? html`<div class="card"><h3>🎯 3 việc cần sửa để lên band</h3><ol class="prose">${r.priorities.map((x) => html`<li>${x}</li>`)}</ol></div>` : ''}
    ${r.strengths?.length ? html`<div class="card"><h3>👍 Điểm mạnh</h3><ul class="prose">${r.strengths.map((x) => html`<li>${x}</li>`)}</ul></div>` : ''}
    ${r.errors?.length ? html`<div class="card"><h3>✏️ Lỗi cần sửa (${r.errors.length})</h3>${r.errors.map((e) => html`
      <div class="err"><del>${e.original}</del> → <ins>${e.correction}</ins><div class="muted">${e.explanation}</div></div>`)}</div>` : ''}
    ${r.vocab?.length ? html`<div class="card"><h3>📚 Cụm từ nên dùng</h3><ul class="prose">${r.vocab.map((v) => html`<li><b>${v.phrase}</b>: ${v.meaning}</li>`)}</ul></div>` : ''}
    ${r.improved ? html`<details><summary>📄 Bản viết lại band 7 (giữ ý của bạn)</summary><div class="model-answer">${r.improved}</div></details>` : ''}`;
}

/**
 * Mounts an "AI chấm" block into container. run() must return the parsed result;
 * onDone(result) persists it.
 */
export function mountAIGrader(container, { existing, run, onDone, label = 'Cho AI chấm bài' }) {
  const draw = (state, err) => {
    if (existing && state !== 'loading') {
      container.innerHTML = html`${aiResultHTML(existing)}<button class="btn ghost block" id="regrade">↻ Chấm lại</button>`;
      $('#regrade', container).onclick = go;
      return;
    }
    if (!settings().apiKey) {
      container.innerHTML = html`<div class="card"><b>🤖 AI chấm bài</b>
        <p class="muted">Để AI chấm theo 4 tiêu chí, sửa lỗi và viết lại bản band 7, bạn cần nhập API key của Anthropic trong Cài đặt (chỉ cần làm 1 lần). Mỗi lần chấm tốn khoảng 1.000–3.000đ, trả trực tiếp cho Anthropic.</p>
        <a class="btn primary block" href="#/settings">Mở Cài đặt</a></div>`;
      return;
    }
    if (state === 'loading') {
      container.innerHTML = html`<div class="card center"><div class="spinner"></div><p>AI đang chấm bài… (khoảng 20–60 giây)</p><p class="muted">Đừng tắt app trong lúc chờ.</p></div>`;
      return;
    }
    container.innerHTML = html`${err ? html`<div class="card" style="border-color:var(--bad)"><b>Không chấm được</b><p class="muted">${err}</p></div>` : ''}
      <button class="btn primary block" id="grade">🤖 ${label}</button>`;
    $('#grade', container).onclick = go;
  };

  async function go() {
    if (!navigator.onLine) { draw('idle', 'Bạn đang offline. Kết nối mạng rồi thử lại.'); return; }
    const prev = existing;
    existing = null;
    draw('loading');
    try {
      const r = await run();
      existing = r;
      onDone(r);
      draw('done');
    } catch (e) {
      existing = prev;
      console.error(e);
      const msg = e instanceof AIError ? e.message : e.message === 'NO_KEY' ? 'Chưa có API key.' : `Lỗi: ${e.message}`;
      if (prev) { draw('done'); container.insertAdjacentHTML('afterbegin', html`<div class="card" style="border-color:var(--bad)"><p class="muted">${msg}</p></div>`.toString()); }
      else draw('idle', msg);
    }
  }

  draw(existing ? 'done' : 'idle');
}
