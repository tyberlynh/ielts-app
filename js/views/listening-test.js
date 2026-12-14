import { html, $, rawToBand } from '../util.js';
import { setTitle, setFocusMode } from '../app.js';
import { addResult, markTask, settings, setSetting } from '../store.js';
import { LISTENING } from '../../data/listening.js';
import { groupsHTML, bindAnswers, score, allItems, TYPE_NAMES } from '../questions.js';
import { player, ttsAvailable } from '../tts.js';

export function render(el, [id]) {
  const L = LISTENING.find((x) => x.id === id);
  if (!L) { location.hash = '#/listening'; return; }
  setTitle(L.title);
  setFocusMode(true);

  const ans = {};
  const nQ = allItems(L.groups).length;
  let checked = false;
  let result = null;
  let started = false;
  let finished = false;

  const pl = player(L.lines, {
    onLine: (i) => {
      const bar = $('#pbar', el);
      if (bar) bar.style.width = `${((i + 1) / L.lines.length) * 100}%`;
      if (checked) {
        el.querySelectorAll('.transcript .line').forEach((x, j) => x.classList.toggle('hl', j === i));
      }
    },
    onEnd: () => { finished = true; updateControls(); },
  });

  function controlsHTML() {
    if (!ttsAvailable()) return html`<div class="card">Trình duyệt không hỗ trợ đọc văn bản. Hãy mở bằng Safari.</div>`;
    const rates = [[0.8, 'Chậm'], [0.92, 'Vừa'], [1.0, 'Thật']];
    return html`<div class="card" id="controls">
      <div style="display:flex;gap:10px;align-items:center">
        <button class="btn primary" id="play" style="min-width:120px">${pl.playing ? '⏸ Tạm dừng' : started && !finished ? '▶ Tiếp tục' : finished ? '↺ Nghe lại' : '▶ Bắt đầu nghe'}</button>
        <div class="grow" style="flex:1"><div class="progress"><i id="pbar" style="width:${(pl.index / L.lines.length) * 100}%"></i></div></div>
      </div>
      <div class="chips" style="margin-top:10px">${rates.map(([r, n]) => html`<button class="chip ${Math.abs(settings().rate - r) < 0.01 ? 'active' : ''}" data-rate="${r}">${n}</button>`)}</div>
      ${!checked ? html`<p class="muted" style="margin:4px 0 0">Đọc trước câu hỏi bên dưới khoảng 30 giây, rồi bấm nghe. ${finished ? 'Đã nghe xong, hãy kiểm tra lại đáp án rồi nộp bài.' : ''}</p>` : ''}
    </div>`;
  }

  function updateControls() {
    const c = $('#controls', el);
    if (!c) return;
    c.outerHTML = controlsHTML().toString();
    wireControls();
  }

  function wireControls() {
    const b = $('#play', el);
    if (b) b.onclick = () => {
      if (pl.playing) pl.pause();
      else { if (finished) { finished = false; pl.stop(); } started = true; pl.play(); }
      updateControls();
    };
    el.querySelectorAll('[data-rate]').forEach((c) => (c.onclick = () => { setSetting('rate', +c.dataset.rate); updateControls(); }));
  }

  function draw() {
    el.innerHTML = html`
      ${result ? html`<div class="card center">
        <div class="score-big">${result.right}/${result.total}</div>
        <p>Tương đương khoảng <b>band ${rawToBand(result.right, result.total, 'listening')}</b> nếu giữ mức này cả bài.</p>
        <div style="text-align:left">${Object.entries(result.byType).map(([t, v]) => html`
          <div style="display:flex;justify-content:space-between;margin:6px 0"><span>${TYPE_NAMES[t]}</span><span class="tag ${v.right === v.total ? 'good' : 'warn'}">${v.right}/${v.total}</span></div>`)}</div>
        <p class="muted" style="text-align:left">Cách luyện hiệu quả nhất: bấm vào từng dòng transcript bên dưới để nghe lại chỗ bạn sai, rồi tự chép chính tả đoạn đó.</p>
      </div>` : ''}
      ${controlsHTML()}
      <div id="qs">${groupsHTML(L.groups, ans, checked)}</div>
      ${checked ? html`<h2>Transcript</h2><p class="muted">Bấm vào một dòng để nghe lại từ dòng đó.</p>
        <div class="card transcript">${L.lines.map((ln, i) => html`<div class="line" data-line="${i}"><span class="who">${ln.s}:</span> ${ln.t}</div>`)}</div>` : ''}
      <div class="sticky-actions">
        ${checked ? html`<button class="btn" id="retry">Làm lại</button><a class="btn primary" href="#/listening">Xong</a>`
          : html`<button class="btn primary" id="submit">Nộp bài (${Object.values(ans).filter(Boolean).length}/${nQ})</button>`}
      </div>`;
    wireControls();
    if (!checked) {
      bindAnswers($('#qs', el), ans, () => { const s = $('#submit', el); if (s) s.textContent = `Nộp bài (${Object.values(ans).filter((v) => String(v).trim()).length}/${nQ})`; });
      $('#submit', el).onclick = () => {
        const missing = nQ - Object.values(ans).filter((v) => String(v).trim()).length;
        if (missing && !confirm(`Còn ${missing} câu trống. Nộp bài?`)) return;
        pl.pause();
        checked = true;
        result = score(L.groups, ans);
        addResult({ kind: 'listening', id, score: result.right, total: result.total, band: rawToBand(result.right, result.total, 'listening'), byType: result.byType });
        markTask('listening');
        draw();
        window.scrollTo(0, 0);
      };
    } else {
      $('#retry', el).onclick = () => { for (const k in ans) delete ans[k]; checked = false; result = null; started = false; finished = false; pl.stop(); draw(); window.scrollTo(0, 0); };
      el.querySelectorAll('[data-line]').forEach((d) => (d.onclick = () => { started = true; finished = false; pl.seek(+d.dataset.line); if (!pl.playing) pl.play(); updateControls(); }));
    }
  }

  draw();
  return () => pl.stop();
}
