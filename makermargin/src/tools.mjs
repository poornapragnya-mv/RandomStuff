import { moreTools } from './tools-more.mjs';
import { R } from './layout.mjs';
import { field, segmented, group, currencyField, materialsRows, pricingFields, pricingOutputs, out } from './form.mjs';

export const tools = [
  /* ------------------------------------------------------------ */
  {
    slug: 'handmade-pricing-calculator',
    tool: 'pricing',
    title: 'Handmade Pricing Calculator: Wholesale & Retail Price',
    description: 'Free handmade pricing calculator. Add materials, time and overhead to get wholesale and retail prices, Etsy fees, profit and your real hourly pay.',
    h1: 'Handmade pricing calculator',
    lede: 'List what goes into one item. You get a wholesale price, a retail price, the fees you will pay, and what you really earn per hour.',
    form: `${currencyField()}
${group('Materials for one item', materialsRows([{ name: 'Main material', cost: 4.5, qty: 1 }, { name: 'Findings / notions', cost: 0.35, qty: 4 }, { name: 'Label', cost: 0.12, qty: 1 }]), { cls: 'group-rows' })}
${pricingFields({ hours: 0.75 })}`,
    outputs: pricingOutputs(),
    content: `
<h2>How this calculator prices your work</h2>
<p>Most handmade sellers start with a gut feeling or copy a competitor's price. Both leave out costs that stay hidden until the money runs short: the minutes spent packing, the share of your electricity bill, the 10% that Etsy keeps. This calculator works from the bottom up:</p>
<ol>
  <li><strong>Materials</strong>: what you actually use in one item. If you buy 100 beads for $8 and use 20, that is 20 units at $0.08.</li>
  <li><strong>Labor</strong>: your time multiplied by an hourly rate. Your time is a cost even if you enjoy the work.</li>
  <li><strong>Overhead</strong>: a percentage on top of materials and labor for tools, utilities, software, photography and the rest.</li>
  <li><strong>Packaging</strong>: anything that goes in the parcel with the item.</li>
</ol>
<p>Those four add up to your <strong>total cost</strong>. From there you pick one of two methods:</p>
<ul>
  <li><strong>Cost × multiplier</strong> is the classic formula: <em>wholesale = cost × 2</em> and <em>retail = wholesale × 2</em>. The doubling gives a shop room for its own margin, and gives you room to discount, run sales and absorb fees.</li>
  <li><strong>Target profit margin</strong> works backwards from the share of each sale you want to keep after costs and platform fees. Use it when you only sell direct and the ×4 retail price looks too high for your market.</li>
</ul>
<h2>Read the "real pay per hour" line first</h2>
<p>This number is your labor charge plus the profit on a retail sale, divided by the hours one item takes. It shows what your time is worth at this price. If it is below what you would accept from an employer, the price is too low, the item takes too long, or the materials cost too much. Fix one of those before you raise production.</p>
<h2>Save and compare products</h2>
<p>Name the item and press <strong>Save</strong>. It goes to <a href="${R}my-products/">My products</a> in this browser, where you can compare items and export a CSV. Nothing is sent to a server. <strong>Copy link</strong> gives you a URL with these exact numbers, so you can bookmark it or send it to a business partner.</p>`,
    faq: [
      { q: 'What is the standard formula for pricing handmade items?', a: 'A common starting point is (materials + labor + overhead) × 2 for the wholesale price, then wholesale × 2 for the retail price. It is a starting point, not a rule: check that the result fits your market and still leaves a profit after platform fees.' },
      { q: 'What hourly rate should I charge for handmade work?', a: 'At least what you would accept for a job of similar skill, and more if you want this to become income rather than a hobby that pays for itself. Use the maker hourly rate calculator to work backwards from the yearly income you want.' },
      { q: 'Should overhead be a percentage or a fixed amount?', a: 'A percentage is simpler and scales with how much you make. If you know your monthly fixed costs, divide them by the items you make per month and enter that amount as a material line instead, with overhead set to 0%.' },
      { q: 'My retail price looks too high. What should I do?', a: 'Compare it with similar items that actually sell. If the market will not pay it, look for ways to make the item faster, buy materials in bulk, or design a simpler version. Cutting your hourly rate to zero hides the problem; it does not solve it.' },
    ],
    guide: { slug: 'how-to-price-handmade-items', title: 'How to price handmade items (with formulas and examples)' },
    related: ['etsy-fee-calculator', 'maker-hourly-rate-calculator', 'markup-margin-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'etsy-fee-calculator',
    tool: 'etsy',
    title: 'Etsy Fee Calculator 2026: Fees by Country & Profit',
    description: 'Etsy fee calculator (December 2026): listing, transaction, processing, regulatory and Offsite Ads fees by country, plus the price for a target profit.',
    h1: 'Etsy fee & profit calculator',
    lede: 'See every Etsy fee on an order, what reaches your bank, and the price you need to hit the profit you want. Rates are pre-filled for 10 countries, and every one can be edited.',
    resultsTitle: 'Order breakdown',
    form: `${group('Your shop', `
${field({ name: 'country', label: 'Your payment account country', value: 'US', wide: true, options: [['US', 'United States (USD)'], ['GB', 'United Kingdom (GBP)'], ['CA', 'Canada (CAD)'], ['AU', 'Australia (AUD)'], ['DE', 'Germany (EUR)'], ['FR', 'France (EUR)'], ['IT', 'Italy (EUR)'], ['ES', 'Spain (EUR)'], ['NL', 'Netherlands (EUR)'], ['IN', 'India (INR)']], help: 'Fees depend on where your bank account is, not where your buyer lives.' })}
<p class="note" data-country-note hidden></p>
`)}
${group('The order', `
${field({ name: 'price', label: 'Item price', value: 28, money: true, step: 0.01 })}
${field({ name: 'qty', label: 'Quantity', value: 1, step: 1, min: 1 })}
${field({ name: 'shipping', label: 'Shipping you charge', value: 4.95, money: true, step: 0.01, help: 'Enter 0 if you offer free shipping.' })}
${field({ name: 'discountPct', label: 'Sale or coupon discount', value: 0, suffix: '%', step: 1, max: 100 })}
${field({ name: 'offsite', label: 'Did an Offsite Ad bring this sale?', value: 'none', wide: true, options: [['none', 'No'], ['small', 'Yes: 15% (shop under $10k yearly sales)'], ['large', 'Yes: 12% (shop over $10k yearly sales)']] })}
${field({ name: 'conversion', label: 'Listing currency differs from my bank currency (2.5% conversion fee)', type: 'checkbox', value: false, wide: true })}
`)}
${group('Your costs', `
${field({ name: 'itemCost', label: 'Cost to make one item', value: 8, money: true, step: 0.01, help: `Materials + labor. Work it out with the <a href="${R}tools/handmade-pricing-calculator/">pricing calculator</a>.` })}
${field({ name: 'shippingCost', label: 'Shipping label you pay', value: 4.5, money: true, step: 0.01 })}
${field({ name: 'otherCost', label: 'Packaging & other', value: 0.8, money: true, step: 0.01 })}
${field({ name: 'target', label: 'Profit you want per order', value: 15, money: true, step: 0.5, help: 'Used for the "price needed" line.' })}
`)}
<details class="group advanced"><summary>Fee rates (edit if Etsy changes them)</summary><div class="fields">
${field({ name: 'listing', label: 'Listing fee per item', value: 0.2, money: true, step: 0.01, help: 'US$0.20, shown in your currency.' })}
${field({ name: 'procPct', label: 'Payment processing', value: 3, suffix: '%', step: 0.01 })}
${field({ name: 'procFixed', label: 'Processing fixed fee', value: 0.25, money: true, step: 0.01 })}
${field({ name: 'regPct', label: 'Regulatory operating fee', value: 0, suffix: '%', step: 0.01 })}
${field({ name: 'offsiteCap', label: 'Offsite Ads cap per order', value: 100, money: true, step: 1, help: 'Etsy caps this fee at US$100 per order.' })}
</div></details>`,
    outputs: `
<dl class="headline">
  ${out('Your profit', 'profit', 'money', { big: true })}
  ${out('Etsy fees', 'totalFees', 'money', { big: true })}
</dl>
<dl class="outs">
  ${out('Buyer pays (items + shipping)', 'revenue')}
  ${out('Listing fee', 'listing')}
  ${out('Transaction fee (6.5%)', 'transaction')}
  ${out('Payment processing', 'processing')}
  ${out('Regulatory operating fee', 'regulatory')}
  ${out('Offsite Ads fee', 'offsite')}
  ${out('Currency conversion', 'conversion')}
  ${out('Total Etsy fees', 'totalFees', 'money', { cls: 'out-total' })}
</dl>
<dl class="outs">
  ${out('Fees as % of order', 'feePctOfRevenue', 'pct')}
  ${out('Payout after fees', 'payout')}
  ${out('Your costs', 'costs')}
  ${out('Profit', 'profit', 'money', { cls: 'out-total' })}
  ${out('Profit margin', 'margin', 'pct')}
</dl>
<dl class="outs outs-accent">
  ${out('Item price needed for your target profit', 'needed', 'money')}
  ${out('…if an Offsite Ad makes the sale (15%)', 'neededAds', 'money')}
</dl>`,
    content: `
<h2>Every fee Etsy charges on a sale</h2>
<p>Etsy takes several separate fees, and they are calculated on different amounts. That is why a quick "Etsy takes about 10%" guess tends to be wrong in one direction or the other.</p>
<table>
<thead><tr><th>Fee</th><th>Rate (Dec 2026)</th><th>Charged on</th></tr></thead>
<tbody>
<tr><td>Listing fee</td><td>US$0.20 per item</td><td>Each listing, renewed every 4 months or when an item sells (charged again per extra unit sold).</td></tr>
<tr><td>Transaction fee</td><td>6.5%</td><td>Item price <strong>plus shipping</strong> and gift wrap.</td></tr>
<tr><td>Payment processing</td><td>3% + $0.25 (US); 4% + £0.20 (UK); 4% + €0.30 (EU); varies</td><td>Order total. Set by your bank account's country.</td></tr>
<tr><td>Regulatory operating fee</td><td>0% to 1.67% by country (UK 0.48%, France 1.14%, Italy 0.80%, Spain 0.88%)</td><td>Item price plus shipping. Rates changed 22 June 2026.</td></tr>
<tr><td>Offsite Ads</td><td>15%, or 12% above $10k a year in sales</td><td>Only orders that came from an Etsy ad on another site. Capped at US$100 per order.</td></tr>
<tr><td>Currency conversion</td><td>2.5%</td><td>Only when your listing currency differs from your payment account currency.</td></tr>
</tbody></table>
<p>On a typical US order with no ad, fees come to roughly 9.5% of the order plus about $0.45. An Offsite Ads sale can push the total past 25%. Use the <strong>"price needed"</strong> lines to make sure that a sale from an ad still makes money.</p>
<h2>Where these rates come from</h2>
<p>Rates were checked against Etsy's announcements and several 2026 fee summaries in ${'December 2026'}. Etsy changes fees regularly, and some sources disagree (Canada's regulatory fee in particular). The fee lines in your Etsy <em>Payment account</em> are the final word. If they differ from ours, open <strong>Fee rates</strong> above and type in your numbers. See Etsy's own <a href="https://help.etsy.com/hc/en-us/articles/115014483627" rel="noopener">fees and taxes help page</a>.</p>
<h2>Why shipping matters to your fees</h2>
<p>The transaction, processing and regulatory fees all apply to what the buyer pays for shipping too. If you charge $5 for shipping and the label costs exactly $5, you still lose about $0.50 in fees on that $5. Build that into either your item price or your shipping charge.</p>`,
    faq: [
      { q: 'How much does Etsy take from a $20 sale?', a: 'For a US seller with no Offsite Ad and $0 shipping, Etsy keeps $0.20 listing + $1.30 transaction (6.5%) + $0.85 processing (3% + $0.25) = $2.35, or 11.75%. Small orders lose a bigger share because of the fixed fees.' },
      { q: 'Does Etsy charge fees on shipping?', a: 'Yes. The 6.5% transaction fee, payment processing and any regulatory operating fee are all charged on the shipping amount the buyer pays, as well as on the item price.' },
      { q: 'Can I opt out of Etsy Offsite Ads?', a: 'Shops under $10,000 in yearly sales can opt out in their shop settings. Shops above that threshold are enrolled at the lower 12% rate and cannot opt out. Check Etsy\u2019s current policy, as it has changed before.' },
      { q: 'Why is my real Etsy payout different from this calculator?', a: 'Sales tax and VAT that Etsy collects, refunds, Etsy Ads (onsite), Etsy Plus, shipping labels bought on Etsy and exchange rates can all change the figure. Use your Payment account as the source of truth and edit the fee rates here to match.' },
    ],
    guide: { slug: 'etsy-fees-explained', title: 'Etsy fees explained (2026): what you really pay' },
    related: ['handmade-pricing-calculator', 'markup-margin-calculator', 'craft-fair-break-even-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'crochet-pricing-calculator',
    tool: 'crochet',
    title: 'Crochet Pricing Calculator: How Much to Charge',
    description: 'Free crochet and knitting pricing calculator. Price by skeins or yardage, add hours and notions, and see wholesale, retail, Etsy fees and your hourly pay.',
    h1: 'Crochet & knitting pricing calculator',
    lede: 'Yarn is the easy part. Hours are where crocheters and knitters lose money. Enter both and see what a fair price looks like, and what it pays you per hour.',
    form: `${currencyField()}
${group('Yarn', `
${segmented('mode', 'Measure yarn by', [['skeins', 'Skeins used'], ['yards', 'Yardage']], 'skeins')}
${field({ name: 'skeins', label: 'Skeins used', value: 3, step: 0.25, showWhen: 'mode=skeins', help: 'Partial skeins are fine: 2.5 means two and a half.' })}
${field({ name: 'yardsNeeded', label: 'Yards (or metres) used', value: 600, step: 1, showWhen: 'mode=yards', help: 'From your pattern. Use the same unit as below.' })}
${field({ name: 'skeinYards', label: 'Yards (or metres) per skein', value: 200, step: 1, showWhen: 'mode=yards' })}
${field({ name: 'skeinPrice', label: 'Price per skein', value: 6.5, money: true, step: 0.01 })}
${field({ name: 'notions', label: 'Notions & extras', value: 1.5, money: true, step: 0.01, help: 'Stuffing, safety eyes, buttons, labels.' })}
${field({ name: 'patternPrice', label: 'Pattern cost', value: 0, money: true, step: 0.01 })}
${field({ name: 'patternUses', label: 'Items you expect to sell from it', value: 10, step: 1, min: 1, help: 'Spreads the pattern cost over every sale. Check the designer allows selling finished items.' })}
`)}
${pricingFields({ hours: 6, hoursLabel: 'Hours to make one item', hoursHelp: 'Time your next one with a timer. Most makers underestimate by 30% or more.', overheadPct: 5, packaging: 1.2 })}`,
    outputs: `<dl class="outs outs-accent">${out('Skeins to buy', 'skeinsToBuy', 'int')}${out('Yarn cost', 'yarn')}</dl>${pricingOutputs()}`,
    content: `
<h2>Why crochet is so hard to price</h2>
<p>A crocheted blanket can use $40 of yarn and 30 hours of work. At even a modest $15 an hour, that is $490 before overhead or fees, which is more than most buyers expect to pay. That gap is why so many crocheters end up charging "yarn × 3" and earning a dollar or two an hour without realising it.</p>
<p>This calculator does not hide the gap. It shows the full price and the real pay per hour side by side, so you can decide what to do about it:</p>
<ul>
  <li><strong>Sell what is fast to make.</strong> Hats, amigurumi, scrunchies, coasters and small bags let you charge a fair hourly rate at prices buyers accept.</li>
  <li><strong>Charge for heirloom pieces as heirloom pieces.</strong> A blanket priced at $400 sells to fewer people. Present it as a commission with a deposit, not a stock listing.</li>
  <li><strong>Sell the pattern.</strong> If people keep asking for an item you designed, a PDF pattern turns hours of design into a product with no material cost.</li>
</ul>
<h2>Skeins or yardage?</h2>
<p>If you have finished the item, count skeins (half-used skeins included). If you are quoting before you start, use the yardage on the pattern and the yards per skein on the label. The calculator also tells you how many whole skeins to buy.</p>
<h2>A note on patterns</h2>
<p>Many designers allow you to sell items made from their patterns, often with credit; some do not. Check the pattern's terms before you list.</p>`,
    faq: [
      { q: 'How much should I charge for a crochet blanket?', a: 'Add the yarn cost to your hours times your hourly rate, plus overhead and fees. A throw that takes 25 hours at $15/hour with $45 of yarn costs about $420 before profit. Many makers sell blankets as commissions for that reason.' },
      { q: 'Is the "yarn cost × 3" rule good?', a: 'It is quick but ignores time. It works for small items that take an hour or two, and fails badly for anything time-intensive. Check the real pay per hour line before relying on it.' },
      { q: 'What hourly rate do crocheters charge?', a: 'It varies widely. Many hobby sellers effectively earn under $5/hour. Sellers treating it as a business usually aim for at least their local minimum wage, and often more for custom work.' },
      { q: 'Does this work for knitting, macrame and embroidery?', a: 'Yes. Enter skeins or yardage of any fiber, set the hours, and the maths is the same.' },
    ],
    guide: { slug: 'how-to-price-crochet', title: 'How to price crochet items (and actually get paid for your time)' },
    related: ['handmade-pricing-calculator', 'maker-hourly-rate-calculator', 'etsy-fee-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'candle-cost-calculator',
    tool: 'candle',
    title: 'Candle Cost Calculator: Wax, Fragrance & Price Per Candle',
    description: 'Free candle making cost calculator. Wax and fragrance oil per container, a batch shopping list, cost per candle, and wholesale and retail prices.',
    h1: 'Candle cost & pricing calculator',
    lede: 'Enter your vessel and supplies. You get the wax and fragrance oil for each candle, a batch shopping list, the cost per candle and a price that makes money.',
    form: `${currencyField()}
${group('Vessel & batch', `
${segmented('units', 'Units', [['imperial', 'US (fl oz, lb)'], ['metric', 'Metric (ml, kg)']], 'imperial')}
${field({ name: 'capacity', label: 'Vessel capacity (to the brim, in water)', value: 8, suffix: '<span data-unit-cap>fl oz</span>', step: 0.1, help: 'Fill the empty vessel with water and measure it. A jar sold as "8 oz" often holds a different amount.' })}
${field({ name: 'fillPct', label: 'Fill level', value: 90, suffix: '%', step: 1, max: 100, help: 'Most candles stop about 1/2 inch below the rim (~90%).' })}
${field({ name: 'count', label: 'Candles in this batch', value: 12, step: 1, min: 1 })}
${field({ name: 'density', label: 'Wax type', value: '0.86', options: [['0.86', 'Soy wax'], ['0.861', 'Paraffin'], ['0.88', 'Coconut / coconut-soy'], ['0.96', 'Beeswax']], help: 'Sets how much wax weight fits in a fluid volume (approx. 0.86 for soy).' })}
${field({ name: 'loadPct', label: 'Fragrance load', value: 8, suffix: '%', step: 0.5, max: 15, help: 'Percent of wax weight. Never exceed your wax supplier\u2019s maximum (often 10\u201312%).' })}
`)}
${group('Supply prices', `
${field({ name: 'waxPrice', label: 'Wax price', value: 3.2, money: true, suffix: '<span data-unit-wax>per lb</span>', step: 0.01 })}
${field({ name: 'fragPrice', label: 'Fragrance oil price', value: 2.1, money: true, suffix: '<span data-unit-frag>per oz</span>', step: 0.01 })}
${field({ name: 'vesselCost', label: 'Vessel (jar/tin) each', value: 1.6, money: true, step: 0.01 })}
${field({ name: 'wickCost', label: 'Wick each', value: 0.12, money: true, step: 0.01 })}
${field({ name: 'wicks', label: 'Wicks per candle', value: 1, step: 1, min: 1 })}
${field({ name: 'labelCost', label: 'Label, lid & warning sticker', value: 0.45, money: true, step: 0.01 })}
${field({ name: 'dyeCost', label: 'Dye / extras per candle', value: 0, money: true, step: 0.01 })}
`)}
${pricingFields({ hours: 2.5, hoursLabel: 'Hours for the whole batch', hoursHelp: 'Prep, melting, pouring, curing checks, labelling, cleanup. Divided across the batch.', overheadPct: 10, packaging: 0.9 })}`,
    outputs: `<dl class="outs outs-accent">
${out('Wax per candle', 'waxPer', 'text')}
${out('Fragrance oil per candle', 'fragPer', 'text')}
${out('Batch: wax to melt', 'batchWax', 'text')}
${out('Batch: fragrance oil', 'batchFrag', 'text')}
</dl>
<dl class="outs">${out('Wax cost per candle', 'waxCost')}${out('Fragrance cost per candle', 'fragCost')}${out('Vessel, wick & label', 'extras')}</dl>
${pricingOutputs()}`,
    content: `
<h2>How the wax and fragrance amounts are worked out</h2>
<ol>
<li><strong>Fill volume</strong> = vessel capacity × fill level.</li>
<li><strong>Total fill weight</strong> = fill volume × wax density. Wax weighs less than water, so 8 fl oz of space holds about 6.9 oz of soy wax (8 × 0.86).</li>
<li><strong>Wax</strong> = total fill weight ÷ (1 + fragrance load), and <strong>fragrance oil</strong> = wax × fragrance load. The oil takes up space in the jar, so we split the total between wax and oil instead of adding oil on top.</li>
</ol>
<p>Always weigh wax and fragrance on a scale. Measuring by volume is not accurate enough for candles. For quick reference, see the <a href="${R}guides/how-much-wax-for-a-candle/">wax and fragrance chart for 4–16 oz jars</a>.</p>
<h2>What a candle really costs</h2>
<p>Wax is usually the cheapest part of a container candle. Fragrance oil, the vessel and your time make up most of the cost. That is why the "price = 3 × supply cost" rule many candle makers start with tends to underpay labor on small batches and overcharge on large ones. Divide batch hours across the batch, as this calculator does, and you can see how much bigger batches lower your cost per candle.</p>
<h2>Safety and labelling</h2>
<p>Stay within your wax's maximum fragrance load and test-burn every wick and vessel combination before you sell it. In many countries, scented candles need a warning label: for example, CLP labels for fragrance allergens in the UK and EU, and fire-safety warnings recommended by ASTM F2058 in the US. Budget the label in the "label" line.</p>`,
    faq: [
      { q: 'How much wax do I need for an 8 oz candle?', a: 'An 8 fl oz jar filled to about 90% holds roughly 6.2 oz of soy wax including fragrance. At an 8% fragrance load that is about 5.7 oz of wax and 0.46 oz of fragrance oil. Measure your actual jar with water: labelled sizes vary.' },
      { q: 'What fragrance load should I use?', a: 'Many soy candle makers use 6\u201310%. Check your wax\u2019s maximum and your fragrance supplier\u2019s guidance, and test-burn. More oil is not always a stronger scent throw, and too much can seep out or affect burning.' },
      { q: 'How much does it cost to make a candle?', a: 'For a typical 8 oz soy jar candle, supplies usually come to $3\u2013$6 depending on fragrance and vessel. Labor, overhead and packaging can double that, which is why handmade candles often retail at $18\u2013$35.' },
      { q: 'What is a good profit margin for candles?', a: 'Enough to cover wholesale. If you plan to sell to shops, your wholesale price must still cover all costs, so retail needs to be about double that. A retail margin of 50% or more after fees leaves room for wholesale.' },
    ],
    guide: { slug: 'how-to-price-candles', title: 'How to price candles: a worked example' },
    related: ['handmade-pricing-calculator', 'craft-fair-break-even-calculator', 'etsy-fee-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'resin-calculator',
    tool: 'resin',
    title: 'Epoxy Resin Calculator: How Much Resin Do I Need?',
    description: 'Free epoxy resin calculator. Work out how much resin you need for any rectangle or round pour, split by mix ratio, plus kits to buy and cost per piece.',
    h1: 'Epoxy resin calculator',
    lede: 'Work out how much mixed resin a pour needs, how much of part A and part B to measure, how many kits to buy, and what it costs per piece.',
    resultsTitle: 'Resin needed',
    form: `${currencyField()}
${group('Your pour', `
${segmented('units', 'Units', [['imperial', 'Inches (fl oz out)'], ['metric', 'Centimetres (ml out)']], 'imperial')}
${segmented('shape', 'Shape', [['rect', 'Rectangle / square'], ['circle', 'Round'], ['volume', 'I know the volume']], 'rect')}
${field({ name: 'length', label: 'Length', value: 24, suffix: '<span data-unit-len>in</span>', step: 0.01, showWhen: 'shape=rect' })}
${field({ name: 'width', label: 'Width', value: 12, suffix: '<span data-unit-len>in</span>', step: 0.01, showWhen: 'shape=rect' })}
${field({ name: 'diameter', label: 'Diameter', value: 10, suffix: '<span data-unit-len>in</span>', step: 0.01, showWhen: 'shape=circle' })}
${field({ name: 'volume', label: 'Volume', value: 16, suffix: '<span data-unit-vol>fl oz</span>', step: 0.1, showWhen: 'shape=volume', help: 'Tip: fill a mold with water and measure it.' })}
${field({ name: 'depth', label: 'Depth / thickness', value: 0.125, suffix: '<span data-unit-len>in</span>', step: 0.01, showWhen: 'shape=rect|circle', help: '1/8 in (0.125) is a typical coating layer.' })}
${field({ name: 'pieces', label: 'Number of pieces', value: 1, step: 1, min: 1 })}
${field({ name: 'wastePct', label: 'Extra for waste & drips', value: 10, suffix: '%', step: 1, help: 'Resin left in cups and runoff from edges. 10\u201315% is typical.' })}
`)}
${group('Mix ratio & cost', `
${field({ name: 'ratioA', label: 'Part A (resin)', value: 1, step: 0.1, min: 0.1, help: 'By volume. Check your brand: 1:1 and 2:1 are common.' })}
${field({ name: 'ratioB', label: 'Part B (hardener)', value: 1, step: 0.1, min: 0.1 })}
${field({ name: 'kitSize', label: 'Kit size (A + B combined)', value: 128, suffix: '<span data-unit-vol>fl oz</span>', step: 1, help: 'A 1-gallon kit (two half gallons) = 128 fl oz.' })}
${field({ name: 'kitPrice', label: 'Kit price', value: 95, money: true, step: 0.01 })}
`)}
<details class="group advanced"><summary>Price the finished piece</summary><div class="fields">
${field({ name: 'extras', label: 'Other materials per piece', value: 4, money: true, step: 0.01, help: 'Pigment, mica, inclusions, mold wear, sanding pads, hardware.' })}
</div>${pricingFields({ hours: 1.5, hoursLabel: 'Hands-on hours per piece', hoursHelp: 'Prep, mixing, pouring, sanding, finishing. Not curing time.', overheadPct: 10, packaging: 1.5 })}</details>`,
    outputs: `<dl class="headline">${out('Mixed resin', 'volMain', 'text', { big: true })}${out('Resin cost', 'resinCost', 'money', { big: true })}</dl>
<dl class="outs">${out('In millilitres', 'ml', 'ml')}${out('In fluid ounces', 'flOz', 'floz')}${out('In litres', 'liters', 'l')}${out('In US gallons', 'gallons', 'gal')}${out('Approx. weight (mixed)', 'grams', 'g', { help: 'Assumes ~1.1 g/ml.' })}</dl>
<dl class="outs outs-accent">${out('Part A (resin)', 'partA', 'text')}${out('Part B (hardener)', 'partB', 'text')}${out('Kits to buy', 'kits', 'int')}${out('Resin cost per piece', 'costPerPiece')}</dl>
<details class="outs-more"><summary>Finished piece pricing</summary>${pricingOutputs()}</details>`,
    content: `
<h2>How much resin do I need?</h2>
<p>Resin volume is length × width × depth (or π × radius² × depth for a round pour). One cubic inch is 0.554 US fluid ounces, and one cubic centimetre is one millilitre. The calculator converts for you, adds a waste allowance, multiplies by the number of pieces, and splits the total by your mix ratio.</p>
<table>
<thead><tr><th>Project</th><th>Size</th><th>Mixed resin (+10%)</th></tr></thead>
<tbody>
<tr><td>Coaster coat</td><td>4 in round, 1/8 in</td><td>≈ 1 fl oz (28 ml)</td></tr>
<tr><td>Serving board coat</td><td>18 × 10 in, 1/8 in</td><td>≈ 13.7 fl oz (405 ml)</td></tr>
<tr><td>Tabletop flood coat</td><td>48 × 30 in, 1/8 in</td><td>≈ 110 fl oz (3.2 L)</td></tr>
<tr><td>River table channel</td><td>60 × 6 in, 1.5 in deep</td><td>≈ 329 fl oz (9.7 L)</td></tr>
</tbody></table>
<h2>Measure by volume or by weight?</h2>
<p>Follow the brand's instructions. Some epoxies are 1:1 by volume but a different ratio by weight, because part A and part B have different densities. This calculator splits by <strong>volume</strong>. If your brand gives a weight ratio, measure by weight using that ratio and use the gram figure only as a rough total.</p>
<h2>Deep pours need deep-pour resin</h2>
<p>Coating resins are usually made for layers of about 1/8 inch. Pouring them thicker can overheat, crack or yellow. For river tables and deep molds, use a deep-pour formula and stay within its maximum pour depth. Pour in layers if the project is deeper.</p>`,
    faq: [
      { q: 'How much epoxy do I need for a 24 × 12 inch board?', a: 'At 1/8 inch thick: 24 × 12 × 0.125 = 36 cubic inches = about 20 fl oz. Add 10% for waste and you need roughly 22 fl oz of mixed resin, so 11 fl oz each of part A and B at a 1:1 ratio.' },
      { q: 'How do I convert cubic inches to fluid ounces?', a: 'Multiply cubic inches by 0.554. One US gallon is 231 cubic inches.' },
      { q: 'How much waste should I allow?', a: '10\u201315% for most coats. Allow more for edges that run off, very small pieces, or when mixing many small batches.' },
      { q: 'Can I use this for UV resin and silicone molds?', a: 'Yes for volume. Fill the mold with water to get its exact volume, then use "I know the volume". Mix ratio does not apply to single-part UV resin; set it to 1:1 and read the total.' },
    ],
    guide: { slug: 'how-much-resin-do-i-need', title: 'How much resin do I need? Formulas, tables and pricing' },
    related: ['handmade-pricing-calculator', '3d-print-cost-calculator', 'etsy-fee-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: '3d-print-cost-calculator',
    tool: 'print3d',
    title: '3D Print Cost Calculator: Price Your 3D Prints',
    description: 'Free 3D printing cost calculator. Filament, electricity, printer depreciation, maintenance and failed prints, with labor, markup and selling price.',
    h1: '3D print cost calculator',
    lede: 'Price a 3D print the way a print farm does: filament, electricity, machine wear and failed prints, then your post-processing time and markup.',
    resultsTitle: 'Print cost',
    form: `${currencyField()}
${group('The print', `
${field({ name: 'grams', label: 'Filament used', value: 85, suffix: 'g', step: 0.1, help: 'From your slicer, including supports and purge.' })}
${field({ name: 'hours', label: 'Print time', value: 4.5, suffix: 'hours', step: 0.05 })}
${field({ name: 'spoolPrice', label: 'Spool price', value: 22, money: true, step: 0.01 })}
${field({ name: 'spoolGrams', label: 'Spool weight', value: 1000, suffix: 'g', step: 1 })}
`)}
${group('Machine', `
${field({ name: 'watts', label: 'Average power draw', value: 120, suffix: 'W', step: 1, help: 'A typical FDM printer averages about 100\u2013150 W while printing, more with an enclosure heater.' })}
${field({ name: 'kwhPrice', label: 'Electricity price', value: 0.17, money: true, suffix: 'per kWh', step: 0.001 })}
${field({ name: 'printerCost', label: 'Printer cost', value: 450, money: true, step: 1 })}
${field({ name: 'printerLifeHours', label: 'Expected printer life', value: 5000, suffix: 'hours', step: 100, help: 'Hours of printing before you replace or rebuild it.' })}
${field({ name: 'maintPerHour', label: 'Maintenance per print hour', value: 0.04, money: true, step: 0.01, help: 'Nozzles, belts, build plates, spare parts.' })}
${field({ name: 'failPct', label: 'Failed print rate', value: 8, suffix: '%', step: 1, max: 90 })}
`)}
${group('Finishing & price', `
${field({ name: 'laborMin', label: 'Hands-on time', value: 15, suffix: 'minutes', step: 1, help: 'Slicing, removing supports, sanding, painting, packing.' })}
${field({ name: 'rate', label: 'Your hourly rate', value: 20, money: true, step: 0.5 })}
${field({ name: 'extras', label: 'Extras & packaging', value: 0.8, money: true, step: 0.01, help: 'Magnets, inserts, paint, box.' })}
${field({ name: 'markupX', label: 'Markup multiplier', value: 2.5, prefix: '×', step: 0.1, help: 'Selling price = total cost × this.' })}
${field({ name: 'channel', label: 'Where it sells', value: 'etsyUS', wide: true, options: [['etsyUS', 'Etsy (US seller): 9.5% + $0.45'], ['etsyUK', 'Etsy (UK seller): 10.98% + £0.36'], ['etsyEU', 'Etsy (Germany / NL seller): 10.5% + €0.48'], ['shopify', 'Own website (Shopify Payments): 2.9% + $0.30'], ['inPerson', 'In person, card reader: 2.6% + $0.15'], ['none', 'No fees']] })}
`)}`,
    outputs: `<dl class="headline">${out('Selling price', 'price', 'money', { big: true })}${out('Total cost', 'cost', 'money', { big: true })}</dl>
<dl class="outs">${out('Filament', 'filament')}${out('Electricity', 'electricity')}${out('Printer depreciation', 'depreciation')}${out('Maintenance', 'maintenance')}${out('Failed-print allowance', 'failureAllowance')}${out('Labor', 'labor')}${out('Total cost', 'cost', 'money', { cls: 'out-total' })}</dl>
<dl class="outs">${out('Platform fees at this price', 'fees')}${out('Profit after fees', 'profit', 'money', { cls: 'out-total' })}${out('Profit per print hour', 'perPrintHour', 'money', { help: 'How hard each machine hour works for you.' })}</dl>`,
    content: `
<h2>What goes into the cost of a 3D print</h2>
<ul>
<li><strong>Filament</strong> = grams used × (spool price ÷ spool grams). Take the weight from your slicer, including supports, brims and purge towers.</li>
<li><strong>Electricity</strong> = average watts ÷ 1000 × hours × price per kWh. It is usually small, but it adds up on long prints and in countries with expensive power.</li>
<li><strong>Depreciation</strong> = printer price ÷ lifetime print hours × print time. Every hour of printing uses up part of the machine.</li>
<li><strong>Failure allowance</strong>: if 1 in 12 prints fails, every good print has to pay for the failed ones. We divide machine costs by (1 − failure rate).</li>
<li><strong>Labor</strong>: only your hands-on time. The printer works unattended; you do not charge your rate for that.</li>
</ul>
<h2>Price on machine time, not just filament</h2>
<p>Many sellers price prints at "filament × 3" and find their printers fully booked but barely profitable. Look at <strong>profit per print hour</strong>: a printer is a limited resource, and a 20-hour print that earns $6 profit takes the slot from several short prints that would earn more. Use it to decide which products to keep.</p>
<h2>Selling 3D prints legally</h2>
<p>Only sell prints of models you designed or whose licence allows commercial use. Many free models are licensed for non-commercial use only. Do not sell prints of trademarked characters or logos without permission.</p>`,
    faq: [
      { q: 'How much does it cost to 3D print something?', a: 'For a typical 50\u2013100 g PLA print, filament costs $1\u2013$2.50. Electricity, machine wear and a failure allowance usually add $0.50\u2013$2. Your hands-on labor is often the biggest cost.' },
      { q: 'What markup should I use on 3D prints?', a: 'Many sellers use 2\u20133× total cost for stock items and more for custom design work. Check that your profit per print hour is worth tying up the printer.' },
      { q: 'How much electricity does a 3D printer use?', a: 'A typical consumer FDM printer averages roughly 100\u2013150 W while printing, mostly from the heated bed. A 5-hour print at 120 W uses 0.6 kWh.' },
      { q: 'Should I charge for design time?', a: 'Yes, for custom work. Quote design hours separately at your hourly rate, then price the print with this calculator.' },
    ],
    guide: { slug: 'how-to-price-3d-prints', title: 'How to price 3D prints for profit' },
    related: ['handmade-pricing-calculator', 'markup-margin-calculator', 'etsy-fee-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'markup-margin-calculator',
    tool: 'markup',
    title: 'Markup vs Margin Calculator (with Conversion Table)',
    description: 'Free markup and margin calculator. Enter a cost and a markup, margin or price to get the other two, plus a markup-to-margin conversion table.',
    h1: 'Markup vs margin calculator',
    lede: 'A 50% markup is not a 50% margin. Enter a cost and any one of markup, margin or price, and see the other two.',
    resultsTitle: 'Result',
    save: false,
    form: `${currencyField()}
${group('Calculate', `
${field({ name: 'cost', label: 'Cost', value: 12, money: true, step: 0.01 })}
${segmented('mode', 'I know the…', [['markup', 'Markup %'], ['margin', 'Margin %'], ['price', 'Selling price']], 'markup')}
${field({ name: 'value', label: 'Value', value: 100, step: 0.01, suffix: '<span data-mode-suffix>%</span>', help: 'Markup or margin as a percent, or the selling price.' })}
`)}`,
    outputs: `<dl class="headline">${out('Selling price', 'price', 'money', { big: true })}${out('Profit', 'profit', 'money', { big: true })}</dl>
<dl class="outs">${out('Markup', 'markupPct', 'pctRaw')}${out('Margin', 'marginPct', 'pctRaw')}</dl>`,
    content: `
<h2>The difference in one sentence</h2>
<p><strong>Markup</strong> is profit as a percentage of <em>cost</em>. <strong>Margin</strong> is profit as a percentage of the <em>selling price</em>. They describe the same profit from different starting points, so margin is always the smaller number.</p>
<ul>
<li>Markup % = (price − cost) ÷ cost × 100</li>
<li>Margin % = (price − cost) ÷ price × 100</li>
<li>Price from markup = cost × (1 + markup ÷ 100)</li>
<li>Price from margin = cost ÷ (1 − margin ÷ 100)</li>
</ul>
<h2>Markup to margin conversion table</h2>
<table>
<thead><tr><th>Markup</th><th>Margin</th><th>Price multiplier</th></tr></thead>
<tbody>
<tr><td>25%</td><td>20.0%</td><td>× 1.25</td></tr>
<tr><td>33.3%</td><td>25.0%</td><td>× 1.33</td></tr>
<tr><td>50%</td><td>33.3%</td><td>× 1.5</td></tr>
<tr><td>66.7%</td><td>40.0%</td><td>× 1.67</td></tr>
<tr><td>100%</td><td>50.0%</td><td>× 2</td></tr>
<tr><td>150%</td><td>60.0%</td><td>× 2.5</td></tr>
<tr><td>200%</td><td>66.7%</td><td>× 3</td></tr>
<tr><td>300%</td><td>75.0%</td><td>× 4</td></tr>
</tbody></table>
<h2>Why makers should think in margin</h2>
<p>Platform fees, discounts and wholesale terms are all percentages of the <em>price</em>. If you know your margin, you can see at a glance whether a 20% off sale or a 12% Offsite Ads fee still leaves you a profit. With a 33% margin, a 20% discount leaves you with less than 14%, before any fees.</p>`,
    faq: [
      { q: 'Is a 100% markup a 50% margin?', a: 'Yes. Doubling your cost (100% markup) means half the selling price is profit, which is a 50% margin.' },
      { q: 'Can margin be more than 100%?', a: 'No. Margin is a share of the price, so it is always below 100%. Markup has no upper limit.' },
      { q: 'What margin should a handmade business aim for?', a: 'If labor is already in your cost, a 30\u201350% margin on retail sales is a healthy range, and it leaves room for wholesale and discounts. If labor is not in your cost, you need much more.' },
    ],
    guide: { slug: 'markup-vs-margin', title: 'Markup vs margin: the mistake that costs makers money' },
    related: ['handmade-pricing-calculator', 'etsy-fee-calculator', 'maker-hourly-rate-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'maker-hourly-rate-calculator',
    tool: 'hourly',
    title: 'Hourly Rate Calculator for Makers & Crafters',
    description: 'Work out the hourly rate you need to charge for handmade work, from the income you want, your expenses, taxes and the hours you actually spend making.',
    h1: 'Maker hourly rate calculator',
    lede: 'Start with the income you want, then account for taxes, business costs and the hours that go into marketing and admin. The result is the rate to charge for making time.',
    resultsTitle: 'Your rate',
    save: false,
    form: `${currencyField()}
${group('Income goal', `
${field({ name: 'income', label: 'Take-home income you want per year', value: 24000, money: true, step: 100, help: 'What you want to keep after tax and expenses.' })}
${field({ name: 'expenses', label: 'Yearly business expenses', value: 2400, money: true, step: 50, help: 'Not materials. Equipment, software, fees, studio, insurance, craft-fair booths.' })}
${field({ name: 'taxPct', label: 'Income tax & self-employment tax', value: 20, suffix: '%', step: 1, max: 90, help: 'Your rough combined rate. Ask a local accountant if unsure.' })}
`)}
${group('Time', `
${field({ name: 'hoursPerWeek', label: 'Hours you work per week', value: 30, suffix: 'hours', step: 1 })}
${field({ name: 'weeksOff', label: 'Weeks off per year', value: 4, suffix: 'weeks', step: 1, max: 52 })}
${field({ name: 'makingPct', label: 'Share of time spent making', value: 60, suffix: '%', step: 5, max: 100, help: 'The rest goes on photos, listings, social media, emails, packing and bookkeeping. 50\u201370% is common.' })}
`)}`,
    outputs: `<dl class="headline">${out('Charge per making hour', 'perMakingHour', 'money', { big: true })}${out('Per hour worked', 'perHourWorked', 'money', { big: true })}</dl>
<dl class="outs">${out('Gross revenue needed per year', 'gross')}${out('Per month', 'perMonth')}${out('Hours worked per year', 'totalHours', 'int')}${out('Making hours per year', 'makingHours', 'int')}</dl>`,
    content: `
<h2>Why your rate must be higher than you think</h2>
<p>If you want to earn $20 an hour and you price items at "hours to make × $20", you will earn much less than $20 an hour. Three things eat the difference:</p>
<ol>
<li><strong>Unpaid hours.</strong> Photographing, listing, answering messages, packing and posting are work, but no single item pays for them. If 40% of your week is admin, every making hour has to pay for itself and most of another.</li>
<li><strong>Tax.</strong> Self-employed income is taxed. Your rate must cover the tax so the money you keep matches your goal.</li>
<li><strong>Business costs.</strong> The printer, the booth fee, the software subscription and the camera are paid from your prices too.</li>
</ol>
<h2>How the maths works</h2>
<p>Gross needed = income ÷ (1 − tax rate) + expenses. Making hours = (52 − weeks off) × hours per week × share of time making. Your rate = gross needed ÷ making hours. Put that rate in any MakerMargin calculator as <em>your hourly rate</em>, and the labor line will pay you what you planned.</p>`,
    faq: [
      { q: 'What hourly rate should a crafter charge?', a: 'It depends on your income goal and how many hours you can actually spend making. Many part-time makers find they need $25\u2013$40 per making hour to clear a modest income after tax, costs and admin time.' },
      { q: 'Should I charge minimum wage for handmade items?', a: 'Minimum wage is a floor, not a target. Remember that it applies to making time only; your admin hours also need paying, which this calculator accounts for.' },
      { q: 'Is this tax advice?', a: 'No. The tax rate is a rough planning number. Rates and rules depend on where you live; a local accountant or tax office can give you the right figure.' },
    ],
    guide: { slug: 'maker-hourly-rate', title: 'How to set your hourly rate as a maker' },
    related: ['handmade-pricing-calculator', 'crochet-pricing-calculator', 'craft-fair-break-even-calculator'],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'craft-fair-break-even-calculator',
    tool: 'fair',
    title: 'Craft Fair Break-Even Calculator: Is the Booth Worth It?',
    description: 'Free craft fair calculator. See how many sales you need to cover the booth fee and costs, how much stock to bring, and expected profit per hour.',
    h1: 'Craft fair break-even calculator',
    lede: 'Before you pay for a booth, find out how many sales cover it, how much stock to bring, and what the day is likely to pay per hour.',
    resultsTitle: 'Break-even',
    save: false,
    form: `${currencyField()}
${group('Event costs', `
${field({ name: 'booth', label: 'Booth or table fee', value: 85, money: true, step: 1 })}
${field({ name: 'travel', label: 'Travel & parking', value: 20, money: true, step: 1 })}
${field({ name: 'other', label: 'Other costs', value: 25, money: true, step: 1, help: 'Food, display items, signage, card reader, share of tent or table.' })}
`)}
${group('Sales', `
${field({ name: 'avgPrice', label: 'Average sale price', value: 22, money: true, step: 0.5, help: 'Average per item sold, across your range.' })}
${field({ name: 'avgCost', label: 'Average cost per item', value: 7, money: true, step: 0.5, help: 'Materials and packaging. Leave labor out here: the profit line shows what pays your time.' })}
${field({ name: 'cardSharePct', label: 'Sales paid by card', value: 80, suffix: '%', step: 5, max: 100 })}
${field({ name: 'cardPct', label: 'Card reader fee', value: 2.6, suffix: '%', step: 0.1 })}
${field({ name: 'cardFixed', label: 'Card fixed fee', value: 0.15, money: true, step: 0.01 })}
${field({ name: 'expectedUnits', label: 'Items you expect to sell', value: 25, step: 1 })}
${field({ name: 'hours', label: 'Total hours (setup, event, packdown, travel)', value: 10, suffix: 'hours', step: 0.5 })}
`)}`,
    outputs: `<dl class="headline">${out('Sales to break even', 'units', 'int', { big: true })}${out('Expected profit', 'expectedProfit', 'money', { big: true })}</dl>
<dl class="outs">${out('Event costs', 'fixed')}${out('Profit per item sold', 'contribution', 'money', { help: 'Price minus cost and card fees.' })}${out('Revenue at break-even', 'revenueAtBreakEven')}${out('Expected profit per hour', 'expectedHourly')}${out('Suggested minimum stock', 'stock', 'int', { help: '1.5 × break-even, so you can sell past it.' })}</dl>`,
    content: `
<h2>How to decide if a craft fair is worth it</h2>
<p>A booth fee is a fixed cost: you pay it whether you sell one item or a hundred. Each sale pays it back by your <strong>profit per item</strong>, the sale price minus materials and card fees. Divide the event costs by profit per item and you get the number of sales you need before the day starts paying you.</p>
<p>Then compare that number with what you can realistically sell. Ask the organiser about past footfall, check whether previous vendors returned, and be honest about your own sales history. If break-even needs 40 sales and your best day was 25, the fair is a marketing expense, not a sales day. That can still be worth it, but decide on purpose.</p>
<h2>Bring the right amount of stock</h2>
<p>Running out is costly, and so is hauling half your stock home. As a rule of thumb, bring at least 1.5× your break-even quantity, weighted towards your best sellers and your lower-priced impulse items.</p>
<h2>Raise the average sale</h2>
<p>The quickest way to improve every line on this page is a higher average sale: bundles ("3 for $50"), a small add-on at the till, and a few premium pieces to anchor your prices.</p>`,
    faq: [
      { q: 'How much should a craft fair booth cost?', a: 'Small local fairs often cost $25\u2013$100; large juried shows can cost several hundred dollars or more. What matters is the booth fee compared with the sales you can realistically make there.' },
      { q: 'How much inventory should I bring to a craft fair?', a: 'A common rule is enough stock for 1.5\u20132× your break-even sales, or roughly 10\u201315 times the booth fee in retail value. Bring more of your best sellers.' },
      { q: 'Should I include my labor in the cost per item?', a: 'Not here. Leave it out so the expected profit shows what the day pays you in total, then divide by hours to compare it with your hourly rate.' },
    ],
    guide: { slug: 'craft-fair-pricing', title: 'Craft fair pricing and planning guide' },
    related: ['handmade-pricing-calculator', 'maker-hourly-rate-calculator', 'candle-cost-calculator'],
  },
];
tools.push(...moreTools);
