import config from '../config.mjs';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const R = '{{ROOT}}'; // replaced per page with the relative path to the site root

export const LOGO = `<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
  <path d="M6 8.5A2.5 2.5 0 0 1 8.5 6h12.1c.66 0 1.3.26 1.77.73l11.9 11.9a2.5 2.5 0 0 1 0 3.54l-12.1 12.1a2.5 2.5 0 0 1-3.54 0L6.73 22.37A2.5 2.5 0 0 1 6 20.6z" fill="var(--accent)"/>
  <path d="M9.5 10.2a.7.7 0 0 1 .7-.7h9.9l11.1 11.1-10.6 10.6L9.5 20.1z" fill="none" stroke="var(--paper)" stroke-width="1.3" stroke-dasharray="2.2 2" stroke-linejoin="round"/>
  <circle cx="14.5" cy="14.5" r="2.4" fill="var(--paper)"/>
</svg>`;

export const NAV = [
  { href: 'tools/', label: 'Calculators' },
  { href: 'guides/', label: 'Guides' },
  { href: 'workbook/', label: 'Workbook' },
  { href: 'my-products/', label: 'My products' },
];

export const TOOL_LIST = [
  { slug: 'handmade-pricing-calculator', name: 'Handmade Pricing Calculator', short: 'Pricing', blurb: 'Materials, time and overhead in. Wholesale, retail and your real hourly pay out.', icon: 'tag' },
  { slug: 'etsy-fee-calculator', name: 'Etsy Fee & Profit Calculator', short: 'Etsy fees', blurb: 'Every Etsy fee by country, including Offsite Ads, plus the price you need for a target profit.', icon: 'receipt' },
  { slug: 'crochet-pricing-calculator', name: 'Crochet & Knitting Pricing Calculator', short: 'Crochet', blurb: 'Price by skeins or yardage, hours and notions. Built for makers who undercharge for time.', icon: 'yarn' },
  { slug: 'candle-cost-calculator', name: 'Candle Cost & Pricing Calculator', short: 'Candles', blurb: 'Wax and fragrance per jar, batch shopping list, cost per candle and a profitable price.', icon: 'candle' },
  { slug: 'resin-calculator', name: 'Epoxy Resin Calculator', short: 'Resin', blurb: 'How much resin you need for any pour, split by mix ratio, with cost per piece.', icon: 'drop' },
  { slug: 'jewelry-pricing-calculator', name: 'Jewelry Pricing Calculator', short: 'Jewelry', blurb: 'Metal by the gram, stones and findings, bench time and overhead, priced for wholesale and retail.', icon: 'gem' },
  { slug: 'soap-cost-calculator', name: 'Soap Cost & Pricing Calculator', short: 'Soap', blurb: 'Batch oils, lye and fragrance in. Cost per bar and a profitable price out.', icon: 'soap' },
  { slug: '3d-print-cost-calculator', name: '3D Print Cost Calculator', short: '3D printing', blurb: 'Filament, electricity, machine wear and failed prints, priced into every part.', icon: 'cube' },
  { slug: 'markup-margin-calculator', name: 'Markup vs Margin Calculator', short: 'Markup & margin', blurb: 'Convert between markup, margin and price in either direction.', icon: 'percent' },
  { slug: 'maker-hourly-rate-calculator', name: 'Maker Hourly Rate Calculator', short: 'Hourly rate', blurb: 'Work backwards from the income you want to the hourly rate you must charge.', icon: 'clock' },
  { slug: 'craft-fair-break-even-calculator', name: 'Craft Fair Break-Even Calculator', short: 'Craft fairs', blurb: 'How many sales cover the booth, and how much stock to bring.', icon: 'tent' },
];

export const ICONS = {
  tag: '<path d="M3 4.5A1.5 1.5 0 0 1 4.5 3h6.4l9.6 9.6-7.9 7.9L3 10.9z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
  receipt: '<path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21z"/><path d="M8.5 8h7M8.5 11.5h7M8.5 15h4"/>',
  yarn: '<circle cx="12" cy="12" r="8"/><path d="M5.5 8.5c4 0 9 3 11 10M8 5c3 2 7 6 8 13M18.5 8c-4 0-9 3-11 10"/>',
  candle: '<path d="M7 10h10v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z"/><path d="M12 10V7.5"/><path d="M12 2.8c1.4 1.4 1.9 2.4 1.9 3.2a1.9 1.9 0 0 1-3.8 0c0-.8.5-1.8 1.9-3.2z"/>',
  drop: '<path d="M12 3c3.5 4.2 6 7.6 6 10.6a6 6 0 0 1-12 0C6 10.6 8.5 7.2 12 3z"/><path d="M9 14.5a3 3 0 0 0 3 3"/>',
  cube: '<path d="M12 2.8 20 7.2v9.6L12 21.2l-8-4.4V7.2z"/><path d="M4 7.2 12 11.6l8-4.4M12 11.6v9.6"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  gem: '<path d="M6 4h12l3 5-9 11L3 9z"/><path d="M3 9h18M9 4l3 16 3-16"/>',
  soap: '<rect x="4" y="8" width="16" height="11" rx="3"/><circle cx="9" cy="4.5" r="1.5"/><circle cx="14.5" cy="3.5" r="1"/><path d="M8 13.5h8"/>',
  tent: '<path d="M3 20 12 4l9 16z"/><path d="M12 4v16M9 20l3-6 3 6"/>',
  book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H11v17H5.5A1.5 1.5 0 0 1 4 18.5zM20 4.5A1.5 1.5 0 0 0 18.5 3H13v17h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
  sheet: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 9h16M4 15h16M10 3v18"/>',
};
export const icon = (name, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ''}</svg>`;

export const toolBySlug = (slug) => TOOL_LIST.find((t) => t.slug === slug);

function jsonLd(obj) {
  return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
}

export function breadcrumbLd(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: config.siteUrl + c.path })),
  };
}

export function faqLd(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })),
  };
}

export function faqHtml(faq, heading = 'Frequently asked questions') {
  if (!faq?.length) return '';
  return `<section class="faq" aria-labelledby="faq-h"><h2 id="faq-h">${heading}</h2>
  ${faq.map((f) => `<details><summary>${esc(f.q)}</summary><div class="faq-a"><p>${f.a}</p></div></details>`).join('\n')}
  </section>`;
}

function crumbsHtml(crumbs) {
  if (!crumbs || crumbs.length < 2) return '';
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs
    .map((c, i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(c.name)}</li>` : `<li><a href="${R}${c.path}">${esc(c.name)}</a></li>`))
    .join('')}</ol></nav>`;
}

export function workbookCta(variant = 'band') {
  const pro = !!config.workbook.buyUrl;
  const title = pro ? 'Price every product in one spreadsheet' : 'Take your pricing offline';
  const text = pro
    ? `The MakerMargin Pro Workbook keeps a materials library, prices every product, checks Etsy fees and plans craft fairs. Works in Excel, Google Sheets and Numbers. ${esc(config.workbook.proPrice)}, one-time.`
    : 'Download the free MakerMargin Starter Workbook: the same pricing formulas as these calculators, for your whole product list. Works in Excel, Google Sheets, LibreOffice and Numbers.';
  return `<aside class="cta cta-${variant}">
  <div class="cta-icon">${icon('sheet', 'icon icon-lg')}</div>
  <div class="cta-body"><h2 class="cta-title">${title}</h2><p>${text}</p></div>
  <a class="btn btn-primary" href="${R}workbook/">${pro ? 'See the workbook' : 'Get the free workbook'}</a>
</aside>`;
}

export function adSlot() {
  if (!config.adsenseClient) return '';
  return `<div class="ad-slot" aria-label="Advertisement"><ins class="adsbygoogle" style="display:block" data-ad-client="${esc(config.adsenseClient)}" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></div>`;
}

export function layout(page) {
  const url = config.siteUrl + page.path;
  const title = page.path === '' ? `${config.siteName}: ${config.tagline}` : `${page.title} | ${config.siteName}`;
  const ld = [...(page.jsonLd || [])];
  if (page.crumbs) ld.push(breadcrumbLd(page.crumbs));
  if (page.faq?.length) ld.push(faqLd(page.faq));
  const active = (href) => (page.path.startsWith(href) ? ' aria-current="page"' : '');
  const scripts = page.scripts || [];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${esc(url)}">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#FBF7F0">
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${config.siteName}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(config.siteUrl)}assets/img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${R}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${R}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${R}apple-touch-icon.png">
<link rel="manifest" href="${R}site.webmanifest">
<link rel="preload" href="${R}assets/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${R}assets/fonts/fraunces-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}assets/css/site.css?v={{VERSION}}">
${ld.map(jsonLd).join('\n')}
${config.adsenseClient ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(config.adsenseClient)}" crossorigin="anonymous"></script>` : ''}
</head>
<body class="${page.bodyClass || ''}">
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${R}" aria-label="${config.siteName} home">${LOGO}<span class="brand-name">Maker<span>Margin</span></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">Menu</span><span class="bars" aria-hidden="true"></span></button>
    <nav id="site-nav" class="site-nav" aria-label="Main">
      <ul>${NAV.map((n) => `<li><a href="${R}${n.href}"${active(n.href)}>${n.label}</a></li>`).join('')}</ul>
    </nav>
  </div>
</header>
<main id="main" tabindex="-1">
${crumbsHtml(page.crumbs)}
${page.body}
</main>
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand" href="${R}">${LOGO}<span class="brand-name">Maker<span>Margin</span></span></a>
      <p>Free, private pricing tools for people who make things by hand and sell them. No sign-up. Your numbers never leave your browser.</p>
    </div>
    <div><h2 class="footer-h">Calculators</h2><ul>${TOOL_LIST.slice(0, 6).map((t) => `<li><a href="${R}tools/${t.slug}/">${t.short}</a></li>`).join('')}</ul></div>
    <div><h2 class="footer-h">More tools</h2><ul>${TOOL_LIST.slice(6).map((t) => `<li><a href="${R}tools/${t.slug}/">${t.short}</a></li>`).join('')}<li><a href="${R}my-products/">My products</a></li><li><a href="${R}workbook/">Workbook</a></li></ul></div>
    <div><h2 class="footer-h">MakerMargin</h2><ul><li><a href="${R}guides/">Guides</a></li><li><a href="${R}resources/">Seller resources</a></li><li><a href="${R}about/">About</a></li><li><a href="${R}contact/">Contact</a></li><li><a href="${R}privacy/">Privacy</a></li><li><a href="${R}terms/">Terms</a></li></ul></div>
  </div>
  <div class="wrap footer-base"><p>&copy; ${new Date(config.updated).getFullYear()} ${config.siteName}. Calculators give estimates; check fees with each platform before you rely on them.</p></div>
</footer>
<script type="module" src="${R}assets/js/app.js?v={{VERSION}}"></script>
${scripts.map((s) => `<script type="module" src="${R}assets/js/${s}?v={{VERSION}}"></script>`).join('\n')}
${config.goatcounter ? `<script data-goatcounter="https://${esc(config.goatcounter)}.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>` : ''}
</body>
</html>`;
}
