"""Revision 2 forecast (Critic: SEO 3, 1): the logistics vertical's year one, recomputed from clusters.csv.

Changes from tools/forecast_logistics.py and tools/forecast_year1.py (revision 1), each a critique finding:
  1. One row per Planner pool: close variants that Planner pools (singular and plural, reordered) count once,
     at the highest band any member shows in that market (pairs are judgements, marked as assumptions).
  2. Owners fixed to the plan's own keyword map: "logistics marketing" is LG1's (SEO-KEYWORDS row, §10.7);
     five web wordings are W7's (SEO-BLOG-PLAN row); "logistics pr agency" dropped (we don't sell PR).
  3. The page's click-through gets the IT plan's commercial factor (0.595, forecast.md: #1 organic CTR on
     commercial searches 11.91% against 20.02% for all intents) and "#10" becomes #8, the foot of Google's
     nine-result first page (the IT Google read: 9 organic results on 25 of 26 searches).
  4. No UAE or Gulf ranking is assumed for the page until a Google read located there (R1): the UAE, Qatar,
     Saudi Arabia and Oman + Bahrain + Kuwait all sit "beyond page 1" (0.2%) in every case.
Kept from revision 1: Advanced Web Ranking's unbranded curve (July 2026, as the IT plan uses it), the IT
plan's enquiry rates (page 1.5 / 3.5 / 8% of visits; post 0.2 / 0.6 / 1.5%), the page ranking from February
2027 (9 months to October 2027), posts from March 2027 (8 months), 1 in 10 to 3 in 10 enquiries becoming
clients. Every rate and position is an assumption.

usage: python3 -I forecast_v2.py <logistics-plan dir>
"""
import csv, os, sys, collections

P = sys.argv[1]
rows = {r["keyword"]: r for r in csv.DictReader(open(os.path.join(P, "clusters.csv"), encoding="utf-8"))}
MARKETS = ["india", "uae", "qatar", "saudi", "obk"]          # Kerala is inside India: never added to it
GULF = ["uae", "qatar", "saudi", "obk"]
BAND = {"100-1K": (100, 316, 500), "10-100": (10, 32, 50), "0-10": (0, 3, 5), "none": (0, 0, 0), "": (0, 0, 0)}
RANK = {"100-1K": 3, "10-100": 2, "0-10": 1, "none": 0, "": 0}
CTR = {1: 0.1938, 3: 0.0602, 5: 0.0268, 8: 0.0110, 10: 0.0081, "beyond": 0.002}   # AWR, unbranded, all devices, July 2026 (IT forecast.md)
COMMERCIAL = 0.595
ENQ = {"page": (0.015, 0.035, 0.08), "post": (0.002, 0.006, 0.015)}

# owner, buyer share; revision 1's map (tools/forecast_logistics.py) with the critique's ownership fixes
OWN = {
    "digital marketing for logistics companies": ("page", 1), "logistics marketing agency": ("page", 1),
    "logistics digital marketing agency": ("page", 1), "marketing for logistics companies": ("page", 1),
    "digital marketing agency for logistics companies": ("page", 1), "digital marketing for logistics": ("page", 1),
    "marketing for logistics company": ("page", 1),
    "logistics digital marketing": ("page", 0.25),
    "seo for logistics companies": ("page", 1), "logistics seo": ("page", 0.5), "seo for courier companies": ("page", 1),
    "social media marketing for logistics companies": ("page", 1), "logistics lead generation": ("page", 0.5),
    "freight forwarding marketing": ("page", 0.5), "marketing freight forwarding": ("page", 0.5),
    "3pl marketing": ("page", 0.5), "trucking company marketing": ("page", 0.25),
    "logistics company branding": ("page", 1), "logistics branding": ("page", 0.25),
    "logistics corporate video": ("page", 0.25),
    "logistics web design agency": ("page", 1),
    # moved to W7 (Critic: SEO 3c, SEO 5): the SEO-BLOG-PLAN row gives these to the website guide
    "logistics company website design": ("W7", 1), "website for logistics company": ("W7", 0.5),
    "transport company website design": ("W7", 1), "courier website design": ("W7", 1), "cargo website design": ("W7", 0.25),
    "logistics website design": ("W7", 0.5), "best logistics websites": ("W7", 0.5), "top logistics websites": ("W7", 0.5),
    # LG1; "logistics marketing" moved here from the page (Critic: SEO 3c; KEYWORDS gives it to LG1)
    "logistics marketing": ("LG1", 0.25),
    "logistics marketing strategy": ("LG1", 1), "logistics marketing ideas": ("LG1", 1),
    "how to market a logistics company": ("LG1", 1), "freight forwarding marketing strategy": ("LG1", 1),
    "freight forwarder marketing strategy": ("LG1", 1), "marketing strategy for freight forwarding company": ("LG1", 1),
    "marketing in logistics industry": ("LG1", 0.5), "how to get customers for courier business": ("LG1", 1),
    "target market for logistics company": ("LG1", 0.25), "logistics target market": ("LG1", 0.25),
    "target market of logistics company": ("LG1", 0.25), "logistics advertising": ("LG1", 0.25),
}
# dropped: "logistics pr agency" (a service we don't sell)
# Planner pools (assumption: Planner shows one figure for close variants; the pairing is a judgement)
POOLS = [
    ("marketing for logistics company", "marketing for logistics companies"),
    ("digital marketing for logistics", "digital marketing for logistics companies"),
    ("freight forwarding marketing", "marketing freight forwarding"),
    ("freight forwarding marketing strategy", "freight forwarder marketing strategy", "marketing strategy for freight forwarding company"),
    ("target market for logistics company", "logistics target market", "target market of logistics company"),
]
pool_of = {k: p for p in POOLS for k in p}

def units():
    """One unit per pool (or per lone wording): owner, share, the best band per market"""
    seen = set()
    for k, (owner, share) in OWN.items():
        key = pool_of.get(k, (k,))
        if key in seen:
            continue
        seen.add(key)
        members = [m for m in key if m in OWN]
        for m in members:
            assert m in rows, m
            assert OWN[m][0] == owner, (m, owner)
        bands = {}
        for mk in MARKETS:
            bands[mk] = max((rows[m][f"kp_{mk}"] for m in members), key=lambda b: RANK.get(b, 0))
        yield " + ".join(members), owner, max(OWN[m][1] for m in members), bands

vol = collections.defaultdict(lambda: [0.0, 0.0, 0.0])
out = []
for name, owner, share, bands in units():
    for mk in MARKETS:
        lo, mid, hi = (x * share for x in BAND[bands[mk]])
        v = vol[(owner, mk)]
        v[0] += lo; v[1] += mid; v[2] += hi
        out.append({"unit": name, "owner": owner, "share": share, "market": mk, "band": bands[mk], "low": lo, "mid": mid, "high": hi})
with open(os.path.join(P, "plan-tools", "forecast-v2-rows.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(out[0].keys())); w.writeheader(); w.writerows(out)

def s(owner, mk, i):
    return vol[(owner, mk)][i]

print("Buyer searches a month, once per pool (floor / geometric midpoint / Planner midpoint)")
for owner in ("page", "LG1", "W7"):
    cells = [f"{mk} {round(s(owner, mk, 0))}/{round(s(owner, mk, 1))}/{round(s(owner, mk, 2))}" for mk in MARKETS]
    gcc = [sum(s(owner, mk, i) for mk in ("qatar", "saudi", "obk")) for i in range(3)]
    print(f"  {owner:5} " + " · ".join(cells) + f" · Qatar+Saudi+OBK {round(gcc[0])}/{round(gcc[1])}/{round(gcc[2])}")

def year(page_pos_in, vi, enq_i, post_pos=10):
    """clicks and enquiries in the first 12 months; vi = volume index (0 floor, 1 mid, 2 high); enq_i = rate index"""
    ctr_in = CTR[page_pos_in] * COMMERCIAL
    page = (s("page", "india", vi) * ctr_in + sum(s("page", mk, vi) for mk in GULF) * CTR["beyond"]) * 9
    posts = sum(s(o, mk, vi) for o in ("LG1", "W7") for mk in MARKETS) * CTR[post_pos] * 8
    enq = page * ENQ["page"][enq_i] + posts * ENQ["post"][enq_i]
    return page, posts, enq

print("\nYear one (Nov 2026 to Oct 2027): page from Feb 2027 (9 months), posts at #10 from Mar 2027 (8 months)")
cases = [("likely: India #8, mid volumes, mid rates", 8, 1, 1),
         ("low: India #8, floor volumes, low rates", 8, 0, 0),
         ("low volumes only: India #8, floor volumes, mid rates", 8, 0, 1),
         ("good: India #3, mid volumes, mid rates", 3, 1, 1),
         ("good, high rates: India #3, mid volumes, high rates", 3, 1, 2),
         ("not on page 1 anywhere: beyond page 1 in India too", "beyond", 1, 1)]
for label, pos, vi, ei in cases:
    page, posts, enq = year(pos, vi, ei)
    print(f"  {label:55} page {page:6.0f} clicks · posts {posts:5.0f} clicks · enquiries {enq:4.1f} · clients {enq*0.1:.1f} to {enq*0.3:.1f}")
page, posts, enq = year(8, 1, 1)
print(f"  likely, by source: page India {s('page','india',1)*CTR[8]*COMMERCIAL*9:.0f} clicks, page Gulf {sum(s('page',mk,1) for mk in GULF)*CTR['beyond']*9:.0f} clicks, posts {posts:.0f}")

print("\nCeilings a month for the page, LG1 and W7 only (mid volumes; page with the 0.595 factor; every market at one position)")
for pos in (1, 3, 8):
    pc = sum(s("page", mk, 1) for mk in MARKETS) * CTR[pos] * COMMERCIAL
    po = sum(s(o, mk, 1) for o in ("LG1", "W7") for mk in MARKETS) * CTR[pos]
    e = pc * ENQ["page"][1] + po * ENQ["post"][1]
    elo = sum(s("page", mk, 0) for mk in MARKETS) * CTR[pos] * COMMERCIAL * ENQ["page"][0] + sum(s(o, mk, 0) for o in ("LG1", "W7") for mk in MARKETS) * CTR[pos] * ENQ["post"][0]
    ehi = sum(s("page", mk, 2) for mk in MARKETS) * CTR[pos] * COMMERCIAL * ENQ["page"][2] + sum(s(o, mk, 2) for o in ("LG1", "W7") for mk in MARKETS) * CTR[pos] * ENQ["post"][2]
    print(f"  #{pos}: page {pc:5.0f} clicks, posts {po:5.0f} clicks, enquiries {e:4.1f} a month (range {elo:.1f} to {ehi:.1f})")
pc = s("page", "india", 1) * CTR[3] * COMMERCIAL
print(f"  India only, page at #3: {pc:.0f} clicks and {pc*ENQ['page'][1]:.1f} enquiries a month")

print("\nRanges at the same positions (revision 1's method: floor volumes x low rates, to Planner midpoints x high rates)")
for label, pos in (("likely (India #8)", 8), ("good (India #3)", 3)):
    lo = year(pos, 0, 0)[2]; mid = year(pos, 1, 1)[2]; hi = year(pos, 2, 2)[2]
    print(f"  {label:20} {mid:.1f} enquiries (range {lo:.1f} to {hi:.1f})")
pi = s("LG1", "india", 1) + s("W7", "india", 1)
print(f"  posts with India only (no Gulf ranking assumed for posts either): {pi*CTR[10]*8:.0f} clicks, {pi*CTR[10]*8*ENQ['post'][1]:.2f} enquiries")
