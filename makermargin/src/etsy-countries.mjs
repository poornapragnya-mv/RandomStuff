// Country-specific Etsy fee calculator pages (long-tail SEO: "etsy fees uk", "etsy fee calculator canada", ...).
// Each page reuses the main Etsy calculator, preset to that country, plus country-specific content.
import { R } from './layout.mjs';
import { ETSY_COUNTRIES, etsyFees, ETSY_OFFSITE_PCT } from '../static/assets/js/calc.js';
import { tools } from './tools.mjs';

const base = tools.find((t) => t.slug === 'etsy-fee-calculator');
const CAP = { USD: 100, GBP: 80, EUR: 92, CAD: 140, AUD: 155, INR: 8800 };

const COUNTRIES = [
  { cc: 'GB', slug: 'uk', name: 'UK', long: 'the UK', price: 25, ship: 3.2, cost: 7, label: 3.1,
    tax: 'Etsy charges 20% VAT on its seller fees to UK sellers unless your VAT details exactly match what Etsy requires, which can make your real fee cost about a fifth higher than the rates below. Rules for VAT-registered sellers differ, so check the VAT lines on your Etsy bill.',
    extra: 'The UK Regulatory Operating fee rose from 0.32% to 0.48% on 22 June 2026.' },
  { cc: 'CA', slug: 'canada', name: 'Canada', long: 'Canada', price: 35, ship: 8, cost: 10, label: 7.5,
    tax: 'Etsy treats tax on seller fees for Canadian shops differently from most countries and it depends on your GST/HST registration. Check your Etsy bill.',
    extra: 'Processing is 3% + CA$0.25 on orders from Canada and the US, and 4% + CA$0.25 on other international orders. Sources disagree on Canada\u2019s 2026 Regulatory Operating fee (0.50% or 1.15%), so confirm it in your Etsy Payment account; we pre-fill 0.50%.' },
  { cc: 'AU', slug: 'australia', name: 'Australia', long: 'Australia', price: 35, ship: 9, cost: 10, label: 8.5,
    tax: 'Etsy charges GST on its seller fees to Australian sellers, depending on your GST registration. Check your Etsy bill.',
    extra: 'Processing is 3% + A$0.25 on domestic orders and 4% + A$0.25 on orders from outside Australia. The calculator uses the domestic rate; switch it to 4% in "Fee rates" for an overseas order.' },
  { cc: 'DE', slug: 'germany', name: 'Germany', long: 'Germany', price: 28, ship: 4.5, cost: 8, label: 4.2,
    tax: 'Etsy charges VAT on its seller fees to EU sellers unless you have given Etsy a valid VAT number, which raises your real fee cost. Check the VAT lines on your Etsy bill.',
    extra: 'Germany has no Etsy Regulatory Operating fee at the time of writing.' },
  { cc: 'FR', slug: 'france', name: 'France', long: 'France', price: 28, ship: 5, cost: 8, label: 4.8,
    tax: 'Etsy charges VAT on its seller fees to EU sellers unless you have given Etsy a valid VAT number, which raises your real fee cost. Check the VAT lines on your Etsy bill.',
    extra: 'France has the highest Regulatory Operating fee in the EU: it rose from 0.47% to 1.14% on 22 June 2026.' },
  { cc: 'IT', slug: 'italy', name: 'Italy', long: 'Italy', price: 28, ship: 6, cost: 8, label: 5.5,
    tax: 'Etsy charges VAT on its seller fees to EU sellers unless you have given Etsy a valid VAT number, which raises your real fee cost. Check the VAT lines on your Etsy bill.',
    extra: 'Italy\u2019s Regulatory Operating fee rose from 0.32% to 0.80% on 22 June 2026.' },
  { cc: 'ES', slug: 'spain', name: 'Spain', long: 'Spain', price: 28, ship: 5, cost: 8, label: 4.6,
    tax: 'Etsy charges VAT on its seller fees to EU sellers unless you have given Etsy a valid VAT number, which raises your real fee cost. Check the VAT lines on your Etsy bill.',
    extra: 'Spain\u2019s Regulatory Operating fee rose from 0.72% to 0.88% on 22 June 2026.' },
  { cc: 'NL', slug: 'netherlands', name: 'the Netherlands', long: 'the Netherlands', price: 28, ship: 5, cost: 8, label: 4.6,
    tax: 'Etsy charges VAT on its seller fees to EU sellers unless you have given Etsy a valid VAT number, which raises your real fee cost. Check the VAT lines on your Etsy bill.',
    extra: 'The Netherlands has no Etsy Regulatory Operating fee at the time of writing.' },
  { cc: 'IN', slug: 'india', name: 'India', long: 'India', price: 1200, ship: 100, cost: 350, label: 90,
    tax: 'Etsy charges GST on its seller fees in India. Check your Etsy bill for the exact amount.',
    extra: 'India\u2019s Regulatory Operating fee was cut to 0.05% on 22 June 2026. Indian seller rates change more often than most, so confirm them in your Etsy Payment account.' },
];

const fmt = (n, cur) => new Intl.NumberFormat('en-US', { style: 'currency', currency: cur, currencyDisplay: 'narrowSymbol', minimumFractionDigits: cur === 'INR' ? 0 : 2, maximumFractionDigits: 2 }).format(n);

/** Re-target the base Etsy form HTML to one country. */
function retarget(form, p, cap, cc) {
  const setVal = (html, name, v) => html.replace(new RegExp(`(name="${name}" value=")[^"]*(")`), `$1${v}$2`);
  let f = form.replace('<option value="US" selected>', '<option value="US">').replace(`<option value="${cc}">`, `<option value="${cc}" selected>`);
  f = setVal(f, 'listing', p.listing);
  f = setVal(f, 'procPct', p.procPct);
  f = setVal(f, 'procFixed', p.procFixed);
  f = setVal(f, 'regPct', p.regPct);
  f = setVal(f, 'offsiteCap', cap);
  return f;
}

export const etsyCountryTools = COUNTRIES.map((c) => {
  const p = ETSY_COUNTRIES[c.cc];
  const cur = p.currency;
  const cap = CAP[cur];
  const m = (n) => fmt(n, cur);
  let form = retarget(base.form, p, cap, c.cc);
  // Local example numbers as defaults.
  for (const [k, v] of [['price', c.price], ['shipping', c.ship], ['itemCost', c.cost], ['shippingCost', c.label], ['otherCost', cur === 'INR' ? 40 : 0.8], ['target', cur === 'INR' ? 400 : 15]]) {
    form = form.replace(new RegExp(`(name="${k}" value=")[^"]*(")`), `$1${v}$2`);
  }
  const ex = etsyFees({ price: c.price, qty: 1, shipping: c.ship, ...p, offsite: 'none' });
  const exAd = etsyFees({ price: c.price, qty: 1, shipping: c.ship, ...p, offsite: 'small', offsiteCap: cap });
  const rev = c.price + c.ship;
  const pct = (x) => `${(x * 100).toFixed(1)}%`;
  const others = COUNTRIES.filter((o) => o.cc !== c.cc);
  return {
    ...base,
    slug: `etsy-fee-calculator-${c.slug}`,
    parent: 'etsy-fee-calculator',
    key: `etsy-${c.cc}`,
    crumb: `Etsy fees ${c.name.replace(/^the /, '')}`,
    title: `Etsy Fee Calculator ${c.name.replace(/^the /, '')} (2026): Fees & Profit in ${cur}`,
    description: `Etsy fees for sellers in ${c.long} (Dec 2026): ${p.procPct}% + ${m(p.procFixed)} processing, 6.5% transaction${p.regPct ? `, ${p.regPct}% regulatory fee` : ''}. Calculate fees and profit in ${cur}.`,
    h1: `Etsy fee calculator for ${c.long}`,
    lede: `Every Etsy fee for a seller whose payment account is in ${c.long}, in ${cur}: what Etsy keeps, what reaches your bank, and the price you need for the profit you want.`,
    form,
    related: ['etsy-fee-calculator', 'handmade-pricing-calculator', 'markup-margin-calculator'],
    content: `
<h2>Etsy fees in ${c.long} (December 2026)</h2>
<table>
<thead><tr><th>Fee</th><th>Rate for ${c.long}</th><th>Charged on</th></tr></thead>
<tbody>
<tr><td>Listing fee</td><td>US$0.20 (≈ ${m(p.listing)})</td><td>Each listing, and each extra unit sold</td></tr>
<tr><td>Transaction fee</td><td>6.5%</td><td>Item price plus shipping and gift wrap</td></tr>
<tr><td>Payment processing</td><td>${p.procPct}% + ${m(p.procFixed)}${p.procIntlPct !== p.procPct ? ` (${p.procIntlPct}% on international orders)` : ''}</td><td>Order total</td></tr>
<tr><td>Regulatory operating fee</td><td>${p.regPct ? `${p.regPct}%` : 'None'}</td><td>Item price plus shipping</td></tr>
<tr><td>Offsite Ads</td><td>${ETSY_OFFSITE_PCT.small}% (or ${ETSY_OFFSITE_PCT.large}% over US$10k yearly sales)</td><td>Only sales from Etsy\u2019s ads on other sites; capped at US$100 (≈ ${m(cap)})</td></tr>
<tr><td>Currency conversion</td><td>2.5%</td><td>Only if you list in a currency other than ${cur}</td></tr>
</tbody></table>
<p>${c.extra}</p>
<h2>Worked example</h2>
<p>A ${m(c.price)} item with ${m(c.ship)} shipping (order total ${m(rev)}), no Offsite Ad:</p>
<table>
<thead><tr><th>Fee</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Listing</td><td>${m(ex.listing)}</td></tr>
<tr><td>Transaction (6.5% of ${m(rev)})</td><td>${m(ex.transaction)}</td></tr>
<tr><td>Processing (${p.procPct}% of ${m(rev)} + ${m(p.procFixed)})</td><td>${m(ex.processing)}</td></tr>
${p.regPct ? `<tr><td>Regulatory (${p.regPct}%)</td><td>${m(ex.regulatory)}</td></tr>` : ''}
<tr><td><strong>Total Etsy fees</strong></td><td><strong>${m(ex.totalFees)} (${pct(ex.feePctOfRevenue)})</strong></td></tr>
<tr><td>With a 15% Offsite Ads fee</td><td>${m(exAd.totalFees)} (${pct(exAd.feePctOfRevenue)})</td></tr>
</tbody></table>
<h2>Tax on Etsy\u2019s fees</h2>
<p>${c.tax} The calculator shows fees before any tax Etsy charges on them. See Etsy\u2019s guide to <a href="https://help.etsy.com/hc/en-us/articles/360040584433-How-VAT-Is-Collected-on-Seller-Fees" rel="noopener">how VAT is collected on seller fees</a>.</p>
<h2>Where these rates come from</h2>
<p>Rates were checked against Etsy\u2019s announcements and 2026 fee summaries in December 2026. Etsy changes fees, and the fee lines in your Etsy Payment account are the final word. If they differ, open <strong>Fee rates</strong> above and type your numbers in. See Etsy\u2019s <a href="https://help.etsy.com/hc/en-us/articles/115014483627" rel="noopener">fees and taxes help page</a>.</p>
<h2>Other countries</h2>
<p><a href="${R}tools/etsy-fee-calculator/">United States</a> · ${others.map((o) => `<a href="${R}tools/etsy-fee-calculator-${o.slug}/">${o.name.replace(/^the /, 'The ')}</a>`).join(' · ')}</p>`,
    faq: [
      { q: `How much does Etsy take per sale in ${c.long}?`, a: `Without Offsite Ads, about ${(6.5 + p.procPct + p.regPct).toFixed(2)}% of the order total plus around ${m(p.listing + p.procFixed)} in fixed fees. On a ${m(rev)} order that is ${m(ex.totalFees)}, or ${pct(ex.feePctOfRevenue)}. An Offsite Ads sale costs another 12\u201315%.` },
      { q: `Do fees depend on where my buyer is?`, a: `Mostly no: Etsy sets processing fees by the country of your payment account. ${p.procIntlPct !== p.procPct ? `The exception for ${c.long} is that orders from abroad are charged ${p.procIntlPct}% instead of ${p.procPct}%.` : `The 2.5% conversion fee applies only if you list in a currency other than ${cur}.`}` },
      { q: 'Are these fees before or after tax?', a: `Before. ${c.tax}` },
    ],
  };
});

export const etsyCountryLinks = COUNTRIES.map((c) => ({ slug: `etsy-fee-calculator-${c.slug}`, name: c.name.replace(/^the /, 'The ') }));
