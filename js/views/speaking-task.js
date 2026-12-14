import { html, $, fmtTime, countWords } from '../util.js';
import { setTitle, setFocusMode } from '../app.js';
import { addSpeaking, updateSpeaking, markTask } from '../store.js';
import { PART1, PART2, PART2_MODELS } from '../../data/speaking.js';
import { speak, stop as stopTTS } from '../tts.js';
import { canRecord, canRecognise, startRecording, startRecognition } from '../recorder.js';
import { mountAIGrader } from '../feedback.js';
import { gradeSpeaking, AIError } from '../ai.js';

/**
 * One answer block: question, record/playback, transcript box.
 * Returns { el, text(): string, destroy() }.
 */
function answerBlock({ n, question, limit, onChange }) {
  const box = document.createElement('div');
  box.className = 'card';
  let rec = null, recog = null, audioURL = null, startedAt = 0, tick = null;

  box.innerHTML = html`
    <div style="display:flex;gap:8px;align-items:flex-start">
      ${n ? html`<span class="num" style="margin-top:2px">${n}</span>` : ''}
      <b style="flex:1">${question}</b>
      <button class="btn small ghost" data-act="ask" aria-label="Nghe câu hỏi">🔊</button>
    </div>
    <div class="btn-row" style="margin:10px 0 6px">
      ${canRecord() ? html`<button class="btn" data-act="rec">⏺ Ghi âm</button>` : ''}
      ${canRecognise() ? html`<button class="btn" data-act="stt">🎤 Nói thành chữ</button>` : ''}
    </div>
    <div data-status class="muted" style="min-height:1.2em"></div>
    <audio data-audio controls hidden style="width:100%;margin:6px 0"></audio>
    <textarea data-text rows="4" style="min-height:96px" placeholder="Chép lời bạn nói vào đây để AI chấm. Mẹo: bấm biểu tượng 🎤 trên bàn phím iPhone rồi nói tiếng Anh."></textarea>
    <div class="kbd-hint" data-wc></div>`.toString();

  const status = $('[data-status]', box);
  const ta = $('[data-text]', box);
  const wc = $('[data-wc]', box);
  const upd = () => { wc.textContent = ta.value.trim() ? `${countWords(ta.value)} từ` : ''; onChange?.(); };
  ta.oninput = upd;

  $('[data-act="ask"]', box).onclick = () => speak(question, { rate: 0.95 });

  const recBtn = $('[data-act="rec"]', box);
  if (recBtn) recBtn.onclick = async () => {
    if (rec) {
      clearInterval(tick);
      const url = await rec.stop();
      rec = null;
      if (audioURL) URL.revokeObjectURL(audioURL);
      audioURL = url;
      const a = $('[data-audio]', box);
      a.src = url; a.hidden = false;
      recBtn.textContent = '⏺ Ghi âm lại';
      onChange?.();
      status.textContent = `Đã ghi ${fmtTime((Date.now() - startedAt) / 1000)}. Nghe lại và để ý âm cuối, trọng âm, chỗ ngập ngừng.`;
      return;
    }
    try {
      stopTTS();
      rec = await startRecording();
      startedAt = Date.now();
      recBtn.textContent = '⏹ Dừng';
      const show = () => {
        const s = (Date.now() - startedAt) / 1000;
        status.innerHTML = html`<span class="rec-dot"></span> Đang ghi ${fmtTime(s)}${limit ? ` / ${fmtTime(limit)}` : ''}`.toString();
        if (limit && s >= limit) recBtn.click();
      };
      show();
      tick = setInterval(show, 500);
    } catch (e) {
      status.textContent = 'Không mở được micro. Vào Cài đặt iPhone → Safari → Micro, chọn "Cho phép".';
    }
  };

  const sttBtn = $('[data-act="stt"]', box);
  if (sttBtn) sttBtn.onclick = () => {
    if (recog) { recog.stop(); return; }
    const before = ta.value.trim();
    recog = startRecognition((t) => { ta.value = (before ? before + ' ' : '') + t; upd(); }, (err) => {
      recog = null;
      sttBtn.textContent = '🎤 Nói thành chữ';
      if (err && err !== 'aborted' && err !== 'no-speech') status.textContent = 'Nhận giọng nói không hoạt động ở chế độ này. Hãy dùng nút 🎤 trên bàn phím iPhone thay thế.';
    });
    if (recog) { sttBtn.textContent = '⏹ Dừng nghe'; status.textContent = 'Đang nghe… nói tiếng Anh rõ ràng.'; }
    else status.textContent = 'Thiết bị không hỗ trợ. Hãy dùng nút 🎤 trên bàn phím.';
  };

  return {
    el: box,
    text: () => ta.value.trim(),
    destroy: () => { clearInterval(tick); rec?.stop(); recog?.stop(); if (audioURL) URL.revokeObjectURL(audioURL); },
  };
}

export function render(el, [partStr, id]) {
  const part = +partStr;
  const p = (part === 1 ? PART1 : PART2).find((x) => x.id === id);
  if (!p) { location.hash = '#/speaking'; return; }
  setTitle(part === 1 ? `Part 1 · ${p.topic}` : `Part 2 · ${p.title}`);
  setFocusMode(true);
  const blocks = [];
  const timers = [];
  let record = null; // saved speaking entry for this session
  const touched = () => { if (!record) ensureRecord({}); };
  const ensureRecord = (patch) => {
    if (!record) { record = addSpeaking({ part, promptId: id, ...patch }); markTask(`speaking${part}`); }
    else updateSpeaking(record.id, patch);
  };

  // Grade a set of Q/A pairs as one transcript.
  const qaGrader = (container, partNo, qs, bl) => mountAIGrader(container, {
    label: `Cho AI chấm Part ${partNo}`,
    run: () => {
      const answered = qs.map((q, i) => [q, bl[i].text()]).filter(([, a]) => a);
      if (!answered.length) throw new AIError('Hãy chép lời ít nhất 1 câu trả lời vào ô chữ trước.');
      return gradeSpeaking({ part: partNo, question: answered.map(([q]) => q).join('\n'), transcript: answered.map(([q, a]) => `Q: ${q}\nA: ${a}`).join('\n\n') });
    },
    onDone: (r) => ensureRecord({ ['ai' + partNo]: r, ['t' + partNo]: qs.map((q, i) => ({ q, a: bl[i].text() })) }),
  });

  if (part === 1) {
    el.innerHTML = html`
      <p class="muted">Giám khảo hỏi 4 câu. Trả lời mỗi câu 2–4 câu: <b>trả lời thẳng → lý do → ví dụ</b>. Không cần trả lời quá dài.</p>
      <div id="qs"></div>
      <div id="ai"></div>
      <div class="btn-row"><a class="btn" href="#/speaking">Chủ đề khác</a></div>`;
    const qsEl = $('#qs', el);
    p.qs.forEach((q, i) => { const b = answerBlock({ n: i + 1, question: q, limit: 45, onChange: touched }); blocks.push(b); qsEl.append(b.el); });
    qaGrader($('#ai', el), 1, p.qs, blocks);
  } else {
    let phaseState = 'card'; // card -> prep -> talk -> done
    el.innerHTML = html`
      <div class="card cue">
        <b>${p.cue}</b>
        <p style="margin:.4rem 0 0">You should say:</p>
        <ul>${p.points.map((x) => html`<li>${x}</li>`)}</ul>
      </div>
      <div class="card center" id="stage"></div>
      <details><summary>💡 Gợi ý cụm từ</summary><div><ul>${p.hints.map((h) => html`<li>${h}</li>`)}</ul></div></details>
      ${PART2_MODELS[id] ? html`<details><summary>📄 Bài nói mẫu band 7 (xem sau khi tự nói)</summary><div class="model-answer">${PART2_MODELS[id]}</div><button class="btn small ghost" id="say-model" style="margin-top:8px">🔊 Nghe bài mẫu</button></details>` : ''}
      <div id="p2"></div>
      <div id="ai2"></div>
      <h2>Part 3 · Thảo luận</h2>
      <p class="muted">Câu hỏi trừu tượng hơn. Trả lời 4–6 câu: <b>ý kiến → giải thích → ví dụ</b>, có thể thêm mặt trái.</p>
      <div id="p3"></div>
      <div id="ai3"></div>
      <div class="btn-row"><a class="btn" href="#/speaking">Đề khác</a></div>`;

    const p2block = answerBlock({ question: p.cue, limit: 120, onChange: touched });
    $('#p2', el).append(p2block.el);
    blocks.push(p2block);
    mountAIGrader($('#ai2', el), {
      label: 'Cho AI chấm Part 2',
      run: () => {
        if (!p2block.text()) throw new AIError('Hãy chép lời bài nói Part 2 vào ô chữ trước.');
        return gradeSpeaking({ part: 2, question: `${p.cue}\nYou should say: ${p.points.join('; ')}`, transcript: p2block.text() });
      },
      onDone: (r) => ensureRecord({ ai2: r, t2: p2block.text() }),
    });

    const p3blocks = p.p3.map((q, i) => answerBlock({ n: i + 1, question: q, limit: 75, onChange: touched }));
    p3blocks.forEach((b) => { $('#p3', el).append(b.el); blocks.push(b); });
    qaGrader($('#ai3', el), 3, p.p3, p3blocks);

    const sm = $('#say-model', el);
    if (sm) sm.onclick = () => speak(PART2_MODELS[id]);

    const stage = $('#stage', el);
    const countdown = (secs, label, next) => {
      const end = Date.now() + secs * 1000;
      const t = setInterval(() => {
        const left = Math.ceil((end - Date.now()) / 1000);
        const big = $('#big', stage);
        if (big) big.textContent = fmtTime(left);
        if (left <= 0) { clearInterval(t); next(); }
      }, 250);
      timers.push(t);
      stage.innerHTML = html`<small class="muted">${label}</small><div class="big-timer" id="big">${fmtTime(secs)}</div><button class="btn" id="skip">Bỏ qua →</button>`.toString();
      $('#skip', stage).onclick = () => { clearInterval(t); next(); };
    };
    const drawStage = () => {
      if (phaseState === 'card') {
        stage.innerHTML = html`<p>Bạn có <b>1 phút</b> chuẩn bị (ghi từ khóa ra giấy) và nói trong <b>2 phút</b>.</p><button class="btn primary block" id="go">Bắt đầu 1 phút chuẩn bị</button>`.toString();
        $('#go', stage).onclick = () => { phaseState = 'prep'; speak('You have one minute to prepare. You can make some notes if you wish.'); countdown(60, 'Chuẩn bị: ghi 5–8 từ khóa, không viết câu', () => { phaseState = 'talk'; drawStage(); }); };
      } else if (phaseState === 'talk') {
        speak('All right. Remember, you have one to two minutes for this. Please start speaking now.');
        stage.innerHTML = html`<p><b>Bắt đầu nói!</b> Bấm <b>⏺ Ghi âm</b> ở ô bên dưới. Ghi âm tự dừng sau 2 phút.</p><button class="btn block" id="fin">Xong phần nói</button>`.toString();
        $('#fin', stage).onclick = () => { phaseState = 'done'; drawStage(); };
        p2block.el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        stage.innerHTML = html`<p>✓ Xong Part 2. Nghe lại bản ghi, chép lời vào ô chữ để AI chấm, rồi chuyển sang Part 3.</p>`.toString();
      }
    };
    drawStage();
  }

  return () => { blocks.forEach((b) => b.destroy()); timers.forEach(clearInterval); stopTTS(); };
}
