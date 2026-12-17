"""Generate the MakerMargin pricing workbooks.

  python3 workbook/make_workbook.py

Writes:
  static/assets/downloads/makermargin-starter-workbook.xlsx  (free, published on the site)
  workbook/dist/makermargin-pro-workbook.xlsx                (paid; upload to your store, not committed)
"""
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule

ROOT = Path(__file__).resolve().parent.parent
INK, ACCENT, SAGE, PAPER, PAPER2, LINE = "1E1A16", "B4532A", "45624A", "FBF7F0", "F4EDE1", "D5C8B4"
H1 = Font(name="Georgia", size=18, bold=True, color=INK)
H2 = Font(name="Georgia", size=13, bold=True, color=INK)
B = Font(bold=True, color=INK)
HEAD = Font(bold=True, color="FFFFFF")
HEAD_FILL = PatternFill("solid", fgColor=INK)
INPUT_FILL = PatternFill("solid", fgColor="FFF6D6")
CALC_FILL = PatternFill("solid", fgColor=PAPER2)
OUT_FILL = PatternFill("solid", fgColor="F6E3D6")
THIN = Border(bottom=Side(style="thin", color=LINE))
MONEY = '#,##0.00'
PCT = '0.0%'
WRAP = Alignment(wrap_text=True, vertical="top")


def header(ws, row, labels, widths=None):
    for i, label in enumerate(labels, start=1):
        c = ws.cell(row=row, column=i, value=label)
        c.font, c.fill = HEAD, HEAD_FILL
        c.alignment = Alignment(wrap_text=True, vertical="center")
    ws.row_dimensions[row].height = 34
    if widths:
        for i, w in enumerate(widths, start=1):
            ws.column_dimensions[ws.cell(row=1, column=i).column_letter].width = w


def setting(ws, row, label, value, fmt=None, note=""):
    ws.cell(row=row, column=1, value=label).font = B
    c = ws.cell(row=row, column=2, value=value)
    c.fill = INPUT_FILL
    if fmt:
        c.number_format = fmt
    ws.cell(row=row, column=3, value=note).alignment = WRAP
    for col in (1, 2, 3):
        ws.cell(row=row, column=col).border = THIN


def start_sheet(wb, pro):
    ws = wb.active
    ws.title = "Start here"
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 100
    lines = [
        (f"MakerMargin {'Pro' if pro else 'Starter'} Pricing Workbook", H1),
        ("Price every product from its real costs: materials, your time, overhead, packaging and platform fees.", None),
        ("", None),
        ("How to use it", H2),
        ("1. Open the Settings sheet and fill in the yellow cells: your hourly rate, overhead, multipliers and platform fees.", None),
        ("2. Open the Products sheet. Add one product per row in the yellow columns: name, materials cost, minutes to make, packaging.", None),
        ("3. Everything else calculates itself: total cost, wholesale, retail, fees, profit, margin and your real pay per hour.", None),
        ("4. Change a setting (for example your hourly rate) and every product's price updates.", None),
        ("", None),
        ("Colour key", H2),
        ("Yellow cells = your inputs.   Beige cells = calculated (do not type over them).   Orange cells = your prices.", None),
        ("", None),
        ("The formulas", H2),
        ("Labor = minutes ÷ 60 × hourly rate.   Overhead = (materials + labor) × overhead %.", None),
        ("Total cost = materials + labor + overhead + packaging.   Wholesale = total cost × wholesale multiplier.   Retail = wholesale × retail multiplier.", None),
        ("Fees at retail = retail × fee % + fixed fee.   Profit = retail − fees − total cost.   Real pay per hour = (labor + profit) ÷ hours.", None),
        ("", None),
    ]
    if pro:
        lines += [
            ("Also in Pro", H2),
            ("Materials: a library that turns pack prices into a cost per unit (e.g. a 10 lb box of wax → cost per oz).", None),
            ("Etsy fees: a full Etsy order breakdown with Offsite Ads and the price needed for a target profit.", None),
            ("Craft fair: break-even sales, suggested stock and expected profit per hour for an event.", None),
            ("Monthly tracker: revenue, costs and profit by month with a year-to-date total.", None),
            ("", None),
        ]
    lines += [
        ("Calculators and guides: https://poornapragnya-mv.github.io/RandomStuff/   (MakerMargin)", None),
        ("Fees change. Check each platform's current fees. This workbook gives estimates, not financial or tax advice.", None),
        ("Licence: use it for your own business as much as you like. Please do not resell or redistribute it.", None),
    ]
    for i, (text, font) in enumerate(lines, start=1):
        c = ws.cell(row=i, column=1, value=text)
        c.alignment = WRAP
        if font:
            c.font = font


def settings_sheet(wb):
    ws = wb.create_sheet("Settings")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 34
    ws.column_dimensions["B"].width = 14
    ws.column_dimensions["C"].width = 70
    ws["A1"] = "Settings"
    ws["A1"].font = H1
    setting(ws, 3, "Currency (label only)", "USD", None, "Shown for reference. Type amounts in this currency throughout.")
    setting(ws, 4, "Your hourly rate", 20, MONEY, "What your making time is worth. See the MakerMargin hourly rate calculator.")
    setting(ws, 5, "Overhead", 0.10, PCT, "Added to materials + labor. 10–20% is common.")
    setting(ws, 6, "Wholesale multiplier", 2, '0.00', "Wholesale = total cost × this.")
    setting(ws, 7, "Retail multiplier", 2, '0.00', "Retail = wholesale × this.")
    setting(ws, 8, "Platform fee %", 0.095, PCT, "Etsy US ≈ 9.5% (6.5% transaction + 3% processing). Shopify Payments ≈ 2.9%. Excludes Offsite Ads.")
    setting(ws, 9, "Platform fixed fee per sale", 0.45, MONEY, "Etsy US ≈ $0.45 ($0.20 listing + $0.25 processing).")
    return ws


S = {k: f"Settings!$B${r}" for k, r in dict(rate=4, ovh=5, wx=6, rx=7, fee=8, fixed=9).items()}


def products_sheet(wb, rows):
    ws = wb.create_sheet("Products")
    ws.freeze_panes = "B2"
    labels = ["Product", "Materials cost", "Minutes to make", "Packaging", "Labor", "Overhead", "Total cost",
              "Wholesale price", "Retail price", "Fees at retail", "Profit at retail", "Margin", "Real pay per hour"]
    header(ws, 1, labels, [30, 13, 12, 12, 11, 11, 12, 13, 13, 12, 13, 10, 13])
    examples = [("Example: soy candle 8 oz", 4.29, 21, 0.9), ("Example: beaded earrings", 2.1, 30, 0.6), ("Example: crochet beanie", 7, 120, 1.2)]
    for r in range(2, rows + 2):
        ex = examples[r - 2] if r - 2 < len(examples) else None
        if ex:
            for col, v in enumerate(ex, start=1):
                ws.cell(row=r, column=col, value=v)
        f = {
            5: f'=IF($A{r}="","",C{r}/60*{S["rate"]})',
            6: f'=IF($A{r}="","",(B{r}+E{r})*{S["ovh"]})',
            7: f'=IF($A{r}="","",B{r}+D{r}+E{r}+F{r})',
            8: f'=IF($A{r}="","",G{r}*{S["wx"]})',
            9: f'=IF($A{r}="","",H{r}*{S["rx"]})',
            10: f'=IF($A{r}="","",I{r}*{S["fee"]}+{S["fixed"]})',
            11: f'=IF($A{r}="","",I{r}-J{r}-G{r})',
            12: f'=IF(OR($A{r}="",I{r}=0),"",K{r}/I{r})',
            13: f'=IF(OR($A{r}="",C{r}=0),"",(E{r}+K{r})/(C{r}/60))',
        }
        for col, formula in f.items():
            ws.cell(row=r, column=col, value=formula)
        for col in range(1, 14):
            c = ws.cell(row=r, column=col)
            c.border = THIN
            if col <= 4:
                c.fill = INPUT_FILL
            elif col in (8, 9):
                c.fill = OUT_FILL
                c.font = B
            else:
                c.fill = CALC_FILL
            if col in (2, 4, 5, 6, 7, 8, 9, 10, 11, 13):
                c.number_format = MONEY
            elif col == 12:
                c.number_format = PCT
    rng = f"K2:K{rows + 1}"
    ws.conditional_formatting.add(rng, CellIsRule(operator="lessThan", formula=["0"], font=Font(color="B3261E", bold=True)))
    dv = DataValidation(type="decimal", operator="greaterThanOrEqual", formula1="0", allow_blank=True)
    dv.error, dv.errorTitle = "Enter a number of 0 or more.", "Invalid number"
    ws.add_data_validation(dv)
    dv.add(f"B2:D{rows + 1}")
    return ws


def materials_sheet(wb):
    ws = wb.create_sheet("Materials", 2)
    ws.freeze_panes = "A2"
    header(ws, 1, ["Material", "Supplier", "Pack price", "Pack quantity", "Unit", "Cost per unit", "Notes"], [28, 18, 12, 13, 10, 13, 40])
    ex = [("Soy wax", "", 32, 10, "lb"), ("Fragrance oil", "", 18.9, 16, "oz"), ("Cotton yarn (skein)", "", 6.5, 1, "skein")]
    for r in range(2, 202):
        if r - 2 < len(ex):
            for col, v in enumerate(ex[r - 2], start=1):
                ws.cell(row=r, column=col, value=v)
        ws.cell(row=r, column=6, value=f'=IF(OR(A{r}="",D{r}=0),"",C{r}/D{r})')
        for col in range(1, 8):
            c = ws.cell(row=r, column=col)
            c.border = THIN
            c.fill = CALC_FILL if col == 6 else INPUT_FILL
            if col in (3, 6):
                c.number_format = '#,##0.0000' if col == 6 else MONEY


def kv(ws, row, label, value=None, formula=None, fmt=MONEY, out=False):
    ws.cell(row=row, column=1, value=label).font = B
    c = ws.cell(row=row, column=2, value=formula if formula else value)
    c.fill = OUT_FILL if out else (CALC_FILL if formula else INPUT_FILL)
    c.number_format = fmt
    if out:
        c.font = B
    for col in (1, 2):
        ws.cell(row=row, column=col).border = THIN


def etsy_sheet(wb):
    ws = wb.create_sheet("Etsy fees")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 42
    ws.column_dimensions["B"].width = 14
    ws["A1"] = "Etsy order check"
    ws["A1"].font = H1
    ws["A2"] = "Rates pre-filled for US sellers (Dec 2026). Edit the yellow rates to match your Etsy Payment account."
    kv(ws, 4, "Item price", 28)
    kv(ws, 5, "Quantity", 1, fmt='0')
    kv(ws, 6, "Shipping charged to buyer", 4.95)
    kv(ws, 7, "Offsite Ads rate (0, 12% or 15%)", 0, fmt=PCT)
    kv(ws, 8, "Your cost per item", 8)
    kv(ws, 9, "Shipping label + packaging", 5.3)
    kv(ws, 10, "Target profit per order", 15)
    kv(ws, 12, "Listing fee per item", 0.2)
    kv(ws, 13, "Transaction fee", 0.065, fmt=PCT)
    kv(ws, 14, "Processing %", 0.03, fmt=PCT)
    kv(ws, 15, "Processing fixed", 0.25)
    kv(ws, 16, "Regulatory operating fee", 0, fmt=PCT)
    kv(ws, 17, "Offsite Ads cap per order", 100)
    kv(ws, 19, "Order revenue", formula="=B4*B5+B6")
    kv(ws, 20, "Listing fees", formula="=B12*B5")
    kv(ws, 21, "Transaction fee", formula="=B19*B13")
    kv(ws, 22, "Processing", formula="=B19*B14+B15")
    kv(ws, 23, "Regulatory fee", formula="=B19*B16")
    kv(ws, 24, "Offsite Ads fee", formula="=MIN(B19*B7,B17)")
    kv(ws, 25, "Total Etsy fees", formula="=SUM(B20:B24)", out=True)
    kv(ws, 26, "Profit", formula="=B19-B25-B8*B5-B9", out=True)
    kv(ws, 27, "Fees as % of order", formula="=IF(B19=0,0,B25/B19)", fmt=PCT)
    kv(ws, 28, "Item price needed for target profit (no ad)",
       formula="=(B10+B8*B5+B9+B12*B5+B15-B6*(1-B13-B14-B16))/(B5*(1-B13-B14-B16))", out=True)


def fair_sheet(wb):
    ws = wb.create_sheet("Craft fair")
    ws.sheet_view.showGridLines = False
    ws.column_dimensions["A"].width = 42
    ws.column_dimensions["B"].width = 14
    ws["A1"] = "Craft fair planner"
    ws["A1"].font = H1
    kv(ws, 3, "Booth fee", 85)
    kv(ws, 4, "Travel & parking", 20)
    kv(ws, 5, "Other costs", 25)
    kv(ws, 6, "Average sale price", 22)
    kv(ws, 7, "Average cost per item", 7)
    kv(ws, 8, "Card fee % (× share of card sales)", 0.026 * 0.8, fmt='0.00%')
    kv(ws, 9, "Expected items sold", 25, fmt='0')
    kv(ws, 10, "Total hours (incl. setup & travel)", 10, fmt='0.0')
    kv(ws, 12, "Event costs", formula="=SUM(B3:B5)")
    kv(ws, 13, "Profit per item sold", formula="=B6-B7-B6*B8")
    kv(ws, 14, "Sales to break even", formula='=IF(B13<=0,"Never",ROUNDUP(B12/B13,0))', fmt='0', out=True)
    kv(ws, 15, "Suggested minimum stock", formula='=IF(B13<=0,"",ROUNDUP(B14*1.5,0))', fmt='0')
    kv(ws, 16, "Expected profit", formula="=B9*B13-B12", out=True)
    kv(ws, 17, "Expected profit per hour", formula='=IF(B10=0,"",B16/B10)')


def tracker_sheet(wb):
    ws = wb.create_sheet("Monthly tracker")
    ws.freeze_panes = "A2"
    header(ws, 1, ["Month", "Revenue", "Materials bought", "Platform fees", "Shipping & packaging", "Other costs", "Profit", "Year to date"], [12, 13, 15, 13, 17, 13, 13, 13])
    months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    for i, m in enumerate(months, start=2):
        ws.cell(row=i, column=1, value=m)
        ws.cell(row=i, column=7, value=f"=B{i}-SUM(C{i}:F{i})")
        ws.cell(row=i, column=8, value=f"=SUM($G$2:G{i})")
        for col in range(1, 9):
            c = ws.cell(row=i, column=col)
            c.border = THIN
            c.fill = CALC_FILL if col >= 7 else (INPUT_FILL if col > 1 else PatternFill())
            if col > 1:
                c.number_format = MONEY
    ws.cell(row=14, column=1, value="Total").font = B
    for col in range(2, 8):
        L = ws.cell(row=1, column=col).column_letter
        c = ws.cell(row=14, column=col, value=f"=SUM({L}2:{L}13)")
        c.font, c.number_format, c.fill = B, MONEY, OUT_FILL


def build(pro, path):
    wb = Workbook()
    start_sheet(wb, pro)
    settings_sheet(wb)
    products_sheet(wb, 200 if pro else 50)
    if pro:
        materials_sheet(wb)
        etsy_sheet(wb)
        fair_sheet(wb)
        tracker_sheet(wb)
    wb.properties.title = f"MakerMargin {'Pro' if pro else 'Starter'} Pricing Workbook"
    wb.properties.creator = "MakerMargin"
    wb.active = 0
    path.parent.mkdir(parents=True, exist_ok=True)
    wb.save(path)
    print("wrote", path.relative_to(ROOT))


if __name__ == "__main__":
    build(False, ROOT / "static/assets/downloads/makermargin-starter-workbook.xlsx")
    build(True, ROOT / "workbook/dist/makermargin-pro-workbook.xlsx")
