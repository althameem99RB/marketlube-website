"""DuckDuckGo html endpoint, polite: 7 s between requests, stop at the first HTTP 202 or block page.

usage: python3 -I ddg.py queries.tsv outdir
queries.tsv: id <TAB> region (e.g. xa-en, in-en, wt-wt) <TAB> query
Saves raw HTML per query and a results.jsonl with the top 10 organic titles and URLs (ads skipped).
"""
import sys, os, json, time, re, html, urllib.parse, urllib.request, datetime

GAP = 7.0
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
qpath, outdir = sys.argv[1], sys.argv[2]
os.makedirs(outdir, exist_ok=True)
res_path = os.path.join(outdir, "results.jsonl")
done = set()
if os.path.exists(res_path):
    for line in open(res_path, encoding="utf-8"):
        try:
            done.add(json.loads(line)["id"])
        except Exception:
            pass

rows = []
for line in open(qpath, encoding="utf-8"):
    line = line.rstrip("\n")
    if not line or line.startswith("#"):
        continue
    qid, region, query = line.split("\t")
    if qid not in done:
        rows.append((qid, region, query))

link_re = re.compile(r'<a rel="nofollow" class="result__a" href="([^"]+)"[^>]*>(.*?)</a>', re.S)
for i, (qid, region, query) in enumerate(rows):
    data = urllib.parse.urlencode({"q": query, "kl": region}).encode()
    req = urllib.request.Request("https://html.duckduckgo.com/html/", data=data, headers={"User-Agent": UA, "Content-Type": "application/x-www-form-urlencoded"})
    t = datetime.datetime.now().astimezone().isoformat(timespec="seconds")
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            status = r.status
            body = r.read().decode("utf-8", "replace")
    except Exception as e:
        print(f"STOP {qid}: {e}", flush=True)
        break
    open(os.path.join(outdir, f"{qid}.html"), "w", encoding="utf-8").write(body)
    if status == 202 or "anomaly" in body.lower() or "result__a" not in body:
        print(f"STOP {qid}: status {status}, block or empty page", flush=True)
        break
    results = []
    # skip ad blocks: ads carry 'result--ad'
    blocks = body.split('class="result ')
    for b in blocks[1:]:
        if b.startswith("results_links") or "result--ad" in b[:200]:
            if "result--ad" in b[:200]:
                continue
        m = link_re.search(b)
        if not m:
            continue
        href = html.unescape(m.group(1))
        if "duckduckgo.com/l/?" in href:
            qs = urllib.parse.parse_qs(urllib.parse.urlparse(href).query)
            href = qs.get("uddg", [href])[0]
        if "duckduckgo.com/y.js" in href:
            continue
        title = re.sub(r"<[^>]+>", "", html.unescape(m.group(2))).strip()
        results.append([title, href])
        if len(results) >= 10:
            break
    with open(res_path, "a", encoding="utf-8") as out:
        out.write(json.dumps({"id": qid, "region": region, "query": query, "read": t, "results": results}, ensure_ascii=False) + "\n")
    print(f"{i+1}/{len(rows)} {qid} {region} {len(results)} results", flush=True)
    time.sleep(GAP)
