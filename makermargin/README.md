# MakerMargin

Free pricing & profit calculators for people who sell handmade goods.
Static site with no runtime dependencies or backend: it costs **$0 to run** on GitHub Pages.

- Source: `makermargin/`
- Built site (what GitHub Pages serves): `docs/`
- Business plan, launch kit and roadmap: [`LAUNCH.md`](LAUNCH.md)

## What's in it

| Area | Contents |
|---|---|
| Calculators (11 + 9 country pages) | Handmade pricing, jewelry, soap, Etsy fees (10 countries, plus dedicated UK/Canada/Australia/Germany/France/Italy/Spain/Netherlands/India pages), crochet/knitting, candle cost, epoxy resin, 3D print cost, markup vs margin, maker hourly rate, craft fair break-even |
| Guides (11) | Long-form, original pricing guides with worked examples, each linked to a calculator |
| Retention | Save products (localStorage), "My products" table, CSV export, shareable links that encode inputs, print view |
| Product | Free Starter Workbook (.xlsx) on the site; Pro Workbook generated locally for sale |
| SEO | Unique titles and descriptions, canonical URLs, Open Graph images, JSON-LD (WebSite, WebApplication, Article, FAQPage, BreadcrumbList, Product), sitemap.xml, robots.txt, 404 page |
| Privacy | No cookies, no trackers by default; all maths runs in the browser |

## Commands

```bash
cd makermargin
node build.mjs                      # build into ../docs
node --test tests/calc.test.mjs     # 18 unit tests for the calculation core
node tests/e2e.mjs                  # Playwright QA: every page × desktop/mobile, links, SEO, interactions
node tests/e2e.mjs --axe /path/to/axe.min.js --shots /tmp/shots   # + accessibility audit + screenshots
python3 workbook/make_workbook.py   # regenerate Starter (published) + Pro (workbook/dist, gitignored)
node scripts/make-images.mjs        # regenerate favicon / app icons / social card
```

Always run `node build.mjs` and commit `docs/` after changing anything in `makermargin/`.

## Configuration (`config.mjs`)

Every revenue feature is **off until you add a real value**, so the site never shows a dead button or an unapproved affiliate link.

| Key | Effect when set |
|---|---|
| `siteUrl` | Canonical URLs, sitemap, social cards. Change it if you add a custom domain (or build with `SITE_URL=...`). |
| `workbook.buyUrl` | Shows the Pro Workbook offer (price from `workbook.proPrice`) on the workbook page and in every CTA. |
| `affiliates.*` | Swaps the plain resource link for your affiliate link and shows a disclosure + "affiliate" badge. |
| `adsenseClient` | Adds the AdSense script, ad slots on tools and guides, `ads.txt`, and the advertising section of the privacy policy. |
| `goatcounter` | Adds cookie-free GoatCounter analytics and updates the privacy policy. |
| `contactEmail` | Shows an email address on the contact page. |
| `tipUrl` | Reserved for a Ko-fi or Buy Me a Coffee link. |

## Architecture

- `static/assets/js/calc.js`: pure calculation functions shared by the browser and the tests.
- `static/assets/js/tools.js`: form engine (state ⇄ URL/localStorage, show/hide rules, rendering, save/copy/print/reset) plus per-tool `compute()` functions.
- `static/assets/js/app.js`: currency preference, saved products page, mobile nav.
- `src/*.mjs`: page templates and content; `build.mjs` writes `docs/` with relative links, so it works under any base path.

## Updating fees

Etsy rates live in `ETSY_COUNTRIES` in `calc.js` and in the tables in `src/tools.mjs` and `src/guides.mjs`. Update `updated` / `updatedLabel` in `config.mjs` when you re-check them.
