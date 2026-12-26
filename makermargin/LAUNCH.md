# MakerMargin: business summary, launch kit & 30-day roadmap

## 1. The business

| | |
|---|---|
| **Name** | MakerMargin |
| **Model** | Free SEO tool site, with three revenue lines: (1) paid spreadsheet (Pro Workbook), (2) affiliate links to seller tools, (3) display ads once traffic qualifies |
| **Problem** | Handmade sellers underprice. They leave out labor, overhead and the several separate fees each platform charges, so they stay busy without making a profit. |
| **Audience** | Etsy and craft-fair sellers: candle makers, crocheters/knitters, resin artists, 3D-print sellers, jewelers. Mostly side-hustlers in the US, UK, Canada, Australia and the EU. |
| **Why this niche** | Generic "Etsy fee calculator" searches are crowded (dozens of 2026 tools). Craft-specific pricing searches ("crochet pricing calculator", "how to price candles", "how much resin do I need") are answered by thin blog posts or one incumbent (Craftybase, currently rebranding to Stocksmith). Makers already pay $5–10 for pricing spreadsheets on Etsy, Payhip and Whop, which shows willingness to pay. |
| **Operating cost** | **$0.** GitHub Pages hosting, a free subdomain, no backend, no paid APIs, self-hosted open-licence fonts (SIL OFL). |

## 2. Status: what is live, prepared, or not built

| Item | Status |
|---|---|
| 9 calculators, 10 guides, about/contact/privacy/terms, sitemap, robots, 404, social cards | ✅ **Live** at https://poornapragnya-mv.github.io/RandomStuff/ since 26 Dec 2026. Full e2e suite passed against the live site. |
| Save products / CSV export / share links / print | ✅ Built and tested |
| Free Starter Workbook download | ✅ Built; formulas verified by recalculating in LibreOffice |
| Pro Workbook ($9) | 🟡 **Prepared.** Run `python3 makermargin/workbook/make_workbook.py` and the file is written to `makermargin/workbook/dist/` (not committed, so it can't be downloaded free from GitHub). Needs a store listing (step 3.3). |
| Affiliate links | 🟡 **Prepared.** Resource page uses plain links. Add approved links in `config.mjs` (step 3.4). |
| AdSense | 🟡 **Prepared.** Code paths, ads.txt and privacy text switch on via `config.mjs`. Apply after the site has traffic and indexed content (step 3.5). |
| Analytics | 🟡 Prepared (GoatCounter switch). Google Search Console recommended first (free). |
| Email list / newsletter | ⛔ Not built (needs a provider account). Add in month 2. |
| Custom domain | ⛔ Not bought ($0 budget). Optional later, about $10–12 a year. |

## 3. Remaining manual steps (only you can do these)

### 3.1 Turn on hosting (about 1 minute, required)
GitHub's settings API is blocked from the build environment, so this is one click for you:

1. Open **github.com/poornapragnya-mv/RandomStuff → Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Branch: **`claude/amazing-fermat-5ftt4x`**, folder: **`/docs`** → **Save**.
4. After 1–2 minutes the site is live at **https://poornapragnya-mv.github.io/RandomStuff/**

> Note: this repository is public and also holds your personal application drafts in `applications/`. Anyone who clicks the GitHub link on the contact page can browse them. For a cleaner business, create a dedicated repo (e.g. `makermargin`), copy `makermargin/` and `docs/` into it, set `siteUrl` to `https://poornapragnya-mv.github.io/makermargin/`, rebuild, and enable Pages there. Cloudflare Pages (free) is another option and gives a `*.pages.dev` subdomain.

If you later merge into the default branch, point Pages at that branch instead.

### 3.2 Get indexed (free, about 10 minutes)
1. **Google Search Console** → Add property (URL prefix) `https://poornapragnya-mv.github.io/RandomStuff/` → verify with the HTML-tag method (add the meta tag to `layout.mjs`, rebuild, push) → submit `sitemap.xml`.
2. **Bing Webmaster Tools** → import from Search Console.
3. Use URL Inspection → "Request indexing" for the home page and the 3 strongest tools (pricing, candle, crochet).

### 3.3 Start selling the Pro Workbook (free to set up)
Recommended: **Payhip** (free plan: no monthly fee, 5% per sale plus payment-processor fees, handles EU VAT). Gumroad is an alternative (10% + $0.50 per sale).
1. Create a Payhip account with your real details and connect PayPal or Stripe.
2. New product → Digital download → upload `makermargin-pro-workbook.xlsx` → price **$9**.
3. Copy the product URL into `config.mjs` → `workbook.buyUrl`, then run `node build.mjs`, commit and push. The Pro offer appears site-wide automatically.
4. Optional: also list it on Etsy as a digital download (US$0.20 listing fee, paid only when you choose to list).

### 3.4 Affiliate programs (apply; approval is at their discretion)
Apply once the site is live (programs review the site): Printful, Printify, Canva, eRank, Pirate Ship (if it offers a program), and Etsy-adjacent tools. Paste approved links into `config.mjs → affiliates`; the disclosure and badges switch on automatically. Never add a link before approval.

### 3.5 AdSense (later)
Apply when the site has steady organic traffic (typically a few hundred visits a day) and is indexed. Then set `adsenseClient`, rebuild, and add Google's consent message (Privacy & messaging) for EEA/UK visitors.

## 4. SEO strategy

**Keyword clusters** (one calculator + one guide each, cross-linked):

| Cluster | Target queries | Page |
|---|---|---|
| Handmade pricing | how to price handmade items, handmade pricing formula, craft pricing calculator | tool + guide |
| Etsy fees | etsy fee calculator [country], how much does etsy take, etsy fees 2026 | tool + guide + 9 country pages |
| Crochet | crochet pricing calculator, how much to charge for crochet blanket | tool + guide |
| Candles | candle cost calculator, how much wax for 8 oz candle, how to price candles | tool + guide |
| Resin | epoxy resin calculator, how much resin do I need, resin for river table | tool + guide |
| 3D printing | 3d print cost calculator, how to price 3d prints | tool + guide |
| Business maths | markup vs margin, wholesale vs retail, hourly rate for crafters, craft fair break even | tools + guides |

**Already implemented:** search-friendly URLs, unique titles and meta descriptions, canonicals, JSON-LD, FAQ sections that answer real questions, breadcrumbs, sitemap, fast static pages (about 85 KB of self-hosted fonts, no frameworks), mobile layouts, internal linking between tool, guide and related pages.

## 5. Launch plan (zero cost, no spam)

Rules: one account per platform (yours), follow each community's self-promotion rules, contribute before linking, never use fake reviews or engagement.

| Where | How |
|---|---|
| r/EtsySellers, r/Etsy | Use the weekly self-promo / tools threads only. Better: answer "how should I price X?" questions with the formula, and link the calculator only when it directly answers. |
| r/crochet, r/Amigurumi, r/candlemaking, r/resinart, r/3Dprinting, r/craftfairs | Read each sub's rules first; several ban links. Post a genuinely useful text post (e.g. the candle worked example) and offer the tool in comments if asked. |
| Pinterest | Free business account. 1–2 pins a day: "How much wax for an 8 oz candle", "Etsy fees in 2026 explained", "Markup vs margin cheat sheet". Pinterest is a search engine; crafters plan there. |
| Facebook groups (Etsy sellers, candle makers, craft fair vendors) | Same approach as Reddit: help first, follow the admins' rules. |
| Etsy Community forums | Answer fee questions; link to the guide where allowed. |
| Product Hunt | After 2–3 weeks of polish: "MakerMargin: free pricing calculators for makers". |
| LinkedIn / X | A short build story plus a useful insight ("Etsy takes 25.6% on Offsite Ads sales; here is the maths"). |

### Ready-to-post drafts

**Reddit text post (r/candlemaking: check rules first)**
> **Worked example: what an 8 oz soy candle actually costs to make**
> I kept seeing "price = 3× supplies", so I did the full maths for a typical jar. An 8 fl oz jar at 90% fill holds ~6.2 oz of soy wax + oil (wax ≈ 0.86 oz per fl oz). At 8% fragrance load, that's 5.73 oz wax and 0.46 oz FO. With wax at $3.20/lb, FO at $2.10/oz, a $1.60 jar, wick and label, supplies come to ≈ $4.29. Add 2.5 hours of labor per batch of 12 at $20/h, 10% overhead and packaging, and the real cost is ≈ $10.21 per candle. ×2 for wholesale, ×2 for retail gives ~$41. Batch size is the biggest lever: 24 per batch drops labor per candle by half.
> (I built a free calculator that does this, including metric. Happy to share if it's allowed here.)

**Pinterest pin copy**
> *Etsy fees 2026: what you really pay.* Listing $0.20 · Transaction 6.5% (on shipping too!) · Processing 3% + $0.25 (US) · Offsite Ads 12–15%. A $35 sale with $5 shipping costs $4.25 in fees, or $10.25 if an ad made the sale. Free calculator for 10 countries →

**Product Hunt tagline**
> MakerMargin: Free, private pricing calculators for people who make and sell things by hand.

## 6. 30-day growth roadmap

| Days | Focus | Actions |
|---|---|---|
| 1–3 | Go live | ✅ Pages enabled (26 Dec). ✅ All 41 URLs submitted to Bing/Yandex via IndexNow (26 Dec; key file in `static/`). Search Console and Bing, request indexing. Create Payhip and list the Pro Workbook. Create a Pinterest business account. |
| 4–10 | First users | 1 helpful community post every 2 days (section 5). 10 pins. Collect feedback on what's confusing and fix it within 24h. Apply to 2–3 affiliate programs. |
| 11–17 | Content depth | Add long-tail pages built from real questions: "how much to charge for a crochet blanket", "how much wax for a 16 oz candle". (✅ Done early: Etsy fee calculator pages for 9 seller countries.) (✅ Done early: soap cost calculator (cost only, no lye maths), jewelry pricing calculator, and a wax-per-jar chart guide.) |
| 18–24 | Conversion | (✅ Done: workbook prompt after a product is saved.) Test $9 vs $12 on Payhip. Add a free email list (e.g. a free newsletter tier) offering a "fee change alert", the best retention hook for this audience. |
| 25–30 | Review & double down | Search Console: which queries get impressions at positions 8–20 → improve those pages. Check which tool gets used most → build its sibling (e.g. candle → wax melt / soap). Product Hunt launch. |

**Metrics to watch:** Search Console impressions and clicks per page; indexed pages; workbook downloads (Starter) and sales (Pro); "Save product" usage (add GoatCounter events if needed); outbound clicks on affiliate links; returning visitors.

**Raising revenue without raising cost:** sell bundles (Pro Workbook + candle/crochet costing sheets), add an "Etsy fee change" email digest with an affiliate slot, offer sponsorship of a craft-specific calculator to a supplier (clearly labelled, never affecting results), and consider a custom domain once revenue covers it.

## 7. Actual operating costs

| Item | Cost |
|---|---|
| Hosting (GitHub Pages) | $0 |
| Domain (`*.github.io` subdomain) | $0 |
| Fonts (Fraunces, Inter: SIL OFL, self-hosted) | $0 |
| APIs / backend / database | none, $0 |
| Payhip free plan | $0 a month; 5% of each sale + processor fees, only when you earn |
| **Total fixed monthly cost** | **$0** |
