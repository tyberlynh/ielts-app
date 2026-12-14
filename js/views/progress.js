import { html, roundBand, todayStr, addDays } from '../util.js';
import { setTitle } from '../app.js';
import { get, vocabStats, streak } from '../store.js';
import { TYPE_NAMES } from '../questions.js';
import { READING } from '../../data/reading.js';
import { LISTENING } from '../../data/listening.js';

const titleOf = (r) => (r.kind === 'reading' ? READING : LISTENING).find((x) => x.id === r.id)?.title || r.id;

const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);

export function render(el) {
  setTitle('Tiến độ');
  const s = get();
  const recent = (kind) => s.results.filter((r) => r.kind === kind).slice(-5);
  const bandOf = (kind) => { const r = recent(kind); return r.length ? roundBand(avg(r.map((x) => x.band))) : null; };
  const wAI = s.writing.filter((w) => w.ai).slice(-4);
  const sAI = s.speaking.flatMap((x) => [x.ai1, x.ai2, x.ai3].filter(Boolean)).slice(-4);
  const bands = {
    Listening: bandOf('listening'),
    Reading: bandOf('reading'),
    Writing: wAI.length ? roundBand(avg(wAI.map((w) => w.ai.overall))) : null,
    Speaking: sAI.length ? roundBand(avg(sAI.map((x) => x.overall))) : null,
  };
  const known = Object.values(bands).filter((b) => b != null);
  const overall = known.length === 4 ? roundBand(avg(known) + 0.001) : null;
  const target = s.settings.targetBand;

  // Accuracy by question type across all reading/listening attempts.
  const byType = {};
  for (const r of s.results) for (const [t, v] of Object.entries(r.byType || {})) {
    byType[t] ??= { right: 0, total: 0 };
    byType[t].right += v.right; byType[t].total += v.total;
  }
  const weakest = Object.entries(byType).filter(([, v]) => v.total >= 4).sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total)[0];

  // Last 14 days activity.
  const days = Array.from({ length: 14 }, (_, i) => addDays(todayStr(), i - 13));
  const act = (d) => { const x = s.daily[d]; return x ? x.reviews + x.newCount + Object.keys(x.tasks).length * 10 : 0; };
  const maxAct = Math.max(10, ...days.map(act));

  // Frequent writing error explanations (first words) to spot repeated mistakes.
  const errs = s.writing.flatMap((w) => w.ai?.errors || []).concat(s.speaking.flatMap((x) => [x.ai1, x.ai2, x.ai3].filter(Boolean).flatMap((a) => a.errors || [])));
  const vs = vocabStats();

  el.innerHTML = html`
    <div class="card">
      <small class="muted">Band ước tính (5 bài gần nhất)</small>
      <div style="display:flex;align-items:baseline;gap:10px"><span class="score-big">${overall ?? '–'}</span><span class="muted">mục tiêu ${target}</span></div>
      <div class="criteria" style="margin-top:10px">
        ${Object.entries(bands).map(([k, v]) => html`<span>${k}</span><span class="band-pill" style="${v != null && v >= target ? '' : v != null ? 'background:var(--warn-soft);color:var(--warn)' : 'opacity:.5'}">${v ?? '–'}</span>`)}
      </div>
      ${overall == null ? html`<p class="muted" style="margin-bottom:0">Cần có kết quả cả 4 kỹ năng để ước tính overall. Writing và Speaking lấy từ điểm AI chấm.</p>` : ''}
    </div>

    <div class="card">
      <h3>Hoạt động 14 ngày qua · 🔥 ${streak()} ngày liên tục</h3>
      <div style="display:flex;gap:4px;align-items:flex-end;height:70px">
        ${days.map((d) => html`<div title="${d}" style="flex:1;border-radius:4px;background:${act(d) ? 'var(--accent)' : 'var(--surface-2)'};height:${Math.max(6, (act(d) / maxAct) * 100)}%"></div>`)}
      </div>
    </div>

    <div class="card">
      <h3>Từ vựng</h3>
      <div class="stats">
        <div class="stat"><b>${vs.seen}</b><small>đã học</small></div>
        <div class="stat"><b>${vs.learning}</b><small>đang nhớ</small></div>
        <div class="stat"><b>${vs.learned}</b><small>đã thuộc</small></div>
      </div>
    </div>

    ${Object.keys(byType).length ? html`<div class="card"><h3>Độ chính xác theo dạng câu hỏi</h3>
      ${Object.entries(byType).map(([t, v]) => html`<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:.92rem"><span>${TYPE_NAMES[t]}</span><span>${Math.round((v.right / v.total) * 100)}% (${v.right}/${v.total})</span></div><div class="progress"><i style="width:${(v.right / v.total) * 100}%"></i></div></div>`)}
      ${weakest ? html`<p class="muted">Dạng yếu nhất: <b>${TYPE_NAMES[weakest[0]]}</b>. Đọc lại phần chiến thuật trong <a href="#/guide/reading">Cẩm nang</a>.</p>` : ''}
    </div>` : ''}

    ${s.results.length ? html`<h2>Lịch sử Reading & Listening</h2><div class="list">${s.results.slice(-10).reverse().map((r) => html`
      <a class="row" href="#/${r.kind}/${r.id}"><span class="ico">${r.kind === 'reading' ? '📖' : '🎧'}</span><span class="grow"><span class="title">${titleOf(r)}</span><span class="sub">${r.date}</span></span><span class="tag">${r.score}/${r.total} · ${r.band}</span></a>`)}</div>` : ''}

    ${s.writing.length ? html`<h2>Lịch sử Writing</h2><div class="list">${s.writing.slice(-10).reverse().map((w) => html`
      <a class="row" href="#/writing-result/${w.id}"><span class="ico">✍️</span><span class="grow"><span class="title">Task ${w.task} · ${w.promptId}</span><span class="sub">${w.date} · ${w.words} từ</span></span><span class="tag ${w.ai ? 'good' : ''}">${w.ai ? w.ai.overall : 'chưa chấm'}</span></a>`)}</div>` : ''}

    ${errs.length ? html`<details><summary>✏️ Lỗi AI đã chỉ ra (${errs.length})</summary><div>${errs.slice(-30).reverse().map((e) => html`<div class="err"><del>${e.original}</del> → <ins>${e.correction}</ins><div class="muted">${e.explanation}</div></div>`)}</div></details>` : ''}
  `;
}
