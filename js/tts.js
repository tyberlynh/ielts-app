// Text-to-speech on top of the browser's speechSynthesis (works offline on iPhone).
import { settings } from './store.js';

const synth = window.speechSynthesis;
let voices = [];

function loadVoices() {
  voices = (synth?.getVoices() || []).filter((v) => /^en[-_]/i.test(v.lang));
}
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const ttsAvailable = () => !!synth;
export function englishVoices() { loadVoices(); return voices; }

// Prefer British/Australian accents (IELTS uses them), then US.
function ranked() {
  loadVoices();
  const score = (v) => (/en[-_]GB/i.test(v.lang) ? 0 : /en[-_]AU/i.test(v.lang) ? 1 : /en[-_](IE|NZ)/i.test(v.lang) ? 2 : /en[-_]US/i.test(v.lang) ? 3 : 4)
    + (/(compact|eloquence|novelty|bad news|bells|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|superstar|wobble|boing|bahh|albert|fred|junior|ralph|grandma|grandpa|rocko|shelley|flo|reed|sandy)/i.test(v.name) ? 10 : 0)
    + (/(premium|enhanced|natural|neural)/i.test(v.name) ? -0.5 : 0);
  return [...voices].sort((a, b) => score(a) - score(b));
}

export function defaultVoice() {
  const uri = settings().voiceURI;
  return voices.find((v) => v.voiceURI === uri) || ranked()[0] || null;
}

/** Pick N distinct voices for a dialogue (falls back to pitch changes). */
function castVoices(speakers) {
  const list = ranked();
  const main = defaultVoice();
  const ordered = main ? [main, ...list.filter((v) => v !== main)] : list;
  const cast = {};
  speakers.forEach((s, i) => {
    const v = ordered[i % Math.max(ordered.length, 1)] || null;
    const reuse = ordered.length ? Math.floor(i / ordered.length) : i;
    cast[s] = { voice: v, pitch: 1 + (reuse % 2 ? -0.18 : 0) + (i && !ordered.length ? 0.15 * i : 0) };
  });
  return cast;
}

export function speak(text, { rate } = {}) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = defaultVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-GB';
  u.rate = rate ?? settings().rate;
  synth.speak(u);
}

export function stop() { synth?.cancel(); }

/**
 * Plays a list of { s: speaker, t: text } lines in order.
 * Returns a controller: play(), pause(), stop(), seek(i).
 */
export function player(lines, { onLine, onEnd, gap = 450 } = {}) {
  const speakers = [...new Set(lines.map((l) => l.s || 'N'))];
  const cast = castVoices(speakers);
  let i = 0, playing = false, token = 0, timer;

  function playLine(myToken) {
    if (myToken !== token) return;
    if (i >= lines.length) { playing = false; onEnd?.(); return; }
    const line = lines[i];
    onLine?.(i);
    const u = new SpeechSynthesisUtterance(line.t);
    const c = cast[line.s || 'N'];
    if (c.voice) { u.voice = c.voice; u.lang = c.voice.lang; } else u.lang = 'en-GB';
    u.pitch = c.pitch;
    u.rate = settings().rate;
    u.onend = () => {
      if (myToken !== token) return;
      i++;
      timer = setTimeout(() => playLine(myToken), line.pause ?? gap);
    };
    u.onerror = u.onend;
    synth.speak(u);
  }

  return {
    get index() { return i; },
    get playing() { return playing; },
    play() {
      if (!synth || playing) return;
      if (i >= lines.length) i = 0;
      playing = true; token++;
      synth.cancel();
      playLine(token);
    },
    // iOS pause/resume is unreliable, so pausing restarts the current line later.
    pause() { playing = false; token++; clearTimeout(timer); synth?.cancel(); },
    stop() { playing = false; token++; clearTimeout(timer); synth?.cancel(); i = 0; },
    seek(n) { const was = playing; this.pause(); i = Math.max(0, Math.min(lines.length - 1, n)); if (was) this.play(); },
  };
}
