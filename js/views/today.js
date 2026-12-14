import { html, todayStr } from '../util.js';
import { setTitle } from '../app.js';
import { tasksFor, weekNumber, phase } from '../plan.js';
import { isTaskDone, streak, vocabStats, settings, dueIds, day, get } from '../store.js';

export function render(el) {
  setTitle('Hôm nay');
  const date = todayStr();
  const week = weekNumber();
  const ph = phase(week);
  const tasks = tasksFor(date);
  const vocabDone = dueIds(date).length === 0 && day(date).newCount >= settings().newPerDay;
  const done = (t) => (t.id === 'vocab' ? vocabDone : isTaskDone(t.id, date));
  const nDone = tasks.filter(done).length;
  const mins = tasks.reduce((s, t) => s + t.min, 0);
  const vs = vocabStats();
  const st = streak();
  const firstRun = !get().results.length && !get().writing.length && !vs.seen;

  const d = new Date();
  const dateLabel = d.toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' });

  el.innerHTML = html`
    <div class="card accent">
      <small>${dateLabel} · Tuần ${week > 12 ? `${week} (ôn luyện)` : `${week}/12`}</small>
      <h2 style="margin:.2rem 0 .1rem">Giai đoạn ${ph.n}: ${ph.name}</h2>
      <small>${ph.desc}</small>
      <div style="display:flex;justify-content:space-between;margin:14px 0 6px;font-size:.9rem">
        <span>${nDone}/${tasks.length} nhiệm vụ</span><span>~${mins} phút</span>
      </div>
      <div class="progress"><i style="width:${Math.round((nDone / tasks.length) * 100)}%"></i></div>
    </div>

    ${firstRun ? html`<div class="card">
      <b>👋 Chào bạn!</b>
      <p class="muted">Mục tiêu: IELTS Academic <b>6.5</b> trong 12 tuần, mỗi ngày 30–60 phút. Mỗi ngày làm lần lượt các nhiệm vụ bên dưới. Nên đọc trước bài <a href="#/guide/overview">Tổng quan đề thi</a>, và vào <a href="#/settings">Cài đặt</a> để nhập API key nếu muốn AI chấm bài Writing/Speaking.</p>
    </div>` : ''}

    <div class="list">
      ${tasks.map((t) => html`
        <a class="row ${done(t) ? 'done' : ''}" href="${t.href}">
          <span class="ico">${t.icon}</span>
          <span class="grow"><span class="title">${t.title}</span><span class="sub">${t.sub}</span></span>
          <span class="check">${done(t) ? '✓' : ''}</span>
        </a>`)}
    </div>

    <div class="stats card">
      <div class="stat"><b>🔥 ${st}</b><small>ngày liên tục</small></div>
      <div class="stat"><b>${vs.learned}</b><small>từ đã thuộc</small></div>
      <div class="stat"><b>${vs.seen}</b><small>từ đã học</small></div>
    </div>

    <h2>Luyện thêm</h2>
    <div class="grid2">
      <a class="tile" href="#/reading"><span class="emoji">📖</span><b>Reading</b><small>${'5 bài · TFNG, Headings…'}</small></a>
      <a class="tile" href="#/listening"><span class="emoji">🎧</span><b>Listening</b><small>Part 1–4</small></a>
      <a class="tile" href="#/writing"><span class="emoji">✍️</span><b>Writing</b><small>Task 1 & Task 2</small></a>
      <a class="tile" href="#/speaking"><span class="emoji">🗣️</span><b>Speaking</b><small>Part 1, 2, 3</small></a>
    </div>
  `;
}
