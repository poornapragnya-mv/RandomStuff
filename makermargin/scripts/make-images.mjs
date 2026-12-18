// Renders favicon + social images from HTML using the pre-installed Playwright Chromium.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const st = path.resolve(here, '../static');
const fontDir = path.join(st, 'assets/fonts');
const font = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(fontDir, f)).toString('base64')}`;

const mark = (paper = '#FBF7F0', accent = '#B4532A') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
  <path d="M6 8.5A2.5 2.5 0 0 1 8.5 6h12.1c.66 0 1.3.26 1.77.73l11.9 11.9a2.5 2.5 0 0 1 0 3.54l-12.1 12.1a2.5 2.5 0 0 1-3.54 0L6.73 22.37A2.5 2.5 0 0 1 6 20.6z" fill="${accent}"/>
  <path d="M9.5 10.2a.7.7 0 0 1 .7-.7h9.9l11.1 11.1-10.6 10.6L9.5 20.1z" fill="none" stroke="${paper}" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linejoin="round"/>
  <circle cx="14.5" cy="14.5" r="2.4" fill="${paper}"/>
</svg>`;

fs.writeFileSync(path.join(st, 'favicon.svg'), mark());

const browser = await chromium.launch();
const page = await browser.newPage();

async function shot(html, w, h, out) {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, omitBackground: false });
}

const iconHtml = (size, pad) => `<html><body style="margin:0;background:#FBF7F0;display:grid;place-items:center;width:${size}px;height:${size}px">
<div style="width:${size - pad * 2}px;height:${size - pad * 2}px">${mark()}</div></body></html>`;
await shot(iconHtml(32, 0), 32, 32, path.join(st, 'favicon-32.png'));
await shot(iconHtml(180, 18), 180, 180, path.join(st, 'apple-touch-icon.png'));
await shot(iconHtml(192, 20), 192, 192, path.join(st, 'icon-192.png'));
await shot(iconHtml(512, 56), 512, 512, path.join(st, 'icon-512.png'));

const og = `<html><head><style>
@font-face{font-family:F;src:url(${font('fraunces-latin-wght-normal.woff2')});font-weight:100 900}
@font-face{font-family:I;src:url(${font('inter-latin-wght-normal.woff2')});font-weight:100 900}
body{margin:0;width:1200px;height:630px;background:#FBF7F0;font-family:I;color:#1E1A16;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:radial-gradient(700px 360px at 100% 0,#F6E3D6,transparent 70%),radial-gradient(600px 300px at 0 100%,#E4ECE2,transparent 70%)}
.in{position:absolute;inset:0;padding:70px 80px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:16px;font-family:F;font-weight:650;font-size:44px;letter-spacing:-1px}
.brand svg{width:64px;height:64px}.brand span{color:#B4532A}
h1{font-family:F;font-weight:650;font-size:68px;line-height:1.05;letter-spacing:-2px;margin:56px 0 0;max-width:620px}
h1 em{color:#B4532A}
p{font-size:28px;color:#463F37;margin:26px 0 0;max-width:700px}
.r{position:absolute;right:80px;top:170px;width:300px;background:#fff;border-radius:18px;box-shadow:0 20px 50px -25px rgba(60,40,20,.5);padding:26px;border:1px solid #E4DACB}
.r:before{content:'';position:absolute;left:0;right:0;top:0;height:8px;border-radius:18px 18px 0 0;background:repeating-linear-gradient(90deg,#B4532A 0 16px,transparent 16px 26px)}
.k{font-size:15px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#6A6157;margin-top:14px}
.v{font-size:40px;font-weight:700;font-variant-numeric:tabular-nums}
.v.a{color:#B4532A}.line{border-top:2px dashed #D5C8B4;margin:16px 0 4px}
</style></head><body><div class="bg"></div><div class="in">
<div class="brand">${mark()}<div>Maker<span>Margin</span></div></div>
<h1>Price your handmade work like a <em>business</em>.</h1>
<p>Free pricing, Etsy fee &amp; craft cost calculators</p></div>
<div class="r"><div class="k">Total cost</div><div class="v">$12.40</div><div class="k">Wholesale</div><div class="v">$24.80</div><div class="line"></div><div class="k">Retail</div><div class="v a">$49.99</div></div>
</body></html>`;
await shot(og, 1200, 630, path.join(st, 'assets/img/og.png'));
await browser.close();
console.log('images written');
