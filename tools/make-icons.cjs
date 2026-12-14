// Renders the app icons to PNG with the preinstalled Playwright Chromium.
const { chromium } = require('playwright');
const path = require('path');
const svg = (pad) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="#0f766e"/>
  <g transform="translate(256 ${256 + 0}) scale(${1 - pad})">
    <text x="0" y="-70" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="74" fill="#ccfbf1" letter-spacing="10">IELTS</text>
    <text x="0" y="110" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="800" font-size="210" fill="#ffffff">6.5</text>
    <rect x="-120" y="150" width="240" height="14" rx="7" fill="#fbbf24"/>
  </g></svg>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const out = path.join(__dirname, '..', 'icons');
  for (const [name, size, pad] of [['icon-180', 180, 0], ['icon-192', 192, 0], ['icon-512', 512, 0], ['icon-maskable-512', 512, 0.18]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0">${svg(pad).replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    await p.screenshot({ path: path.join(out, `${name}.png`), omitBackground: false });
  }
  await b.close();
})();
