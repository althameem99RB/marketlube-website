"""Google suggest (client=firefox), a small complementary set for round 3 wordings; 5 s apart; stops on any non-200."""
import json, sys, time, urllib.parse, urllib.request, datetime
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
SEEDS = [("ai agent for", "in", "en"), ("ai agents for", "in", "en"), ("custom ai agent", "in", "en"), ("ai agent company", "in", "en"),
         ("voice ai", "in", "en"), ("conversational ai company", "in", "en"), ("ai chatbot for", "in", "en"), ("ai assistant for business", "in", "en"),
         ("ai sales agent", "in", "en"), ("ai customer support agent", "in", "en"), ("ai calling agent dubai", "ae", "en"), ("arabic ai voice agent", "ae", "en"),
         ("hindi ai voice agent", "in", "en"), ("ai agent kerala", "in", "en"), ("ai data analyst", "in", "en"), ("എഐ", "in", "ml")]
res = {}
for i, (q, gl, hl) in enumerate(SEEDS):
    if i: time.sleep(5.0)
    url = "https://suggestqueries.google.com/complete/search?" + urllib.parse.urlencode({"client": "firefox", "hl": hl, "gl": gl, "q": q})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            code = r.status; body = r.read().decode("utf-8", "replace")
    except Exception as e:
        print(q, "ERROR", e); break
    if code != 200:
        print(q, "HTTP", code, "stop"); break
    ts = datetime.datetime.now().strftime("%H:%M:%S")
    data = json.loads(body)
    res[q] = {"time_ist": ts, "gl": gl, "hl": hl, "suggestions": data[1]}
    print(ts, q, "->", " | ".join(data[1]), flush=True)
json.dump(res, open(sys.argv[1], "w"), indent=1, ensure_ascii=False)
