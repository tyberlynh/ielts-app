import { html, $, toast, todayStr } from '../util.js';
import { setTitle } from '../app.js';
import { settings, setSetting, exportJSON, importJSON, resetAll } from '../store.js';
import { goodVoices, speak, defaultVoice, voiceQuality, QUALITY_LABEL } from '../tts.js';
import { testKey, AIError } from '../ai.js';

const MODELS = [
  ['claude-opus-5-5', 'Claude Opus 5.5 · chấm kỹ nhất (khuyên dùng)'],
  ['claude-sonnet-5-5', 'Claude Sonnet 5.5 · rẻ hơn ~2 lần'],
  ['claude-haiku-5-5', 'Claude Haiku 5.5 · rẻ nhất, nhận xét đơn giản hơn'],
];

export function render(el) {
  setTitle('Cài đặt');
  const s = settings();

  const draw = () => {
    const voices = goodVoices();
    const best = voices.length ? voiceQuality(voices[0]) : 0;
    const dv = defaultVoice();
    el.innerHTML = html`
      <h2>🤖 AI chấm Writing & Speaking</h2>
      <div class="card">
        <label class="field"><span>Anthropic API key</span>
          <input type="password" id="key" value="${s.apiKey}" placeholder="sk-ant-..." autocomplete="off" autocapitalize="off" spellcheck="false">
        </label>
        <div class="btn-row"><button class="btn" id="show">Hiện</button><button class="btn" id="test">Kiểm tra key</button><button class="btn primary" id="savekey">Lưu</button></div>
        <label class="field"><span>Model</span>
          <select id="model">${MODELS.map(([v, n]) => html`<option value="${v}" ${s.model === v ? 'selected' : ''}>${n}</option>`)}</select>
        </label>
        <details><summary>Cách lấy API key (5 phút)</summary><div class="prose"><ol>
          <li>Vào <b>console.anthropic.com</b> bằng Safari, đăng ký tài khoản (khác với tài khoản claude.ai).</li>
          <li>Vào <b>Billing</b>, nạp tối thiểu $5 (thẻ Visa/Mastercard). $5 đủ chấm khoảng 50–100 bài.</li>
          <li>Vào <b>API Keys → Create Key</b>, copy key và dán vào ô trên.</li>
          <li>Nên đặt <b>giới hạn chi tiêu</b> (Limits) để không tốn quá mức bạn muốn.</li></ol>
          <p class="muted">Key chỉ lưu trên điện thoại này và chỉ được gửi tới máy chủ của Anthropic khi bạn bấm chấm bài. Đừng chia sẻ key cho ai.</p></div></details>
      </div>

      <h2>📅 Lộ trình</h2>
      <div class="card">
        <label class="field"><span>Ngày bắt đầu lộ trình 12 tuần</span><input type="date" id="start" value="${s.startDate}" max="${todayStr()}"></label>
        <label class="field"><span>Số từ mới mỗi ngày: <b id="npd-v">${s.newPerDay}</b></span><input type="range" id="npd" min="5" max="40" step="5" value="${s.newPerDay}" style="width:100%"></label>
        <label class="field"><span>Band mục tiêu</span>
          <select id="target">${[5.5, 6, 6.5, 7, 7.5].map((b) => html`<option ${s.targetBand === b ? 'selected' : ''}>${b}</option>`)}</select></label>
      </div>

      <h2>🔊 Giọng đọc</h2>
      <div class="card">
        <label class="field"><span>Giọng tiếng Anh (${voices.length} giọng dùng được)</span>
          <select id="voice"><option value="">Tự động (giọng hay nhất trong máy)</option>${voices.map((v) => html`<option value="${v.voiceURI}" ${s.voiceURI === v.voiceURI ? 'selected' : ''}>${voiceQuality(v) >= 2 ? '⭐ ' : ''}${v.name} · ${v.lang.replace('_', '-')} · ${QUALITY_LABEL[voiceQuality(v)]}</option>`)}</select></label>
        <button class="btn block" id="tryvoice">▶︎ Nghe thử${dv ? ` (${dv.name})` : ''}</button>
        ${best < 2 ? html`<div class="card" style="background:var(--warn-soft);border-color:transparent;margin-top:12px"><b>Máy bạn chưa có giọng chất lượng cao</b>, nên giọng đọc nghe hơi máy.</div>` : ''}
        <details ${best < 2 ? 'open' : ''}><summary>Tải giọng đọc tự nhiên hơn (miễn phí, ~5 phút)</summary><div class="prose"><ol>
          <li>Mở <b>Cài đặt</b> iPhone → <b>Trợ năng</b> → <b>Nội dung được đọc</b> → <b>Giọng nói</b> → <b>Tiếng Anh</b>.</li>
          <li>Chọn giọng rồi bấm tải bản <b>Cao cấp</b> (Premium) hoặc <b>Nâng cao</b> (Enhanced). Gợi ý: giọng Anh (Vương quốc Anh) như <b>Serena</b>, <b>Jamie</b>, <b>Daniel</b>, <b>Kate</b>; giọng Úc như <b>Lee</b>, <b>Karen</b>. Mỗi giọng khoảng 100–400 MB, nên tải khi có Wi‑Fi.</li>
          <li>Tải 2 giọng (1 nam, 1 nữ) để bài nghe hội thoại có 2 người khác nhau.</li>
          <li>Tắt hẳn app này (vuốt lên khỏi màn hình đa nhiệm) rồi mở lại. App tự chọn giọng tốt nhất, có dấu ⭐ trong danh sách.</li></ol>
          <p class="muted">Tên giọng có thể khác nhau tùy phiên bản iOS. Nếu giọng mới tải không hiện trong danh sách, khởi động lại iPhone rồi thử lại.</p></div></details>
      </div>

      <h2>📲 Cài app & nhắc học</h2>
      <div class="card prose">
        <p><b>Cài ra màn hình chính:</b> mở trang này bằng Safari → nút Chia sẻ (ô vuông có mũi tên) → <b>Thêm vào MH chính</b>. App sẽ chạy toàn màn hình và dùng được cả khi offline (trừ phần AI chấm).</p>
        <p><b>Nhắc học mỗi ngày (không cần server):</b> mở app <b>Phím tắt</b> (Shortcuts) → Tự động hóa → Tạo mới → <b>Thời gian trong ngày</b> (ví dụ 20:00, hằng ngày) → chọn <b>Chạy ngay</b> → thêm tác vụ <b>Mở URL</b> và dán địa chỉ app. Đến giờ, iPhone sẽ tự mở app.</p>
        <p class="muted"><b>Từ vựng trên màn hình khóa</b> sẽ có ở bản sau (widget iPhone hoặc hình nền khóa tự đổi bằng Phím tắt).</p>
      </div>

      <h2>💾 Dữ liệu</h2>
      <div class="card">
        <p class="muted">Tiến độ chỉ lưu trên máy này. Thỉnh thoảng nên sao lưu, nhất là trước khi đổi điện thoại hoặc xoá Safari.</p>
        <div class="btn-row"><button class="btn" id="export">Sao lưu</button><label class="btn" for="importf">Khôi phục</label></div>
        <input type="file" id="importf" accept="application/json,.json" hidden>
        <button class="btn ghost block" id="reset" style="color:var(--bad)">Xoá toàn bộ tiến độ</button>
      </div>
      <p class="center muted" style="font-size:.8rem">IELTS 6.5 · nội dung luyện tập được biên soạn riêng, không phải đề thi chính thức.</p>`;

    const key = $('#key', el);
    $('#show', el).onclick = () => { key.type = key.type === 'password' ? 'text' : 'password'; };
    $('#savekey', el).onclick = () => { setSetting('apiKey', key.value.trim()); toast('Đã lưu API key'); };
    $('#test', el).onclick = async (e) => {
      setSetting('apiKey', key.value.trim());
      if (!key.value.trim()) { toast('Chưa nhập key'); return; }
      e.target.textContent = 'Đang kiểm tra…';
      try { await testKey(); toast('✓ Key hoạt động!'); }
      catch (err) { toast(err instanceof AIError ? err.message : 'Lỗi: ' + err.message, 3500); }
      e.target.textContent = 'Kiểm tra key';
    };
    $('#model', el).onchange = (e) => setSetting('model', e.target.value);
    $('#start', el).onchange = (e) => { if (e.target.value) { setSetting('startDate', e.target.value); toast('Đã cập nhật lộ trình'); } };
    $('#npd', el).oninput = (e) => { $('#npd-v', el).textContent = e.target.value; setSetting('newPerDay', +e.target.value); };
    $('#target', el).onchange = (e) => setSetting('targetBand', +e.target.value);
    $('#voice', el).onchange = (e) => { setSetting('voiceURI', e.target.value); draw(); };
    $('#tryvoice', el).onclick = () => speak('Welcome to your IELTS practice. You will hear a conversation between two students.');

    $('#export', el).onclick = async () => {
      const blob = new Blob([exportJSON()], { type: 'application/json' });
      const name = `ielts65-backup-${todayStr()}.json`;
      const file = new File([blob], name, { type: 'application/json' });
      if (navigator.canShare?.({ files: [file] })) {
        try { await navigator.share({ files: [file], title: 'Sao lưu IELTS 6.5' }); return; } catch { /* cancelled */ return; }
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = name; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    $('#importf', el).onchange = async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      try { importJSON(await f.text()); toast('Đã khôi phục dữ liệu'); location.hash = '#/'; }
      catch (err) { toast('Không khôi phục được: ' + err.message, 3500); }
    };
    $('#reset', el).onclick = () => {
      if (confirm('Xoá toàn bộ tiến độ học (giữ lại API key)? Không thể hoàn tác.')) { resetAll(); toast('Đã xoá'); location.hash = '#/'; }
    };
  };

  draw();
  // iOS loads voices asynchronously; redraw only while this page is still open.
  let alive = true;
  const t = goodVoices().length ? null : setTimeout(() => alive && draw(), 800);
  return () => { alive = false; clearTimeout(t); };
}
