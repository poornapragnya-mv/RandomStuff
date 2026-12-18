import { R } from './layout.mjs';
import { field, group, currencyField, materialsRows, pricingFields, pricingOutputs, out } from './form.mjs';

export const moreTools = [
  /* ------------------------------------------------------------ */
  {
    slug: 'jewelry-pricing-calculator',
    tool: 'jewelry',
    title: 'Jewelry Pricing Calculator: Price Handmade Jewelry',
    description: 'Free jewelry pricing calculator. Price metal by weight, add stones and findings, time and overhead, and get wholesale, retail, Etsy fees and real hourly pay.',
    h1: 'Jewelry pricing calculator',
    lede: 'Price metal by the gram, add stones, findings and your bench time, and see a wholesale price, a retail price and what you earn per hour.',
    form: `${currencyField()}
${group('Metal', `
${field({ name: 'metalGrams', label: 'Metal used', value: 4.5, suffix: 'g', step: 0.01, help: 'Weigh the finished piece, then add what you lose to sawing, filing and casting sprue (often 5\u201310%).' })}
${field({ name: 'metalPrice', label: 'Metal price per gram', value: 1.1, money: true, step: 0.01, help: 'What you pay your supplier for sheet, wire or casting grain, not the spot price. Re-check when metal prices move.' })}
`)}
${group('Stones, findings & other materials', materialsRows([{ name: 'Stone / bead', cost: 3.5, qty: 1 }, { name: 'Ear wires / clasp', cost: 0.6, qty: 2 }, { name: 'Jump rings, solder, polish', cost: 0.1, qty: 4 }]), { cls: 'group-rows' })}
${pricingFields({ hours: 1.5, hoursHelp: 'Design, sawing, soldering, setting, polishing, photos and packing.', overheadPct: 15, packaging: 1.5 })}`,
    outputs: `<dl class="outs outs-accent">${out('Metal cost', 'metal')}${out('Other materials', 'otherMaterials')}</dl>${pricingOutputs()}`,
    content: `
<h2>How jewelry is priced</h2>
<p>Jewelry follows the same cost-plus logic as other handmade work, with one difference: the metal. Precious metal prices change daily, and silver or gold can be most of a piece\u2019s material cost. So this calculator prices metal separately, by weight, and everything else as a list of materials.</p>
<ol>
<li><strong>Metal</strong> = grams used × your price per gram. Include the scrap and filings you lose while making the piece.</li>
<li><strong>Other materials</strong>: stones, beads, findings, chain, solder, polishing compounds.</li>
<li><strong>Labor</strong>: your bench time at your hourly rate.</li>
<li><strong>Overhead</strong>: tools, torch gas, pickle, tumbler media, studio, hallmarking. Jewelry has more tool wear than most crafts; 15\u201320% is a reasonable starting point.</li>
</ol>
<p>The classic formula then applies: <em>wholesale = total cost × 2</em> and <em>retail = wholesale × 2</em>. If you sell only direct, the target-margin method lets you price lower while keeping a set profit after fees.</p>
<h2>When metal prices change</h2>
<p>Save each piece (name it and press <strong>Save</strong>) so you can reopen it from <a href="${R}my-products/">My products</a> and update the metal price later. If metal rises sharply, reprice the pieces where metal is a large share of cost first; for pieces where labor dominates, small metal moves barely matter.</p>
<h2>Selling fine jewelry</h2>
<p>Some countries require precious-metal articles above a certain weight to be hallmarked before they are sold as silver, gold or platinum (the UK is a well-known example). Check the rules where you sell and add any assay fees to overhead.</p>`,
    faq: [
      { q: 'What is the standard markup for handmade jewelry?', a: 'Many jewelers use (materials + labor + overhead) × 2 for wholesale and × 2 again for retail. Some use a higher multiplier on materials and a lower one on labor. The key is that wholesale still covers all costs with a profit.' },
      { q: 'Should I use the spot price of silver or gold?', a: 'Use what you actually pay your supplier per gram for the form you buy (sheet, wire, grain), which is higher than spot. Re-check it regularly when prices are volatile.' },
      { q: 'How do I price beaded jewelry without precious metal?', a: 'Set metal to 0 g and list beads, wire, findings and clasps as materials. The rest of the calculation is the same.' },
    ],
    guide: { slug: 'how-to-price-handmade-items', title: 'How to price handmade items (with formulas and examples)' },
    related: ['handmade-pricing-calculator', 'etsy-fee-calculator', 'markup-margin-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'soap-cost-calculator',
    tool: 'soap',
    title: 'Soap Cost Calculator: Cost Per Bar & Selling Price',
    description: 'Free soap making cost calculator. Add up a batch of oils, lye, fragrance and packaging to get cost per bar, then wholesale and retail prices.',
    h1: 'Soap cost & pricing calculator',
    lede: 'Enter what one batch costs and how many bars it makes. You get the cost per bar and a price that pays you, including fees.',
    form: `${currencyField()}
${group('One batch', `
${field({ name: 'bars', label: 'Bars per batch', value: 10, step: 1, min: 1, help: 'Count the bars you can actually sell after cutting and trimming.' })}
<p class="note">This calculator works out <strong>costs only</strong>. Work out lye and water with a dedicated lye calculator, and follow lye safety rules.</p>
`)}
${group('Batch ingredients', materialsRows([{ name: 'Olive oil (oz)', cost: 0.32, qty: 16 }, { name: 'Coconut oil (oz)', cost: 0.28, qty: 10 }, { name: 'Shea butter (oz)', cost: 0.55, qty: 4 }, { name: 'Lye / sodium hydroxide (oz)', cost: 0.25, qty: 4.3 }, { name: 'Fragrance or essential oil (oz)', cost: 1.9, qty: 1.5 }]), { cls: 'group-rows' })}
${group('Per bar', `
${field({ name: 'perBar', label: 'Label, band or wrap per bar', value: 0.35, money: true, step: 0.01 })}
`)}
${pricingFields({ hours: 2, hoursLabel: 'Hours for the whole batch', hoursHelp: 'Measuring, mixing, pouring, cutting, curing checks, wrapping. Divided across the batch.', overheadPct: 10, packaging: 0.4 })}`,
    outputs: `<dl class="outs outs-accent">${out('Batch ingredients', 'batch')}${out('Ingredients per bar', 'perBarIngredients')}</dl>${pricingOutputs()}`,
    content: `
<h2>How cost per bar is worked out</h2>
<p>Most soap costs are batch costs: you buy oils by the pound or litre and pour a whole loaf at once. So list the batch ingredients with the cost per unit (per ounce or per gram) and the amount used. The calculator divides the batch total by the number of bars, adds per-bar items such as labels and bands, then spreads your batch time across the bars.</p>
<p>To get a cost per ounce, divide the price of a container by its weight. A $24 tub of shea butter holding 32 oz costs $0.75 per oz.</p>
<h2>Do not forget curing</h2>
<p>Cold-process soap usually cures for several weeks before it is sold, so batches tie up money and shelf space. That is a real cost of the business: keep your overhead percentage honest, and price so that your best-selling bars are made in larger batches.</p>
<h2>Safety and rules</h2>
<p>Lye is caustic. Calculate lye amounts with a dedicated lye calculator, check the result, and follow safety guidance. Many countries have rules for selling soap and cosmetics; in the UK and EU, for example, a product marketed for anything beyond cleaning can count as a cosmetic and need a safety assessment. Check the rules where you sell.</p>`,
    faq: [
      { q: 'How much does it cost to make a bar of soap?', a: 'For a basic cold-process bar of about 4 oz, ingredients often cost $0.75\u2013$1.75, depending on oils and fragrance. Labor, packaging and overhead usually make the full cost $2.50\u2013$4.' },
      { q: 'How much should I sell handmade soap for?', a: 'Many handmade bars sell for $6\u2013$12. Use the calculator to check that your price covers ingredients, time, packaging and fees with a profit, then compare with similar bars in your market.' },
      { q: 'Can this calculate lye?', a: 'No, on purpose. Lye amounts depend on each oil\u2019s saponification value and need a dedicated lye calculator. This tool only handles cost and price.' },
    ],
    guide: { slug: 'how-to-price-handmade-items', title: 'How to price handmade items (with formulas and examples)' },
    related: ['candle-cost-calculator', 'handmade-pricing-calculator', 'craft-fair-break-even-calculator'],
  },
];
