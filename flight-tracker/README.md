# CRK <-> CEB fare tracker

## Setup (once)
```
git clone <this repo> && cd RandomStuff/flight-tracker
python -m venv .venv && source .venv/bin/activate     # Windows: .venv\Scripts\activate
pip install -r requirements.txt
playwright install chromium
```
Edit `config.json`: set `depart` / `return` dates and `alert_below` (PHP).

## Use
- `python tracker.py run`        check all sites once
- `python tracker.py watch 3`    check every 3 hours (leave the terminal open)
- `python tracker.py show`       ranking, trend, sale alerts
- `python tracker.py add "Cebu Pacific" 434`   log a price you saw yourself
- `python tracker.py links`      open search pages in your browser

History is saved in `prices.csv`. Run it from your home network: airline sites
block cloud servers. If a site shows "no price found", its page layout needs a
tweak or it needs a login/captcha; use `add` for that site.
