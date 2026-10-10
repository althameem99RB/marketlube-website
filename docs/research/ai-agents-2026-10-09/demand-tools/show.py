import json, re, sys
d = json.load(open("raw.json"))
pat = re.compile(sys.argv[1])
LOCS = ["india", "kerala", "uae", "qatar", "saudi", "obk", "gcc5"]
AB = {"india": "IN", "kerala": "KL", "uae": "AE", "qatar": "QA", "saudi": "SA", "obk": "OBK", "gcc5": "G5"}
M = {"0-10": 5, "10-100": 50, "100-1K": 500, "1K-10K": 5000, "10K-100K": 50000, "100K-1M": 500000, "1M-10M": 5000000, "none": 0}
rows = []
for k, srcs in d.items():
    if not pat.search(k): continue
    best = {}
    for s in ["r2list", "r1list", "o7list", "r1disc"]:
        for l, v in srcs.get(s, {}).items():
            if l not in best: best[l] = (s, v)
    score = M.get(best.get("india", ("", {"range": "none"}))[1]["range"], 0) + 10 * M.get(best.get("kerala", ("", {"range": "none"}))[1]["range"], 0) + M.get(best.get("uae", ("", {"range": "none"}))[1]["range"], 0)
    rows.append((score, k, best))
rows.sort(key=lambda x: (-x[0], x[1]))
for score, k, best in rows:
    srcs = sorted({s for s, v in best.values()})
    cells = []
    for l in LOCS:
        if l in best:
            s, v = best[l]
            if v["range"] != "none":
                cells.append("%s %s%s" % (AB[l], v["range"], ("/" + str(round(v["hi"]))) if v.get("hi") else ""))
    print("%-58s %s  [%s]" % (k[:58], "  ".join(cells) if cells else "no data", ",".join(srcs)))
