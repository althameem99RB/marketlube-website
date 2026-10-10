import json, sys, time, urllib.parse, urllib.request, datetime, os
out_dir = sys.argv[1]
seeds = sys.argv[2:]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
res = {}
for i, q in enumerate(seeds):
    if i: time.sleep(3.0)
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": "en", "gl": "in", "q": q})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            code = r.status
            body = r.read().decode("utf-8", "replace")
    except Exception as e:
        print(q, "ERROR", e); break
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    if code != 200:
        print(q, "HTTP", code, "stop"); break
    data = json.loads(body)
    res[q] = {"time_ist": ts, "suggestions": data[1]}
    print(ts, q, "->", "; ".join(data[1]))
json.dump(res, open(os.path.join(out_dir, "suggest.json"), "w"), indent=1, ensure_ascii=False)
