"""Every figure demand.md quotes, from the v2 outputs. Read-only. Usage: python3 -I summarize_v2.py <phrases-v2.csv> <facts-v2.json>"""
import csv, json, collections, sys
MID = {"0-10": 5, "10-100": 50, "100-1K": 500, "1K-10K": 5000, "10K-100K": 50000, "100K-1M": 500000, "1M-10M": 5000000}
LO = {k: v // 5 if k != "0-10" else 0 for k, v in MID.items()}
HI = {k: v * 2 for k, v in MID.items()}
L = ["india", "kerala", "uae", "qatar", "saudi", "obk", "gcc5"]
rows = list(csv.DictReader(open(sys.argv[1]))); facts = json.load(open(sys.argv[2]))
def bucket(c):
    if c.startswith(("B-", "H-")): return "1 build or hire"
    if c.startswith("P-"): return "2 product or tool"
    if c.startswith("C-"): return "3 cost"
    if c.startswith("L-"): return "4 how-to or learn"
    if c.startswith("LANG"): return "5 language-specific"
    if c.startswith("IND"): return "6 industry-specific"
    return "7 skipped" + (" consumer" if c == "X-CONSUMER" else " other")
def pooled(rs, l):
    seen = set(); m = lo = hi = 0
    for r in rs:
        rg = r[l + "_range"]
        if rg not in MID: continue
        key = (r["cluster"], rg, r[l + "_comp_idx"], r[l + "_bid_high_inr"]) if r[l + "_bid_high_inr"] else ("solo", r["keyword"])
        if key in seen: continue
        seen.add(key); m += MID[rg]; lo += LO[rg]; hi += HI[rg]
    return m, lo, hi, len(seen)
B = collections.defaultdict(list)
for r in rows: B[bucket(r["cluster"])].append(r)
val = collections.Counter()
for c in facts["clusters"]: val[bucket(c["cluster"].split("@")[0])] += c["value"]
print("== section 3: intents by location (midpoint sums of pooled ranges)")
for b in sorted(B):
    rs = B[b]; wd = sum(1 for r in rs if any(r[l + "_range"] in MID for l in L))
    cells = []
    for l in L:
        m, lo, hi, n = pooled(rs, l)
        cells.append("%s (%s to %s)" % (format(m, ","), format(lo, ","), format(hi, ",")) if m else "")
    print("| %s | %d (%d) | %s | %.2f |" % (b, len(rs), wd, " | ".join(cells), val[b]))
kept = [r for r in rows if not r["cluster"].startswith("X-")]
print("\nkept phrases", len(kept), "with data", sum(1 for r in kept if any(r[l + "_range"] in MID for l in L)))
for l in L:
    m, lo, hi, n = pooled(kept, l)
    big = [r for r in kept if r[l + "_range"] in MID and MID[r[l + "_range"]] >= 500]
    _, _, _, npool = pooled(big, l)
    print("  all kept %-6s %s (%s to %s); phrases at 100-1K+: %d in %d pools" % (l, format(m, ","), format(lo, ","), format(hi, ","), len(big), npool))
cons = [r for r in rows if r["cluster"] == "X-CONSUMER"]
for l in ("india", "kerala"):
    print("  X-CONSUMER %s %s" % (l, format(pooled(cons, l)[0], ",")))
tot = sum(c["value"] for c in facts["clusters"]); print("\ntotal value %.2f" % tot)
GROUP = {"post": "posts we have or planned", "shared + post": "posts shared with xale.in", "post (shared)": "posts shared with xale.in",
         "post + measure": "posts after round 3", "xale.in": "xale.in", "xale.in + post": "xale.in", "service page": "the AI page (Kerala rows)",
         "service page + measure": "the AI page (Kerala rows)", "service page (section)": "the AI page (Kerala rows)", "skip (gated)": "marketlube.ae (gated)",
         "skip": "skipped", "measure": "measure or hold", "shared + measure": "measure or hold", "hold": "measure or hold"}
g = collections.defaultdict(list)
for c in facts["clusters"]:
    if c["cluster"].startswith("X-"): continue
    g[GROUP.get(c["owner_class"], c["owner_class"])].append((c["cluster"], c["value"]))
for k, v in sorted(g.items(), key=lambda x: -sum(y for _, y in x[1])):
    print("  %-28s %.2f  %s" % (k, sum(y for _, y in v), ", ".join("%s %.2f" % x for x in sorted(v, key=lambda x: -x[1]) if x[1] >= 0.01)))
print("\nsensitivities")
nat = 0.0; ven = 0.0
for c in facts["clusters"]:
    s = c.get("sens") or ""
    if s:
        x = float(s.split(":")[-1]); 
        if "India-wide" in s: nat += x; print("  national %-14s %.2f (counted %.2f)" % (c["cluster"], x, c["value"]))
        else: ven += x; print("  vendor   %-14s %.2f (counted %.2f)" % (c["cluster"], x, c["value"]))
print("  national sum %.2f ; vendor-choice sum %.2f (product rows counted %.2f)" % (nat, ven, sum(c["value"] for c in facts["clusters"] if c.get("sens") and "vendor" in c["sens"])))
print("\nranked")
for i, c in enumerate([c for c in facts["clusters"] if not c["cluster"].startswith("X-")], 1):
    if c["value"] < 0.06: break
    print("  %2d %-15s %-10s %.2f pf %.2f best %s | %s" % (i, c["cluster"], c.get("intent_mix") or c["intent"], c["value"], c["proof"], c["best"], c["owner"][:80]))
