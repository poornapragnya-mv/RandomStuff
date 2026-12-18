import { esc, R, icon, TOOL_LIST, toolBySlug, faqHtml, workbookCta, adSlot } from './layout.mjs';
import config from '../config.mjs';

let uid = 0;
const id = (name) => `f-${name}-${++uid}`;

/** Number / text / select field. */
export function field(o) {
  const fid = id(o.name);
  const help = o.help ? `<p class="help" id="${fid}-h">${o.help}</p>` : '';
  const describedby = o.help ? ` aria-describedby="${fid}-h"` : '';
  const show = o.showWhen ? ` data-show-when="${esc(o.showWhen)}"` : '';
  const cls = `field${o.wide ? ' field-wide' : ''}${o.cls ? ' ' + o.cls : ''}`;
  if (o.options) {
    return `<div class="${cls}"${show}><label for="${fid}">${o.label}</label>
<select id="${fid}" name="${o.name}"${describedby}>${o.options
      .map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(o.value) ? ' selected' : ''}>${esc(l)}</option>`)
      .join('')}</select>${help}</div>`;
  }
  if (o.type === 'checkbox') {
    return `<div class="${cls} field-check"${show}><input type="checkbox" id="${fid}" name="${o.name}"${o.value ? ' checked' : ''}${describedby}><label for="${fid}">${o.label}</label>${help}</div>`;
  }
  const type = o.type || 'number';
  const attrs = type === 'number'
    ? ` inputmode="decimal" step="${o.step ?? 'any'}" min="${o.min ?? 0}"${o.max != null ? ` max="${o.max}"` : ''}`
    : '';
  const pre = o.money ? '<span class="affix" data-cur>$</span>' : o.prefix ? `<span class="affix">${o.prefix}</span>` : '';
  const suf = o.suffix ? `<span class="affix affix-end">${o.suffix}</span>` : '';
  return `<div class="${cls}"${show}><label for="${fid}">${o.label}</label>
<div class="input${pre ? ' has-pre' : ''}${suf ? ' has-suf' : ''}">${pre}<input type="${type}" id="${fid}" name="${o.name}" value="${esc(o.value ?? '')}"${attrs}${o.placeholder ? ` placeholder="${esc(o.placeholder)}"` : ''}${describedby}>${suf}</div>${help}</div>`;
}

/** Segmented radio control. */
export function segmented(name, label, options, value, help = '') {
  const gid = id(name);
  return `<fieldset class="field field-wide seg-field"><legend>${label}</legend><div class="segmented" role="radiogroup">${options
    .map(([v, l]) => {
      const rid = id(name + v);
      return `<input type="radio" id="${rid}" name="${name}" value="${esc(v)}"${v === value ? ' checked' : ''}><label for="${rid}">${l}</label>`;
    })
    .join('')}</div>${help ? `<p class="help" id="${gid}-h">${help}</p>` : ''}</fieldset>`;
}

export const currencyField = (value = 'USD') =>
  field({
    name: 'currency', label: 'Currency', value, cls: 'field-currency',
    options: [['USD', 'US dollar ($)'], ['GBP', 'British pound (£)'], ['EUR', 'Euro (€)'], ['CAD', 'Canadian dollar (CA$)'], ['AUD', 'Australian dollar (A$)'], ['NZD', 'New Zealand dollar (NZ$)'], ['INR', 'Indian rupee (₹)'], ['ZAR', 'South African rand (R)'], ['SGD', 'Singapore dollar (S$)'], ['JPY', 'Japanese yen (¥)'], ['PHP', 'Philippine peso (₱)'], ['MXN', 'Mexican peso (MX$)'], ['BRL', 'Brazilian real (R$)']],
  });

export function group(title, inner, opts = {}) {
  return `<fieldset class="group${opts.cls ? ' ' + opts.cls : ''}"${opts.showWhen ? ` data-show-when="${esc(opts.showWhen)}"` : ''}><legend>${title}</legend><div class="fields">${inner}</div></fieldset>`;
}

export function materialsRows(defaults) {
  return `<div class="rows" data-rows="materials" data-default='${esc(JSON.stringify(defaults))}'>
  <div class="rows-head" aria-hidden="true"><span>Material</span><span>Cost per unit</span><span>Units used</span><span></span></div>
  <div class="rows-body"></div>
  <div class="rows-foot"><button type="button" class="btn btn-ghost btn-sm" data-add-row>+ Add material</button><span class="rows-total">List total: <strong data-out="rowsTotal" data-fmt="money">-</strong></span></div>
  <template><div class="row">
    <input type="text" data-k="name" aria-label="Material name" placeholder="Material">
    <div class="input has-pre"><span class="affix" data-cur>$</span><input type="number" inputmode="decimal" step="any" min="0" data-k="cost" aria-label="Cost per unit"></div>
    <input type="number" inputmode="decimal" step="any" min="0" data-k="qty" aria-label="Units used">
    <button type="button" class="row-del" data-del-row aria-label="Remove material">&times;</button>
  </div></template>
</div>`;
}

/** Shared pricing inputs (labor, overhead, sales channel, method). */
export function pricingFields(d = {}) {
  const hours = d.noHours ? '' : field({ name: 'hours', label: d.hoursLabel || 'Time to make one item', value: d.hours ?? 1, suffix: 'hours', step: 0.05, help: d.hoursHelp || '1.5 = one hour thirty minutes. Include prep, finishing, photos and packing.' });
  return group('Your time & overhead', `
${hours}
${field({ name: 'rate', label: 'Your hourly rate', value: d.rate ?? 20, money: true, step: 0.5, help: `Not sure? Use the <a href="${R}tools/maker-hourly-rate-calculator/">hourly rate calculator</a>.` })}
${field({ name: 'overheadPct', label: 'Overhead', value: d.overheadPct ?? 10, suffix: '%', step: 1, help: 'Tools, electricity, rent, software, photography. Added on top of materials and labor.' })}
${field({ name: 'packaging', label: 'Packaging per item', value: d.packaging ?? 1, money: true, step: 0.05, help: 'Box, tissue, tags, thank-you card.' })}
`) + group('How you sell & price', `
${field({ name: 'channel', label: 'Where it sells', value: d.channel || 'etsyUS', wide: true, options: [['etsyUS', 'Etsy (US seller): 9.5% + $0.45'], ['etsyUK', 'Etsy (UK seller): 10.98% + £0.36'], ['etsyEU', 'Etsy (Germany / NL seller): 10.5% + €0.48'], ['shopify', 'Own website (Shopify Payments): 2.9% + $0.30'], ['inPerson', 'In person, card reader: 2.6% + $0.15'], ['none', 'No fees (wholesale, cash)'], ['custom', 'Custom fee…']], help: `Approximate per-sale fees, excluding Offsite Ads. Need detail? Use the <a href="${R}tools/etsy-fee-calculator/">Etsy fee calculator</a>.` })}
${field({ name: 'feePct', label: 'Custom fee', value: d.feePct ?? 5, suffix: '%', showWhen: 'channel=custom' })}
${field({ name: 'feeFixed', label: 'Custom fixed fee', value: d.feeFixed ?? 0.3, money: true, showWhen: 'channel=custom' })}
${segmented('method', 'Pricing method', [['multiplier', 'Cost × multiplier'], ['margin', 'Target profit margin']], d.method || 'multiplier')}
${field({ name: 'wholesaleX', label: 'Wholesale multiplier', value: d.wholesaleX ?? 2, prefix: '×', step: 0.1, showWhen: 'method=multiplier', help: 'Wholesale = total cost × this. 2 is the common rule.' })}
${field({ name: 'retailX', label: 'Retail multiplier', value: d.retailX ?? 2, prefix: '×', step: 0.1, help: 'Retail = wholesale × this. Shops expect about 2.' })}
${field({ name: 'marginPct', label: 'Profit margin after fees', value: d.marginPct ?? 40, suffix: '%', step: 1, max: 90, showWhen: 'method=margin', help: 'Share of the retail price you keep as profit, after costs and fees.' })}
${field({ name: 'rounding', label: 'Round prices', value: d.rounding || '99', options: [['none', 'No rounding'], ['99', 'Up to .99'], ['95', 'Up to .95'], ['whole', 'Up to a whole number'], ['5', 'Up to the next 5']] })}
`);
}

export function out(label, key, fmt = 'money', o = {}) {
  return `<div class="out${o.big ? ' out-big' : ''}${o.cls ? ' ' + o.cls : ''}"${o.showWhen ? ` data-show-when="${esc(o.showWhen)}"` : ''}><dt>${label}${o.help ? `<span class="out-help">${o.help}</span>` : ''}</dt><dd data-out="${key}" data-fmt="${fmt}">-</dd></div>`;
}

export function pricingOutputs() {
  return `
<dl class="headline">
  ${out('Retail price', 'retail', 'money', { big: true })}
  ${out('Wholesale price', 'wholesale', 'money', { big: true })}
</dl>
<dl class="outs">
  ${out('Materials', 'materials')}
  ${out('Labor', 'labor')}
  ${out('Overhead', 'overhead')}
  ${out('Packaging', 'packaging')}
  ${out('Total cost per item', 'cost', 'money', { cls: 'out-total' })}
</dl>
<dl class="outs">
  ${out('Fees when sold at retail', 'fees')}
  ${out('Profit at retail', 'profit', 'money', { cls: 'out-total' })}
  ${out('Profit margin', 'margin', 'pct')}
  ${out('Profit at wholesale', 'wholesaleProfit')}
  ${out('Break-even price', 'breakEven', 'money', { help: 'Below this you lose money after fees.' })}
  ${out('Real pay per hour at retail', 'hourly', 'money', { help: 'Your labor + profit, divided by hours.' })}
</dl>`;
}

export function resultActions(save = true) {
  return `<div class="result-actions">
  ${save ? `<div class="save-row"><label class="sr-only" for="save-name">Product name</label><input type="text" id="save-name" data-save-name placeholder="Product name, e.g. Lavender jar 8oz" maxlength="80"><button type="button" class="btn btn-primary btn-sm" data-save>Save</button></div>` : ''}
  <div class="action-links"><button type="button" class="link-btn" data-copy-link>Copy link to these numbers</button><button type="button" class="link-btn" data-print>Print</button><button type="button" class="link-btn" data-reset>Reset</button></div>
  <p class="toast" role="status" aria-live="polite" data-toast></p>
  ${save ? `<p class="save-hint" data-save-hint hidden>Pricing your whole range? <a href="${R}workbook/">Get the free spreadsheet workbook →</a></p>` : ''}
</div>`;
}

export function relatedTools(slugs) {
  return `<section class="related"><h2>Related calculators</h2><div class="tool-cards tool-cards-sm">${slugs
    .map((s) => toolBySlug(s))
    .map((t) => `<a class="tool-card" href="${R}tools/${t.slug}/">${icon(t.icon)}<span class="tool-card-name">${t.name}</span><span class="tool-card-blurb">${t.blurb}</span></a>`)
    .join('')}</div></section>`;
}

/** Full tool page body. */
export function toolPage(t) {
  const m = t.outputs.match(/<dt>([^<]+)(?:<span[^>]*>[^<]*<\/span>)?<\/dt><dd data-out="(\w+)" data-fmt="(\w+)"/);
  const sum = m ? `<a class="mobile-sum" href="#res-h" data-mobile-sum><span class="mobile-sum-k">${m[1]}</span><span class="mobile-sum-v" data-out="${m[2]}" data-fmt="${m[3]}">-</span><span class="mobile-sum-go">Details ↓</span></a>` : '';
  return `${sum}
<section class="tool-hero wrap">
  <p class="eyebrow">${icon(toolBySlug(t.parent || t.slug).icon)} Free calculator · Updated ${config.updatedLabel}</p>
  <h1>${t.h1}</h1>
  <p class="lede">${t.lede}</p>
</section>
<div class="wrap tool-grid">
  <form class="calc" data-tool="${t.tool}"${t.key ? ` data-key="${t.key}"` : ''} novalidate aria-label="${esc(t.h1)} inputs">
    ${t.form}
  </form>
  <aside class="results" aria-labelledby="res-h">
    <div class="receipt">
      <h2 id="res-h" class="receipt-title">${t.resultsTitle || 'Your numbers'}</h2>
      <div class="warn" data-warn hidden></div>
      <div aria-live="polite">${t.outputs}</div>
      ${resultActions(t.save !== false)}
    </div>
  </aside>
</div>
${adSlot()}
<article class="wrap prose-wrap"><div class="prose">
${t.content}
</div>
${faqHtml(t.faq)}
${t.guide ? `<p class="read-more">${icon('book')} Read the full guide: <a href="${R}guides/${t.guide.slug}/">${t.guide.title}</a></p>` : ''}
</article>
<div class="wrap">${workbookCta()}${relatedTools(t.related)}</div>`;
}

export function toolLd(t) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: t.h1,
    url: config.siteUrl + `tools/${t.slug}/`,
    description: t.description,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any (web browser)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: config.siteName, url: config.siteUrl },
  };
}

export { TOOL_LIST };
