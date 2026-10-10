"""Parse the 9 Oct logistics Keyword Planner exports (UTF-16 TSV) into one UTF-8 table.

usage: python3 -I kp_parse.py <raw dir> <out dir>
Writes <out>/kp-volumes-long.csv (one row per phrase x location run) and <out>/kp-discover.csv (both Discover files).
Avg. monthly searches in these exports is Planner's band value: 0 = 0-10, 50 = 10-100, 500 = 100-1K, 5000 = 1K-10K; blank = no data.
"""
import csv, io, os, re, sys

RAW, OUT = sys.argv[1], sys.argv[2]
BAND = {"": "none", "0": "0-10", "0.0": "0-10", "50": "10-100", "50.0": "10-100", "500": "100-1K", "500.0": "100-1K",
        "5000": "1K-10K", "5000.0": "1K-10K", "50000": "10K-100K", "50000.0": "10K-100K"}


def read(fn):
    raw = open(os.path.join(RAW, fn), "rb").read().decode("utf-16")
    lines = raw.splitlines()
    hdr_i = next(i for i, l in enumerate(lines) if l.startswith("Keyword\t"))
    rdr = csv.DictReader(io.StringIO("\n".join(lines[hdr_i:])), delimiter="\t")
    rows = [r for r in rdr if (r.get("Keyword") or "").strip()]
    return lines[0], lines[1], rows


LOC = {"india": "india", "kerala": "kerala", "uae": "uae", "qatar": "qatar", "saudi": "saudi", "obk": "obk"}
long_rows = []
for fn in sorted(os.listdir(RAW)):
    m = re.match(r"(vol|single)-(\w+)-(\d\d_\d\d_\d\d)\.csv$", fn)
    if not m:
        continue
    kind, loc, t = m.groups()
    title, period, rows = read(fn)
    for r in rows:
        v = (r.get("Avg. monthly searches") or "").strip()
        long_rows.append({
            "keyword": r["Keyword"].strip().lower(), "location": loc, "file": fn, "period": period.strip('"'),
            "avg_raw": v, "band": BAND.get(v, "?" + v), "three_month": r.get("Three month change", ""), "yoy": r.get("YoY change", ""),
            "competition": r.get("Competition", ""), "comp_index": r.get("Competition (indexed value)", ""),
            "bid_lo": r.get("Top of page bid (low range)", ""), "bid_hi": r.get("Top of page bid (high range)", ""),
            "monthly": "|".join((r.get(k) or "") for k in r if k and k.startswith("Searches: ")),
        })

with open(os.path.join(OUT, "kp-volumes-long.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(long_rows[0].keys()))
    w.writeheader(); w.writerows(long_rows)

disc = []
for fn in sorted(os.listdir(RAW)):
    m = re.match(r"disc-(\w+)-(\d\d_\d\d_\d\d)\.csv$", fn)
    if not m:
        continue
    loc = m.group(1)
    title, period, rows = read(fn)
    for r in rows:
        v = (r.get("Avg. monthly searches") or "").strip()
        disc.append({"keyword": r["Keyword"].strip().lower(), "location": loc, "file": fn, "avg_raw": v, "band": BAND.get(v, "?" + v),
                     "three_month": r.get("Three month change", ""), "yoy": r.get("YoY change", ""), "competition": r.get("Competition", ""),
                     "comp_index": r.get("Competition (indexed value)", ""), "bid_lo": r.get("Top of page bid (low range)", ""),
                     "bid_hi": r.get("Top of page bid (high range)", "")})
with open(os.path.join(OUT, "kp-discover.csv"), "w", newline="", encoding="utf-8") as f:
    w = csv.DictWriter(f, fieldnames=list(disc[0].keys()))
    w.writeheader(); w.writerows(disc)
print("long rows", len(long_rows), "discover rows", len(disc))
import collections
print(collections.Counter((r["location"], r["band"]) for r in long_rows))
print(collections.Counter((r["location"], r["band"]) for r in disc))
