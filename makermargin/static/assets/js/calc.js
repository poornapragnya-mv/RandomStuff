// MakerMargin calculation core. Pure functions only: no DOM access.
// Shared by the browser tools and the Node test suite.

export const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
const num = (v, d = 0) => {
  const n = typeof v === 'number' ? v : parseFloat(v);
  return Number.isFinite(n) ? n : d;
};
const pos = (v, d = 0) => Math.max(0, num(v, d));

/* ------------------------------------------------------------------ */
/* Marketplace fee presets (approximate, user-editable in every tool) */
/* ------------------------------------------------------------------ */

// Etsy rates by the country of the seller's payment account.
// Sources checked December 2026; Etsy changes these, so every field is editable.
export const ETSY_COUNTRIES = {
  US: { label: 'United States', currency: 'USD', listing: 0.2, procPct: 3, procFixed: 0.25, procIntlPct: 3, regPct: 0 },
  GB: { label: 'United Kingdom', currency: 'GBP', listing: 0.16, procPct: 4, procFixed: 0.2, procIntlPct: 4, regPct: 0.48 },
  CA: { label: 'Canada', currency: 'CAD', listing: 0.28, procPct: 3, procFixed: 0.25, procIntlPct: 4, regPct: 0.5, note: 'Sources disagree on Canada\u2019s 2026 Regulatory Operating fee (0.50% vs 1.15%). Check the fee lines in your Etsy Payment account.' },
  AU: { label: 'Australia', currency: 'AUD', listing: 0.3, procPct: 3, procFixed: 0.25, procIntlPct: 4, regPct: 0 },
  DE: { label: 'Germany', currency: 'EUR', listing: 0.18, procPct: 4, procFixed: 0.3, procIntlPct: 4, regPct: 0 },
  FR: { label: 'France', currency: 'EUR', listing: 0.18, procPct: 4, procFixed: 0.3, procIntlPct: 4, regPct: 1.14 },
  IT: { label: 'Italy', currency: 'EUR', listing: 0.18, procPct: 4, procFixed: 0.3, procIntlPct: 4, regPct: 0.8 },
  ES: { label: 'Spain', currency: 'EUR', listing: 0.18, procPct: 4, procFixed: 0.3, procIntlPct: 4, regPct: 0.88 },
  NL: { label: 'Netherlands', currency: 'EUR', listing: 0.18, procPct: 4, procFixed: 0.3, procIntlPct: 4, regPct: 0 },
  IN: { label: 'India', currency: 'INR', listing: 17, procPct: 5, procFixed: 25, procIntlPct: 5, regPct: 0.05 },
};

export const ETSY_TRANSACTION_PCT = 6.5;
export const ETSY_OFFSITE_PCT = { small: 15, large: 12 }; // <$10k vs >=$10k yearly sales
export const ETSY_OFFSITE_CAP_USD = 100;
export const ETSY_CONVERSION_PCT = 2.5;

// Simplified per-sale fee models used by the pricing tools.
export const CHANNELS = {
  none: { label: 'No fees (wholesale, cash, friends)', pct: 0, fixed: 0 },
  etsyUS: { label: 'Etsy (US seller)', pct: 6.5 + 3, fixed: 0.2 + 0.25 },
  etsyUK: { label: 'Etsy (UK seller)', pct: 6.5 + 4 + 0.48, fixed: 0.16 + 0.2 },
  etsyEU: { label: 'Etsy (Germany / NL seller)', pct: 6.5 + 4, fixed: 0.18 + 0.3 },
  shopify: { label: 'Own website (Shopify Payments, Basic, US)', pct: 2.9, fixed: 0.3 },
  inPerson: { label: 'In person (card reader)', pct: 2.6, fixed: 0.15 },
  custom: { label: 'Custom fee', pct: 0, fixed: 0 },
};

/* ------------------------------------------------------------------ */
/* Generic pricing                                                     */
/* ------------------------------------------------------------------ */

export function sumMaterials(rows = []) {
  return rows.reduce((t, r) => t + pos(r.cost) * pos(r.qty, 1), 0);
}

export function roundPrice(p, mode = 'none') {
  if (!(p > 0)) return 0;
  switch (mode) {
    case 'whole': return Math.ceil(p - 1e-9);
    case '99': return Math.ceil(p + 0.01 - 1e-9) - 0.01;
    case '95': return Math.ceil(p + 0.05 - 1e-9) - 0.05;
    case '5': return Math.ceil(p / 5 - 1e-9) * 5;
    default: return round2(p);
  }
}

/** Net profit of one sale after a percentage + fixed fee. */
export function saleNet(price, cost, feePct = 0, feeFixed = 0) {
  const fees = price > 0 ? price * (feePct / 100) + feeFixed : 0;
  return { fees: round2(fees), profit: round2(price - fees - cost) };
}

/** Lowest price at which a sale breaks even after fees. */
export function breakEvenPrice(cost, feePct = 0, feeFixed = 0) {
  const k = 1 - feePct / 100;
  if (k <= 0) return Infinity;
  return round2((cost + feeFixed) / k);
}

/**
 * Turn costs into wholesale and retail prices.
 * method 'multiplier': wholesale = cost x wholesaleX; retail = wholesale x retailX
 * method 'margin':     retail priced so profit after fees = margin% of retail;
 *                      wholesale = retail / retailX
 */
export function priceProduct(input) {
  const materials = pos(input.materials);
  const hours = pos(input.hours);
  const rate = pos(input.rate);
  const labor = hours * rate;
  const overheadPct = pos(input.overheadPct);
  const overhead = (materials + labor) * (overheadPct / 100);
  const packaging = pos(input.packaging);
  const cost = materials + labor + overhead + packaging;
  const feePct = pos(input.feePct);
  const feeFixed = pos(input.feeFixed);
  const wholesaleX = pos(input.wholesaleX, 2) || 2;
  const retailX = pos(input.retailX, 2) || 2;
  const rounding = input.rounding || 'none';

  let wholesale;
  let retail;
  if (input.method === 'margin') {
    const m = Math.min(pos(input.marginPct, 40), 95) / 100;
    const k = 1 - m - feePct / 100;
    retail = k > 0 ? (cost + feeFixed) / k : Infinity;
    wholesale = retail / retailX;
  } else {
    wholesale = cost * wholesaleX;
    retail = wholesale * retailX;
  }
  retail = Number.isFinite(retail) ? roundPrice(retail, rounding) : Infinity;
  wholesale = Number.isFinite(wholesale) ? roundPrice(wholesale, rounding === 'none' ? 'none' : rounding === '5' ? 'whole' : rounding) : Infinity;

  const sale = Number.isFinite(retail) ? saleNet(retail, cost, feePct, feeFixed) : { fees: 0, profit: 0 };
  const wholesaleProfit = Number.isFinite(wholesale) ? round2(wholesale - cost) : 0;
  const margin = retail > 0 && Number.isFinite(retail) ? sale.profit / retail : 0;
  // What you actually earn per hour of making when selling at retail: your labor line + profit.
  const hourly = hours > 0 ? (labor + sale.profit) / hours : null;
  const hourlyWholesale = hours > 0 ? (labor + wholesaleProfit) / hours : null;

  return {
    materials: round2(materials), labor: round2(labor), overhead: round2(overhead), packaging: round2(packaging),
    cost: round2(cost), wholesale, retail,
    fees: sale.fees, profit: sale.profit, margin, wholesaleProfit,
    breakEven: breakEvenPrice(cost, feePct, feeFixed),
    hourly: hourly === null ? null : round2(hourly),
    hourlyWholesale: hourlyWholesale === null ? null : round2(hourlyWholesale),
  };
}

/* ------------------------------------------------------------------ */
/* Etsy fees                                                           */
/* ------------------------------------------------------------------ */

/**
 * Fees on one Etsy order (amounts in the seller's currency).
 * i: { price, qty, shipping, discountPct, procPct, procFixed, listing, regPct,
 *      offsite: 'none'|'small'|'large', offsiteCap, conversion: bool,
 *      itemCost, shippingCost, otherCost }
 */
export function etsyFees(i) {
  const qty = Math.max(1, Math.round(pos(i.qty, 1)));
  const price = pos(i.price);
  const discount = Math.min(pos(i.discountPct), 100) / 100;
  const items = price * qty * (1 - discount);
  const shipping = pos(i.shipping);
  const revenue = items + shipping;

  const listing = pos(i.listing, 0.2) * qty;
  const transaction = revenue * (ETSY_TRANSACTION_PCT / 100);
  const processing = revenue > 0 ? revenue * (pos(i.procPct) / 100) + pos(i.procFixed) : 0;
  const regulatory = revenue * (pos(i.regPct) / 100);
  let offsite = 0;
  if (i.offsite === 'small' || i.offsite === 'large') {
    offsite = revenue * (ETSY_OFFSITE_PCT[i.offsite] / 100);
    const cap = pos(i.offsiteCap, ETSY_OFFSITE_CAP_USD);
    if (cap > 0) offsite = Math.min(offsite, cap);
  }
  const conversion = i.conversion ? revenue * (ETSY_CONVERSION_PCT / 100) : 0;
  const totalFees = listing + transaction + processing + regulatory + offsite + conversion;
  const costs = pos(i.itemCost) * qty + pos(i.shippingCost) + pos(i.otherCost);
  const payout = revenue - totalFees;
  const profit = payout - costs;
  return {
    revenue: round2(revenue),
    listing: round2(listing), transaction: round2(transaction), processing: round2(processing),
    regulatory: round2(regulatory), offsite: round2(offsite), conversion: round2(conversion),
    totalFees: round2(totalFees),
    feePctOfRevenue: revenue > 0 ? totalFees / revenue : 0,
    payout: round2(payout), costs: round2(costs), profit: round2(profit),
    margin: revenue > 0 ? profit / revenue : 0,
  };
}

/** Item price (per unit) needed to reach targetProfit on an Etsy order. */
export function etsyPriceForProfit(i, targetProfit) {
  const qty = Math.max(1, Math.round(pos(i.qty, 1)));
  const discount = Math.min(pos(i.discountPct), 100) / 100;
  if (discount >= 1) return Infinity;
  const f = (ETSY_TRANSACTION_PCT + pos(i.procPct) + pos(i.regPct) + (i.conversion ? ETSY_CONVERSION_PCT : 0)) / 100;
  const offPct = i.offsite === 'small' || i.offsite === 'large' ? ETSY_OFFSITE_PCT[i.offsite] / 100 : 0;
  const shipping = pos(i.shipping);
  const fixed = pos(i.listing, 0.2) * qty + pos(i.procFixed);
  const costs = pos(i.itemCost) * qty + pos(i.shippingCost) + pos(i.otherCost);
  const target = num(targetProfit);
  // Uncapped offsite ads first.
  let k = 1 - f - offPct;
  if (k <= 0) return Infinity;
  let revenue = (target + costs + fixed) / k;
  const cap = pos(i.offsiteCap, ETSY_OFFSITE_CAP_USD);
  if (offPct > 0 && cap > 0 && revenue * offPct > cap) {
    k = 1 - f;
    revenue = (target + costs + fixed + cap) / k;
  }
  const items = revenue - shipping;
  const unit = items / (qty * (1 - discount));
  return unit > 0 ? Math.ceil(unit * 100 - 1e-6) / 100 : 0;
}

/* ------------------------------------------------------------------ */
/* Markup & margin                                                     */
/* ------------------------------------------------------------------ */

export function markupMargin({ cost, mode, value }) {
  const c = pos(cost);
  const v = num(value);
  let price;
  if (mode === 'markup') price = c * (1 + v / 100);
  else if (mode === 'margin') price = v < 100 ? c / (1 - v / 100) : Infinity;
  else price = pos(value);
  const profit = price - c;
  return {
    price: Number.isFinite(price) ? round2(price) : Infinity,
    profit: Number.isFinite(profit) ? round2(profit) : Infinity,
    markupPct: c > 0 ? (profit / c) * 100 : null,
    marginPct: price > 0 && Number.isFinite(price) ? (profit / price) * 100 : null,
  };
}
export const markupToMargin = (m) => (m / (100 + m)) * 100;
export const marginToMarkup = (g) => (g < 100 ? (g / (100 - g)) * 100 : Infinity);

/* ------------------------------------------------------------------ */
/* Maker hourly rate                                                   */
/* ------------------------------------------------------------------ */

export function hourlyRate(i) {
  const income = pos(i.income);
  const expenses = pos(i.expenses);
  const tax = Math.min(pos(i.taxPct), 90) / 100;
  const weeks = Math.max(0, 52 - pos(i.weeksOff));
  const hoursWeek = pos(i.hoursPerWeek);
  const making = Math.min(pos(i.makingPct, 100), 100) / 100;
  const gross = income / (1 - tax) + expenses;
  const totalHours = weeks * hoursWeek;
  const makingHours = totalHours * making;
  return {
    gross: round2(gross),
    totalHours: Math.round(totalHours),
    makingHours: Math.round(makingHours),
    perHourWorked: totalHours > 0 ? round2(gross / totalHours) : null,
    perMakingHour: makingHours > 0 ? round2(gross / makingHours) : null,
    perMonth: round2(gross / 12),
  };
}

/* ------------------------------------------------------------------ */
/* Craft fair break-even                                               */
/* ------------------------------------------------------------------ */

export function craftFair(i) {
  const fixed = pos(i.booth) + pos(i.travel) + pos(i.other);
  const price = pos(i.avgPrice);
  const cogs = pos(i.avgCost);
  const feePct = pos(i.cardPct);
  const cardShare = Math.min(pos(i.cardSharePct, 100), 100) / 100;
  const perItemFee = price * (feePct / 100) * cardShare + pos(i.cardFixed) * cardShare;
  const contribution = price - cogs - perItemFee;
  const units = contribution > 0 ? Math.ceil(fixed / contribution - 1e-9) : Infinity;
  const expected = pos(i.expectedUnits);
  const expectedProfit = expected * contribution - fixed;
  const hours = pos(i.hours);
  return {
    fixed: round2(fixed),
    contribution: round2(contribution),
    units,
    revenueAtBreakEven: Number.isFinite(units) ? round2(units * price) : Infinity,
    expectedProfit: round2(expectedProfit),
    expectedHourly: hours > 0 ? round2(expectedProfit / hours) : null,
    stock: Number.isFinite(units) ? Math.ceil(units * 1.5) : null,
  };
}

/* ------------------------------------------------------------------ */
/* Candles                                                             */
/* ------------------------------------------------------------------ */

export const WAX_DENSITY = { soy: 0.86, paraffin: 0.86, coconut: 0.88, beeswax: 0.96 }; // oz of wax per fl oz of capacity (approx.)
const OZ_G = 28.349523125;
const FLOZ_ML = 29.5735295625;

/**
 * Candle batch costs. Imperial: capacity fl oz, wax price per lb, fragrance price per oz.
 * Metric: capacity ml, wax price per kg, fragrance price per 100 g -> normalised here.
 */
export function candle(i) {
  const metric = i.units === 'metric';
  const count = Math.max(1, Math.round(pos(i.count, 1)));
  const density = pos(i.density, WAX_DENSITY.soy) || WAX_DENSITY.soy;
  const capFlOz = metric ? pos(i.capacity) / FLOZ_ML : pos(i.capacity);
  const fill = Math.min(pos(i.fillPct, 100), 100) / 100;
  const load = pos(i.loadPct) / 100;
  const totalOz = capFlOz * fill * density; // weight of wax + fragrance per candle
  const waxOz = totalOz / (1 + load);
  const fragOz = waxOz * load;
  const waxPricePerOz = metric ? pos(i.waxPrice) / (1000 / OZ_G) : pos(i.waxPrice) / 16; // per kg or per lb
  const fragPricePerOz = metric ? pos(i.fragPrice) / (100 / OZ_G) : pos(i.fragPrice); // per 100 g or per oz
  const waxCost = waxOz * waxPricePerOz;
  const fragCost = fragOz * fragPricePerOz;
  const perCandleExtras = pos(i.wickCost) * Math.max(1, pos(i.wicks, 1)) + pos(i.vesselCost) + pos(i.labelCost) + pos(i.dyeCost);
  const materials = waxCost + fragCost + perCandleExtras;
  return {
    count,
    waxOz: round2(waxOz), waxG: round2(waxOz * OZ_G),
    fragOz: round2(fragOz), fragG: round2(fragOz * OZ_G),
    batchWaxLb: round2((waxOz * count) / 16), batchWaxKg: round2((waxOz * count * OZ_G) / 1000),
    batchFragOz: round2(fragOz * count), batchFragG: round2(fragOz * count * OZ_G),
    waxCost: round2(waxCost), fragCost: round2(fragCost), extras: round2(perCandleExtras),
    materials: round2(materials),
  };
}

/* ------------------------------------------------------------------ */
/* Resin                                                               */
/* ------------------------------------------------------------------ */

const IN3_FLOZ = 0.554112554; // US fl oz per cubic inch
export const RESIN_DENSITY = 1.1; // g per ml, typical mixed epoxy (approx.)

export function resinVolume(i) {
  const metric = i.units === 'metric'; // cm in, ml out
  const shape = i.shape || 'rect';
  let vol; // cubic units
  if (shape === 'circle') {
    const r = pos(i.diameter) / 2;
    vol = Math.PI * r * r * pos(i.depth);
  } else if (shape === 'volume') {
    // custom volume entered directly: ml (metric) or fl oz (imperial)
    vol = metric ? pos(i.volume) : pos(i.volume) / IN3_FLOZ;
  } else {
    vol = pos(i.length) * pos(i.width) * pos(i.depth);
  }
  const pieces = Math.max(1, Math.round(pos(i.pieces, 1)));
  const waste = pos(i.wastePct) / 100;
  const ml = (metric ? vol : vol * IN3_FLOZ * FLOZ_ML) * pieces * (1 + waste);
  const flOz = ml / FLOZ_ML;
  const ratioA = pos(i.ratioA, 1) || 1;
  const ratioB = pos(i.ratioB, 1) || 1;
  const partA = ml * (ratioA / (ratioA + ratioB));
  const partB = ml - partA;
  // Kit pricing: price for a kit of kitSize (ml if metric, fl oz if imperial, A+B combined)
  const kitMl = metric ? pos(i.kitSize) : pos(i.kitSize) * FLOZ_ML;
  const costPerMl = kitMl > 0 ? pos(i.kitPrice) / kitMl : 0;
  const cost = ml * costPerMl;
  return {
    ml: round2(ml), liters: round2(ml / 1000), flOz: round2(flOz), gallons: round2(flOz / 128),
    partAml: round2(partA), partBml: round2(partB), partAoz: round2(partA / FLOZ_ML), partBoz: round2(partB / FLOZ_ML),
    grams: Math.round(ml * RESIN_DENSITY),
    kits: kitMl > 0 ? Math.ceil(ml / kitMl - 1e-9) : null,
    cost: round2(cost), costPerPiece: round2(cost / pieces), pieces,
  };
}

/* ------------------------------------------------------------------ */
/* 3D printing                                                         */
/* ------------------------------------------------------------------ */

export function print3d(i) {
  const grams = pos(i.grams);
  const filament = grams * (pos(i.spoolPrice) / Math.max(1, pos(i.spoolGrams, 1000)));
  const hours = pos(i.hours);
  const electricity = (pos(i.watts) / 1000) * hours * pos(i.kwhPrice);
  const lifetime = pos(i.printerLifeHours);
  const depreciation = lifetime > 0 ? (pos(i.printerCost) / lifetime) * hours : 0;
  const maintenance = pos(i.maintPerHour) * hours;
  const machine = filament + electricity + depreciation + maintenance;
  const fail = Math.min(pos(i.failPct), 90) / 100;
  const withFailures = machine / (1 - fail);
  const labor = (pos(i.laborMin) / 60) * pos(i.rate);
  const cost = withFailures + labor + pos(i.extras);
  const markupX = pos(i.markupX, 2) || 1;
  const price = cost * markupX;
  return {
    filament: round2(filament), electricity: round2(electricity), depreciation: round2(depreciation),
    maintenance: round2(maintenance), failureAllowance: round2(withFailures - machine),
    labor: round2(labor), cost: round2(cost), price: round2(price), profit: round2(price - cost),
  };
}

/* ------------------------------------------------------------------ */
/* Crochet & knitting                                                  */
/* ------------------------------------------------------------------ */

export function yarnCost(i) {
  // Either skeins used directly, or yards needed / yards per skein.
  const skeins = i.mode === 'yards'
    ? (pos(i.skeinYards) > 0 ? pos(i.yardsNeeded) / pos(i.skeinYards) : 0)
    : pos(i.skeins);
  const yarn = skeins * pos(i.skeinPrice);
  const pattern = pos(i.patternUses, 1) > 0 ? pos(i.patternPrice) / Math.max(1, pos(i.patternUses, 1)) : 0;
  return {
    skeins: round2(skeins),
    skeinsToBuy: Math.ceil(skeins - 1e-9),
    yarn: round2(yarn), pattern: round2(pattern),
    materials: round2(yarn + pos(i.notions) + pattern),
  };
}
