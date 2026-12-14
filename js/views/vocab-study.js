import { html, $, todayStr } from '../util.js';
import { setTitle, setFocusMode } from '../app.js';
import { dueIds, review, previewInterval, card, settings, day, GRADES, get } from '../store.js';
import { BY_ID, NEW_SEQUENCE } from '../../data/vocab.js';
import { speak } from '../tts.js';

const ivLabel = (d) => (d === 0 ? '<1 ngày' : d < 30 ? `${d} ngày` : d < 365 ? `${Math.round(d / 30)} th` : `${(d / 365).toFixed(1)} năm`);

function newCards(n) {
  if (n <= 0) return [];
  const cards = get().cards;
  const focus = settings().focusSet;
  const pool = focus ? [...NEW_SEQUENCE.filter((w) => w.set === focus), ...NEW_SEQUENCE.filter((w) => w.set !== focus)] : NEW_SEQUENCE;
  return pool.filter((w) => !cards[w.id]).slice(0, n).map((w) => w.id);
}

export function render(el) {
  setTitle('Học từ vựng');
  setFocusMode(true);
  const today = todayStr();
  let extra = 0;

  const build = () => {
    const due = dueIds(today).filter((id) => BY_ID[id]);
    const newLeft = Math.max(0, settings().newPerDay - day(today).newCount) + extra;
    const fresh = newCards(newLeft);
    // Mix: a new word after every 3 reviews so sessions feel varied.
    const q = [];
    let i = 0, j = 0;
    while (i < due.length || j < fresh.length) {
      for (let k = 0; k < 3 && i < due.length; k++) q.push(due[i++]);
      if (j < fresh.length) q.push(fresh[j++]);
    }
    return q;
  };

  let queue = build();
  let total = queue.length;
  let doneCount = 0;
  let flipped = false;

  const onKey = (e) => {
    if (e.key === ' ') { e.preventDefault(); flip(); }
    if (flipped && ['1', '2', '3', '4'].includes(e.key)) grade(['again', 'hard', 'good', 'easy'][+e.key - 1]);
  };
  document.addEventListener('keydown', onKey);

  function flip() {
    if (!queue.length) return;
    flipped = !flipped;
    $('.flash', el)?.classList.toggle('flipped', flipped);
    $('#grades', el).hidden = !flipped;
    $('#flip-hint', el).hidden = flipped;
  }

  function grade(g) {
    const id = queue.shift();
    const c = review(id, GRADES[g]);
    if (c.interval === 0) queue.splice(Math.min(3, queue.length), 0, id); // again: see it again soon
    else doneCount++;
    flipped = false;
    draw();
  }

  function draw() {
    if (!queue.length) {
      el.innerHTML = html`
        <div class="empty" style="padding-top:40px">
          <div style="font-size:3rem">🎉</div>
          <h2>Xong phần từ vựng hôm nay!</h2>
          <p>Bạn đã ôn ${doneCount} thẻ. Quay lại vào ngày mai để ôn những từ đến hạn.</p>
          <div class="btn-row"><a class="btn primary" href="#/">Về Hôm nay</a></div>
          <button class="btn ghost" id="more">+ Học thêm 10 từ mới</button>
        </div>`;
      $('#more', el).onclick = () => { extra += 10; queue = build(); total = doneCount + queue.length; draw(); };
      return;
    }
    const id = queue[0];
    const w = BY_ID[id];
    const isNew = !card(id);
    const ivs = ['again', 'hard', 'good', 'easy'].map((g) => ivLabel(previewInterval(id, GRADES[g])));
    el.innerHTML = html`
      <div style="display:flex;align-items:center;gap:10px">
        <div class="progress" style="flex:1"><i style="width:${(doneCount / Math.max(total, 1)) * 100}%"></i></div>
        <small>${queue.length} còn lại</small>
      </div>
      <div class="flash" id="card">
        <div class="flash-inner">
          <div class="face front">
            ${isNew ? html`<span class="tag warn" style="margin-bottom:12px">TỪ MỚI</span>` : ''}
            <div class="word">${w.w}</div>
            <div class="pos">${w.p}</div>
            <button class="btn small ghost" style="margin-top:16px" data-say="${w.w}">🔊 Nghe</button>
          </div>
          <div class="face back">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
              <div><b style="font-size:1.3rem">${w.w}</b> <span class="pos">${w.p}</span></div>
              <button class="btn small ghost" data-say="${w.w}">🔊</button>
            </div>
            <div class="meaning">${w.vi}</div>
            <div class="example">${w.ex}</div>
            <button class="btn small ghost" data-say="${w.ex}" style="align-self:flex-start">🔊 Nghe câu ví dụ</button>
          </div>
        </div>
      </div>
      <p class="center muted" id="flip-hint">Chạm vào thẻ để xem nghĩa. Cố nhớ nghĩa trước khi lật.</p>
      <div id="grades" hidden>
        <div class="grade-row">
          <button class="btn again" data-g="again">Quên<small>${ivs[0]}</small></button>
          <button class="btn hard" data-g="hard">Khó<small>${ivs[1]}</small></button>
          <button class="btn good" data-g="good">Nhớ<small>${ivs[2]}</small></button>
          <button class="btn easy" data-g="easy">Dễ<small>${ivs[3]}</small></button>
        </div>
        <p class="center muted" style="font-size:.8rem">Con số dưới mỗi nút là thời gian đến lần ôn tiếp theo.</p>
      </div>`;
    $('#card', el).onclick = (e) => {
      const say = e.target.closest('[data-say]');
      if (say) { e.stopPropagation(); speak(say.dataset.say); return; }
      flip();
    };
    el.querySelectorAll('[data-g]').forEach((b) => (b.onclick = () => grade(b.dataset.g)));
    if (isNew) speak(w.w);
  }

  draw();
  return () => document.removeEventListener('keydown', onKey);
}
