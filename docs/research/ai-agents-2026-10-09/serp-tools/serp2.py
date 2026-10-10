"""Fetch DuckDuckGo html (Bing's index, region in-en) and Bing (cc=IN) result pages, politely.
usage: python3 -I serp.py <engine ddg|bing> <raw_dir> <queries_file> [count]
Saves raw HTML per query and a parsed JSON (results, related searches)."""
import sys, os, re, json, time, html, base64, datetime, random, urllib.parse, subprocess

engine, raw_dir, qfile = sys.argv[1], sys.argv[2], sys.argv[3]
count = int(sys.argv[4]) if len(sys.argv) > 4 else 10
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
os.makedirs(raw_dir, exist_ok=True)
queries = [l.strip() for l in open(qfile, encoding="utf-8") if l.strip() and not l.startswith("#")]

def slug(q):
    return re.sub(r"[^a-z0-9]+", "-", q.lower()).strip("-")

def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", s))).strip()

def bing_real(href):
    if "bing.com/ck/a" in href:
        q = urllib.parse.parse_qs(urllib.parse.urlparse(html.unescape(href)).query)
        u = q.get("u", [""])[0]
        if u.startswith("a1"):
            b = u[2:]
            b += "=" * (-len(b) % 4)
            try:
                return base64.urlsafe_b64decode(b).decode("utf-8", "replace")
            except Exception:
                return href
    return html.unescape(href)

def parse_ddg(s):
    out = []
    for m in re.finditer(r'<div class="result results_links[^"]*"(.*?)<div class="clear"></div>', s, re.S):
        block = m.group(0)
        if "result--ad" in block:
            continue
        a = re.search(r'class="result__a" href="([^"]+)"[^>]*>(.*?)</a>', block, re.S)
        if not a:
            continue
        href = html.unescape(a.group(1))
        if "duckduckgo.com/l/?" in href:
            href = urllib.parse.parse_qs(urllib.parse.urlparse(href).query).get("uddg", [href])[0]
        sn = re.search(r'class="result__snippet"[^>]*>(.*?)</a>', block, re.S)
        out.append({"url": href, "title": strip(a.group(2)), "snippet": strip(sn.group(1)) if sn else ""})
    return out, []

def parse_bing(s):
    out = []
    for m in re.finditer(r'<li class="b_algo"(.*?)</li>\s*(?=<li class="b_|</ol>)', s, re.S):
        block = m.group(0)
        a = re.search(r'<h2[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>(.*?)</a>', block, re.S)
        if not a:
            continue
        sn = re.search(r'<p[^>]*class="[^"]*b_lineclamp[^"]*"[^>]*>(.*?)</p>', block, re.S) or re.search(r'<p[^>]*>(.*?)</p>', block, re.S)
        out.append({"url": bing_real(a.group(1)), "title": strip(a.group(2)), "snippet": strip(sn.group(1)) if sn else ""})
    related = []
    rs = re.search(r'id="brsv3"(.*?)</ul>', s, re.S) or re.search(r'class="b_rs"(.*?)</ul>', s, re.S)
    if rs:
        related = [strip(x) for x in re.findall(r'<a[^>]*>(.*?)</a>', rs.group(1), re.S)]
        related = [r for r in related if r]
    return out, related

summary = {}
for i, q in enumerate(queries):
    if i:
        time.sleep(random.uniform(5.5, 7.5) if engine == "ddg" else random.uniform(4.0, 5.5))
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    fn = os.path.join(raw_dir, slug(q) + ".html")
    if engine == "ddg":
        cmd = ["curl", "-s", "-o", fn, "-w", "%{http_code}", "-A", UA, "-H", "Accept-Language: en-IN,en;q=0.9",
               "--data-urlencode", "q=" + q, "--data-urlencode", "kl=in-en", "https://html.duckduckgo.com/html/"]
    else:
        url = "https://www.bing.com/search?" + urllib.parse.urlencode({"q": q, "cc": "IN", "setlang": "en-IN", "count": str(count)})
        cmd = ["curl", "-s", "-L", "-o", fn, "-w", "%{http_code}", "-A", UA, "-H", "Accept-Language: en-IN,en;q=0.9", url]
    code = subprocess.run(cmd, capture_output=True, text=True).stdout.strip()
    s = open(fn, encoding="utf-8", errors="replace").read() if os.path.exists(fn) else ""
    if code != "200":
        print(ts, q, "HTTP", code, "-> stop", flush=True)
        summary[q] = {"time": ts, "http": code, "results": [], "related": []}
        break
    res, rel = (parse_ddg(s) if engine == "ddg" else parse_bing(s))
    if engine == "bing" and ("captcha" in s.lower() and not res):
        print(ts, q, "captcha -> stop"); summary[q] = {"time": ts, "http": code, "results": [], "related": [], "note": "captcha"}; break
    summary[q] = {"time": ts, "http": code, "results": res, "related": rel}
    print(ts, q, code, len(res), "results;", "related:", "; ".join(rel[:8]), flush=True)
    json.dump(summary, open(os.path.join(raw_dir, "parsed.json"), "w"), indent=1, ensure_ascii=False)
json.dump(summary, open(os.path.join(raw_dir, "parsed.json"), "w"), indent=1, ensure_ascii=False)
