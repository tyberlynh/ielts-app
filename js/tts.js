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

// Voice quality. iOS voiceURIs look like com.apple.voice.{compact|enhanced|premium}.en-GB.Name;
// Eloquence (Eddy, Flo, Reed...) and novelty voices (Albert, Bells...) sound robotic.
const JUNK = /(eloquence|novelty|speech\.synthesis\.voice|bad news|bells|bubbles|cellos|jester|organ|trinoids|whisper|zarvox|superstar|wobble|boing|bahh|albert|fred|junior|ralph|grandma|grandpa|rocko|shelley|\bflo\b|reed|sandy|eddy)/i;
export function voiceQuality(v) {
  const id = `${v.voiceURI} ${v.name}`;
  if (JUNK.test(id)) return 0;
  if (/premium|cao cấp|neural|natural/i.test(id)) return 3;
  if (/enhanced|nâng cao/i.test(id)) return 2;
  return 1;
}
export const QUALITY_LABEL = ['Robot', 'Thường', 'Nâng cao', 'Cao cấp'];

// Quality first, then accent: British/Australian (IELTS uses them), then others.
const accent = (v) => (/en[-_]GB/i.test(v.lang) ? 0 : /en[-_]AU/i.test(v.lang) ? 1 : /en[-_](IE|NZ)/i.test(v.lang) ? 2 : /en[-_]US/i.test(v.lang) ? 3 : 4);
function ranked() {
  loadVoices();
  const score = (v) => -voiceQuality(v) * 10 + accent(v);
  return [...voices].sort((a, b) => score(a) - score(b));
}

/** English voices worth offering, best first (robotic ones hidden unless nothing else exists). */
export function goodVoices() {
  const list = ranked();
  const ok = list.filter((v) => voiceQuality(v) > 0);
  return ok.length ? ok : list;
}

export function defaultVoice() {
  const uri = settings().voiceURI;
  return voices.find((v) => v.voiceURI === uri) || ranked()[0] || null;
}

/** Pick N distinct voices for a dialogue (falls back to pitch changes). */
function castVoices(speakers) {
  // Only cast voices as good as the second-best one, so a dialogue never falls back to a bad voice.
  const list = goodVoices();
  const main = defaultVoice();
  const rest = list.filter((v) => v !== main);
  const floor = Math.min(voiceQuality(main || rest[0] || { voiceURI: '', name: '' }), voiceQuality(rest[0] || { voiceURI: '', name: '' }));
  const ordered = [main, ...rest.filter((v) => voiceQuality(v) >= Math.max(floor, 1))].filter(Boolean);
  const cast = {};
  speakers.forEach((s, i) => {
    const v = ordered[i % Math.max(ordered.length, 1)] || null;
    const reuse = ordered.length ? Math.floor(i / ordered.length) : i;
    cast[s] = { voice: v, pitch: 1 + (reuse % 2 ? -0.1 : 0) + (i && !ordered.length ? 0.15 * i : 0) };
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
