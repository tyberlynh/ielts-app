// Builds the daily study plan from the 12-week programme.
import { get, settings, dueIds, day, save } from './store.js';
import { todayStr, daysBetween } from './util.js';
import { READING } from '../data/reading.js';
import { LISTENING } from '../data/listening.js';
import { TASK1, TASK2 } from '../data/writing.js';
import { PART1, PART2 } from '../data/speaking.js';
import { GUIDE } from '../data/guide.js';

export function weekNumber(date = todayStr()) {
  const start = settings().startDate || date;
  return Math.max(1, Math.floor(Math.max(0, daysBetween(start, date)) / 7) + 1);
}

export function phase(week) {
  if (week <= 4) return { n: 1, name: 'Xây nền', desc: 'Từ vựng, làm quen dạng câu hỏi, cấu trúc bài viết' };
  if (week <= 8) return { n: 2, name: 'Luyện kỹ năng', desc: 'Bấm giờ, viết trọn bài, nói đủ 2 phút' };
  return { n: 3, name: 'Luyện đề', desc: 'Làm bài như thi thật, sửa lỗi lặp lại' };
}

// Pick the next item: first one never attempted, otherwise the weakest/oldest.
function nextReading() {
  const res = get().results.filter((r) => r.kind === 'reading');
  const fresh = READING.find((p) => !res.some((r) => r.id === p.id));
  if (fresh) return fresh;
  const best = (id) => Math.max(...res.filter((r) => r.id === id).map((r) => r.score / r.total));
  return [...READING].sort((a, b) => best(a.id) - best(b.id))[0];
}
function nextListening() {
  const res = get().results.filter((r) => r.kind === 'listening');
  const fresh = LISTENING.find((p) => !res.some((r) => r.id === p.id));
  if (fresh) return fresh;
  const best = (id) => Math.max(...res.filter((r) => r.id === id).map((r) => r.score / r.total));
  return [...LISTENING].sort((a, b) => best(a.id) - best(b.id))[0];
}
const seq = (list, n) => list[((n % list.length) + list.length) % list.length];
function nextWriting(task) {
  const done = new Set(get().writing.filter((w) => w.task === task).map((w) => w.promptId));
  const list = task === 1 ? TASK1 : TASK2;
  return list.find((p) => !done.has(p.id)) || seq(list, get().writing.length);
}
function nextSpeaking(part) {
  const done = new Set(get().speaking.filter((s) => s.part === part).map((s) => s.promptId));
  const list = part === 1 ? PART1 : PART2;
  return list.find((p) => !done.has(p.id)) || seq(list, get().speaking.length);
}

/** Tasks for a date. Each: { id, icon, title, sub, href, min } */
export function tasksFor(date = todayStr()) {
  const week = weekNumber(date);
  const ph = phase(week).n;
  const [y, m, d] = date.split('-').map(Number);
  const dow = new Date(y, m - 1, d).getDay(); // 0 = Sunday
  const due = dueIds(date).length;
  const newLeft = Math.max(0, settings().newPerDay - day(date).newCount);

  // Keep the items chosen for a date stable, so finishing one doesn't swap it for the next.
  const dd = day(date);
  dd.picks ??= {};
  const pick = (k, fn, list) => {
    const found = dd.picks[k] && list.find((x) => x.id === dd.picks[k]);
    if (found) return found;
    const p = fn();
    dd.picks[k] = p.id;
    save();
    return p;
  };

  const t = [{
    id: 'vocab', icon: '🗂️', title: 'Từ vựng',
    sub: due || newLeft ? `${due} từ cần ôn · ${newLeft} từ mới` : 'Đã xong hôm nay',
    href: '#/vocab/study', min: 12,
  }];

  const reading = () => { const p = pick('reading', nextReading, READING); t.push({ id: 'reading', icon: '📖', title: `Reading: ${p.title}`, sub: `${p.topic} · ${p.level} · 13 câu`, href: `#/reading/${p.id}`, min: 20 }); };
  const listening = () => { const p = pick('listening', nextListening, LISTENING); t.push({ id: 'listening', icon: '🎧', title: `Listening ${p.title.replace(/^Part (\d) · /, 'Part $1: ')}`, sub: p.desc, href: `#/listening/${p.id}`, min: 12 }); };
  const w1 = () => { const p = pick('w1', () => nextWriting(1), TASK1); t.push({ id: 'writing', icon: '📊', title: 'Writing Task 1', sub: p.title, href: `#/writing/1/${p.id}`, min: ph === 1 ? 15 : 20 }); };
  const w2 = () => { const p = pick('w2', () => nextWriting(2), TASK2); t.push({ id: 'writing', icon: '✍️', title: 'Writing Task 2', sub: `${p.topic} · ${p.prompt.slice(0, 60)}…`, href: `#/writing/2/${p.id}`, min: 40 }); };
  const s1 = () => { const p = pick('s1', () => nextSpeaking(1), PART1); t.push({ id: 'speaking1', icon: '🗣️', title: `Speaking Part 1: ${p.topic}`, sub: '4 câu hỏi · trả lời 2–4 câu mỗi câu', href: `#/speaking/1/${p.id}`, min: 8 }); };
  const s2 = () => { const p = pick('s2', () => nextSpeaking(2), PART2); t.push({ id: 'speaking2', icon: '🎤', title: `Speaking Part 2–3: ${p.title}`, sub: '1 phút chuẩn bị · 2 phút nói · Part 3', href: `#/speaking/2/${p.id}`, min: 15 }); };
  const guide = () => {
    const i = Math.floor(Math.max(0, daysBetween(settings().startDate || date, date)) / 7);
    const g = GUIDE[Math.min(i, GUIDE.length - 1)];
    t.push({ id: 'guide', icon: '💡', title: `Cẩm nang: ${g.title}`, sub: g.sub, href: `#/guide/${g.id}`, min: 8 });
  };

  switch (dow) {
    case 1: reading(); if (ph === 1) guide(); break;
    case 2: listening(); s1(); break;
    case 3: w1(); break;
    case 4: reading(); s2(); break;
    case 5: listening(); if (ph < 3) guide(); else reading(); break;
    case 6: w2(); break;
    case 0: s2(); if (ph === 3) { listening(); reading(); } else s1(); break;
  }
  return t;
}
