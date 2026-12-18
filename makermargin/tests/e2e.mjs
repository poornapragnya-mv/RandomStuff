// End-to-end QA: serves ../docs under the production base path and checks every page.
// Usage: node tests/e2e.mjs [--shots DIR] [--axe PATH_TO_axe.min.js] [--base URL]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import config from '../config.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const docs = path.resolve(here, '../../docs');
const args = Object.fromEntries(process.argv.slice(2).reduce((a, v, i, arr) => (v.startsWith('--') ? [...a, [v.slice(2), arr[i + 1]]] : a), []));
const BASEPATH = new URL(config.siteUrl).pathname; // /RandomStuff/

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json', '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
let server;
let origin = args.base;
if (!origin) {
  server = http.createServer((req, res) => {
    const u = new URL(req.url, 'http://x');
    let p = decodeURIComponent(u.pathname);
    if (!p.startsWith(BASEPATH)) { res.writeHead(404); return res.end(); }
    p = path.join(docs, p.slice(BASEPATH.length));
    if (!p.startsWith(docs)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
    if (!fs.existsSync(p)) { res.writeHead(404, { 'content-type': types['.html'] }); return res.end(fs.readFileSync(path.join(docs, '404.html'))); }
    res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' });
    res.end(fs.readFileSync(p));
  });
  await new Promise((r) => server.listen(0, r));
  origin = `http://127.0.0.1:${server.address().port}`;
}
const site = origin + BASEPATH;

const failures = [];
const fail = (msg) => { failures.push(msg); console.log('  FAIL', msg); };
const ok = (msg) => console.log('  ok  ', msg);

const sitemap = fs.readFileSync(path.join(docs, 'sitemap.xml'), 'utf8');
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(config.siteUrl, ''));
pages.push('my-products/');

const browser = await chromium.launch();
const axeSrc = args.axe ? fs.readFileSync(args.axe, 'utf8') : null;

/* ---------- 1. every page: status, errors, SEO, overflow, a11y ---------- */
console.log(`\nPages (${pages.length})`);
const links = new Set();
for (const vp of [{ name: 'desktop', width: 1280, height: 900 }, { name: 'mobile', width: 375, height: 800 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', (r) => errors.push(`request failed ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  for (const p of pages) {
    errors.length = 0;
    const resp = await page.goto(site + p, { waitUntil: 'networkidle' });
    if (resp.status() !== 200) fail(`${vp.name} ${p} status ${resp.status()}`);
    const info = await page.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.content || '',
      canonical: document.querySelector('link[rel=canonical]')?.href || '',
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      dashes: [...document.querySelectorAll('[data-out]')].filter((e) => e.offsetParent && e.textContent.trim() === '-').length,
      hrefs: [...document.querySelectorAll('a[href], link[href], script[src], img[src]')].map((e) => e.href || e.src),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { JSON.parse(s.textContent); return true; } catch { return false; } }),
    }));
    if (errors.length) fail(`${vp.name} ${p} console/network errors: ${errors.join(' | ')}`);
    if (info.h1 !== 1) fail(`${p} has ${info.h1} h1`);
    if (vp.name === 'desktop') {
      if (info.title.length < 20 || info.title.length > 75) fail(`${p} title length ${info.title.length}: ${info.title}`);
      if (info.desc.length < 70 || info.desc.length > 170) fail(`${p} description length ${info.desc.length}`);
      if (!info.canonical.startsWith(config.siteUrl)) fail(`${p} canonical ${info.canonical}`);
      if (info.ld.includes(false)) fail(`${p} invalid JSON-LD`);
      info.hrefs.forEach((h) => links.add(h));
    }
    if (info.overflow > 1) fail(`${vp.name} ${p} horizontal overflow ${info.overflow}px`);
    if (info.dashes) fail(`${vp.name} ${p} has ${info.dashes} unrendered outputs`);
    if (axeSrc && vp.name === 'desktop') {
      await page.addScriptTag({ content: axeSrc });
      const v = await page.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice'] })).violations.map((x) => `${x.id} (${x.nodes.length}): ${x.nodes[0].target}`));
      if (v.length) fail(`${p} axe: ${v.join('; ')}`);
    }
    if (args.shots && ['', 'tools/handmade-pricing-calculator/', 'tools/etsy-fee-calculator/', 'tools/candle-cost-calculator/', 'guides/how-to-price-handmade-items/', 'workbook/'].includes(p)) {
      fs.mkdirSync(args.shots, { recursive: true });
      await page.screenshot({ path: path.join(args.shots, `${vp.name}-${p.replace(/\//g, '_') || 'home'}.png`), fullPage: vp.name === 'mobile' ? false : true });
    }
  }
  await ctx.close();
}
ok(`crawled ${pages.length} pages × 2 viewports`);

/* ---------- 2. every internal link resolves ---------- */
console.log(`\nLinks (${links.size} unique)`);
for (const l of links) {
  if (!l.startsWith(origin)) continue;
  const u = l.split('#')[0];
  const r = await fetch(u);
  if (r.status !== 200) fail(`broken link ${u} -> ${r.status}`);
}
const external = [...links].filter((l) => !l.startsWith(origin));
ok(`internal links checked; ${external.length} external links: ${[...new Set(external.map((e) => new URL(e).host))].join(', ')}`);
const r404 = await fetch(site + 'does-not-exist/');
if (r404.status !== 404 || !(await r404.text()).includes('gone missing')) fail('404 page not served');

/* ---------- 3. calculator behaviour ---------- */
console.log('\nInteractions');
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
const page = await ctx.newPage();
page.on('pageerror', (e) => fail(`pageerror ${e.message}`));
const txt = (sel) => page.locator(sel).first().textContent();
const expect = async (label, sel, want) => { const got = (await txt(sel)).trim(); got === want ? ok(`${label} = ${got}`) : fail(`${label}: got "${got}", want "${want}"`); };

// Home quick check: 6 materials, 1h, $20 -> cost (6+20)*1.1+1 = 29.60, wholesale 59.20, retail 118.40
await page.goto(site);
await expect('home quick retail', '.quick [data-out=retail]', '$118.40');
await page.fill('.quick input[name=materials]', '10');
await expect('home quick retail after edit', '.quick [data-out=retail]', '$136.00');
await page.click('[data-carry]');
await page.waitForURL(/handmade-pricing-calculator/);
const firstCost = await page.locator('.row [data-k=cost]').first().inputValue();
firstCost === '10' ? ok('quick check carries materials into pricing tool') : fail(`carry materials got ${firstCost}`);

// Pricing calculator: reset to defaults then check the math.
await page.click('[data-reset]');
// defaults: materials 4.5 + 0.35*4 + 0.12 = 6.02; labor .75*20=15; overhead 10% = 2.102; packaging 1 => cost 24.122
await expect('pricing total cost', '[data-out=cost]', '$24.12');
await expect('pricing wholesale (.99 rounding)', '[data-out=wholesale]', '$48.99');
await expect('pricing retail (.99 rounding)', '[data-out=retail]', '$96.99');
await page.click('label:has-text("Target profit margin")');
await page.locator('input[name=wholesaleX]').isHidden() ? ok('wholesale multiplier hidden in margin mode') : fail('show-when not applied');
// retail = (24.122+0.45)/(1-0.4-0.095) = 48.657 -> 48.99
await expect('pricing retail margin mode', '[data-out=retail]', '$48.99');
await page.selectOption('select[name=currency]', 'GBP');
(await txt('[data-out=retail]')).includes('£') ? ok('currency switch to GBP') : fail('currency not applied');
await page.click('[data-add-row]');
await page.locator('.row').last().locator('[data-k=cost]').fill('5');
await expect('materials total with new row', '[data-out=rowsTotal]', '£11.02');
await page.fill('[data-save-name]', 'Test necklace');
await page.click('[data-save]');
(await txt('[data-toast]')).includes('Saved') ? ok('save product') : fail('save toast missing');
await page.click('[data-copy-link]');
const shared = page.url();
shared.includes('materials=') ? ok('copy link writes state to URL') : fail('copy link url');
// open shared link in a fresh context (no localStorage) and confirm it restores
const ctx2 = await browser.newContext();
const p2 = await ctx2.newPage();
await p2.goto(shared);
const restored = (await p2.locator('[data-out=retail]').first().textContent()).trim();
const orig = (await txt('[data-out=retail]')).trim();
restored === orig ? ok(`shared link restores numbers in a new browser (${orig})`) : fail(`shared link restored ${restored}, want ${orig}`);
await ctx2.close();

// My products
await page.goto(site + 'my-products/');
(await page.locator('table.products tbody tr').count()) === 1 ? ok('saved product listed') : fail('saved product missing');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('[data-export]')]);
const csv = fs.readFileSync(await dl.path(), 'utf8');
csv.includes('Test necklace') ? ok('CSV export') : fail('CSV export content');
await page.click('[data-del]');
(await page.locator('[data-empty]').isVisible()) ? ok('delete product') : fail('delete product');

// Etsy: defaults US $28 + 4.95 ship, costs 8 + 4.5 + .8 -> revenue 32.95, fees .2 + 2.14 + 1.24 = 3.58, profit 16.07 (shown in USD even though the visitor chose GBP elsewhere)
await page.goto(site + 'tools/etsy-fee-calculator/');
await page.click('[data-reset]');
await expect('etsy total fees', '[data-out=totalFees]', '$3.58');
await expect('etsy profit', '[data-out=profit]', '$16.07');
await page.selectOption('select[name=offsite]', 'small');
await expect('etsy offsite fee', '[data-out=offsite]', '$4.94');
await page.selectOption('select[name=country]', 'GB');
(await txt('[data-out=profit]')).includes('£') && (await page.inputValue('input[name=regPct]')) === '0.48' ? ok('country GB sets £ and regulatory 0.48%') : fail('country preset');
await page.selectOption('select[name=country]', 'CA');
(await page.locator('[data-country-note]').isVisible()) ? ok('Canada note shown') : fail('Canada note');

// Country page: UK preset, separate saved state from the main Etsy page.
// £25 + £3.20 shipping = 28.20; fees .16 + 1.833 + (1.128 + .20) + .135 = 3.46; profit 28.20 - 3.46 - (7 + 3.10 + .80) = 13.84
await page.goto(site + 'tools/etsy-fee-calculator-uk/');
await expect('UK page total fees', '[data-out=totalFees]', '£3.46');
await expect('UK page profit', '[data-out=profit]', '£13.84');
(await page.content()).includes('£3.46 (12.3%)') ? ok('UK worked example matches calculator') : fail('UK worked example mismatch');

// Jewelry: metal 4.5g x 1.10 = 4.95; other 3.5 + 1.2 + .4 = 5.10; labor 30; overhead 15% = 6.01; packaging 1.5 -> 47.56
await page.goto(site + 'tools/jewelry-pricing-calculator/');
await page.click('[data-reset]');
await page.selectOption('select[name=currency]', 'USD');
await expect('jewelry metal', '[data-out=metal]', '$4.95');
await expect('jewelry total cost', '[data-out=cost]', '$47.56');
await page.fill('[data-save-name]', 'Ring');
await page.click('[data-save]');
(await page.locator('[data-save-hint]').isVisible()) ? ok('workbook hint after save') : fail('save hint');

// Soap: batch 14.045 / 10 bars = 1.40; + .35 label; labor 2h/10 x 20 = 4; overhead 10%; packaging .4 -> 6.73
await page.goto(site + 'tools/soap-cost-calculator/');
await page.click('[data-reset]');
await expect('soap ingredients per bar', '[data-out=perBarIngredients]', '$1.40');
await expect('soap total cost per bar', '[data-out=cost]', '$6.73');

// Candle units round trip
await page.goto(site + 'tools/candle-cost-calculator/');
await page.click('[data-reset]');
const imp = (await txt('[data-out=waxPer]')).trim();
await page.click('label:has-text("Metric")');
const capMl = await page.inputValue('input[name=capacity]');
const met = (await txt('[data-out=waxPer]')).trim();
imp.includes(met.split(' ')[0]) && capMl.startsWith('236') ? ok(`candle units convert (${imp} → ${met}, ${capMl} ml)`) : fail(`candle units ${imp} / ${met} / ${capMl}`);

// Resin defaults: 24x12x0.125 = 36 in3 = 19.948 fl oz, +10% -> 21.94 fl oz
await page.goto(site + 'tools/resin-calculator/');
await page.click('[data-reset]');
await expect('resin volume', '[data-out=volMain]', '21.94 fl oz');
await page.click('label:has-text("Round")');
(await page.locator('input[name=length]').isHidden()) && (await page.locator('input[name=diameter]').isVisible()) ? ok('resin shape toggles fields') : fail('resin shape fields');

// Markup: cost 12, markup 100 -> price 24, margin 50%
await page.goto(site + 'tools/markup-margin-calculator/');
await page.click('[data-reset]');
await page.selectOption('select[name=currency]', 'USD'); // preference persisted from the GBP step above
await expect('markup price', '[data-out=price]', '$24.00');
await expect('markup margin', '[data-out=marginPct]', '50.0%');

// Craft fair: 130 / (22 - 7 - (22*.026+.15)*.8) = 130/14.4224 -> 10
await page.goto(site + 'tools/craft-fair-break-even-calculator/');
await page.click('[data-reset]');
await expect('fair break-even', '[data-out=units]', '10');

// Hourly: (24000/.8 + 2400) / (48*30*.6) = 37.50
await page.goto(site + 'tools/maker-hourly-rate-calculator/');
await page.click('[data-reset]');
await expect('hourly per making hour', '[data-out=perMakingHour]', '$37.50');

// Mobile nav
const m = await browser.newContext({ viewport: { width: 375, height: 800 } });
const mp = await m.newPage();
await mp.goto(site);
await mp.click('.nav-toggle');
(await mp.locator('#site-nav a[href*="guides"]').isVisible()) ? ok('mobile menu opens') : fail('mobile menu');
await m.close();

// Workbook download
const wr = await fetch(site + 'assets/downloads/makermargin-starter-workbook.xlsx');
wr.status === 200 && (await wr.arrayBuffer()).byteLength > 5000 ? ok('workbook download available') : fail('workbook download');

await browser.close();
server?.close();
console.log(failures.length ? `\n${failures.length} FAILURE(S)` : '\nALL CHECKS PASSED');
process.exit(failures.length ? 1 : 0);
