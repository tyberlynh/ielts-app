// Microphone recording (for listening back) and optional live speech-to-text.

export const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canRecognise = () => !!SR;

export async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const types = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'];
  const mimeType = types.find((t) => MediaRecorder.isTypeSupported?.(t));
  const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  const chunks = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  rec.start();
  return {
    stop: () => new Promise((resolve) => {
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        resolve(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/mp4' })));
      };
      rec.state !== 'inactive' ? rec.stop() : rec.onstop();
    }),
  };
}

/** Live English speech recognition; onText(fullText). Returns { stop } or null if unsupported. */
export function startRecognition(onText, onEnd) {
  if (!SR) return null;
  const r = new SR();
  r.lang = 'en-GB';
  r.continuous = true;
  r.interimResults = true;
  let finalText = '';
  r.onresult = (e) => {
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      if (e.results[i].isFinal) finalText += e.results[i][0].transcript + ' ';
      else interim += e.results[i][0].transcript;
    }
    onText((finalText + interim).trim());
  };
  r.onerror = (e) => onEnd?.(e.error);
  r.onend = () => onEnd?.();
  try { r.start(); } catch { return null; }
  return { stop: () => r.stop() };
}
