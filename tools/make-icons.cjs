// Renders the app icons to PNG with the preinstalled Playwright Chromium.
// Usage: node tools/make-icons.cjs [design]   (design: book | bubble | score; default book)
// node tools/make-icons.cjs --preview <out.png> renders all designs side by side.
const { chromium } = require('playwright');
const path = require('path');

const BG = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#07a39e"/><stop offset=".55" stop-color="#0abab5"/><stop offset="1" stop-color="#81d8d0"/></linearGradient></defs>
  <rect width="512" height="512" fill="url(#g)"/>`;
const FONT = 'font-family="Helvetica, Arial, sans-serif"';

const DESIGNS = {
  // Open book with a "6.5" tag.
  book: `
    <path d="M256 170 C210 140 150 132 96 140 V352 C150 344 210 352 256 382 Z" fill="#ffffff"/>
    <path d="M256 170 C302 140 362 132 416 140 V352 C362 344 302 352 256 382 Z" fill="#e6f8f6"/>
    <path d="M256 170 V382" stroke="#0abab5" stroke-width="6"/>
    <g stroke="#9fe3dd" stroke-width="10" stroke-linecap="round">
      <path d="M130 200 C165 196 200 200 226 212"/><path d="M130 240 C165 236 200 240 226 252"/><path d="M130 280 C165 276 200 280 226 292"/>
      <path d="M286 212 C312 200 347 196 382 200"/><path d="M286 252 C312 240 347 236 382 240"/></g>
    <rect x="300" y="270" width="132" height="76" rx="38" fill="#05302e"/>
    <text x="366" y="323" text-anchor="middle" ${FONT} font-weight="800" font-size="50" fill="#ffffff">6.5</text>`,
  // Speech bubble with "Aa".
  bubble: `
    <path d="M120 130 H392 A40 40 0 0 1 432 170 V318 A40 40 0 0 1 392 358 H250 L170 420 L184 358 H120 A40 40 0 0 1 80 318 V170 A40 40 0 0 1 120 130 Z" fill="#ffffff"/>
    <text x="256" y="292" text-anchor="middle" ${FONT} font-weight="800" font-size="150" fill="#0abab5">Aa</text>
    <circle cx="412" cy="130" r="52" fill="#05302e"/>
    <text x="412" y="147" text-anchor="middle" ${FONT} font-weight="800" font-size="44" fill="#ffffff">6.5</text>`,
  // Text mark.
  score: `
    <text x="256" y="186" text-anchor="middle" ${FONT} font-weight="700" font-size="74" fill="#e6f8f6" letter-spacing="10">IELTS</text>
    <text x="256" y="366" text-anchor="middle" ${FONT} font-weight="800" font-size="210" fill="#ffffff">6.5</text>
    <rect x="136" y="406" width="240" height="14" rx="7" fill="#05302e"/>`,
};

const svg = (design, size, pad) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">${BG}
  <g transform="translate(256 256) scale(${1 - pad}) translate(-256 -256)">${DESIGNS[design]}</g></svg>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  if (process.argv[2] === '--preview') {
    const names = Object.keys(DESIGNS);
    await p.setViewportSize({ width: 220 * names.length, height: 250 });
    await p.setContent(`<body style="margin:0;display:flex;font:600 16px sans-serif;background:#eef2f7">${names.map((n, i) => `<div style="width:220px;text-align:center;padding-top:10px">
      <div style="width:180px;height:180px;margin:auto;border-radius:40px;overflow:hidden">${svg(n, 180, 0)}</div><div style="margin-top:12px">${i + 1}. ${n}</div></div>`).join('')}</body>`);
    await p.screenshot({ path: process.argv[3] });
  } else {
    const design = process.argv[2] || 'book';
    const out = path.join(__dirname, '..', 'icons');
    for (const [name, size, pad] of [['icon-180', 180, 0], ['icon-192', 192, 0], ['icon-512', 512, 0], ['icon-maskable-512', 512, 0.16]]) {
      await p.setViewportSize({ width: size, height: size });
      await p.setContent(`<body style="margin:0">${svg(design, size, pad)}</body>`);
      await p.screenshot({ path: path.join(out, `${name}.png`) });
    }
  }
  await b.close();
})();
