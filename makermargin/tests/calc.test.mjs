import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../static/assets/js/calc.js';

const near = (a, b, eps = 0.011) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

test('sumMaterials multiplies cost by quantity', () => {
  assert.equal(C.sumMaterials([{ cost: 2.5, qty: 2 }, { cost: '1.10', qty: '3' }, { cost: 'x', qty: 1 }]), 8.3);
});

test('roundPrice modes', () => {
  assert.equal(C.roundPrice(23.41, 'whole'), 24);
  assert.equal(C.roundPrice(24, 'whole'), 24);
  near(C.roundPrice(23.41, '99'), 23.99);
  near(C.roundPrice(23.99, '99'), 23.99);
  near(C.roundPrice(23.41, '95'), 23.95);
  assert.equal(C.roundPrice(23.41, '5'), 25);
  assert.equal(C.roundPrice(0, 'whole'), 0);
});

test('priceProduct multiplier method: classic (materials + labor + overhead) x2 x2', () => {
  const r = C.priceProduct({ materials: 10, hours: 1, rate: 20, overheadPct: 10, packaging: 2, method: 'multiplier', wholesaleX: 2, retailX: 2 });
  assert.equal(r.cost, 35); // 10 + 20 + 3 + 2
  assert.equal(r.wholesale, 70);
  assert.equal(r.retail, 140);
  assert.equal(r.profit, 105);
  assert.equal(r.hourly, 125); // labor 20 + profit 105
});

test('priceProduct margin method hits the target margin after fees', () => {
  const r = C.priceProduct({ materials: 10, hours: 0.5, rate: 20, overheadPct: 0, packaging: 0, method: 'margin', marginPct: 40, feePct: 9.5, feeFixed: 0.45 });
  // retail = (20 + 0.45) / (1 - 0.4 - 0.095)
  near(r.retail, 40.5);
  near(r.margin, 0.4, 0.001);
  near(r.breakEven, 22.6);
});

test('breakEvenPrice covers fees exactly', () => {
  const p = C.breakEvenPrice(20, 9.5, 0.45);
  const { profit } = C.saleNet(p, 20, 9.5, 0.45);
  near(profit, 0);
});

test('etsyFees: US $25 item + $5 shipping, no ads', () => {
  const f = C.etsyFees({ price: 25, qty: 1, shipping: 5, ...C.ETSY_COUNTRIES.US, offsite: 'none', itemCost: 8, shippingCost: 4.5 });
  assert.equal(f.revenue, 30);
  assert.equal(f.listing, 0.2);
  assert.equal(f.transaction, 1.95);
  assert.equal(f.processing, 1.15);
  assert.equal(f.totalFees, 3.3);
  assert.equal(f.payout, 26.7);
  assert.equal(f.profit, 14.2);
});

test('etsyFees: offsite ads are capped', () => {
  const f = C.etsyFees({ price: 1000, qty: 1, shipping: 0, ...C.ETSY_COUNTRIES.US, offsite: 'small', offsiteCap: 100 });
  assert.equal(f.offsite, 100);
  const g = C.etsyFees({ price: 100, qty: 1, shipping: 0, ...C.ETSY_COUNTRIES.US, offsite: 'large', offsiteCap: 100 });
  assert.equal(g.offsite, 12);
});

test('etsyFees: UK regulatory fee and currency conversion', () => {
  const f = C.etsyFees({ price: 100, qty: 1, shipping: 0, ...C.ETSY_COUNTRIES.GB, conversion: true });
  assert.equal(f.regulatory, 0.48);
  assert.equal(f.conversion, 2.5);
  assert.equal(f.processing, 4.2);
});

test('etsyPriceForProfit round-trips through etsyFees', () => {
  for (const offsite of ['none', 'small', 'large']) {
    for (const target of [5, 20, 300]) {
      const base = { qty: 2, shipping: 4, discountPct: 10, ...C.ETSY_COUNTRIES.US, offsite, offsiteCap: 100, itemCost: 6, shippingCost: 5, otherCost: 1 };
      const price = C.etsyPriceForProfit(base, target);
      const f = C.etsyFees({ ...base, price });
      assert.ok(f.profit >= target - 0.01, `profit ${f.profit} < ${target} (${offsite})`);
      assert.ok(f.profit <= target + 0.05, `profit ${f.profit} overshoots ${target} (${offsite})`);
    }
  }
});

test('markupMargin conversions', () => {
  assert.deepEqual(C.markupMargin({ cost: 10, mode: 'markup', value: 100 }).price, 20);
  near(C.markupMargin({ cost: 10, mode: 'markup', value: 100 }).marginPct, 50);
  near(C.markupMargin({ cost: 10, mode: 'margin', value: 50 }).price, 20);
  near(C.markupMargin({ cost: 10, mode: 'price', value: 25 }).markupPct, 150);
  near(C.markupToMargin(50), 33.333, 0.001);
  near(C.marginToMarkup(50), 100);
  assert.equal(C.markupMargin({ cost: 10, mode: 'margin', value: 100 }).price, Infinity);
});

test('hourlyRate', () => {
  const r = C.hourlyRate({ income: 30000, expenses: 3000, taxPct: 20, weeksOff: 4, hoursPerWeek: 40, makingPct: 50 });
  assert.equal(r.gross, 40500);
  assert.equal(r.totalHours, 1920);
  assert.equal(r.makingHours, 960);
  near(r.perMakingHour, 42.19);
});

test('craftFair break-even units', () => {
  const r = C.craftFair({ booth: 100, travel: 20, other: 30, avgPrice: 25, avgCost: 8, cardPct: 2.6, cardFixed: 0.15, cardSharePct: 100, expectedUnits: 20, hours: 10 });
  // contribution = 25 - 8 - 0.65 - 0.15 = 16.2 ; 150 / 16.2 = 9.26 -> 10
  assert.equal(r.units, 10);
  near(r.contribution, 16.2);
  near(r.expectedProfit, 174);
  const bad = C.craftFair({ booth: 100, avgPrice: 5, avgCost: 6 });
  assert.equal(bad.units, Infinity);
});

test('candle: 8 fl oz soy jar at 8% load', () => {
  const r = C.candle({ units: 'imperial', capacity: 8, fillPct: 100, density: 0.86, loadPct: 8, waxPrice: 3.2, fragPrice: 2, wickCost: 0.1, wicks: 1, vesselCost: 1.5, labelCost: 0.2, count: 12 });
  // total 6.88 oz; wax 6.37; frag 0.51
  near(r.waxOz, 6.37);
  near(r.fragOz, 0.51);
  near(r.waxCost, 1.27);
  near(r.fragCost, 1.02);
  near(r.materials, 4.09);
  near(r.batchWaxLb, 4.78);
});

test('candle: metric gives same wax mass as imperial', () => {
  const imp = C.candle({ units: 'imperial', capacity: 8, density: 0.86, loadPct: 10, fillPct: 100 });
  const met = C.candle({ units: 'metric', capacity: 8 * 29.5735295625, density: 0.86, loadPct: 10, fillPct: 100 });
  near(imp.waxG, met.waxG);
});

test('resin: 24x12x0.125 in pour', () => {
  const r = C.resinVolume({ units: 'imperial', shape: 'rect', length: 24, width: 12, depth: 0.125, pieces: 1, wastePct: 0, ratioA: 1, ratioB: 1, kitSize: 128, kitPrice: 100 });
  // 36 in^3 = 19.95 fl oz
  near(r.flOz, 19.95);
  near(r.partAoz, 9.98, 0.02);
  near(r.cost, 15.59);
  assert.equal(r.kits, 1);
});

test('resin: metric circle', () => {
  const r = C.resinVolume({ units: 'metric', shape: 'circle', diameter: 10, depth: 1, pieces: 2, wastePct: 10, ratioA: 2, ratioB: 1 });
  near(r.ml, Math.PI * 25 * 2 * 1.1);
  near(r.partAml, r.ml * 2 / 3);
});

test('print3d cost model', () => {
  const r = C.print3d({ grams: 100, spoolPrice: 20, spoolGrams: 1000, hours: 5, watts: 120, kwhPrice: 0.15, printerCost: 300, printerLifeHours: 3000, maintPerHour: 0.05, failPct: 10, laborMin: 15, rate: 20, extras: 0.5, markupX: 2 });
  near(r.filament, 2);
  near(r.electricity, 0.09);
  near(r.depreciation, 0.5);
  near(r.cost, (2 + 0.09 + 0.5 + 0.25) / 0.9 + 5 + 0.5);
  near(r.price, r.cost * 2, 0.02);
});

test('yarnCost by yardage', () => {
  const r = C.yarnCost({ mode: 'yards', yardsNeeded: 900, skeinYards: 200, skeinPrice: 6, notions: 2, patternPrice: 8, patternUses: 4 });
  assert.equal(r.skeins, 4.5);
  assert.equal(r.skeinsToBuy, 5);
  assert.equal(r.yarn, 27);
  assert.equal(r.materials, 31);
});
