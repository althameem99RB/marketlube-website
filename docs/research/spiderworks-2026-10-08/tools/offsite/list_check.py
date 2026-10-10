"""Who wrote a ranking "best agencies" list, and how it links. Read-only.

For each URL: robots.txt checked first (skipped if disallowed), then one GET.
Reports the title, the publisher (og:site_name), headings that look like list
entries, outbound links to other sites with their rel values, phrases about
paid or submitted listings, and whether Marketlube is named.
Run: python3 -I list_check.py <outdir> <url> [<url> ...]
"""
import gzip
import json
import re
import sys
import time
import urllib.error
import urllib.request
import urllib.robotparser
from html import unescape
from urllib.parse import urlsplit

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

UA = "Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)"
OUT = sys.argv[1]
PAUSE = 2.5
cache = {}


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Encoding": "gzip"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            raw = r.read()
            body = gzip.decompress(raw) if r.headers.get("Content-Encoding") == "gzip" else raw
            return r.status, r.geturl(), body
    except urllib.error.HTTPError as e:
        return e.code, url, b""
    except Exception as e:
        return None, url, repr(e).encode()
    finally:
        time.sleep(PAUSE)


def allowed(url):
    sp = urlsplit(url)
    base = f"{sp.scheme}://{sp.netloc}"
    if base not in cache:
        st, _, body = fetch(base + "/robots.txt")
        rp = urllib.robotparser.RobotFileParser()
        text = body.decode("utf-8", "replace") if st == 200 else ""
        rp.parse([] if (st != 200 or "<html" in text[:500].lower()) else text.splitlines())
        cache[base] = (rp, st)
    rp, st = cache[base]
    return rp.can_fetch(UA, url), st


def clean(s):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]+>", " ", s))).strip()


def main():
    out = []
    for url in sys.argv[2:]:
        ok, rst = allowed(url)
        e = {"url": url, "robots_status": rst, "allowed": ok}
        if not ok:
            out.append(e)
            print(json.dumps(e), flush=True)
            continue
        st, final, body = fetch(url)
        t = body.decode("utf-8", "replace")
        open(f"{OUT}/" + re.sub(r"[^a-z0-9]+", "-", url.lower()).strip("-")[:70] + ".html", "wb").write(body)
        host = urlsplit(final).netloc.replace("www.", "")
        title = re.search(r"<title[^>]*>(.*?)</title>", t, re.I | re.S)
        site = re.search(r'property="og:site_name"\s+content="([^"]*)"', t, re.I)
        author = re.search(r'name="author"\s+content="([^"]*)"', t, re.I)
        pub = re.search(r'"datePublished"\s*:\s*"([^"]+)"', t)
        mod = re.search(r'"dateModified"\s*:\s*"([^"]+)"', t)
        heads = [clean(h) for h in re.findall(r"<h[23][^>]*>(.*?)</h[23]>", t, re.I | re.S)]
        heads = [h for h in heads if h][:40]
        links = []
        for m in re.finditer(r"<a\b([^>]*)>(.*?)</a>", t, re.I | re.S):
            attrs = m.group(1)
            href = re.search(r'href=["\']([^"\']+)["\']', attrs, re.I)
            if not href or not href.group(1).startswith("http"):
                continue
            h = urlsplit(href.group(1)).netloc.replace("www.", "")
            if not h or h == host or any(x in h for x in ("facebook", "instagram", "linkedin", "twitter", "x.com", "youtube", "google", "wa.me", "whatsapp", "pinterest")):
                continue
            rel = re.search(r'rel=["\']([^"\']*)["\']', attrs, re.I)
            links.append({"host": h, "rel": rel.group(1) if rel else "", "anchor": clean(m.group(2))[:60]})
        flags = sorted({p.lower() for p in re.findall(r"(get listed|list your (?:agency|company|business)|submit your (?:agency|company|listing)|sponsored|paid (?:listing|placement|partnership)|featured listing|advertise with us|we may earn|affiliate|no paid|not paid|disclaimer|methodology|how we (?:chose|picked|selected|ranked))", t, re.I)})
        e.update({"status": st, "final": final, "title": clean(title.group(1))[:140] if title else "", "site_name": site.group(1) if site else "", "author": author.group(1) if author else "",
                  "published": pub.group(1) if pub else "", "modified": mod.group(1) if mod else "", "headings": heads,
                  "outbound": links[:60], "outbound_rel_counts": {r: sum(1 for l in links if (l['rel'] or 'follow') == r) for r in sorted({l['rel'] or 'follow' for l in links})},
                  "flags": flags, "names_marketlube": bool(re.search("marketlube", t, re.I))})
        out.append(e)
        print(json.dumps({k: e[k] for k in ("url", "status", "site_name", "names_marketlube", "flags")}), flush=True)
    json.dump(out, open(f"{OUT}/lists.json", "w"), indent=1)


if __name__ == "__main__":
    main()
