#!/usr/bin/env python3
"""Track lowest round-trip fares Clark (CRK) <-> Cebu (CEB) across PH booking sites.

  python tracker.py run        # scrape every site, append to prices.csv, show lowest
  python tracker.py add "Cebu Pacific" 3250   # record a price you saw by hand
  python tracker.py show       # lowest price per site + trend vs previous check
  python tracker.py watch 3    # re-check every 3 hours until you press Ctrl+C
  python tracker.py links      # print search links to open yourself

Scraping needs:  pip install playwright && playwright install chromium
Run it on your own machine/network; airline sites block cloud IPs and bots.
"""
import csv, json, re, sys
from datetime import datetime
from pathlib import Path

HERE = Path(__file__).parent
CFG = json.loads((HERE / "config.json").read_text())
CSV = HERE / "prices.csv"
# Matches ₱3,250 / PHP 3,250.00 / PHP3250; ignores tiny numbers (taxes, fees).
PRICE_RE = re.compile(r"(?:₱|PHP|Php)\s*([\d]{1,3}(?:,\d{3})+|\d{3,6})(?:\.\d{2})?")
MIN_PLAUSIBLE = 300  # PHP; seat-sale fares can be ~₱400-500, below this is likely a fee fragment


def url_for(site):
    c = CFG
    d, r = c["depart"], c["return"]
    f = lambda s: datetime.strptime(s, "%Y-%m-%d")
    return site["url"].format(
        origin=c["origin"], dest=c["destination"],
        origin_l=c["origin"].lower(), dest_l=c["destination"].lower(),
        depart=d, **{"return": r}, adults=c["adults"],
        d_dmy=f(d).strftime("%d/%m/%Y"), r_dmy=f(r).strftime("%d/%m/%Y"),
        d_yymmdd=f(d).strftime("%y%m%d"), r_yymmdd=f(r).strftime("%y%m%d"),
    )


def lowest_price(text):
    vals = [int(m.group(1).replace(",", "")) for m in PRICE_RE.finditer(text)]
    vals = [v for v in vals if v >= MIN_PLAUSIBLE]
    return min(vals) if vals else None


def append(site, price, source):
    new = not CSV.exists()
    with CSV.open("a", newline="") as fh:
        w = csv.writer(fh)
        if new:
            w.writerow(["checked_at", "site", "price_php", "source", "depart", "return"])
        w.writerow([datetime.now().isoformat(timespec="minutes"), site, price, source,
                    CFG["depart"], CFG["return"]])


def cmd_run():
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(headless=True)
        ctx = b.new_context(locale="en-PH", viewport={"width": 1366, "height": 900})
        for s in CFG["sites"]:
            page = ctx.new_page()
            try:
                page.goto(url_for(s), timeout=60000, wait_until="domcontentloaded")
                page.wait_for_timeout(12000)  # let fare results render
                price = lowest_price(page.inner_text("body"))
            except Exception as e:
                print(f"{s['name']:<22} FAILED ({type(e).__name__})")
                price = None
            page.close()
            if price:
                append(s["name"], price, "auto")
                print(f"{s['name']:<22} ₱{price:,}")
            else:
                print(f"{s['name']:<22} no price found - check manually: {url_for(s)}")
        b.close()
    cmd_show()


def cmd_watch(hours="3"):
    import time
    while True:
        print(f"\n=== {datetime.now():%Y-%m-%d %H:%M} ===")
        try:
            cmd_run()
        except Exception as e:
            print("run failed:", e)
        time.sleep(float(hours) * 3600)


def cmd_add(site, price):
    append(site, int(price.replace(",", "")), "manual")
    print(f"Recorded {site}: ₱{int(price.replace(',', '')):,}")


def cmd_show():
    if not CSV.exists():
        return print("No data yet. Run `run` or `add` first.")
    rows = list(csv.DictReader(CSV.open()))
    by = {}
    for r in rows:
        if (r["depart"], r["return"]) == (CFG["depart"], CFG["return"]):
            by.setdefault(r["site"], []).append((r["checked_at"], int(r["price_php"])))
    print(f"\n{CFG['origin']} <-> {CFG['destination']}  {CFG['depart']} to {CFG['return']} (round trip)")
    ranked = sorted(by.items(), key=lambda kv: kv[1][-1][1])
    for site, h in ranked:
        cur, trend = h[-1][1], ""
        if len(h) > 1:
            d = cur - h[-2][1]
            trend = f"  ({'▼' if d < 0 else '▲' if d > 0 else '='} ₱{abs(d):,})"
        print(f"  {site:<22} ₱{cur:>7,}  best ever ₱{min(p for _, p in h):,}{trend}  [{h[-1][0]}]")
    if ranked:
        print(f"\nCheapest now: {ranked[0][0]} at ₱{ranked[0][1][-1][1]:,}")
        limit = CFG.get("alert_below")
        for site, h in ranked:
            if limit and h[-1][1] <= limit:
                print(f"*** SALE ALERT: {site} at ₱{h[-1][1]:,} (<= ₱{limit:,}) - book now! ***")


def cmd_links():
    for s in CFG["sites"]:
        print(f"{s['name']:<22} {url_for(s)}")


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        print(__doc__)
    elif a[0] == "add":
        cmd_add(*a[1:3])
    elif a[0] == "watch":
        cmd_watch(*a[1:2])
    else:
        {"run": cmd_run, "show": cmd_show, "links": cmd_links}.get(a[0], lambda: print(__doc__))()
