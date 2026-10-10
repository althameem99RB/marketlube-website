"""Google Trends via its own endpoints (explore -> widgetdata), polite: 5 s between calls, stop at the first error.

usage: python3 -I trends.py spec.json out.json
spec.json: [{"id": "T1", "geo": "IN", "terms": [...], "time": "2021-10-01 2025-10-31", "extras": ["geo", "related"]}, ...]
Writes yearly averages (Jan-Oct for 2025 when the window ends in Oct), the weekly/monthly points, and optional
GEO_MAP / RELATED_QUERIES widgets for single-term requests.
"""
import json, sys, time, urllib.parse, urllib.request, http.cookiejar, datetime

GAP = 5.0
cj = http.cookiejar.CookieJar()
op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9"}


def get(url):
    req = urllib.request.Request(url, headers=UA)
    with op.open(req, timeout=30) as r:
        return r.read().decode("utf-8", "replace")


def js(raw):
    return json.loads(raw[raw.index("{"):])


def q(obj):
    return urllib.parse.quote(json.dumps(obj, separators=(",", ":")))


try:
    get("https://trends.google.com/trends/explore?geo=AE&hl=en-US")
except Exception as e:
    print("home err", e, flush=True)
time.sleep(GAP)

spec = json.load(open(sys.argv[1], encoding="utf-8"))
out = {"read_at": datetime.datetime.now().astimezone().isoformat(timespec="minutes"), "requests": {}}
for item in spec:
    rid, geo, terms = item["id"], item["geo"], item["terms"]
    tr = item.get("time", "2021-10-01 2025-10-31")
    rec = {"geo": geo, "terms": terms, "time": tr}
    try:
        req = {"comparisonItem": [{"keyword": t, "geo": geo, "time": tr} for t in terms], "category": 0, "property": ""}
        ex = js(get("https://trends.google.com/trends/api/explore?hl=en-US&tz=-330&req=" + q(req)))
        time.sleep(GAP)
        ws = {w["id"]: w for w in ex["widgets"]}
        w = ws["TIMESERIES"]
        d2 = js(get("https://trends.google.com/trends/api/widgetdata/multiline?hl=en-US&tz=-330&req=" + q(w["request"]) + "&token=" + w["token"]))
        time.sleep(GAP)
        pts = d2["default"]["timelineData"]
        rec["points"] = [[datetime.datetime.utcfromtimestamp(int(p["time"])).strftime("%Y-%m-%d"), p["value"]] for p in pts]
        years = {}
        for p in pts:
            y = datetime.datetime.utcfromtimestamp(int(p["time"])).year
            years.setdefault(y, []).append(p["value"])
        rec["yearly_avg"] = {y: [round(sum(v[i] for v in vals) / len(vals), 2) for i in range(len(terms))] for y, vals in sorted(years.items())}
        rec["window_avg"] = [round(sum(p["value"][i] for p in pts) / len(pts), 2) for i in range(len(terms))]
        extras = item.get("extras", [])
        if "geo" in extras and "GEO_MAP" in ws:
            g = ws["GEO_MAP"]
            d3 = js(get("https://trends.google.com/trends/api/widgetdata/comparedgeo?hl=en-US&tz=-330&req=" + q(g["request"]) + "&token=" + g["token"]))
            time.sleep(GAP)
            rec["geo_map"] = [[x.get("geoName"), x.get("value")] for x in d3["default"]["geoMapData"] if x.get("hasData", [True])[0]]
        if "related" in extras and "RELATED_QUERIES" in ws:
            g = ws["RELATED_QUERIES"]
            d4 = js(get("https://trends.google.com/trends/api/widgetdata/relatedsearches?hl=en-US&tz=-330&req=" + q(g["request"]) + "&token=" + g["token"]))
            time.sleep(GAP)
            lists = d4["default"]["rankedList"]
            rec["related_top"] = [[k["query"], k["value"]] for k in lists[0]["rankedKeyword"]] if lists else []
            rec["related_rising"] = [[k["query"], k.get("formattedValue")] for k in lists[1]["rankedKeyword"]] if len(lists) > 1 else []
        rec["ok"] = True
        print(rid, geo, "OK", rec["window_avg"], flush=True)
    except Exception as e:
        rec["ok"] = False
        rec["error"] = str(e)[:300]
        print(rid, geo, "ERROR", str(e)[:300], flush=True)
        out["requests"][rid] = rec
        if "429" in str(e):
            print("STOP: 429", flush=True)
            break
    out["requests"][rid] = rec
    json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), indent=1, ensure_ascii=False)
json.dump(out, open(sys.argv[2], "w", encoding="utf-8"), indent=1, ensure_ascii=False)
