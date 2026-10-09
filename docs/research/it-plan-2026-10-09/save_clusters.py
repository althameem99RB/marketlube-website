"""Save demand-clusters.csv for docs/research/it-plan-2026-10-09/ with plan.md §11's revision 2 notes applied.

Usage: python3 -I save_clusters.py <it-plan dir> <keyword-planner raw dir> <out csv>

1. Owner changes (plan.md §11, "Critic: owner changes since revision 1"): the owner_page column of PRICE-WEB-KL,
   ODOO-PRICE, ERP-IMPL, ERP-KL, AI-CRM-ERP-BUILD and SW-OFFSHORE, and the two Odoo implementation wordings
   moved from PARTNER to ODOO-PRICE (SEO 8). Every other row is as the demand stage wrote it.
2. A trend column (SEO 9): each phrase of the cluster that has 100 to 1K searches or more (an "Avg. monthly
   searches" of 500 or more in the export) and a three-month or year-on-year change of -90% (read as one band
   lower in the latest month) or 900% (one band higher), in each location's raw export of 8 Oct 2026
   (vol-*, extra-*, disc1-* and disc2-*; the gcc5 files pool five countries and are left out). The same read as
   the SEO critic's trend_scan.py, over every location.
"""
import csv
import io
import os
import re
import sys

src, raw_dir, out = sys.argv[1], sys.argv[2], sys.argv[3]
rows = list(csv.DictReader(open(os.path.join(src, "demand-clusters.csv"), encoding="utf-8")))
fields = list(rows[0].keys())

# ---------- 1. owner changes ----------
OWNERS = {
    "PRICE-WEB-KL": (
        "/blog/website-development-cost-kerala (A2, retitled 'Website Development Cost in India and Kerala (2026)'): "
        "the cost wordings (SEO 3); /pricing: web development packages, web development pricing, website design "
        "packages, website packages, wordpress website pricing and software development prices (SEO 4); IT11: "
        "quotation for website development, when it publishes (SEO 13)"
    ),
    "ODOO-PRICE": (
        "/blog/odoo-pricing-india (IT3, 'Odoo Pricing and Implementation Cost in India (2026)'), with odoo "
        "implementation cost and odoo erp implementation moved from PARTNER (SEO 8); B14 keeps the custom-or-Odoo "
        "decision (SEO 5)"
    ),
    "ERP-IMPL": (
        "/blog/erp-implementation (IT2, 'ERP Implementation in India: Steps, Timeline and Costs'); forecast tier R5, "
        "vendor-held (SEO 13)"
    ),
    "ERP-KL": (
        "watch only (K134): a vendor search for ERP products, not the ERP page's demand basis (SEO 10); "
        "/services/erp-development is the page it would land on"
    ),
    "AI-CRM-ERP-BUILD": (
        "/services/erp-development: the founder's 'AI-powered ERP and CRM solutions', once, in the intro (its one "
        "owner, SEO 14); 'ai powered crm' and 'ai powered erp' are product searches (AI-CRM-PROD: xale.in)"
    ),
    "SW-OFFSHORE": (
        "/blog/outsource-software-development-india-uae (C24) and the FAQs on the web and software pillars now; the "
        "India-for-UAE page on its trigger (SEO 17)"
    ),
}
MOVED = ["odoo implementation cost", "odoo erp implementation"]

def phrases_of(r):
    return [p.strip() for p in r["phrases"].split("|") if p.strip()]

def bare(p):
    return re.sub(r"^\[D\]\s*|^\(no data\)\s*", "", p).strip().lower()

changed = []
by_id = {r["cluster"]: r for r in rows}
for cid, owner in OWNERS.items():
    r = by_id.get(cid)
    if r is None:
        sys.exit(f"cluster {cid} not found")
    r["owner_page"] = owner
    changed.append(cid)
partner = by_id["PARTNER"]
odoo = by_id["ODOO-PRICE"]
moved = []
keep = []
for p in phrases_of(partner):
    if bare(p) in MOVED:
        moved.append(p)
    else:
        keep.append(p)
if moved:
    partner["phrases"] = " | ".join(keep)
    odoo["phrases"] = " | ".join(phrases_of(odoo) + moved)
else:
    # not in PARTNER's list as saved: add them to ODOO-PRICE as Discover phrases, as the note says
    odoo["phrases"] = " | ".join(phrases_of(odoo) + [f"[D] {m}" for m in MOVED if all(bare(p) != m for p in phrases_of(odoo))])
for cid in ("PARTNER", "ODOO-PRICE"):
    if cid not in changed:
        changed.append(cid)

# ---------- 2. trend column ----------
LOC = {"india": "India", "kerala": "Kerala", "uae": "UAE", "qatar": "Qatar", "saudi": "Saudi Arabia", "obk": "Oman, Bahrain, Kuwait"}

def load(path):
    text = open(path, "rb").read().decode("utf-16")
    lines = text.splitlines()
    rdr = csv.reader(io.StringIO("\n".join(lines[2:])), delimiter="\t")
    hdr = next(rdr)
    ix = {h: i for i, h in enumerate(hdr)}
    out = {}
    for row in rdr:
        if not row or not row[0]:
            continue
        try:
            avg = float(row[ix["Avg. monthly searches"]] or 0)
        except ValueError:
            continue
        out[row[0].strip().lower()] = (avg, row[ix["Three month change"]].strip(), row[ix["YoY change"]].strip())
    return out

data = {}  # location -> phrase -> (avg, 3m, yoy)
for f in sorted(os.listdir(raw_dir)):
    m = re.match(r"^(vol|extra|disc1|disc2)-([a-z]+)-", f)
    if not m or m.group(2) not in LOC:
        continue
    loc = LOC[m.group(2)]
    for k, v in load(os.path.join(raw_dir, f)).items():
        prev = data.setdefault(loc, {}).get(k)
        if prev is None or v[0] > prev[0]:
            data[loc][k] = v

def flag(change):
    return change in ("-90%", "900%")

trended = 0
for r in rows:
    notes = []
    for p in phrases_of(r):
        k = bare(p)
        for loc in LOC.values():
            v = data.get(loc, {}).get(k)
            if not v or v[0] < 500:
                continue
            avg, m3, yoy = v
            if flag(m3) or flag(yoy):
                parts = [f"3m {m3}" if flag(m3) else "", f"YoY {yoy}" if flag(yoy) else ""]
                way = "one band lower" if "-90%" in (m3, yoy) else "one band higher"
                notes.append(f"{loc}: '{k}' {', '.join(x for x in parts if x)} ({way})")
    r["trend"] = "; ".join(notes)
    if notes:
        trended += 1

with open(out, "w", encoding="utf-8", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=fields + ["trend"])
    w.writeheader()
    w.writerows(rows)

print(f"rows {len(rows)}; owner changes: {', '.join(changed)}; moved to ODOO-PRICE: {moved or MOVED}; rows with a trend: {trended}")
