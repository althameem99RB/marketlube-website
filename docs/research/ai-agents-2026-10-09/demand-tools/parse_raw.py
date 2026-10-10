"""Parse every Keyword Planner raw export that can hold AI phrases into one JSON (read-only on inputs).
Usage: python3 -I parse_raw.py <out.json>
Sources: round 1 (8 Oct): vol-* and extra-* (6 locations), disc1-* and disc2-* (kerala, india, uae, gcc5);
round 2 (9 Oct): vol-* and single-* (6 locations); 7 Oct: the India and Kerala list exports (19_38_54 India, 19_55_40 Kerala).
"""
import io, csv, glob, json, os, re, sys
KP = "/Users/althameem/Marketlube website/docs/research/keyword-planner"
RANGE = {0: "0-10", 50: "10-100", 500: "100-1K", 5000: "1K-10K", 50000: "10K-100K", 500000: "100K-1M", 5000000: "1M-10M"}
def fnum(x):
    x = (x or "").strip().replace(",", "")
    try: return float(x)
    except: return None
def read(path):
    raw = open(path, "rb").read()
    try: t = raw.decode("utf-16")
    except Exception: t = raw.decode("utf-8", "replace")
    rows = list(csv.reader(io.StringIO(t), delimiter="\t"))
    hdr = rows[2]; ix = {h: i for i, h in enumerate(hdr)}
    out = {}
    for r in rows[3:]:
        if not r or not r[0].strip(): continue
        kw = r[0].strip().lower()
        v = fnum(r[ix["Avg. monthly searches"]])
        rng = RANGE.get(int(v), "?%s" % v) if v is not None else "none"
        g = lambda h: (r[ix[h]].strip() if h in ix and ix[h] < len(r) else "")
        out[kw] = dict(range=rng, comp=g("Competition"), idx=fnum(g("Competition (indexed value)")),
                       lo=fnum(g("Top of page bid (low range)")), hi=fnum(g("Top of page bid (high range)")),
                       tm=g("Three month change"), yoy=g("YoY change"))
    return out
data = {}
def put(src, loc, d):
    for k, v in d.items():
        data.setdefault(k, {}).setdefault(src, {})
        if loc in data[k][src] and data[k][src][loc]["range"] != v["range"]:
            data[k][src][loc + "_alt"] = v   # keep a disagreeing duplicate visible
        else:
            data[k][src][loc] = v
R1 = KP + "/2026-10-09-it/raw/"
for loc in ["india", "kerala", "uae", "qatar", "saudi", "obk"]:
    for f in glob.glob(R1 + "vol-%s-*.csv" % loc): put("r1list", loc, read(f))
    for f in glob.glob(R1 + "extra-%s-*.csv" % loc): put("r1list", loc, read(f))
for loc in ["india", "kerala", "uae", "gcc5"]:
    for f in sorted(glob.glob(R1 + "disc*-%s-*.csv" % loc)): put("r1disc", loc, read(f))
R2 = KP + "/2026-10-09-it-round2/raw/"
REN = {"uae e invoicing integration": "uae e-invoicing integration", "e invoicing integration erp uae": "e-invoicing integration erp uae",
       "uae e invoicing accredited service provider": "uae e-invoicing accredited service provider", "gst e invoicing software": "gst e-invoicing software"}
for loc in ["india", "kerala", "uae", "qatar", "saudi", "obk"]:
    d = read(R2 + "vol-%s.csv" % loc); d.update(read(R2 + "single-%s.csv" % loc))
    put("r2list", loc, {REN.get(k, k): v for k, v in d.items()})
O7 = KP + "/2026-10-07/"
put("o7list", "india", read(O7 + "Keyword Stats 2026-10-07 at 19_38_54.csv"))
put("o7list", "kerala", read(O7 + "Keyword Stats 2026-10-07 at 19_55_40.csv"))
json.dump(data, open(sys.argv[1], "w"), ensure_ascii=False)
print("keywords", len(data))
import collections
c = collections.Counter(s for k in data for s in data[k])
print(c)
alts = [(k, s, l) for k in data for s in data[k] for l in data[k][s] if l.endswith("_alt")]
print("disagreeing duplicates", len(alts), alts[:10])
