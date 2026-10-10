"""DuckDuckGo html, results 11 to 20 (one POST per query, 7 s apart), to look for xale.in and marketlube.in.
usage: python3 -I ddg_p2.py <raw_dir> <query> [<query> ...]"""
import sys, os, re, json, time, subprocess, datetime, html, urllib.parse
raw_dir = sys.argv[1]; qs = sys.argv[2:]
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
out = {}
for i, q in enumerate(qs):
    if i: time.sleep(7)
    fn = os.path.join(raw_dir, re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-") + ".html")
    cmd = ["curl", "-s", "-o", fn, "-w", "%{http_code}", "-A", UA, "-H", "Accept-Language: en-IN,en;q=0.9",
           "--data-urlencode", "q=" + q, "--data-urlencode", "s=10", "--data-urlencode", "dc=11", "--data-urlencode", "v=l",
           "--data-urlencode", "o=json", "--data-urlencode", "api=d.js", "--data-urlencode", "kl=in-en", "https://html.duckduckgo.com/html/"]
    code = subprocess.run(cmd, capture_output=True, text=True).stdout.strip()
    s = open(fn, encoding="utf-8", errors="replace").read()
    urls = []
    for m in re.finditer(r'class="result__a" href="([^"]+)"', s):
        h = html.unescape(m.group(1))
        if "duckduckgo.com/l/?" in h:
            h = urllib.parse.parse_qs(urllib.parse.urlparse(h).query).get("uddg", [h])[0]
        urls.append(h)
    out[q] = {"time": datetime.datetime.now().strftime("%H:%M:%S"), "http": code, "urls": urls}
    print(q, code, len(urls), [u for u in urls if "xale" in u or "marketlube" in u], flush=True)
    if code != "200": break
json.dump(out, open(os.path.join(raw_dir, "parsed.json"), "w"), indent=1)
