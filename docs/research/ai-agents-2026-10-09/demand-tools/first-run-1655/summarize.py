"""Bucket and location summaries for demand.md (reads ai-phrases-valued.csv and facts.json)."""
import csv, json, collections, sys
MID = {"0-10": 5, "10-100": 50, "100-1K": 500, "1K-10K": 5000, "10K-100K": 50000, "100K-1M": 500000, "1M-10M": 5000000}
LO = {"0-10": 0, "10-100": 10, "100-1K": 100, "1K-10K": 1000, "10K-100K": 10000, "100K-1M": 100000, "1M-10M": 1000000}
HI = {"0-10": 10, "10-100": 100, "100-1K": 1000, "1K-10K": 10000, "10K-100K": 100000, "100K-1M": 1000000, "1M-10M": 10000000}
L = ["india", "kerala", "uae", "qatar", "saudi", "obk", "gcc5"]
rows = list(csv.DictReader(open("ai-phrases-valued.csv")))
facts = json.load(open("facts.json"))
def bucket(c):
    if c.startswith("B-") or c.startswith("H-"): return "1 build or hire"
    if c.startswith("P-"): return "2 product or tool"
    if c.startswith("C-"): return "3 cost"
    if c.startswith("L-"): return "4 how-to or learn"
    if c.startswith("LANG"): return "5 language-specific"
    if c.startswith("IND"): return "6 industry-specific"
    return "7 skipped (" + c + ")"
B = collections.defaultdict(list)
for r in rows: B[bucket(r["cluster"])].append(r)
val = collections.Counter(); sens = collections.Counter()
for c in facts["clusters"]:
    base = c["cluster"].split("@")[0]
    val[bucket(base)] += c["value"]
out = []
for b in sorted(B):
    rs = B[b]
    cells = {}
    for l in L:
        seen = set(); m = lo = hi = 0
        for r in rs:
            rg = r[l + "_range"]
            if rg in ("", "none") or rg not in MID: continue
            key = (r["cluster"], rg, r[l + "_comp_idx"], r[l + "_bid_high_inr"]) if r[l + "_bid_high_inr"] else ("solo", r["keyword"])
            if key in seen: continue
            seen.add(key); m += MID[rg]; lo += LO[rg]; hi += HI[rg]
        cells[l] = "%s (%s-%s)" % (format(m, ","), format(lo, ","), format(hi, ",")) if m else ""
    withdata = sum(1 for r in rs if any(r[l + "_range"] not in ("", "none") for l in L))
    top = sorted(rs, key=lambda r: -MID.get(r["india_range"], 0))[:4]
    out.append(dict(bucket=b, phrases=len(rs), withdata=withdata, cells=cells, value=round(val[b], 2), top=["%s (IN %s)" % (r["keyword"], r["india_range"]) for r in top if r["india_range"] not in ("", "none")]))
for o in out:
    print("| %s | %d (%d with data) | %s | %s | %s | %s | %s | %s | %s | %.2f | %s |" % (o["bucket"], o["phrases"], o["withdata"], o["cells"]["india"], o["cells"]["kerala"], o["cells"]["uae"], o["cells"]["qatar"], o["cells"]["saudi"], o["cells"]["obk"], o["cells"]["gcc5"], o["value"], "; ".join(o["top"])))
json.dump(out, open("buckets.json", "w"), indent=1)
tot = sum(c["value"] for c in facts["clusters"])
print("total value", round(tot, 2))
# owner class totals
oc = collections.Counter(); ocn = collections.Counter()
for c in facts["clusters"]:
    oc[c["owner_class"]] += c["value"]; ocn[c["owner_class"]] += 1
for k, v in oc.most_common(): print("owner class %-28s clusters %2d value %.2f" % (k, ocn[k], v))
