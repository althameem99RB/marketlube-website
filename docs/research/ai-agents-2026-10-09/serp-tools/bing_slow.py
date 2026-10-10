"""Slow Bing (India market) pass with a cookie jar; stops after 2 degraded pages.
usage: python3 -I bing_slow.py <raw_dir> <queries_file>"""
import sys, os, re, json, time, random, datetime, subprocess, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
raw_dir, qfile = sys.argv[1], sys.argv[2]
os.makedirs(raw_dir, exist_ok=True)
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
jar = os.path.join(raw_dir, "cookies.txt")
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "serp.py")).read()
ns = {}
code = src.split("summary = {}")[0]
code = code.replace('engine, raw_dir, qfile = sys.argv[1], sys.argv[2], sys.argv[3]', 'engine="bing"').replace('os.makedirs(raw_dir, exist_ok=True)', '').replace('queries = [l.strip() for l in open(qfile, encoding="utf-8") if l.strip() and not l.startswith("#")]', '').replace('count = int(sys.argv[4]) if len(sys.argv) > 4 else 10', 'count=10')
exec(code, ns)
GENERIC = {"openai.com", "chatgpt.com", "gemini.google.com", "deepai.org", "ai.google", "copilot.microsoft.com", "web.whatsapp.com", "www.whatsapp.com", "en.wikipedia.org", "www.manoramaonline.com"}
def curl(url, fn, ref=None):
    cmd = ["curl", "-s", "-L", "-o", fn, "-w", "%{http_code}", "-A", UA, "-b", jar, "-c", jar, "-H", "Accept-Language: en-IN,en;q=0.9",
           "-H", "Accept: text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"]
    if ref: cmd += ["-e", ref]
    return subprocess.run(cmd + [url], capture_output=True, text=True).stdout.strip()
queries = [l.strip() for l in open(qfile, encoding="utf-8") if l.strip() and not l.startswith("#")]
print("home", curl("https://www.bing.com/?cc=in&setlang=en-IN", os.path.join(raw_dir, "_home.html")), flush=True)
time.sleep(8)
summary, bad = {}, 0
for i, q in enumerate(queries):
    if i: time.sleep(random.uniform(12, 16))
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    fn = os.path.join(raw_dir, ns["slug"](q) + ".html")
    url = "https://www.bing.com/search?" + urllib.parse.urlencode({"q": q, "form": "QBLH", "cc": "IN", "setlang": "en-IN"})
    c = curl(url, fn, "https://www.bing.com/")
    s = open(fn, encoding="utf-8", errors="replace").read() if os.path.exists(fn) else ""
    res, rel = ns["parse_bing"](s)
    hosts = [urllib.parse.urlparse(r["url"]).netloc for r in res[:10]]
    generic = sum(1 for h in hosts if h in GENERIC)
    degraded = generic >= 4
    summary[q] = {"time": ts, "http": c, "results": res, "related": rel, "degraded": degraded}
    print(ts, q, c, len(res), "results; generic hosts", generic, "DEGRADED" if degraded else "ok", flush=True)
    json.dump(summary, open(os.path.join(raw_dir, "parsed.json"), "w"), indent=1, ensure_ascii=False)
    if c != "200": break
    bad = bad + 1 if degraded else 0
    if bad >= 2:
        print("two degraded pages in a row -> stop", flush=True); break
