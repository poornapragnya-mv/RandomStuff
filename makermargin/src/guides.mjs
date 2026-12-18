import { R } from './layout.mjs';
import { candle } from '../static/assets/js/calc.js';

// Wax & fragrance table for common container sizes (soy, 90% fill, 8% fragrance load).
const waxRows = [4, 6, 8, 10, 12, 16].map((oz) => {
  const c = candle({ units: 'imperial', capacity: oz, fillPct: 90, density: 0.86, loadPct: 8, count: 12 });
  return `<tr><td>${oz} fl oz (${Math.round(oz * 29.5735)} ml)</td><td>${c.waxOz} oz (${Math.round(c.waxG)} g)</td><td>${c.fragOz} oz (${Math.round(c.fragG)} g)</td><td>${c.batchWaxLb} lb</td></tr>`;
}).join('');

const tool = (slug, text) => `<a href="${R}tools/${slug}/">${text}</a>`;
const guide = (slug, text) => `<a href="${R}guides/${slug}/">${text}</a>`;
const tryIt = (slug, label) => `<p class="try"><a class="btn btn-primary" href="${R}tools/${slug}/">${label} →</a></p>`;

export const guides = [
  /* ------------------------------------------------------------ */
  {
    slug: 'how-to-price-handmade-items',
    title: 'How to Price Handmade Items: Formulas, Examples and Mistakes',
    h1: 'How to price handmade items',
    description: 'A practical guide to pricing handmade products: the cost-based formula, wholesale vs retail, platform fees, a worked example, and the mistakes that keep makers underpaid.',
    minutes: 9,
    tool: 'handmade-pricing-calculator',
    body: `
<p class="lede">Pricing is where most handmade businesses quietly fail. Sales look fine and the shop seems busy, but at the end of the year there is little left. In almost every case the cause is a price that leaves out costs. This guide covers a method that does not.</p>

<h2>Step 1: Know your true cost per item</h2>
<p>Your cost has four parts. Write them down for one item.</p>
<h3>Materials</h3>
<p>Count only what goes into one item, at the price you paid. If a $12 spool of wire makes 30 pairs of earrings, the wire costs $0.40 per pair. Include the small things: jump rings, glue, thread, the backing card. They are easy to forget and they add up.</p>
<h3>Labor</h3>
<p>Time how long one item takes from start to finish, including prep, cleanup, photos and packing. Multiply by an hourly rate. Your rate should be one you would accept from an employer for skilled work; our ${guide('maker-hourly-rate', 'hourly rate guide')} shows how to set it properly.</p>
<h3>Overhead</h3>
<p>Overhead is everything that keeps the business running but is not in the item: tools, electricity, software, a share of your rent, website fees, photography gear, business cards. The simple approach is to add a percentage (10\u201320% is common) on top of materials and labor. The more precise approach is to add up a month of overhead and divide it by the number of items you make in a month.</p>
<h3>Packaging</h3>
<p>Box, tissue, sticker, thank-you card, filler. Treat it as part of the item, not as a shipping cost.</p>

<h2>Step 2: Turn cost into wholesale and retail prices</h2>
<p>The most widely used formula in handmade businesses is:</p>
<div class="formula"><p><strong>Wholesale price</strong> = (materials + labor + overhead + packaging) × 2</p><p><strong>Retail price</strong> = wholesale price × 2</p></div>
<p>The first doubling is your profit as a business, separate from your wages. It funds growth, new equipment, slow months and mistakes. The second doubling is the margin a shop needs if it buys from you to resell. Even if you never sell wholesale, pricing retail at twice wholesale means you <em>could</em>, and it gives you room to pay marketplace fees and run sales.</p>
<p>If ×4 overall gives prices your market will not pay, do not simply abandon the formula. Use a target margin instead (see Step 3), and look hard at time and material costs.</p>

<h2>Step 3: Subtract the platform's cut</h2>
<p>Every channel takes something. Etsy takes roughly 9.5% plus about $0.45 per US order before ads, and an Offsite Ads sale costs another 12\u201315%. Your own website on Shopify Payments pays card processing (around 2.9% + $0.30 on the Basic plan in the US) plus a monthly plan. A card reader at a craft fair takes around 2.6% + $0.15. Our ${tool('etsy-fee-calculator', 'Etsy fee calculator')} breaks down each fee.</p>
<p>The ${tool('handmade-pricing-calculator', 'handmade pricing calculator')} can also price by <strong>target margin</strong>: you choose the share of each sale you want to keep as profit after fees, and it works out the price. A 30\u201340% margin after fees, with your labor already counted in cost, is a healthy target for direct sales.</p>

<h2>A worked example: stoneware mug</h2>
<table>
<thead><tr><th>Line</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Clay, glaze, firing share</td><td>$3.80</td></tr>
<tr><td>Labor: 45 minutes at $22/h</td><td>$16.50</td></tr>
<tr><td>Overhead 12% (kiln, studio, tools)</td><td>$2.44</td></tr>
<tr><td>Packaging</td><td>$1.60</td></tr>
<tr><td><strong>Total cost</strong></td><td><strong>$24.34</strong></td></tr>
<tr><td>Wholesale (×2)</td><td>$48.68</td></tr>
<tr><td>Retail (×2)</td><td>$97.36</td></tr>
</tbody></table>
<p>$97 for a mug is high for most markets. This is where the formula earns its keep: it shows that the problem is the 45 minutes, not the clay. Options: make mugs in batches of 20 to cut per-mug time to 25 minutes, sell sets, or use the target-margin method and accept a lower wholesale margin on this product. What you should not do is price it at $28 and pay yourself nothing.</p>

<h2>Step 4: Check the market, then adjust</h2>
<p>Cost-based pricing tells you the price you <em>need</em>. The market tells you the price people <em>will pay</em>. Look at similar items that actually sell (Etsy shows sales counts on many shops), not just similar listings. If your needed price is above the market, you have four levers:</p>
<ol>
<li><strong>Make it faster</strong>: batch production, templates, jigs, better tools.</li>
<li><strong>Lower material cost</strong>: buy in bulk, change suppliers, simplify the design.</li>
<li><strong>Raise perceived value</strong>: better photos, a clear story, premium packaging, personalisation.</li>
<li><strong>Change the product</strong>: a smaller version, a set, a kit, or a digital pattern.</li>
</ol>

<h2>Common pricing mistakes</h2>
<ul>
<li><strong>Pricing to cover materials only.</strong> "Materials × 2" looks profitable and pays you nothing for your time.</li>
<li><strong>Forgetting fees on shipping.</strong> Etsy's transaction and processing fees apply to the shipping you charge as well.</li>
<li><strong>Underpricing to compete with mass production.</strong> You cannot win a price war with a factory. Compete on what a factory cannot do.</li>
<li><strong>Never raising prices.</strong> Material costs rise every year. Review your prices at least once a year; a small yearly increase is easier for customers to accept than a big jump later.</li>
<li><strong>Pricing to what you would pay.</strong> You are not your customer, especially if you are a maker who could make it yourself.</li>
</ul>
${tryIt('handmade-pricing-calculator', 'Price your product')}`,
    faq: [
      { q: 'What is the formula for pricing handmade items?', a: 'A common formula is (materials + labor + overhead + packaging) × 2 = wholesale, and wholesale × 2 = retail. Then check that the price still leaves a profit after marketplace fees and that the market will pay it.' },
      { q: 'How do I price handmade items if I only sell retail?', a: 'You can price below the ×4 formula, but keep a real profit on top of your labor. A target margin of 30\u201340% after fees, with labor included in cost, is a reasonable starting point.' },
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'etsy-fees-explained',
    title: 'Etsy Fees Explained (2026): What Sellers Really Pay',
    h1: 'Etsy fees explained (2026)',
    description: 'Every Etsy seller fee in 2026, explained with examples: listing, transaction, payment processing, regulatory operating fees, Offsite Ads and currency conversion.',
    minutes: 8,
    tool: 'etsy-fee-calculator',
    body: `
<p class="lede">Etsy's fees are not complicated one at a time. The trouble is that there are six of them, charged on different amounts at different moments. Here is each one, with the numbers checked in December 2026.</p>

<h2>1. Listing fee: $0.20</h2>
<p>Each listing costs US$0.20 to publish and renews automatically every four months, or when the item sells. If a buyer purchases three units of the same listing, you pay the listing fee for each unit (one for the sale and two auto-renewals). Sellers outside the US pay the equivalent in their currency.</p>

<h2>2. Transaction fee: 6.5%</h2>
<p>Etsy charges 6.5% of the item price <strong>plus</strong> the shipping and gift-wrap price the buyer pays. This is the fee people most often underestimate, because they apply it to the item only. On a $30 item with $6 shipping, the fee is $2.34, not $1.95.</p>

<h2>3. Payment processing</h2>
<p>When a buyer pays through Etsy Payments, a processing fee is charged on the total. It depends on the country of your bank account:</p>
<table>
<thead><tr><th>Seller country</th><th>Processing fee</th></tr></thead>
<tbody>
<tr><td>United States</td><td>3% + US$0.25</td></tr>
<tr><td>United Kingdom</td><td>4% + £0.20</td></tr>
<tr><td>Canada</td><td>3% + CA$0.25 (domestic and US orders); 4% + CA$0.25 for other international orders</td></tr>
<tr><td>Australia</td><td>3% + A$0.25 domestic; 4% + A$0.25 international</td></tr>
<tr><td>Eurozone (e.g. Germany, France)</td><td>4% + €0.30</td></tr>
<tr><td>India</td><td>5% + ₹25</td></tr>
</tbody></table>
<p>Processing is also charged on sales tax that Etsy collects from the buyer in many places, which is one reason your real payout can be a little lower than a calculator shows.</p>

<h2>4. Regulatory operating fee</h2>
<p>In some countries Etsy adds a fee to cover the cost of local digital-services taxes and regulation. It is charged on the item price plus shipping. From 22 June 2026, published rates include UK 0.48%, France 1.14%, Italy 0.80%, Spain 0.88% and Türkiye 1.67%; Hungary was added at 1.97% and India's rate is 0.05%. Sources disagree on Canada's 2026 rate (0.50% or 1.15%). If you sell from one of these countries, check the fee lines in your Etsy Payment account.</p>

<h2>5. Offsite Ads: 12% or 15%, sometimes</h2>
<p>Etsy advertises listings on Google, social media and other sites. If a buyer clicks one of those ads and buys from your shop within 30 days, you pay 15% of the order total (12% if your shop made more than $10,000 in the past 12 months). The fee is capped at US$100 per order. Shops under $10,000 a year can opt out; larger shops cannot.</p>
<p>You cannot predict which orders will come from an ad, so price for it: make sure a sale with the Offsite Ads fee still makes a profit. The ${tool('etsy-fee-calculator', 'Etsy fee calculator')} shows both prices.</p>

<h2>6. Currency conversion: 2.5%</h2>
<p>If you list in a currency that differs from your payment account's currency, Etsy charges 2.5% to convert. Listing in your own currency avoids it; buyers still see prices in theirs.</p>

<h2>What a typical sale costs</h2>
<table>
<thead><tr><th>US order: $35 item + $5 shipping</th><th>Fee</th></tr></thead>
<tbody>
<tr><td>Listing</td><td>$0.20</td></tr>
<tr><td>Transaction (6.5% of $40)</td><td>$2.60</td></tr>
<tr><td>Processing (3% of $40 + $0.25)</td><td>$1.45</td></tr>
<tr><td><strong>Total without ads</strong></td><td><strong>$4.25 (10.6%)</strong></td></tr>
<tr><td>Offsite Ads, if it applies (15% of $40)</td><td>+ $6.00</td></tr>
<tr><td><strong>Total with Offsite Ads</strong></td><td><strong>$10.25 (25.6%)</strong></td></tr>
</tbody></table>

<h2>Fees that are optional</h2>
<ul>
<li><strong>Etsy Ads</strong> (onsite ads) is a pay-per-click budget you set.</li>
<li><strong>Etsy Plus</strong> is a monthly subscription with listing credits and ad credits.</li>
<li><strong>Shipping labels</strong> bought through Etsy are billed to your account, but they are a shipping cost, not a fee.</li>
</ul>

<h2>How to keep more of each sale</h2>
<ol>
<li>Price for the Offsite Ads case, or opt out if you are eligible and your margins are thin.</li>
<li>Raise your minimum order value: bundles and multi-buys spread the fixed fees across more revenue.</li>
<li>Do not set shipping below cost. Fees apply to shipping, so "free shipping" must be paid for in the item price.</li>
<li>Send repeat customers to your own website, where fees are lower, while keeping Etsy for discovery.</li>
</ol>
${tryIt('etsy-fee-calculator', 'Calculate your Etsy fees')}`,
    faq: [
      { q: 'What percentage does Etsy take in 2026?', a: 'For a US seller without Offsite Ads, about 9.5% of the order plus $0.45 (listing fee and fixed processing fee). For a typical $40 order that is around 10.6%. With an Offsite Ad it can be over 25%.' },
      { q: 'Does Etsy charge fees on sales tax?', a: 'Etsy\u2019s payment processing fee is generally charged on the full amount the buyer pays, which can include sales tax Etsy collects. The transaction fee is not charged on sales tax.' },
    ],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'markup-vs-margin',
    title: 'Markup vs Margin: The Mistake That Costs Makers Money',
    h1: 'Markup vs margin: the mistake that costs makers money',
    description: 'Markup and margin explained for handmade sellers, with formulas, a conversion table and examples of how confusing the two quietly cuts profit.',
    minutes: 5,
    tool: 'markup-margin-calculator',
    body: `
<p class="lede">"I add 50% to everything, so I make 50%." No, you make 33%. Mixing up markup and margin is one of the most common pricing mistakes, and it always errs in the same direction: you earn less than you think.</p>
<h2>Definitions</h2>
<ul>
<li><strong>Markup</strong> is profit divided by <em>cost</em>. Cost $10, price $15: markup is $5 ÷ $10 = 50%.</li>
<li><strong>Margin</strong> is profit divided by <em>price</em>. Same item: margin is $5 ÷ $15 = 33.3%.</li>
</ul>
<p>Same $5 profit, two different percentages. Neither is wrong, but they are not interchangeable.</p>
<h2>Why it matters</h2>
<p>Almost everything that eats into your profit is charged as a share of the <em>price</em>: marketplace fees, card fees, discount codes, wholesale terms, sales commissions. So margin tells you how much room you have.</p>
<p>Suppose you price with a 50% markup and then run a 20%-off sale on Etsy:</p>
<table>
<thead><tr><th>Step</th><th>Amount</th></tr></thead>
<tbody>
<tr><td>Cost</td><td>$20.00</td></tr>
<tr><td>Price at 50% markup</td><td>$30.00</td></tr>
<tr><td>Price after 20% discount</td><td>$24.00</td></tr>
<tr><td>Etsy fees (~9.5% + $0.45)</td><td>$2.73</td></tr>
<tr><td><strong>Profit</strong></td><td><strong>$1.27 (5.3% margin)</strong></td></tr>
</tbody></table>
<p>The "50%" became about 5%. If an Offsite Ad made that sale, it became a loss.</p>
<h2>Conversion formulas</h2>
<div class="formula"><p>Margin = markup ÷ (1 + markup)</p><p>Markup = margin ÷ (1 − margin)</p></div>
<p>(Use decimals: 50% = 0.5.) Quick reference: 100% markup = 50% margin; 50% markup = 33% margin; 200% markup = 67% margin.</p>
<h2>Which should you use?</h2>
<p>Use whichever you like to <em>set</em> prices, but use margin to <em>check</em> them. Ask: after fees and any discount I plan to offer, what share of the price is left? If the answer is under about 20% with labor already in your cost, there is little room for mistakes.</p>
${tryIt('markup-margin-calculator', 'Convert markup and margin')}`,
    faq: [{ q: 'Is markup or margin higher?', a: 'For the same item, markup is always the larger percentage because it is measured against cost, which is smaller than price.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'wholesale-vs-retail-pricing',
    title: 'Wholesale vs Retail Pricing for Handmade Products',
    h1: 'Wholesale vs retail pricing for handmade products',
    description: 'How to set wholesale prices for handmade goods, why retail is usually double wholesale, and how to tell whether you can afford to sell wholesale.',
    minutes: 6,
    tool: 'handmade-pricing-calculator',
    body: `
<p class="lede">The first time a shop asks for a wholesale price list, many makers discover they cannot afford to give one. That is fixable, and best fixed before the shop asks.</p>
<h2>How wholesale works</h2>
<p>A shop buys your item at the <strong>wholesale price</strong> and sells it at the <strong>retail price</strong>. Shops typically need to roughly double what they paid (a "keystone" markup) to cover rent, staff, card fees and their own profit. So if your item retails at $40, a shop expects to pay about $20.</p>
<p>That rule has one big consequence for you: <strong>your wholesale price has to cover your full cost and still leave you a profit.</strong> If you set retail at "cost × 2", you lose money on every wholesale order.</p>
<h2>Set wholesale first</h2>
<ol>
<li>Work out your full cost per item: materials, labor, overhead and packaging.</li>
<li>Wholesale = cost × 2 (or at least enough to give you a real margin over cost).</li>
<li>Retail = wholesale × 2.</li>
</ol>
<p>The ${tool('handmade-pricing-calculator', 'pricing calculator')} does exactly this and shows your profit at each price.</p>
<h2>Keep retail prices consistent</h2>
<p>Once you sell to shops, do not undercut them. If your Etsy price is lower than the shop's shelf price, the shop's customers will notice and the shop will stop ordering. Most wholesale buyers expect your direct retail price to match the suggested retail price you give them.</p>
<h2>Typical wholesale terms</h2>
<ul>
<li><strong>Minimum order</strong>: often a value ($150\u2013$300) or a quantity per item (e.g. 6 of each).</li>
<li><strong>Payment</strong>: upfront for new accounts; net 30 for established ones.</li>
<li><strong>Consignment</strong> is different: the shop pays you only when an item sells, usually splitting 60/40 or 70/30 in your favour. You carry the risk, so treat consignment prices like retail.</li>
</ul>
<h2>Can you afford wholesale?</h2>
<p>Use the "profit at wholesale" line in the calculator. If it is zero or negative, you have three options: raise retail prices (and wholesale with them), reduce cost per item through batching or bulk buying, or stay retail-only. Do not take a wholesale order that pays you less than your costs, however flattering it is.</p>
${tryIt('handmade-pricing-calculator', 'Work out wholesale & retail')}`,
    faq: [{ q: 'What is the standard wholesale markup?', a: 'Retailers commonly double the wholesale price (keystone pricing), so wholesale is about 50% of the retail price. Some shops need more, particularly for low-priced items.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'how-to-price-crochet',
    title: 'How to Price Crochet Items (and Get Paid for Your Time)',
    h1: 'How to price crochet items',
    description: 'How to price crochet and knitted items for sale: the formula, real examples for hats, amigurumi and blankets, and how to handle the hours problem.',
    minutes: 7,
    tool: 'crochet-pricing-calculator',
    body: `
<p class="lede">Crochet has a pricing problem other crafts do not: it is slow, and it cannot be done by machine. A fair price for the hours often surprises buyers. Here is how to price honestly and still sell.</p>
<h2>The formula</h2>
<div class="formula"><p>Cost = yarn + notions + (hours × hourly rate) + overhead + packaging</p><p>Retail = cost × your markup, or priced to a target margin</p></div>
<p>Yarn is the number most crocheters know. Hours are the number they guess. Time your next item with a timer, including weaving in ends, blocking and photos. Many makers find they underestimated by a third.</p>
<h2>Three examples</h2>
<p>At $15/hour, 5% overhead, $1.20 packaging, US Etsy fees, priced at a 30% margin after fees:</p>
<table>
<thead><tr><th>Item</th><th>Yarn & notions</th><th>Hours</th><th>Full-cost price</th></tr></thead>
<tbody>
<tr><td>Beanie</td><td>$7</td><td>2</td><td>≈ $67</td></tr>
<tr><td>Amigurumi (20 cm)</td><td>$6</td><td>4</td><td>≈ $117</td></tr>
<tr><td>Throw blanket</td><td>$60</td><td>28</td><td>≈ $836</td></tr>
</tbody></table>
<p>Most markets will not pay those prices for all three. That is not a reason to ignore the numbers. It tells you which items can be a business and which are a labour of love.</p>
<h2>What to do with the hours problem</h2>
<ul>
<li><strong>Lead with fast, giftable items.</strong> Small amigurumi, scrunchies, coasters, ear warmers and bag charms can be made in under an hour and priced fairly.</li>
<li><strong>Sell large items as commissions.</strong> Quote the full price, take a 50% non-refundable deposit, and give a delivery date. Buyers who want a handmade heirloom exist; they are rarer, so you need fewer of them.</li>
<li><strong>Design once, sell many times.</strong> If you design your own items, a PDF pattern has no material cost and no making time per sale.</li>
<li><strong>Speed up.</strong> Chunkier yarn, simpler stitches and making in batches all raise your effective hourly pay.</li>
</ul>
<h2>Pricing items made from someone else's pattern</h2>
<p>Many designers allow you to sell finished items, sometimes with credit or with a limit on quantity; some do not allow it. Check the terms on the pattern. Spread the pattern's cost over the number of items you expect to sell; the calculator does this for you.</p>
${tryIt('crochet-pricing-calculator', 'Price your crochet item')}`,
    faq: [{ q: 'How do you price crochet amigurumi?', a: 'Add yarn, stuffing and safety eyes to the hours you spend times your hourly rate, then overhead and fees. Small, simple designs that take 1\u20132 hours are the easiest to price fairly.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'how-to-price-candles',
    title: 'How to Price Candles: A Worked Example with Real Costs',
    h1: 'How to price candles',
    description: 'How to price homemade candles: calculating wax and fragrance per jar, cost per candle, wholesale and retail prices, with a full worked example.',
    minutes: 7,
    tool: 'candle-cost-calculator',
    body: `
<p class="lede">Candle making looks cheap from the outside: wax costs a few dollars a pound. But wax is the smallest part of a candle's cost. Here is a full worked example.</p>
<h2>Step 1: Measure the vessel properly</h2>
<p>Fill the empty vessel with water to the brim and measure the volume. A jar sold as "8 oz" might hold 7.5 or 9 fl oz. Then decide your fill level; most container candles stop about 1/2 inch below the rim, roughly 90%.</p>
<h2>Step 2: Wax and fragrance per candle</h2>
<p>Wax is lighter than water. Soy wax weighs about 0.86 oz per fluid ounce of space. So an 8 fl oz jar at 90% fill holds 8 × 0.9 × 0.86 ≈ 6.2 oz of wax and fragrance combined. At an 8% fragrance load:</p>
<div class="formula"><p>Wax = 6.19 ÷ 1.08 ≈ 5.73 oz</p><p>Fragrance oil = 5.73 × 0.08 ≈ 0.46 oz</p></div>
<h2>Step 3: Cost per candle</h2>
<table>
<thead><tr><th>Item</th><th>Cost</th></tr></thead>
<tbody>
<tr><td>Soy wax: 5.73 oz at $3.20/lb</td><td>$1.15</td></tr>
<tr><td>Fragrance oil: 0.46 oz at $2.10/oz</td><td>$0.97</td></tr>
<tr><td>Jar</td><td>$1.60</td></tr>
<tr><td>Wick</td><td>$0.12</td></tr>
<tr><td>Label, lid, warning sticker</td><td>$0.45</td></tr>
<tr><td><strong>Materials</strong></td><td><strong>$4.29</strong></td></tr>
<tr><td>Labor: 2.5 h per batch of 12 at $20/h</td><td>$4.17</td></tr>
<tr><td>Overhead 10%</td><td>$0.85</td></tr>
<tr><td>Packaging</td><td>$0.90</td></tr>
<tr><td><strong>Total cost</strong></td><td><strong>$10.21</strong></td></tr>
</tbody></table>
<p>With the ×2 ×2 formula, wholesale is about $20 and retail about $41. Many hand-poured 8 oz candles sell between $18 and $35, so this maker has choices: raise the batch size (labor per candle drops fast), buy fragrance in larger quantities, choose a cheaper vessel, or position the candle as premium.</p>
<h2>Step 4: Batch size changes everything</h2>
<p>Much of a candle maker's time is per batch, not per candle: setting up, melting, cleaning. The same 2.5 hours spread across 24 candles instead of 12 halves the labor per candle. Try different batch sizes in the ${tool('candle-cost-calculator', 'candle cost calculator')} to see the effect.</p>
<h2>Do not forget testing</h2>
<p>Every new combination of wax, wick, vessel and fragrance needs test burns before you sell it. Testing costs materials and time; treat it as overhead and raise your overhead percentage while you are developing new scents.</p>
${tryIt('candle-cost-calculator', 'Calculate your candle cost')}`,
    faq: [{ q: 'How much profit is there in candles?', a: 'Supplies for an 8 oz container candle often cost $3\u2013$6. Once labor, overhead and fees are included, many small candle businesses aim for a retail price of 3\u20134× their supply cost to make a real profit.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'how-much-resin-do-i-need',
    title: 'How Much Resin Do I Need? Formulas, Tables and Pricing',
    h1: 'How much resin do I need?',
    description: 'Calculate how much epoxy resin you need for coatings, molds and river tables, with conversion formulas, a quick-reference table and tips to avoid running short.',
    minutes: 6,
    tool: 'resin-calculator',
    body: `
<p class="lede">Running out of resin halfway through a pour is expensive; mixing far too much is wasteful. Here is how to work out the right amount every time.</p>
<h2>The formula</h2>
<div class="formula"><p>Rectangle: volume = length × width × depth</p><p>Round: volume = 3.1416 × (diameter ÷ 2)² × depth</p></div>
<p>Then convert:</p>
<ul>
<li>Cubic inches × 0.554 = US fluid ounces</li>
<li>Cubic centimetres = millilitres</li>
<li>231 cubic inches = 1 US gallon = 128 fl oz</li>
</ul>
<p>Finally add 10\u201315% for what stays in the mixing cup and runs off the edges.</p>
<h2>Example: coating a 20 × 14 inch tray</h2>
<p>20 × 14 × 0.125 = 35 cubic inches. 35 × 0.554 = 19.4 fl oz. Add 10%: about 21.3 fl oz of mixed resin, or about 10.7 fl oz each of part A and part B at 1:1.</p>
<h2>Molds</h2>
<p>For irregular molds, skip the maths: fill the mold with water, pour the water into a measuring jug, and dry the mold thoroughly. Enter that volume in the ${tool('resin-calculator', 'resin calculator')} using "I know the volume".</p>
<h2>Mix ratios</h2>
<p>Most coating resins mix 1:1 by volume; many casting and deep-pour resins mix 2:1 or 3:1. Always follow your product's instructions, and note whether its ratio is by <strong>volume</strong> or by <strong>weight</strong>, as they can differ for the same product.</p>
<h2>Pricing resin pieces</h2>
<p>Resin is usually the largest material cost, but not the only one: pigments, mica, molds (which wear out), sanding pads, sealant, hardware and packaging all add up. Sanding and polishing can take longer than the pour. Open "Price the finished piece" in the calculator to turn your resin cost into a selling price.</p>
${tryIt('resin-calculator', 'Calculate resin for your project')}`,
    faq: [{ q: 'How many square feet does a gallon of epoxy cover?', a: 'At 1/8 inch thick, one US gallon (231 cubic inches) covers about 1,848 square inches, or roughly 12.8 square feet, before waste.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'how-to-price-3d-prints',
    title: 'How to Price 3D Prints for Profit',
    h1: 'How to price 3D prints for profit',
    description: 'A guide to pricing 3D prints: filament, electricity, machine depreciation, failure rate, labor, and choosing products by profit per print hour.',
    minutes: 6,
    tool: '3d-print-cost-calculator',
    body: `
<p class="lede">"Filament cost × 3" is the most common 3D printing pricing rule, and the reason many print sellers are busy but not profitable. Here is a more complete model.</p>
<h2>The full cost of a print</h2>
<ol>
<li><strong>Filament</strong>: grams from your slicer × price per gram.</li>
<li><strong>Electricity</strong>: average watts × hours ÷ 1000 × your price per kWh.</li>
<li><strong>Depreciation</strong>: printer cost ÷ expected lifetime hours × print hours.</li>
<li><strong>Maintenance</strong>: nozzles, PEI sheets, belts, fans, a little per hour.</li>
<li><strong>Failures</strong>: if 8% of prints fail, divide the machine costs above by 0.92.</li>
<li><strong>Labor</strong>: hands-on minutes only, such as slicing, support removal, sanding, painting and packing.</li>
</ol>
<h2>Example</h2>
<p>An 85 g PLA print taking 4.5 hours on a $450 printer: filament $1.87, electricity $0.09, depreciation $0.41, maintenance $0.18, failure allowance about $0.22. Machine cost about $2.77. Add 15 minutes of finishing at $20/h ($5.00) and $0.80 of extras: total cost $8.57. At 2.5×, the price is about $21.40.</p>
<p>Notice that labor is the biggest line. Pricing by filament alone would have suggested about $5.60.</p>
<h2>Profit per print hour</h2>
<p>A printer can only run 24 hours a day. When you have more orders than printer time, the best products are those that earn the most profit per print hour, not per item. A 12-hour print earning $10 profit ties up the printer for less money than four 3-hour prints earning $6 each. Our ${tool('3d-print-cost-calculator', '3D print cost calculator')} shows this figure for every print.</p>
<h2>Licences</h2>
<p>Only sell prints of designs you made or whose licence allows commercial use. Many popular free models are licensed for non-commercial use only. Some designers sell commercial licences; budget them as overhead.</p>
${tryIt('3d-print-cost-calculator', 'Price your 3D print')}`,
    faq: [{ q: 'How do I price a custom 3D printing job?', a: 'Quote design time separately at your hourly rate, then price the print itself with the full cost model and your markup. Add a minimum order charge to cover setup on small jobs.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'maker-hourly-rate',
    title: 'How to Set Your Hourly Rate as a Maker',
    h1: 'How to set your hourly rate as a maker',
    description: 'How handmade sellers should set an hourly rate: account for admin time, taxes and business costs, with a worked example and formula.',
    minutes: 5,
    tool: 'maker-hourly-rate-calculator',
    body: `
<p class="lede">Your hourly rate drives the labor line in every price you set. Pick it carelessly and every product will be underpriced in the same way.</p>
<h2>Start from what you want to earn</h2>
<p>Decide on a yearly take-home figure, the money you want to keep after tax and business costs. Then work backwards.</p>
<div class="formula"><p>Revenue needed = take-home ÷ (1 − tax rate) + yearly business expenses</p><p>Making hours = working weeks × hours per week × share of time spent making</p><p>Hourly rate = revenue needed ÷ making hours</p></div>
<h2>Example</h2>
<p>Take-home goal $24,000; expenses $2,400; tax 20%; 30 hours a week; 4 weeks off; 60% of time spent making.</p>
<ul>
<li>Revenue needed = 24,000 ÷ 0.8 + 2,400 = $32,400</li>
<li>Making hours = 48 × 30 × 0.6 = 864</li>
<li>Rate = 32,400 ÷ 864 = <strong>$37.50 per making hour</strong></li>
</ul>
<p>That surprises most makers who expected about $17 ($24,000 ÷ 1,440 hours). The difference is admin time, tax and expenses, all real costs.</p>
<h2>But my products will be too expensive</h2>
<p>Maybe. The rate shows you what it takes to meet your goal. If the market will not pay it, you can change the goal, the hours, the share of time spent making (batching admin, better templates), or the products. All of those are better than discovering at the end of the year that you worked for $4 an hour.</p>
<p>Labor is only part of your price: in the ${tool('handmade-pricing-calculator', 'pricing calculator')}, the business profit is added on top of it.</p>
${tryIt('maker-hourly-rate-calculator', 'Calculate your hourly rate')}`,
    faq: [{ q: 'Should profit be included in my hourly rate?', a: 'Keep them separate. The hourly rate pays you as a worker; profit (from the wholesale multiplier or target margin) pays the business for growth, risk and slow months.' }],
  },

  /* ------------------------------------------------------------ */
  {
    slug: 'craft-fair-pricing',
    title: 'Craft Fair Pricing and Planning Guide',
    h1: 'Craft fair pricing and planning guide',
    description: 'How to decide whether a craft fair is worth the booth fee, price items for in-person sales, plan stock, and raise your average sale.',
    minutes: 6,
    tool: 'craft-fair-break-even-calculator',
    body: `
<p class="lede">A craft fair can be your best sales day of the month, or a long, cold day that costs more than it earns. The difference is mostly decided before you get there.</p>
<h2>Know your break-even</h2>
<p>Add up the booth fee, travel, parking, food and any display items you are buying for this event. Divide by your profit per sale, which is the average price minus materials and card fees. That is how many sales you need before the day pays you anything.</p>
<p>Example: $85 booth + $20 travel + $25 other = $130. Average sale $22, average cost $7, card fees about $0.58 (with 80% of sales on card): profit per sale about $14.42. Break-even: <strong>10 sales</strong>.</p>
<h2>Should fair prices match online prices?</h2>
<p>Keep them the same. Different prices confuse returning customers and undercut your shop. There are no marketplace fees in person, so fair sales are your most profitable; that is your reward for the long day, not something to discount away.</p>
<h2>Price for the table, not just the item</h2>
<ul>
<li><strong>Price ladder.</strong> Have something at every level: an impulse item under $10, a core range at $15\u2013$40, and a few statement pieces.</li>
<li><strong>Bundles.</strong> "Any 3 for $50" raises the average sale and makes choosing easier.</li>
<li><strong>Visible prices.</strong> Many shoppers will not ask. Label everything clearly.</li>
<li><strong>Take cards.</strong> A card reader fee of around 3% costs far less than the sales you lose without one.</li>
</ul>
<h2>How much stock to bring</h2>
<p>At least 1.5× your break-even number, with extra depth in best sellers and impulse items. Track what sells at each event; after three or four fairs you will have real data to plan with.</p>
<h2>Is the fair worth it?</h2>
<p>Compare the expected profit with the total hours, including setup, travel and packdown. A fair that pays $8 an hour might still be worth it for new email sign-ups, custom orders and shop introductions. Just make that decision deliberately.</p>
${tryIt('craft-fair-break-even-calculator', 'Find your craft fair break-even')}`,
    faq: [{ q: 'What sells best at craft fairs?', a: 'Items under about $30 that make easy gifts and can be understood at a glance usually sell fastest. Higher-priced work sells too, but often benefits from a conversation and a business card for a later online purchase.' }],
  },
  /* ------------------------------------------------------------ */
  {
    slug: 'how-much-wax-for-a-candle',
    title: 'How Much Wax for a Candle? 4, 8, 12 & 16 oz Chart',
    h1: 'How much wax do I need for a candle?',
    description: 'How much soy wax and fragrance oil you need for 4, 6, 8, 10, 12 and 16 oz candles, with the formula, a chart and batch amounts for 12 candles.',
    minutes: 5,
    tool: 'candle-cost-calculator',
    body: `
<p class="lede">The short answer: wax weighs less than water, so a container holds less wax by weight than its fluid-ounce size suggests. An 8 fl oz jar needs about 5.7 oz of soy wax plus 0.46 oz of fragrance oil.</p>
<h2>The formula</h2>
<div class="formula"><p>Fill weight = jar capacity (fl oz) × fill level × 0.86</p><p>Wax = fill weight ÷ (1 + fragrance load)</p><p>Fragrance oil = wax × fragrance load</p></div>
<p>0.86 is the approximate weight in ounces of one fluid ounce of soy wax. Use about 0.88 for coconut blends and 0.96 for beeswax. The fragrance load is a decimal: 8% = 0.08.</p>
<h2>Wax and fragrance chart</h2>
<p>Soy wax, filled to 90% of the jar’s brim capacity, 8% fragrance load:</p>
<table>
<thead><tr><th>Jar capacity</th><th>Wax per candle</th><th>Fragrance oil per candle</th><th>Wax for 12 candles</th></tr></thead>
<tbody>${waxRows}</tbody></table>
<p>Different fill level, wax or fragrance load? The <a href="${R}tools/candle-cost-calculator/">candle cost calculator</a> works out any combination, in ounces or grams, and adds up the cost per candle.</p>
<h2>Measure your jar, not the label</h2>
<p>Jars are often sold by a nominal size that does not match what they hold. Fill the empty jar with water to the brim, pour it into a measuring jug, and use that number. Then weigh wax and fragrance on a scale; do not measure them by volume.</p>
<h2>Tips</h2>
<ul>
<li>Melt about 5–10% more wax than the chart shows for each batch. Some stays in the pouring pitcher.</li>
<li>Stay within your wax’s maximum fragrance load, and test-burn every new wick, jar and fragrance combination before selling.</li>
<li>Write down the amounts that worked for each jar so every batch is consistent.</li>
</ul>
${tryIt('candle-cost-calculator', 'Work out wax, fragrance & cost')}`,
    faq: [
      { q: 'How much wax do I need for a 16 oz candle?', a: 'A 16 fl oz jar filled to 90% takes about 11.5 oz of soy wax and 0.9 oz of fragrance oil at an 8% load. Measure your jar with water first, as real capacities vary.' },
      { q: 'How many candles does a 10 lb bag of wax make?', a: 'About 28 candles in 8 fl oz jars (5.7 oz of wax each, at 90% fill and 8% fragrance load), before allowing for wax left in the pitcher.' },
    ],
  },
];
