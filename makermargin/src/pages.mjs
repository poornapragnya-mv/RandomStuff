import config from '../config.mjs';
import { R, esc, icon, TOOL_LIST, workbookCta, faqHtml } from './layout.mjs';
import { field } from './form.mjs';
import { guides } from './guides.mjs';

const toolCards = (list = TOOL_LIST, cls = '') => `<div class="tool-cards ${cls}">${list
  .map((t) => `<a class="tool-card" href="${R}tools/${t.slug}/">${icon(t.icon)}<span class="tool-card-name">${t.name}</span><span class="tool-card-blurb">${t.blurb}</span></a>`)
  .join('')}</div>`;

const guideCards = (list = guides) => `<div class="guide-list">${list
  .map((g) => `<a class="guide-card" href="${R}guides/${g.slug}/"><span class="guide-meta">${g.minutes} min read</span><span class="guide-title">${g.h1}</span><span class="guide-desc">${esc(g.description)}</span></a>`)
  .join('')}</div>`;

const siteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: config.siteName,
  url: config.siteUrl,
  description: 'Free pricing and profit calculators for people who sell handmade products.',
  publisher: { '@type': 'Organization', name: config.siteName, url: config.siteUrl, logo: config.siteUrl + 'apple-touch-icon.png' },
};

const homeFaq = [
  { q: 'Is MakerMargin free?', a: 'Yes. Every calculator is free with no sign-up and no limits. The site is supported by an optional spreadsheet workbook and, where disclosed, affiliate links.' },
  { q: 'Do you store my numbers?', a: 'No. Calculations run in your browser. Products you save are stored in your own browser\u2019s local storage and never sent to us.' },
  { q: 'Which countries does it work for?', a: 'All of them. Pick your currency in any calculator. The Etsy fee calculator has fee presets for 10 seller countries and lets you edit every rate.' },
];

export const pages = [
  /* ------------------------------------------------------------ */
  {
    path: '',
    title: 'MakerMargin',
    ogTitle: 'MakerMargin: pricing & profit calculators for handmade sellers',
    description: 'Free pricing calculators for handmade sellers: wholesale and retail prices, Etsy fees, candle, crochet, resin and 3D print costs. Private, no sign-up.',
    bodyClass: 'home',
    scripts: ['tools.js'],
    jsonLd: [siteLd],
    faq: homeFaq,
    body: `
<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow">Free tools for people who make and sell</p>
      <h1>Price your handmade work like it's a <em>business</em>.</h1>
      <p class="lede">Most makers undercharge because the costs they leave out are the ones they cannot see: their hours, overhead, and the fees each platform takes. MakerMargin puts every cost on the table and shows you a price that pays you.</p>
      <ul class="checks">
        <li>Wholesale & retail prices from your real costs</li>
        <li>Etsy fees for 10 countries, Offsite Ads included</li>
        <li>Private: your numbers never leave your browser</li>
      </ul>
      <p class="hero-ctas"><a class="btn btn-primary" href="${R}tools/handmade-pricing-calculator/">Open the pricing calculator</a> <a class="btn btn-ghost" href="#tools">See all calculators</a></p>
    </div>
    <form class="quick card" data-tool="quick" novalidate aria-labelledby="quick-h">
      <h2 id="quick-h" class="quick-title">Quick price check</h2>
      <div class="fields">
        ${field({ name: 'materials', label: 'Materials for one item', value: 6, money: true, step: 0.01 })}
        ${field({ name: 'hours', label: 'Hours to make it', value: 1, suffix: 'hours', step: 0.05 })}
        ${field({ name: 'rate', label: 'Your hourly rate', value: 20, money: true, step: 0.5 })}
      </div>
      <div class="quick-out" aria-live="polite">
        <div><span>Total cost</span><strong data-out="cost" data-fmt="money">-</strong></div>
        <div><span>Wholesale</span><strong data-out="wholesale" data-fmt="money">-</strong></div>
        <div class="quick-retail"><span>Retail</span><strong data-out="retail" data-fmt="money">-</strong></div>
      </div>
      <p class="quick-note">Includes 10% overhead and $1 packaging, and uses the ×2 ×2 formula. <a href="${R}tools/handmade-pricing-calculator/" data-carry>Add fees, margin & more →</a></p>
    </form>
  </div>
</section>

<section class="wrap section" id="tools" aria-labelledby="tools-h">
  <div class="section-head"><h2 id="tools-h">Calculators</h2><p>Each one answers a single question well. All are free, with no account.</p></div>
  ${toolCards()}
</section>

<section class="band">
  <div class="wrap three">
    <div><p class="big-num">1</p><h3>Count every cost</h3><p>Materials, your time, overhead and packaging. Together, not just the parts you remember.</p></div>
    <div><p class="big-num">2</p><h3>Price for the channel</h3><p>Etsy, your own site and craft fairs each take a different cut. Price so every one still pays.</p></div>
    <div><p class="big-num">3</p><h3>Check your real pay</h3><p>See what you earn per hour at your price, before you make fifty of them.</p></div>
  </div>
</section>

<section class="wrap section" aria-labelledby="guides-h">
  <div class="section-head"><h2 id="guides-h">Pricing guides</h2><p>Plain-language explanations with worked examples. <a href="${R}guides/">All guides →</a></p></div>
  ${guideCards(guides.slice(0, 6))}
</section>

<div class="wrap">${workbookCta()}</div>
<div class="wrap section">${faqHtml(homeFaq)}</div>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'tools/',
    title: 'Free Pricing Calculators for Handmade Sellers',
    description: 'All MakerMargin calculators: handmade pricing, Etsy fees, crochet, candles, epoxy resin, 3D printing, markup vs margin, hourly rate and craft fair break-even.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Calculators', path: 'tools/' }],
    body: `<section class="wrap page-head"><h1>Calculators</h1><p class="lede">Free, private and built for the questions handmade sellers actually have. Pick your currency in any tool.</p></section>
<div class="wrap section">${toolCards()}</div><div class="wrap">${workbookCta()}</div>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'guides/',
    title: 'Pricing Guides for Handmade Sellers',
    description: 'Practical, plain-language guides to pricing handmade products: formulas, Etsy fees, markup vs margin, wholesale, candles, crochet, resin and 3D prints.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Guides', path: 'guides/' }],
    body: `<section class="wrap page-head"><h1>Pricing guides</h1><p class="lede">How to price handmade work, explained with real numbers. Each guide links to a calculator, so you can follow along with your own products.</p></section>
<div class="wrap section">${guideCards()}</div>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'my-products/',
    title: 'My Saved Products',
    description: 'Products you have priced with MakerMargin, saved privately in this browser. Compare prices and export to CSV.',
    noindex: true,
    crumbs: [{ name: 'Home', path: '' }, { name: 'My products', path: 'my-products/' }],
    body: `<section class="wrap page-head"><h1>My products</h1><p class="lede">Products you saved from the calculators. They are stored only in this browser, on this device. Export a CSV to keep a copy or open it in a spreadsheet.</p></section>
<section class="wrap section" data-page="products">
  <div class="products-empty" data-empty hidden><p>No saved products yet. Price something in the <a href="${R}tools/handmade-pricing-calculator/">pricing calculator</a> or any craft calculator, give it a name, and press <strong>Save</strong>.</p></div>
  <div class="table-wrap" data-table hidden>
    <table class="products"><thead><tr><th scope="col">Product</th><th scope="col">Calculator</th><th scope="col" class="num">Cost</th><th scope="col" class="num">Wholesale</th><th scope="col" class="num">Retail</th><th scope="col" class="num">Profit at retail</th><th scope="col" class="num">Pay / hour</th><th scope="col">Saved</th><th scope="col"><span class="sr-only">Actions</span></th></tr></thead><tbody></tbody></table>
  </div>
  <p class="product-actions" data-actions hidden><button type="button" class="btn btn-primary btn-sm" data-export>Export CSV</button> <button type="button" class="btn btn-ghost btn-sm" data-clear>Delete all</button></p>
  <p class="toast" role="status" aria-live="polite" data-toast></p>
</section>
<div class="wrap">${workbookCta()}</div>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'workbook/',
    title: config.workbook.buyUrl ? 'MakerMargin Pro Pricing Workbook' : 'Free Handmade Pricing Spreadsheet (Starter Workbook)',
    description: 'A pricing spreadsheet for handmade sellers: price every product with materials, labor, overhead, fees, wholesale and retail. Works in Excel, Google Sheets and Numbers.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Workbook', path: 'workbook/' }],
    jsonLd: [{
      '@context': 'https://schema.org', '@type': 'Product', name: 'MakerMargin Starter Pricing Workbook',
      description: 'Free spreadsheet to price handmade products with materials, labor, overhead, platform fees, wholesale and retail prices.',
      brand: { '@type': 'Brand', name: config.siteName },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: config.siteUrl + 'workbook/' },
    }],
    body: `<section class="wrap page-head"><p class="eyebrow">${icon('sheet')} Spreadsheet · .xlsx</p><h1>The handmade pricing workbook</h1><p class="lede">The calculators are great for one product at a time. The workbook keeps your whole range in one place, using the same formulas: change your hourly rate once and every price updates.</p></section>
<div class="wrap workbook-grid">
  <section class="card plan">
    <h2>Starter Workbook</h2>
    <p class="plan-price">Free</p>
    <ul class="checks">
      <li><strong>Settings</strong>: currency, hourly rate, overhead, fees, multipliers</li>
      <li><strong>Products</strong>: up to 50 products with cost, wholesale, retail, fees, profit, margin and real pay per hour</li>
      <li>Instructions sheet and example rows to copy</li>
      <li>Works in Excel, Google Sheets, LibreOffice and Numbers</li>
    </ul>
    <a class="btn btn-primary" href="${R}assets/downloads/makermargin-starter-workbook.xlsx" download data-track="workbook-free">Download free (.xlsx)</a>
    <p class="fine">No email required. In Google Sheets: File → Import → Upload.</p>
  </section>
  ${config.workbook.buyUrl ? `<section class="card plan plan-pro">
    <h2>Pro Workbook</h2>
    <p class="plan-price">${esc(config.workbook.proPrice)} <span>one-time</span></p>
    <ul class="checks">
      <li>Everything in Starter, for up to 200 products</li>
      <li><strong>Materials library</strong>: enter pack prices once, use them across products</li>
      <li><strong>Etsy fee checker</strong> with Offsite Ads and price-for-target-profit</li>
      <li><strong>Craft fair planner</strong>: break-even, stock list and results</li>
      <li><strong>Monthly profit tracker</strong> with a year-to-date summary</li>
    </ul>
    <a class="btn btn-primary" href="${esc(config.workbook.buyUrl)}" rel="noopener">Buy the Pro Workbook</a>
    <p class="fine">Secure checkout by our payment provider. Instant download.</p>
  </section>` : ''}
</div>
<article class="wrap prose-wrap"><div class="prose">
<h2>What the formulas do</h2>
<p>The workbook uses exactly the method explained in <a href="${R}guides/how-to-price-handmade-items/">how to price handmade items</a>: materials + labor + overhead + packaging gives your cost; cost × your wholesale multiplier gives wholesale; wholesale × your retail multiplier gives retail. It then subtracts your platform's percentage and fixed fees to show profit, margin and what you really earn per hour.</p>
<h2>Licence</h2>
<p>Use the workbook for your own business as much as you like. Please do not resell or redistribute it; link people to this page instead.</p>
</div></article>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'resources/',
    title: 'Tools & Resources for Handmade Sellers',
    description: 'Useful tools for handmade and Etsy sellers: where to sell, shipping, print on demand, product photos and keyword research, with honest notes on cost.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Resources', path: 'resources/' }],
    resources: true, // body built in build.mjs (needs affiliate config)
  },

  /* ------------------------------------------------------------ */
  {
    path: 'about/',
    title: 'About MakerMargin',
    description: 'MakerMargin builds free, private pricing calculators for people who make and sell handmade products.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'About', path: 'about/' }],
    body: `<section class="wrap page-head"><h1>About MakerMargin</h1></section>
<article class="wrap prose-wrap"><div class="prose">
<p class="lede">MakerMargin is a small, independent website with one goal: help people who make things by hand charge enough for them.</p>
<p>Handmade sellers are rarely short of skill. What they often lack is a clear view of their costs. Time is easy to ignore, overhead is spread across a year, and platform fees come in several pieces that are hard to add up. The result is a lot of talented people working for very little.</p>
<p>Each calculator here answers one practical question, such as what to charge for this candle, what Etsy will keep from this sale, or how many sales cover a booth, and explains the maths so you can trust the answer and adapt it.</p>
<h2>Principles</h2>
<ul>
<li><strong>Free and useful on its own.</strong> No sign-up, no paywalled results, no limits.</li>
<li><strong>Private.</strong> Calculations run in your browser. We do not receive or store your numbers.</li>
<li><strong>Honest about uncertainty.</strong> Fees change. We show where rates come from and when we checked them, and you can edit every rate.</li>
<li><strong>Transparent funding.</strong> The site is supported by an optional pricing workbook and, where clearly disclosed, affiliate links to tools we think are useful. Sponsors never decide what a calculator says.</li>
</ul>
<h2>Found a mistake?</h2>
<p>If a fee has changed or a formula looks wrong, please <a href="${R}contact/">tell us</a>. Accuracy matters more than anything else here.</p>
</div></article>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'contact/',
    title: 'Contact MakerMargin',
    description: 'Report a changed fee, suggest a calculator, or ask a question about MakerMargin.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Contact', path: 'contact/' }],
    body: `<section class="wrap page-head"><h1>Contact</h1><p class="lede">Spotted a fee change, found a bug, or want a calculator for your craft? We read everything.</p></section>
<article class="wrap prose-wrap"><div class="prose">
${config.contactEmail ? `<p><strong>Email:</strong> <a href="mailto:${esc(config.contactEmail)}">${esc(config.contactEmail)}</a></p>` : ''}
<p><strong>Feedback & bug reports:</strong> <a href="${esc(config.contactUrl)}" rel="noopener">open a ticket on GitHub</a>. You will need a free GitHub account. Please do not include personal or financial details, because tickets are public.</p>
<h2>Good things to include</h2>
<ul><li>The calculator and the numbers you entered (the <em>Copy link</em> button captures them).</li><li>What you expected to see, and where that figure comes from (for example, your Etsy Payment account).</li></ul>
<h2>Partnerships</h2>
<p>Suppliers and tools for makers: we are open to sponsorships that are clearly labelled and useful to our readers. Sponsors cannot change calculator results or editorial content.</p>
</div></article>`,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'privacy/',
    title: 'Privacy Policy',
    description: 'MakerMargin privacy policy: calculations run in your browser and your numbers are never sent to us.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Privacy', path: 'privacy/' }],
    privacy: true,
  },

  /* ------------------------------------------------------------ */
  {
    path: 'terms/',
    title: 'Terms of Use',
    description: 'Terms of use for MakerMargin: how you may use our free pricing calculators, guides and spreadsheet downloads, and their limits.',
    crumbs: [{ name: 'Home', path: '' }, { name: 'Terms', path: 'terms/' }],
    body: `<section class="wrap page-head"><h1>Terms of use</h1><p class="fine">Last updated ${config.updatedLabel}</p></section>
<article class="wrap prose-wrap"><div class="prose">
<p>By using MakerMargin (the "site") you agree to these terms. If you do not agree, please do not use the site.</p>
<h2>Estimates, not advice</h2>
<p>The calculators and guides give estimates for planning. They are not financial, tax, legal or accounting advice. Marketplace fees, taxes and regulations change and differ by country. Always confirm fees with the platform you sell on and get professional advice for tax and legal questions. You are responsible for the prices you set and the decisions you make.</p>
<h2>No warranty</h2>
<p>The site is provided "as is", without warranties of any kind. We work hard to keep it accurate but do not guarantee that it is error-free, complete or current. To the fullest extent permitted by law, we are not liable for any loss arising from your use of the site.</p>
<h2>Your content</h2>
<p>Numbers you enter stay in your browser. You own them. See the <a href="${R}privacy/">privacy policy</a>.</p>
<h2>Our content</h2>
<p>The text, calculators, design and downloads on this site are protected by copyright. You may use the calculators and downloads for your own business. You may quote short passages with a link back. Please do not republish whole articles or redistribute the workbook.</p>
<h2>Third-party links</h2>
<p>The site links to other websites, some through affiliate links that are disclosed where they appear. We are not responsible for third-party sites, products or services.</p>
<h2>Purchases</h2>
<p>If paid downloads are offered, they are sold and delivered through a third-party checkout whose own terms and refund policy also apply and are shown at checkout.</p>
<h2>Changes</h2>
<p>We may update these terms. The date above shows the latest version.</p>
</div></article>`,
  },
];

export function resourcesBody() {
  const a = config.affiliates;
  const items = [
    { name: 'Etsy', url: 'https://www.etsy.com/sell', what: 'The largest marketplace for handmade goods. Low listing cost, built-in buyers, but several per-sale fees.', cost: 'US$0.20 per listing + per-sale fees', calc: 'etsy-fee-calculator' },
    { name: 'Payhip', url: 'https://payhip.com', what: 'Sell digital products such as patterns, templates and guides from your own page.', cost: 'Free plan: 5% per sale + payment processing' },
    { name: 'Printful', url: a.printful || 'https://www.printful.com', aff: !!a.printful, what: 'Print-on-demand: sell your designs on products made and shipped for you. Connects to Etsy and Shopify.', cost: 'No monthly fee; you pay per item produced' },
    { name: 'Printify', url: a.printify || 'https://printify.com', aff: !!a.printify, what: 'Print-on-demand network with many print providers and product types.', cost: 'Free plan; optional paid plan for lower base prices' },
    { name: 'Pirate Ship', url: a.pirateship || 'https://www.pirateship.com', aff: !!a.pirateship, what: 'Discounted USPS and UPS labels for US sellers, with no subscription.', cost: 'Free to use; you pay for labels' },
    { name: 'Canva', url: a.canva || 'https://www.canva.com', aff: !!a.canva, what: 'Make shop banners, labels, social posts and listing images without design software.', cost: 'Free plan available' },
    { name: 'eRank', url: a.etsyTools || 'https://erank.com', aff: !!a.etsyTools, what: 'Keyword research and listing audits for Etsy SEO.', cost: 'Free plan available' },
  ];
  const anyAff = items.some((i) => i.aff);
  return `<section class="wrap page-head"><h1>Seller resources</h1><p class="lede">Tools we think are genuinely useful for handmade sellers, with a plain note on what each costs. Check each provider's current pricing before signing up.</p>
${anyAff ? '<p class="disclosure"><strong>Disclosure:</strong> links marked "affiliate" earn MakerMargin a commission if you sign up or buy, at no extra cost to you. It never changes what we recommend or what our calculators show.</p>' : ''}</section>
<div class="wrap section"><div class="resource-list">${items
    .map((i) => `<div class="resource card"><h2><a href="${esc(i.url)}" rel="noopener${i.aff ? ' sponsored' : ''}">${i.name}</a>${i.aff ? ' <span class="badge">affiliate</span>' : ''}</h2><p>${i.what}</p><p class="fine"><strong>Cost:</strong> ${i.cost}</p>${i.calc ? `<p class="fine"><a href="${R}tools/${i.calc}/">Calculate your fees →</a></p>` : ''}</div>`)
    .join('')}</div></div>
<div class="wrap">${workbookCta()}</div>`;
}

export function privacyBody() {
  const ads = !!config.adsenseClient;
  const gc = !!config.goatcounter;
  return `<section class="wrap page-head"><h1>Privacy policy</h1><p class="fine">Last updated ${config.updatedLabel}</p></section>
<article class="wrap prose-wrap"><div class="prose">
<p class="lede">Short version: the numbers you type into MakerMargin never leave your browser.${!ads && !gc ? ' We do not use cookies, analytics or advertising trackers.' : ''}</p>
<h2>Calculations</h2>
<p>All calculations run in your web browser using JavaScript. Your inputs are not sent to us or to anyone else.</p>
<h2>Data stored on your device</h2>
<p>To make the tools convenient, we use your browser's <em>local storage</em> to remember your last inputs for each calculator, your currency choice and any products you save on the "My products" page. This data stays on your device. You can delete it on the My products page, with the Reset button in each calculator, or by clearing your browser's site data.</p>
<h2>Shareable links</h2>
<p>When you use "Copy link", your inputs are written into the page address. Anyone you share that link with can see those numbers.</p>
<h2>Hosting</h2>
<p>This site is hosted on GitHub Pages. GitHub may log technical data such as IP addresses when serving pages, for security and operation, under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub Privacy Statement</a>.</p>
${gc ? `<h2>Analytics</h2><p>We use GoatCounter, a privacy-friendly analytics service, to count page views. It does not use cookies and does not track you across sites. See the <a href="https://www.goatcounter.com/help/privacy" rel="noopener">GoatCounter privacy policy</a>.</p>` : '<h2>Analytics</h2><p>We do not currently use analytics. If that changes, this policy will be updated first.</p>'}
${ads ? `<h2>Advertising</h2><p>We show ads from Google AdSense. Google and its partners may use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at <a href="https://adssettings.google.com" rel="noopener">Google Ad Settings</a>. Where required, we ask for your consent before personalised ads are shown. See <a href="https://policies.google.com/technologies/ads" rel="noopener">how Google uses data from sites that use its services</a>.</p>` : ''}
<h2>Links and purchases</h2>
<p>Links to other websites, including affiliate links, take you to sites with their own privacy policies. If you buy a paid download, the purchase is handled by a third-party checkout that processes your payment and email under its own policy; we receive only the order details needed to deliver your purchase.</p>
<h2>Contact</h2>
<p>Questions about privacy: see the <a href="${R}contact/">contact page</a>.</p>
</div></article>`;
}
