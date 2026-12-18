import * as C from './calc.js';
import { money, setCurrency, getCurrency, store, toast, saveProduct } from './app.js';

/* ---------------- tool definitions ---------------- */

const channelFee = (s) => {
  if (s.channel === 'custom') return { feePct: +s.feePct || 0, feeFixed: +s.feeFixed || 0 };
  const c = C.CHANNELS[s.channel] || C.CHANNELS.none;
  return { feePct: c.pct, feeFixed: c.fixed };
};

function pricingWarn(r, s) {
  if (!Number.isFinite(r.retail)) return 'Your target margin plus platform fees adds up to 100% or more, so no price can reach it. Lower the margin.';
  if (r.profit < 0) return 'At this retail price you lose money on each sale after fees. Raise the multipliers or margin.';
  if (r.hourly !== null && +s.rate > 0 && r.hourly < +s.rate) return 'Your real pay per hour is below the hourly rate you set. Fees are eating your labor; raise the price.';
  return '';
}

const priced = (s, materials, extra = {}) => {
  const r = C.priceProduct({ ...s, ...channelFee(s), materials, ...extra });
  return { out: r, warn: pricingWarn(r, s), save: { cost: r.cost, wholesale: r.wholesale, retail: r.retail, profit: r.profit, hourly: r.hourly } };
};

const ETSY_CAP = { USD: 100, GBP: 80, EUR: 92, CAD: 140, AUD: 155, INR: 8800 };
const ETSY_NOTES = {
  CA: C.ETSY_COUNTRIES.CA.note + ' Processing is 4% + CA$0.25 on orders from outside Canada and the US.',
  AU: 'Processing shown is the domestic rate. Orders from outside Australia are charged 4% + A$0.25.',
  IN: 'Indian seller rates vary more often than others. Check your Payment account fee lines.',
};

const TOOLS = {
  quick: {
    compute(s) {
      const r = C.priceProduct({ materials: s.materials, hours: s.hours, rate: s.rate, overheadPct: 10, packaging: 1, method: 'multiplier', wholesaleX: 2, retailX: 2, rounding: 'none' });
      return { out: r };
    },
  },
  pricing: {
    label: 'Handmade pricing',
    compute(s) { return priced(s, C.sumMaterials(s.materials)); },
  },
  crochet: {
    label: 'Crochet & knitting',
    compute(s) {
      const y = C.yarnCost(s);
      const p = priced(s, y.materials);
      return { ...p, out: { ...p.out, ...y, materials: y.materials } };
    },
  },
  candle: {
    label: 'Candles',
    ui(s, form) {
      const m = s.units === 'metric';
      form.querySelectorAll('[data-unit-cap]').forEach((e) => (e.textContent = m ? 'ml' : 'fl oz'));
      form.querySelectorAll('[data-unit-wax]').forEach((e) => (e.textContent = m ? 'per kg' : 'per lb'));
      form.querySelectorAll('[data-unit-frag]').forEach((e) => (e.textContent = m ? 'per 100 g' : 'per oz'));
    },
    onUnits(form, s) {
      // Convert the unit-bearing fields so switching units keeps the same candle.
      const to = s.units;
      const f = (n) => form.elements[n];
      const conv = (n, k) => { const v = parseFloat(f(n).value); if (Number.isFinite(v)) f(n).value = +(v * k).toFixed(2); };
      if (to === 'metric') { conv('capacity', 29.5735); conv('waxPrice', 2.20462); conv('fragPrice', 3.5274); }
      else { conv('capacity', 1 / 29.5735); conv('waxPrice', 1 / 2.20462); conv('fragPrice', 1 / 3.5274); }
    },
    compute(s) {
      const c = C.candle(s);
      const p = priced(s, c.materials, { hours: (+s.hours || 0) / c.count });
      const m = s.units === 'metric';
      return {
        ...p,
        out: {
          ...p.out, ...c, materials: c.materials,
          waxPer: m ? `${c.waxG} g` : `${c.waxOz} oz (${c.waxG} g)`,
          fragPer: m ? `${c.fragG} g` : `${c.fragOz} oz (${c.fragG} g)`,
          batchWax: m ? `${c.batchWaxKg} kg` : `${c.batchWaxLb} lb (${c.batchWaxKg} kg)`,
          batchFrag: m ? `${c.batchFragG} g` : `${c.batchFragOz} oz (${c.batchFragG} g)`,
        },
      };
    },
  },
  resin: {
    label: 'Resin',
    ui(s, form) {
      const m = s.units === 'metric';
      form.querySelectorAll('[data-unit-len]').forEach((e) => (e.textContent = m ? 'cm' : 'in'));
      form.querySelectorAll('[data-unit-vol]').forEach((e) => (e.textContent = m ? 'ml' : 'fl oz'));
    },
    onUnits(form, s) {
      const to = s.units;
      const f = (n) => form.elements[n];
      const conv = (n, k) => { const v = parseFloat(f(n).value); if (Number.isFinite(v)) f(n).value = +(v * k).toFixed(3); };
      const len = to === 'metric' ? 2.54 : 1 / 2.54;
      const vol = to === 'metric' ? 29.5735 : 1 / 29.5735;
      ['length', 'width', 'diameter', 'depth'].forEach((n) => conv(n, len));
      ['volume', 'kitSize'].forEach((n) => conv(n, vol));
    },
    compute(s) {
      const r = C.resinVolume(s);
      const m = s.units === 'metric';
      const p = priced(s, r.costPerPiece + (+s.extras || 0));
      const fmtMl = (ml, oz) => (m ? `${ml.toLocaleString('en-US')} ml` : `${oz} fl oz (${ml.toLocaleString('en-US')} ml)`);
      return {
        ...p,
        warn: (+s.depth > (m ? 1.3 : 0.5) && s.shape !== 'volume') ? 'That is a thick layer. Check your resin\u2019s maximum pour depth: coating resins usually need layers of about 1/8 in (3 mm); use a deep-pour formula for thick castings.' : '',
        out: {
          ...p.out, ...r,
          volMain: m ? (r.ml >= 1000 ? `${r.liters} L` : `${r.ml} ml`) : `${r.flOz} fl oz`,
          resinCost: r.cost,
          partA: fmtMl(r.partAml, r.partAoz), partB: fmtMl(r.partBml, r.partBoz),
        },
        save: { ...p.save },
      };
    },
  },
  jewelry: {
    label: 'Jewelry',
    compute(s) {
      const metal = C.round2((+s.metalGrams || 0) * (+s.metalPrice || 0));
      const other = C.sumMaterials(s.materials);
      const p = priced(s, metal + other);
      return { ...p, out: { ...p.out, metal, otherMaterials: C.round2(other) } };
    },
  },
  soap: {
    label: 'Soap',
    compute(s) {
      const bars = Math.max(1, Math.round(+s.bars || 1));
      const batch = C.sumMaterials(s.materials);
      const per = batch / bars;
      const p = priced(s, per + (+s.perBar || 0), { hours: (+s.hours || 0) / bars });
      return { ...p, out: { ...p.out, batch: C.round2(batch), perBarIngredients: C.round2(per) } };
    },
  },
  print3d: {
    label: '3D printing',
    compute(s) {
      const r = C.print3d(s);
      const { feePct, feeFixed } = channelFee(s);
      const sale = C.saleNet(r.price, r.cost, feePct, feeFixed);
      const perPrintHour = +s.hours > 0 ? C.round2(sale.profit / +s.hours) : null;
      return {
        out: { ...r, fees: sale.fees, profit: sale.profit, perPrintHour },
        warn: sale.profit < 0 ? 'This price loses money after fees. Raise the markup.' : '',
        save: { cost: r.cost, wholesale: null, retail: r.price, profit: sale.profit, hourly: null },
      };
    },
  },
  etsy: {
    label: 'Etsy fees',
    currency: (s) => C.ETSY_COUNTRIES[s.country]?.currency || 'USD',
    onCountry(form, s) {
      const p = C.ETSY_COUNTRIES[s.country];
      if (!p) return;
      const set = (n, v) => { if (form.elements[n]) form.elements[n].value = v; };
      set('listing', p.listing); set('procPct', p.procPct); set('procFixed', p.procFixed); set('regPct', p.regPct);
      set('offsiteCap', ETSY_CAP[p.currency] ?? 100);
    },
    ui(s, form) {
      const note = form.querySelector('[data-country-note]');
      const text = ETSY_NOTES[s.country] || '';
      note.textContent = text;
      note.hidden = !text;
    },
    compute(s) {
      const f = C.etsyFees(s);
      const needed = C.etsyPriceForProfit(s, s.target);
      const neededAds = C.etsyPriceForProfit({ ...s, offsite: s.offsite === 'large' ? 'large' : 'small' }, s.target);
      return {
        out: { ...f, needed, neededAds },
        warn: f.profit < 0 ? 'This order loses money after Etsy fees and your costs.' : '',
      };
    },
  },
  markup: {
    ui(s, form) {
      form.querySelectorAll('[data-mode-suffix]').forEach((e) => (e.textContent = s.mode === 'price' ? currencySymbol(getCurrency()) : '%'));
    },
    compute(s) {
      const r = C.markupMargin(s);
      return { out: r, warn: s.mode === 'margin' && +s.value >= 100 ? 'Margin must be below 100%.' : '' };
    },
  },
  hourly: { compute(s) { return { out: C.hourlyRate(s) }; } },
  fair: {
    compute(s) {
      const r = C.craftFair(s);
      return { out: r, warn: r.units === Infinity ? 'Each sale loses money after costs and card fees, so you can never break even. Raise prices or lower costs.' : '' };
    },
  },
};

/* ---------------- form engine ---------------- */

function readState(form) {
  const s = {};
  for (const el of form.elements) {
    if (!el.name || el.closest('template')) continue;
    if (el.type === 'radio') { if (el.checked) s[el.name] = el.value; continue; }
    if (el.type === 'checkbox') { s[el.name] = el.checked; continue; }
    s[el.name] = el.value;
  }
  form.querySelectorAll('[data-rows]').forEach((box) => {
    s[box.dataset.rows] = [...box.querySelectorAll('.rows-body .row')].map((row) => {
      const o = {};
      row.querySelectorAll('[data-k]').forEach((i) => (o[i.dataset.k] = i.value));
      return o;
    });
  });
  return s;
}

function writeState(form, s) {
  for (const el of form.elements) {
    if (!el.name || !(el.name in s) || el.closest('template')) continue;
    const v = s[el.name];
    if (el.type === 'radio') el.checked = el.value === String(v);
    else if (el.type === 'checkbox') el.checked = v === true || v === 'true' || v === '1';
    else if (el.tagName === 'SELECT') { if ([...el.options].some((o) => o.value === String(v))) el.value = v; }
    else el.value = v;
  }
  form.querySelectorAll('[data-rows]').forEach((box) => {
    const rows = s[box.dataset.rows];
    if (Array.isArray(rows)) setRows(box, rows);
  });
}

function setRows(box, rows) {
  const body = box.querySelector('.rows-body');
  body.innerHTML = '';
  rows.slice(0, 40).forEach((r) => addRow(box, r));
  if (!rows.length) addRow(box, {});
}
function addRow(box, data = {}) {
  const tpl = box.querySelector('template');
  const row = tpl.content.firstElementChild.cloneNode(true);
  row.querySelectorAll('[data-k]').forEach((i) => { if (data[i.dataset.k] != null) i.value = data[i.dataset.k]; });
  if (data.qty == null) row.querySelector('[data-k="qty"]').value = 1;
  box.querySelector('.rows-body').appendChild(row);
  refreshCurrency(row);
  return row;
}

function showWhen(form, s) {
  form.querySelectorAll('[data-show-when]').forEach((el) => {
    const [k, v] = el.dataset.showWhen.split('=');
    el.hidden = !v.split('|').includes(String(s[k]));
  });
  document.querySelectorAll('.results [data-show-when]').forEach((el) => {
    const [k, v] = el.dataset.showWhen.split('=');
    el.hidden = !v.split('|').includes(String(s[k]));
  });
}

let CUR = null; // per-tool currency override (Etsy follows the seller country)
const activeCurrency = () => CUR || getCurrency();

function refreshCurrency(scope = document) {
  const sym = currencySymbol(activeCurrency());
  scope.querySelectorAll('[data-cur]').forEach((e) => (e.textContent = sym));
}
function currencySymbol(code) {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: code, currencyDisplay: 'narrowSymbol' }).formatToParts(0).find((p) => p.type === 'currency').value;
  } catch { return code; }
}

function fmt(v, kind) {
  if (v === null || v === undefined || v === '') return '\u2014';
  if (kind === 'text') return String(v);
  if (typeof v === 'number' && !Number.isFinite(v)) return 'Not possible';
  switch (kind) {
    case 'money': return money(v, activeCurrency());
    case 'pct': return `${(v * 100).toFixed(1)}%`;
    case 'pctRaw': return `${(+v).toFixed(1)}%`;
    case 'int': return Math.round(v).toLocaleString('en-US');
    case 'ml': return `${v.toLocaleString('en-US')} ml`;
    case 'floz': return `${v.toLocaleString('en-US')} fl oz`;
    case 'l': return `${v} L`;
    case 'gal': return `${v} gal`;
    case 'g': return `${v.toLocaleString('en-US')} g`;
    default: return String(v);
  }
}

function render(scope, out) {
  scope.querySelectorAll('[data-out]').forEach((el) => {
    const k = el.dataset.out;
    if (!(k in out)) return;
    const v = out[k];
    el.textContent = fmt(v, el.dataset.fmt);
    el.classList.toggle('neg', typeof v === 'number' && v < 0 && el.dataset.fmt !== 'text');
  });
}

function initForm(form) {
  const name = form.dataset.tool;
  const def = TOOLS[name];
  if (!def) return;
  const isQuick = name === 'quick';
  const scope = isQuick ? form : document;
  const key = `tool:${form.dataset.key || name}`;

  // Default rows
  form.querySelectorAll('[data-rows]').forEach((box) => setRows(box, JSON.parse(box.dataset.default || '[]')));
  const defaults = readState(form);

  // Restore: URL > saved > defaults
  const params = new URLSearchParams(location.search);
  let initial = null;
  if (!isQuick && params.size) {
    initial = {};
    for (const [k, v] of params) {
      if (k === 'materials') { try { initial[k] = JSON.parse(v); } catch { /* ignore */ } } else initial[k] = v;
    }
    if (initial.currency) setCurrency(initial.currency);
  } else {
    initial = store.get(key);
  }
  if (initial) writeState(form, initial);
  const cur = form.elements.currency;
  if (cur) {
    if (!(initial && initial.currency && params.size)) cur.value = getCurrency();
    if (!cur.value) cur.value = 'USD';
  }
  refreshCurrency();

  let lastUnits = readState(form).units;
  let lastCountry = readState(form).country;

  const update = (ev) => {
    let s = readState(form);
    if (ev && ev.target && ev.target.name === 'currency') { setCurrency(s.currency); refreshCurrency(); }
    if (def.onUnits && s.units !== lastUnits) { def.onUnits(form, s); lastUnits = s.units; s = readState(form); }
    if (def.onCountry && s.country !== lastCountry && ev) { def.onCountry(form, s); lastCountry = s.country; refreshCurrency(); s = readState(form); }
    if (def.currency) { CUR = def.currency(s); refreshCurrency(); }
    showWhen(form, s);
    def.ui?.(s, form);
    const res = def.compute(s);
    render(scope, { ...(Array.isArray(s.materials) ? { rowsTotal: C.round2(C.sumMaterials(s.materials)) } : {}), ...res.out });
    if (!isQuick) {
      const w = document.querySelector('[data-warn]');
      if (w) { w.textContent = res.warn || ''; w.hidden = !res.warn; }
    }
    store.set(key, s);
    if (isQuick) {
      const a = form.querySelector('[data-carry]');
      if (a) {
        const u = new URL(a.href, location.href);
        u.search = new URLSearchParams({ materials: JSON.stringify([{ name: 'Materials', cost: s.materials, qty: 1 }]), hours: s.hours, rate: s.rate, currency: getCurrency() }).toString();
        a.href = u.toString();
      }
    }
    form._last = { s, res };
  };

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add-row]');
    if (add) { const row = addRow(add.closest('[data-rows]')); row.querySelector('input').focus(); update(); }
    const del = e.target.closest('[data-del-row]');
    if (del) {
      const box = del.closest('[data-rows]');
      del.closest('.row').remove();
      if (!box.querySelector('.rows-body .row')) addRow(box, {});
      update();
    }
  });

  if (!isQuick) {
    const results = document.querySelector('.results');
    results?.addEventListener('click', async (e) => {
      if (e.target.closest('[data-copy-link]')) {
        const s = readState(form);
        const p = new URLSearchParams();
        for (const [k, v] of Object.entries(s)) p.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
        const url = `${location.origin}${location.pathname}?${p}`;
        history.replaceState(null, '', url);
        try { await navigator.clipboard.writeText(url); toast(results, 'Link copied. It contains the numbers above.'); }
        catch { toast(results, 'Link is in your address bar. Copy it from there.'); }
      }
      if (e.target.closest('[data-print]')) window.print();
      if (e.target.closest('[data-reset]')) {
        store.del(key);
        writeState(form, defaults);
        if (form.elements.currency) form.elements.currency.value = getCurrency();
        history.replaceState(null, '', location.pathname);
        lastUnits = readState(form).units; lastCountry = readState(form).country;
        update();
        toast(results, 'Reset to the example numbers.');
      }
      if (e.target.closest('[data-save]')) {
        const input = results.querySelector('[data-save-name]');
        const nm = input.value.trim();
        if (!nm) { input.focus(); toast(results, 'Give the product a name first.'); return; }
        const { s, res } = form._last;
        const p = new URLSearchParams();
        for (const [k, v] of Object.entries(s)) p.set(k, typeof v === 'object' ? JSON.stringify(v) : String(v));
        saveProduct({ name: nm, tool: def.label || name, currency: activeCurrency(), url: `${location.pathname}?${p}`, ...res.save });
        input.value = '';
        toast(results, `Saved "${nm}" to My products.`);
        const hint = results.querySelector('[data-save-hint]');
        if (hint) hint.hidden = false;
      }
    });
  }
  update();
}

document.querySelectorAll('form[data-tool]').forEach(initForm);

// Mobile: floating headline result, hidden while the results panel is on screen.
const sum = document.querySelector('[data-mobile-sum]');
const panel = document.querySelector('.results');
if (sum && panel && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => sum.classList.toggle('is-hidden', e.isIntersecting), { threshold: 0.15 }).observe(panel);
}
