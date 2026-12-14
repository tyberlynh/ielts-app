// Hash router + app shell.
import { $, toast } from './util.js';

// Each route: [regex, loader, tab]. Views export render(el, params) -> optional cleanup fn.
const routes = [
  [/^\/$/, () => import('./views/today.js'), 'today'],
  [/^\/vocab$/, () => import('./views/vocab.js'), 'vocab'],
  [/^\/vocab\/study$/, () => import('./views/vocab-study.js'), 'vocab'],
  [/^\/vocab\/list\/(.+)$/, () => import('./views/vocab-list.js'), 'vocab'],
  [/^\/practice$/, () => import('./views/practice.js'), 'practice'],
  [/^\/reading$/, () => import('./views/reading.js'), 'practice'],
  [/^\/reading\/(.+)$/, () => import('./views/reading-test.js'), 'practice'],
  [/^\/listening$/, () => import('./views/listening.js'), 'practice'],
  [/^\/listening\/(.+)$/, () => import('./views/listening-test.js'), 'practice'],
  [/^\/writing$/, () => import('./views/writing.js'), 'practice'],
  [/^\/writing\/(\d)\/(.+)$/, () => import('./views/writing-task.js'), 'practice'],
  [/^\/writing-result\/(.+)$/, () => import('./views/writing-result.js'), 'practice'],
  [/^\/speaking$/, () => import('./views/speaking.js'), 'practice'],
  [/^\/speaking\/(\d)\/(.+)$/, () => import('./views/speaking-task.js'), 'practice'],
  [/^\/guide$/, () => import('./views/guide.js'), 'guide'],
  [/^\/guide\/(.+)$/, () => import('./views/guide-article.js'), 'guide'],
  [/^\/progress$/, () => import('./views/progress.js'), 'progress'],
  [/^\/settings$/, () => import('./views/settings.js'), 'settings'],
];

const view = $('#view');
const title = $('#page-title');
const backBtn = $('#back-btn');
let cleanup = null;
let navToken = 0;

export function setTitle(t) { title.textContent = t; document.title = `${t} · IELTS 6.5`; }
export function setFocusMode(on) { document.body.classList.toggle('focus-mode', !!on); }

backBtn.addEventListener('click', () => {
  if (history.length > 1) history.back(); else location.hash = '#/';
});

async function navigate() {
  const my = ++navToken;
  const path = location.hash.replace(/^#/, '') || '/';
  const match = routes.find(([re]) => re.test(path));
  if (!match) { location.hash = '#/'; return; }
  const [re, loader, tab] = match;
  const params = path.match(re).slice(1).map(decodeURIComponent);

  if (typeof cleanup === 'function') { try { cleanup(); } catch (e) { console.error(e); } }
  cleanup = null;
  window.speechSynthesis?.cancel();
  setFocusMode(false);

  document.querySelectorAll('.tabbar a').forEach((a) => a.classList.toggle('active', a.dataset.tab === tab));
  const isRoot = ['/', '/vocab', '/practice', '/guide', '/progress'].includes(path);
  backBtn.hidden = isRoot;
  $('#settings-btn').hidden = !isRoot;

  try {
    const mod = await loader();
    if (my !== navToken) return;
    view.innerHTML = '';
    window.scrollTo(0, 0);
    cleanup = await mod.render(view, params);
  } catch (e) {
    console.error(e);
    view.innerHTML = `<div class="empty"><p>Có lỗi khi mở trang này.</p><p class="muted">${String(e.message || e).replace(/</g, '&lt;')}</p><a class="btn" href="#/">Về trang chủ</a></div>`;
  }
}

window.addEventListener('hashchange', navigate);
navigate();

// Offline support. A new service worker takes over on the next launch.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => {
        if (w.state === 'installed' && navigator.serviceWorker.controller) toast('Đã có bản cập nhật. Đóng app rồi mở lại để dùng bản mới.', 4000);
      });
    });
  }).catch(() => {});
}
