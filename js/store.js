// Persistent state in localStorage + spaced-repetition scheduling.
import { todayStr, addDays } from './util.js';

const KEY = 'ielts65.v1';

const DEFAULTS = () => ({
  settings: {
    apiKey: '',
    model: 'claude-opus-5-5',
    newPerDay: 15,
    startDate: todayStr(),
    voiceURI: '',
    rate: 0.92,
    targetBand: 6.5,
  },
  cards: {},        // wordId -> { ef, interval, due, reps, lapses, last }
  daily: {},        // YYYY-MM-DD -> { newCount, reviews, tasks: { id: true } }
  results: [],      // { kind: 'reading'|'listening', id, score, total, band, date }
  writing: [],      // { id, task: 1|2, promptId, text, words, date, ai, self }
  speaking: [],     // { id, part, promptId, transcript, date, ai }
  drafts: {},
});

let state = load();

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) {
      const d = DEFAULTS();
      return { ...d, ...s, settings: { ...d.settings, ...s.settings } };
    }
  } catch { /* corrupted storage: start fresh */ }
  return DEFAULTS();
}

let saveTimer;
export function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => localStorage.setItem(KEY, JSON.stringify(state)), 50);
}
export function saveNow() {
  clearTimeout(saveTimer);
  localStorage.setItem(KEY, JSON.stringify(state));
}
window.addEventListener('pagehide', saveNow);
document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && saveNow());

export const get = () => state;
export const settings = () => state.settings;
export function setSetting(k, v) { state.settings[k] = v; save(); }

export function day(date = todayStr()) {
  if (!state.daily[date]) state.daily[date] = { newCount: 0, reviews: 0, tasks: {} };
  return state.daily[date];
}
export function markTask(id, done = true, date = todayStr()) {
  const d = day(date);
  if (done) d.tasks[id] = true; else delete d.tasks[id];
  save();
}
export const isTaskDone = (id, date = todayStr()) => !!state.daily[date]?.tasks?.[id];

/** A day counts toward the streak when any study happened. */
export function streak() {
  let n = 0;
  let d = todayStr();
  const active = (k) => {
    const x = state.daily[k];
    return x && (x.reviews > 0 || x.newCount > 0 || Object.keys(x.tasks).length > 0);
  };
  if (!active(d)) d = addDays(d, -1); // today not started yet doesn't break the streak
  while (active(d)) { n++; d = addDays(d, -1); }
  return n;
}

// ---------- spaced repetition (SM-2 style, 4 buttons) ----------
export const GRADES = { again: 0, hard: 1, good: 2, easy: 3 };

export function card(id) { return state.cards[id]; }

export function dueIds(today = todayStr()) {
  return Object.entries(state.cards)
    .filter(([, c]) => c.due <= today)
    .sort((a, b) => (a[1].due < b[1].due ? -1 : 1))
    .map(([id]) => id);
}

/** Preview of the next interval for a grade, for button labels. */
export function previewInterval(id, grade) {
  const c = state.cards[id] || { ef: 2.5, interval: 0, reps: 0 };
  return nextInterval(c, grade).interval;
}

function nextInterval(c, g) {
  let { ef = 2.5, interval = 0, reps = 0 } = c;
  if (g === 0) return { ef: Math.max(1.3, ef - 0.2), interval: 0, reps: 0 };
  if (g === 1) return { ef: Math.max(1.3, ef - 0.15), interval: Math.max(1, Math.round(interval * 1.2)), reps: reps + 1 };
  if (g === 2) {
    const iv = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(Math.max(interval, 1) * ef);
    return { ef, interval: iv, reps: reps + 1 };
  }
  const iv = reps === 0 ? 4 : Math.round(Math.max(interval, 1) * ef * 1.3);
  return { ef: ef + 0.15, interval: iv, reps: reps + 1 };
}

export function review(id, grade) {
  const today = todayStr();
  const prev = state.cards[id];
  const isNew = !prev;
  const c = prev || { ef: 2.5, interval: 0, reps: 0, lapses: 0 };
  const n = nextInterval(c, grade);
  state.cards[id] = {
    ...c, ...n,
    lapses: (c.lapses || 0) + (grade === 0 && !isNew ? 1 : 0),
    due: addDays(today, n.interval),
    last: today,
  };
  const d = day(today);
  if (isNew) d.newCount++; else d.reviews++;
  save();
  return state.cards[id];
}

export function vocabStats() {
  const all = Object.values(state.cards);
  return {
    seen: all.length,
    learned: all.filter((c) => c.interval >= 21).length,
    learning: all.filter((c) => c.interval < 21).length,
    due: dueIds().length,
  };
}

// ---------- results ----------
export function addResult(r) { state.results.push({ ...r, date: todayStr() }); save(); }
export function addWriting(w) { state.writing.push({ id: Date.now().toString(36), date: todayStr(), ...w }); save(); return state.writing.at(-1); }
export function updateWriting(id, patch) { const w = state.writing.find((x) => x.id === id); if (w) Object.assign(w, patch); save(); }
export function addSpeaking(s) { state.speaking.push({ id: Date.now().toString(36), date: todayStr(), ...s }); save(); return state.speaking.at(-1); }
export function updateSpeaking(id, patch) { const s = state.speaking.find((x) => x.id === id); if (s) Object.assign(s, patch); save(); }

export function draft(key, val) {
  if (val === undefined) return state.drafts[key] || '';
  if (val) state.drafts[key] = val; else delete state.drafts[key];
  save();
}

// ---------- backup ----------
export function exportJSON() { return JSON.stringify(state, null, 1); }
export function importJSON(text) {
  const s = JSON.parse(text);
  if (!s || typeof s !== 'object' || !s.settings) throw new Error('File không đúng định dạng sao lưu');
  const d = DEFAULTS();
  state = { ...d, ...s, settings: { ...d.settings, ...s.settings } };
  saveNow();
}
export function resetAll() { const key = state.settings.apiKey; state = DEFAULTS(); state.settings.apiKey = key; saveNow(); }
