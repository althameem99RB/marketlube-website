"""Google autocomplete harvest (client=firefox), polite: one request every 3 s, stops at the first non-200.

usage: python3 -I ac_harvest.py seeds.tsv out.jsonl
seeds.tsv columns: id <TAB> family <TAB> seed <TAB> gls (comma list, e.g. "ae,in")
Appends one JSON object per request to out.jsonl; skips (id, gl) pairs already in out.jsonl.
"""
import json, sys, time, urllib.parse, urllib.request, datetime, os

UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
GAP = 3.0

seeds_path, out_path = sys.argv[1], sys.argv[2]
done = set()
if os.path.exists(out_path):
    for line in open(out_path, encoding="utf-8"):
        try:
            o = json.loads(line)
            done.add((o["id"], o["gl"]))
        except Exception:
            pass

rows = []
for line in open(seeds_path, encoding="utf-8"):
    line = line.rstrip("\n")
    if not line or line.startswith("#"):
        continue
    parts = line.split("\t")
    sid, fam, seed, gls = parts[0], parts[1], parts[2], parts[3]
    for gl in gls.split(","):
        if (sid, gl) not in done:
            rows.append((sid, fam, seed, gl))

print(f"{len(rows)} requests to make", flush=True)
with open(out_path, "a", encoding="utf-8") as out:
    for i, (sid, fam, seed, gl) in enumerate(rows):
        url = "https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=%s&q=%s" % (gl, urllib.parse.quote(seed))
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "en"})
        t = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                status = r.status
                raw = r.read().decode("utf-8", "replace")
        except Exception as e:
            print(f"STOP at {sid} {gl}: {e}", flush=True)
            out.write(json.dumps({"id": sid, "gl": gl, "seed": seed, "family": fam, "read": t, "error": str(e)[:300]}) + "\n")
            break
        if status != 200:
            print(f"STOP at {sid} {gl}: HTTP {status}", flush=True)
            break
        try:
            data = json.loads(raw)
            sugg = data[1]
        except Exception as e:
            print(f"STOP at {sid} {gl}: bad body {raw[:120]!r}", flush=True)
            break
        known = seed.strip().lower() in [s.lower() for s in sugg]
        out.write(json.dumps({"id": sid, "gl": gl, "seed": seed, "family": fam, "read": t, "known": known, "suggestions": sugg}, ensure_ascii=False) + "\n")
        out.flush()
        print(f"{i+1}/{len(rows)} {sid} {gl} known={known} n={len(sugg)}", flush=True)
        time.sleep(GAP)
