import { html, $, toast } from '../util.js';
import { setTitle } from '../app.js';
import { get, settings, setSetting } from '../store.js';
import { SETS, WORDS } from '../../data/vocab.js';
import { speak } from '../tts.js';

export function render(el, [setId]) {
  const set = SETS.find((s) => s.id === setId);
  if (!set) { location.hash = '#/vocab'; return; }
  setTitle(set.name);
  const words = WORDS.filter((w) => w.set === setId);
  const cards = get().cards;

  const status = (w) => {
    const c = cards[w.id];
    if (!c) return html`<span class="tag">mới</span>`;
    if (c.interval >= 21) return html`<span class="tag good">đã thuộc</span>`;
    return html`<span class="tag warn">đang học</span>`;
  };

  const draw = () => {
    const focused = settings().focusSet === setId;
    el.innerHTML = html`
      <p class="muted">${set.desc}. Bấm vào từ để nghe phát âm.</p>
      <button class="btn ${focused ? '' : 'primary'} block" id="focus">${focused ? '✓ Đang ưu tiên bộ này · Bỏ ưu tiên' : 'Ưu tiên học bộ này trước'}</button>
      <div class="list">
        ${words.map((w) => html`
          <button class="row" data-id="${w.id}">
            <span class="grow"><span class="title">${w.w} <span class="pos">(${w.p})</span></span>
            <span class="sub">${w.vi}</span>
            <span class="sub" style="font-style:italic">${w.ex}</span></span>
            ${status(w)}
          </button>`)}
      </div>`;
    $('#focus', el).onclick = () => {
      setSetting('focusSet', focused ? '' : setId);
      toast(focused ? 'Đã bỏ ưu tiên' : `Từ mới sẽ lấy từ bộ "${set.name}" trước`);
      draw();
    };
    el.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => {
      const w = words.find((x) => x.id === b.dataset.id);
      speak(`${w.w}. ${w.ex}`);
    }));
  };
  draw();
}
