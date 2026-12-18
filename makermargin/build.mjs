// Static site generator for MakerMargin. No dependencies.
// Usage: node build.mjs [outDir]   (default ../docs)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import config from './config.mjs';
import { layout, esc, R } from './src/layout.mjs';
import { toolPage, toolLd } from './src/form.mjs';
import { tools } from './src/tools.mjs';
import { etsyCountryTools, etsyCountryLinks } from './src/etsy-countries.mjs';
import { guides } from './src/guides.mjs';
import { pages, resourcesBody, privacyBody } from './src/pages.mjs';
import { faqHtml, workbookCta, adSlot, icon, toolBySlug } from './src/layout.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.resolve(here, process.argv[2] || '../docs');
const staticDir = path.join(here, 'static');

// Clean output (only files we generate; the folder is dedicated to this site).
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}
copyDir(staticDir, out);

// Cache-busting version from static asset contents.
const hash = crypto.createHash('sha1');
for (const f of ['assets/css/site.css', 'assets/js/app.js', 'assets/js/calc.js', 'assets/js/tools.js']) {
  const p = path.join(staticDir, f);
  if (fs.existsSync(p)) hash.update(fs.readFileSync(p));
}
const VERSION = hash.digest('hex').slice(0, 8);

const all = [];
function write(page) {
  const depth = page.path === '' ? 0 : page.path.split('/').filter(Boolean).length;
  const root = depth === 0 ? './' : '../'.repeat(depth);
  const html = layout(page).replaceAll(R, root).replaceAll('{{VERSION}}', VERSION);
  const file = path.join(out, page.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  if (!page.noindex && !page.notInSitemap) all.push(page);
}

// Static pages
for (const p of pages) {
  const page = { ...p };
  if (p.resources) page.body = resourcesBody();
  if (p.privacy) page.body = privacyBody();
  write(page);
}

// Tools (+ country variants of the Etsy calculator)
const countryLinks = `<h2>Etsy fee calculator by country</h2><p>Pages preset to each country\u2019s fees and currency: ${etsyCountryLinks.map((c) => `<a href="${R}tools/${c.slug}/">${c.name}</a>`).join(' · ')}</p>`;
for (const t0 of [...tools, ...etsyCountryTools]) {
  const t = t0.slug === 'etsy-fee-calculator' ? { ...t0, content: t0.content + countryLinks } : t0;
  write({
    path: `tools/${t.slug}/`,
    title: t.title,
    ogTitle: t.h1,
    description: t.description,
    crumbs: [{ name: 'Home', path: '' }, { name: 'Calculators', path: 'tools/' }, { name: t.crumb || toolBySlug(t.slug).short, path: `tools/${t.slug}/` }],
    jsonLd: [toolLd(t)],
    faq: t.faq,
    bodyClass: 'tool',
    body: toolPage(t),
    scripts: ['tools.js'],
  });
}

// Guides
for (const g of guides) {
  const t = toolBySlug(g.tool);
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  write({
    path: `guides/${g.slug}/`,
    title: g.title,
    ogTitle: g.h1,
    ogType: 'article',
    description: g.description,
    crumbs: [{ name: 'Home', path: '' }, { name: 'Guides', path: 'guides/' }, { name: g.h1, path: `guides/${g.slug}/` }],
    faq: g.faq,
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.description,
      dateModified: config.updated, datePublished: config.updated,
      author: { '@type': 'Organization', name: config.siteName, url: config.siteUrl },
      publisher: { '@type': 'Organization', name: config.siteName, logo: { '@type': 'ImageObject', url: config.siteUrl + 'apple-touch-icon.png' } },
      image: config.siteUrl + 'assets/img/og.png',
      mainEntityOfPage: config.siteUrl + `guides/${g.slug}/`,
    }],
    bodyClass: 'guide',
    body: `<article class="wrap article">
<header class="article-head"><p class="eyebrow">${icon('book')} Guide · ${g.minutes} min read · Updated ${config.updatedLabel}</p><h1>${g.h1}</h1></header>
<div class="article-grid">
<div class="prose">${g.body}${faqHtml(g.faq, 'Questions')}</div>
<aside class="article-aside"><div class="aside-card"><p class="aside-k">Calculator for this guide</p><a class="tool-card" href="${R}tools/${t.slug}/">${icon(t.icon)}<span class="tool-card-name">${t.name}</span><span class="tool-card-blurb">${t.blurb}</span></a></div></aside>
</div>
${adSlot()}
</article>
<div class="wrap">${workbookCta()}
<section class="related"><h2>More guides</h2><div class="guide-list">${others.map((o) => `<a class="guide-card" href="${R}guides/${o.slug}/"><span class="guide-meta">${o.minutes} min read</span><span class="guide-title">${o.h1}</span><span class="guide-desc">${esc(o.description)}</span></a>`).join('')}</div></section></div>`,
  });
}

// 404 (GitHub Pages serves /404.html for any missing path, so use absolute URLs here)
{
  const base = new URL(config.siteUrl).pathname; // e.g. /RandomStuff/
  const html = layout({
    path: '404.html', title: 'Page not found', description: 'This page could not be found.', noindex: true,
    body: `<section class="wrap page-head center"><p class="big-num">404</p><h1>That page has gone missing</h1><p class="lede">It may have moved. Try a calculator below or go to the <a href="${R}">home page</a>.</p></section><div class="wrap section"><div class="tool-cards">${['handmade-pricing-calculator', 'etsy-fee-calculator', 'candle-cost-calculator'].map((s) => toolBySlug(s)).map((t) => `<a class="tool-card" href="${R}tools/${t.slug}/">${icon(t.icon)}<span class="tool-card-name">${t.name}</span><span class="tool-card-blurb">${t.blurb}</span></a>`).join('')}</div></div>`,
  }).replaceAll(R, base).replaceAll('{{VERSION}}', VERSION);
  fs.writeFileSync(path.join(out, '404.html'), html);
}

// sitemap.xml & robots.txt
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map((p) => `  <url><loc>${esc(config.siteUrl + p.path)}</loc><lastmod>${config.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(out, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}sitemap.xml\n`);
if (config.adsenseClient) {
  fs.writeFileSync(path.join(out, 'ads.txt'), `google.com, ${config.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
}
fs.writeFileSync(path.join(out, '.nojekyll'), '');
fs.writeFileSync(path.join(out, 'site.webmanifest'), JSON.stringify({
  name: config.siteName, short_name: config.siteName, start_url: './', display: 'standalone',
  background_color: '#FBF7F0', theme_color: '#FBF7F0',
  icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2));

console.log(`Built ${all.length} indexable pages + 404 into ${path.relative(process.cwd(), out) || out} (v${VERSION})`);
