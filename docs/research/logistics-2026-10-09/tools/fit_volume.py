"""Size the logistics vertical from the 9 Oct Keyword Planner run (volumes-logistics.csv).
Midpoints as Planner prints them (0-10=5, 10-100=50, 100-1K=500) and floors (0, 10, 100).
Families are the fit step's owner map. CTR: Advanced Web Ranking unbranded curve (US, July 2026),
as the IT plan §14.1 uses it: #1 19.4%, #3 6.0%, #5 2.7%, #10 0.8%.
Enquiry rates as the IT plan: service pages 1.5% to 8% of visits, posts 0.2% to 1.5% (assumptions)."""
import csv, sys, collections
SRC = sys.argv[1]
OUT = sys.argv[2]
MID = {"100-1K": 500, "10-100": 50, "0-10": 5, "none": 0, "": 0}
FLOOR = {"100-1K": 100, "10-100": 10, "0-10": 0, "none": 0, "": 0}
MKTS = ["india", "kerala", "uae", "qatar", "saudi", "obk"]
# owner families (only phrases with any data are listed; everything else is 'none' everywhere)
FAM = {
  # A. industry page (hire a marketing agency for logistics)
  "logistics marketing agency": "A page", "logistics digital marketing agency": "A page",
  "marketing for logistics companies": "A page", "seo for logistics companies": "A page",
  "logistics seo": "A page", "social media marketing for logistics companies": "A page",
  "logistics lead generation": "A page", "3pl marketing": "A page", "freight forwarding marketing": "A page",
  "seo for courier companies": "A page", "logistics company branding": "A page",
  # A-mixed: the bare head (academic 'marketing logistics' and hire mixed)
  "logistics marketing": "A mixed",
  # P1. post: digital marketing guide (guides hold the results page)
  "digital marketing for logistics companies": "P1 post", "logistics marketing strategy": "P1 post",
  "logistics marketing ideas": "P1 post", "how to market a logistics company": "P1 post",
  "how to get customers for courier business": "P1 post",
  # W. web: W7 post (planned) and the web pillar
  "logistics website": "W mixed", "logistics website design": "W7 post", "website for logistics company": "W7 post",
  "logistics company website design": "W7 post", "logistics web design agency": "W pillar",
  "cargo website design": "W7 post", "courier website design": "W7 post", "transport company website design": "W7 post",
  # S. software and apps pages
  "logistics app development company": "S app", "delivery app development": "S app", "courier app development": "S app",
  "logistics software development company": "S software", "freight forwarding software development": "S software",
  # B. branding and creative (branding pillar, video page, Tagus)
  "logistics logo design": "B diy", "logistics brochure design": "B creative", "logistics company profile design": "B creative",
  "logistics corporate video": "B creative",
  # X. other sectors, no proof
  "moving company marketing": "X noproof", "trucking company marketing": "X noproof",
}
rows = list(csv.DictReader(open(SRC, encoding="utf-8")))
out = []
fam_sum = collections.defaultdict(lambda: collections.Counter())
fam_floor = collections.defaultdict(lambda: collections.Counter())
missing = []
for r in rows:
    if not any(r[m] not in ("none", "") for m in MKTS):
        continue
    f = FAM.get(r["keyword"])
    if not f:
        missing.append(r["keyword"]); f = "?"
    for m in MKTS:
        fam_sum[f][m] += MID[r[m]]
        fam_floor[f][m] += FLOOR[r[m]]
    out.append([r["keyword"], f] + [r[m] for m in MKTS] + [r["india_bid_hi"], r["uae_bid_hi"]])
with open(OUT, "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh)
    w.writerow(["keyword", "owner_family", *MKTS, "india_bid_hi_inr", "uae_bid_hi_inr"])
    w.writerows(sorted(out, key=lambda x: (x[1], x[0])))
print("unmapped:", missing)
print("family | " + " | ".join(MKTS) + " | all (Kerala inside India, not added)")
tot = collections.Counter(); totf = collections.Counter()
for f in sorted(fam_sum):
    s = fam_sum[f]; fl = fam_floor[f]
    allm = sum(s[m] for m in MKTS if m != "kerala"); allf = sum(fl[m] for m in MKTS if m != "kerala")
    tot.update({m: s[m] for m in MKTS}); totf.update({m: fl[m] for m in MKTS})
    print(f, "|", " | ".join(f"{s[m]} ({fl[m]})" for m in MKTS), "|", f"{allm} ({allf})")
allm = sum(tot[m] for m in MKTS if m != "kerala"); allf = sum(totf[m] for m in MKTS if m != "kerala")
print("TOTAL |", " | ".join(f"{tot[m]} ({totf[m]})" for m in MKTS), "|", f"{allm} ({allf})")
# clicks and enquiries by owner type
CTR = {1: 0.194, 3: 0.060, 5: 0.027, 10: 0.008}
def grp(prefixes):
    s = 0; fl = 0
    for f in fam_sum:
        if any(f.startswith(p) for p in prefixes):
            s += sum(fam_sum[f][m] for m in MKTS if m != "kerala"); fl += sum(fam_floor[f][m] for m in MKTS if m != "kerala")
    return s, fl
for name, prefixes, rate in [("industry page (A page + A mixed)", ["A "], (0.015, 0.08)),
                             ("posts P1 + W7 (W7 post, W mixed)", ["P1", "W7", "W mixed"], (0.002, 0.015)),
                             ("app and software pages (S)", ["S "], (0.015, 0.08)),
                             ("branding and creative (B)", ["B "], (0.015, 0.08))]:
    s, fl = grp(prefixes)
    for pos in (1, 3, 5):
        c = s * CTR[pos]; cf = fl * CTR[pos]
        print(f"{name}: searches/mo mid {s} (floor {fl}); at #{pos}: {c:.0f} clicks/mo (floor {cf:.1f}); enquiries/mo {c*rate[0]:.2f} to {c*rate[1]:.2f}")
