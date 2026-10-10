"""What the logistics vertical can bring: measured searches by owner page and market, and clicks and enquiries
at fixed positions. Ranges, not counts; every rate is an assumption stated in demand.md section 7.

usage: python3 -I forecast_logistics.py <logistics-plan dir> <repo dir>
Writes <dir>/data/forecast-rows.csv and prints the tables used in demand.md.
"""
import csv, os, sys, collections

P, REPO = sys.argv[1], sys.argv[2]
rows = {r["keyword"]: r for r in csv.DictReader(open(os.path.join(P, "clusters.csv"), encoding="utf-8"))}
MARKETS = ["india", "uae", "qatar", "saudi", "obk"]   # Kerala is inside India: never added to it
BAND = {"100-1K": (100, 316, 500), "10-100": (10, 32, 50), "0-10": (0, 3, 5), "none": (0, 0, 0), "": (0, 0, 0)}
CTR = {1: 0.194, 3: 0.060, 5: 0.027, 10: 0.008}       # Advanced Web Ranking, unbranded, July 2026 (US), as the IT plan uses
ENQ = {"page": (0.015, 0.035, 0.08), "post": (0.002, 0.006, 0.015)}   # enquiries per visit: low, mid, high (assumptions)

# owner, page type, buyer share (1 = a clean hire or owner-learn wording; below 1 = mixed with students, jobs, templates)
OWN = {
    # the industry hub (marketing, SEO, social, leads, sub-sectors, brand, video, and its web H2)
    "digital marketing for logistics companies": ("hub", "page", 1), "logistics marketing agency": ("hub", "page", 1),
    "logistics digital marketing agency": ("hub", "page", 1), "marketing for logistics companies": ("hub", "page", 1),
    "digital marketing agency for logistics companies": ("hub", "page", 1), "digital marketing for logistics": ("hub", "page", 1),
    "marketing for logistics company": ("hub", "page", 1), "logistics pr agency": ("hub", "page", 1),
    "logistics marketing": ("hub", "page", 0.25), "logistics digital marketing": ("hub", "page", 0.25),
    "seo for logistics companies": ("hub", "page", 1), "logistics seo": ("hub", "page", 0.5), "seo for courier companies": ("hub", "page", 1),
    "social media marketing for logistics companies": ("hub", "page", 1), "logistics lead generation": ("hub", "page", 0.5),
    "freight forwarding marketing": ("hub", "page", 0.5), "marketing freight forwarding": ("hub", "page", 0.5),
    "3pl marketing": ("hub", "page", 0.5), "trucking company marketing": ("hub", "page", 0.25),
    "logistics company branding": ("hub", "page", 1), "logistics branding": ("hub", "page", 0.25),
    "logistics corporate video": ("hub", "page", 0.25),
    "logistics company website design": ("hub", "page", 1), "logistics web design agency": ("hub", "page", 1),
    "website for logistics company": ("hub", "page", 0.5), "transport company website design": ("hub", "page", 1),
    "courier website design": ("hub", "page", 1), "cargo website design": ("hub", "page", 0.25),
    # W7 (planned in the wave 3 plan): the design guide on zajel.com
    "logistics website design": ("W7 post", "post", 0.5), "best logistics websites": ("W7 post", "post", 0.5), "top logistics websites": ("W7 post", "post", 0.5),
    # a logistics marketing strategy post
    "logistics marketing strategy": ("strategy post", "post", 1), "logistics marketing ideas": ("strategy post", "post", 1),
    "how to market a logistics company": ("strategy post", "post", 1), "freight forwarding marketing strategy": ("strategy post", "post", 1),
    "freight forwarder marketing strategy": ("strategy post", "post", 1), "marketing strategy for freight forwarding company": ("strategy post", "post", 1),
    "marketing in logistics industry": ("strategy post", "post", 0.5), "how to get customers for courier business": ("strategy post", "post", 1),
    "target market for logistics company": ("strategy post", "post", 0.25), "logistics target market": ("strategy post", "post", 0.25),
    "target market of logistics company": ("strategy post", "post", 0.25), "logistics advertising": ("strategy post", "post", 0.25),
    # the app page's logistics section (push 25 opens the page)
    "logistics app development company": ("app page", "page", 1), "logistics app development": ("app page", "page", 1),
    "courier app development": ("app page", "page", 1), "delivery app development": ("app page", "page", 0.5),
    "logistics mobile app development": ("app page", "page", 1), "transport and logistics app development": ("app page", "page", 1),
    "transport and logistics app development company": ("app page", "page", 1), "on demand logistics app development": ("app page", "page", 1),
    "goods transport app development": ("app page", "page", 1), "logistics app developer": ("app page", "page", 1),
    "logistics app development services": ("app page", "page", 1), "logistics and truck app development": ("app page", "page", 1),
    # the custom software page's logistics heading (push 25 owns its copy)
    "logistics software development company": ("software page", "page", 1), "freight forwarding software development": ("software page", "page", 1),
    "software application development for logistics": ("software page", "page", 1),
    # IT1 (app development cost post, push 25 cut 2)
    "logistics app development cost": ("IT1 post", "post", 1), "logistics mobile app development cost": ("IT1 post", "post", 1),
}
# Logistics software development rows measured only in the IT run of 8 Oct (India 100-1K; not in the 184)
IT_EXTRA = {"logistics software development": ("software page", "page", 1, {"india": "100-1K", "uae": "10-100"}),
            "logistics software development services": ("software page", "page", 1, {"india": "100-1K", "uae": "10-100"})}

out = []
for k, (owner, ptype, share) in OWN.items():
    r = rows.get(k)
    assert r, k
    for m in MARKETS:
        b = r[f"kp_{m}"]
        lo, mid, hi = BAND[b]
        out.append({"keyword": k, "owner": owner, "type": ptype, "share": share, "market": m, "band": b,
                    "low": lo * share, "mid": mid * share, "high": hi * share, "pool": r["kp_pool"]})
for k, (owner, ptype, share, bands) in IT_EXTRA.items():
    for m in MARKETS:
        b = bands.get(m, "")
        lo, mid, hi = BAND[b]
        out.append({"keyword": k + " (IT run, 8 Oct)", "owner": owner, "type": ptype, "share": share, "market": m, "band": b,
                    "low": lo * share, "mid": mid * share, "high": hi * share, "pool": ""})
# pools: 'website for logistics company' and 'logistics company website' are one pool; only the first is in OWN, so nothing doubles

with open(os.path.join(P, "data", "forecast-rows.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(out[0].keys()))
    w.writeheader(); w.writerows(out)

agg = collections.defaultdict(lambda: [0.0, 0.0, 0.0])
for o in out:
    for key in [(o["owner"], o["market"]), (o["owner"], "all"), ("TOTAL", o["market"]), ("TOTAL", "all")]:
        a = agg[key]
        a[0] += o["low"]; a[1] += o["mid"]; a[2] += o["high"]
owners = ["hub", "W7 post", "strategy post", "app page", "software page", "IT1 post"]
print("Buyer searches a month (low = band floors, mid = geometric midpoints, high = Planner midpoints), after buyer shares")
print(f"{'owner':16}" + "".join(f"{m:>18}" for m in MARKETS + ["all"]))
for ow in owners + ["TOTAL"]:
    print(f"{ow:16}" + "".join(f"{round(agg[(ow, m)][0]):>5}/{round(agg[(ow, m)][1]):>5}/{round(agg[(ow, m)][2]):>5} " for m in MARKETS + ["all"]))

print()
print("Clicks and enquiries a month if every row held one position (mid volumes; enquiry mid rate; low-high in brackets)")
for pos in (1, 3, 5, 10):
    tot_clicks = tot_enq = 0.0
    lo_enq = hi_enq = 0.0
    line = []
    for ow in owners:
        ptype = "post" if "post" in ow else "page"
        vol_mid = agg[(ow, "all")][1]
        clicks = vol_mid * CTR[pos]
        enq = clicks * ENQ[ptype][1]
        tot_clicks += clicks; tot_enq += enq
        lo_enq += agg[(ow, "all")][0] * CTR[pos] * ENQ[ptype][0]
        hi_enq += agg[(ow, "all")][2] * CTR[pos] * ENQ[ptype][2]
        line.append(f"{ow} {clicks:.1f}c/{enq:.2f}e")
    print(f"#{pos}: clicks {tot_clicks:.0f}, enquiries {tot_enq:.2f} (range {lo_enq:.2f} to {hi_enq:.2f}) | " + "; ".join(line))

print()
print("UAE only, #3 and #1 (mid):")
for pos in (1, 3):
    c = sum(agg[(ow, "uae")][1] * CTR[pos] for ow in owners)
    e = sum(agg[(ow, "uae")][1] * CTR[pos] * ENQ["post" if "post" in ow else "page"][1] for ow in owners)
    print(f"  #{pos}: {c:.1f} clicks, {e:.2f} enquiries a month")
print("Hub only, by market, #3 (mid):", {m: round(agg[('hub', m)][1] * CTR[3], 1) for m in MARKETS})
print("Hub only, all markets: #1", round(agg[('hub', 'all')][1] * CTR[1], 1), "clicks;", round(agg[('hub', 'all')][1] * CTR[1] * ENQ['page'][1], 2), "enquiries a month")
