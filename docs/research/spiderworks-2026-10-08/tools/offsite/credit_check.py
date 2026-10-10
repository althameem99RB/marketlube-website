"""Does a site credit or link Marketlube? Read-only, robots.txt respected.

For each URL: read the host's robots.txt, skip the URL if it is disallowed for
our user agent, fetch the page, then report every mention of "marketlube"
(text and links, with rel and anchor) in the server HTML. If the server HTML
has no mention and loads same-host JavaScript, fetch up to `--js N` scripts and
look there too (credits rendered in the browser). Saves each body in outdir.
Run: python3 -I credit_check.py <outdir> <url> [<url> ...]
"""
import gzip
import json
import re
import sys
import time
import urllib.error
import urllib.request
import urllib.robotparser
from urllib.parse import urljoin, urlsplit

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

UA = "Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)"
OUT = sys.argv[1]
URLS = sys.argv[2:]
MAX_JS = 4
PAUSE = 2.0
robots_cache = {}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "gzip"})
    t0 = time.time()
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            raw = r.read()
            body = gzip.decompress(raw) if r.headers.get("Content-Encoding") == "gzip" else raw
            return r.status, r.geturl(), dict(r.headers), body, round(time.time() - t0, 2)
    except urllib.error.HTTPError as e:
        return e.code, url, dict(e.headers or {}), b"", round(time.time() - t0, 2)
    except Exception as e:
        return None, url, {}, repr(e).encode(), round(time.time() - t0, 2)
    finally:
        time.sleep(PAUSE)


def allowed(url):
    sp = urlsplit(url)
    base = f"{sp.scheme}://{sp.netloc}"
    if base not in robots_cache:
        st, final, h, body, _ = fetch(base + "/robots.txt")
        rp = urllib.robotparser.RobotFileParser()
        text = body.decode("utf-8", "replace") if st == 200 else ""
        is_html = "<html" in text[:500].lower()
        rp.parse([] if (st != 200 or is_html) else text.splitlines())
        robots_cache[base] = (rp, st, is_html)
    rp, st, is_html = robots_cache[base]
    return rp.can_fetch(UA, url), st, is_html


def mentions(text):
    out = []
    for m in re.finditer(r"<a\b[^>]*href=[\"']([^\"']*marketlube[^\"']*)[\"'][^>]*>(.*?)</a>", text, re.I | re.S):
        tag = m.group(0)
        rel = re.search(r"rel=[\"']([^\"']*)[\"']", tag[: tag.find(">") + 1], re.I)
        anchor = re.sub(r"<[^>]+>", " ", m.group(2))
        out.append({"href": m.group(1), "rel": rel.group(1) if rel else "", "anchor": re.sub(r"\s+", " ", anchor).strip()[:80]})
    words = [re.sub(r"\s+", " ", t)[:160] for t in re.findall(r".{0,90}marketlube.{0,60}", text, re.I)]
    return out, words


def main():
    report = []
    for url in URLS:
        ok, rst, rhtml = allowed(url)
        entry = {"url": url, "robots_status": rst, "robots_is_html": rhtml, "allowed": ok}
        if not ok:
            report.append(entry)
            continue
        st, final, h, body, secs = fetch(url)
        text = body.decode("utf-8", "replace")
        host = urlsplit(final).netloc
        name = re.sub(r"[^a-z0-9]+", "-", url.lower()).strip("-")[:60]
        open(f"{OUT}/{name}.html", "wb").write(body)
        links, words = mentions(text)
        title = re.search(r"<title[^>]*>(.*?)</title>", text, re.I | re.S)
        entry.update({"status": st, "final": final, "secs": secs, "bytes": len(body), "title": re.sub(r"\s+", " ", title.group(1)).strip()[:120] if title else "",
                      "server_links": links, "server_text": words[:6]})
        if not links and not words:
            scripts = [urljoin(final, s) for s in re.findall(r"<script[^>]*src=[\"']([^\"']+)[\"']", text, re.I)]
            scripts = [s for s in scripts if urlsplit(s).netloc == host][:MAX_JS]
            js_hits = []
            for s in scripts:
                ok2, *_ = allowed(s)
                if not ok2:
                    continue
                st2, f2, h2, b2, _ = fetch(s)
                t2 = b2.decode("utf-8", "replace")
                for m in re.finditer(r".{0,160}marketlube.{0,120}", t2, re.I):
                    js_hits.append({"script": s, "context": re.sub(r'className:"[^"]*"', "", m.group(0))[:300]})
            entry["js_checked"] = scripts
            entry["js_hits"] = js_hits[:8]
        report.append(entry)
        print(json.dumps({k: entry.get(k) for k in ("url", "status", "allowed", "server_links")})[:400], flush=True)
    json.dump(report, open(f"{OUT}/credits.json", "w"), indent=1)


if __name__ == "__main__":
    main()
