"""Read-only crawl of marketlube.in's sitemap URLs (sweeper 3, 8 Oct 2026).

One keep-alive HTTPS connection, one request at a time, a pause between
requests. Records status, cache headers, timing, HTML size, robots meta,
canonical, title, H1 count and every JSON-LD block (parsed, with types and
any rating or review keys). Writes into the folder given as argv[1].
Run: python3 -I ml_crawl.py <outdir>
"""
import gzip
import http.client
import json
import re
import sys
import time
from html.parser import HTMLParser
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

HOST = "marketlube.in"
UA = "Mozilla/5.0 (compatible; MarketlubeAudit/1.0; +https://marketlube.in/)"
PAUSE = 0.7
OUT = sys.argv[1]

conn = None


def get(path, method="GET"):
    global conn
    for attempt in range(3):
        try:
            if conn is None:
                conn = http.client.HTTPSConnection(HOST, timeout=40)
            t0 = time.time()
            conn.request(method, path, headers={"User-Agent": UA, "Accept-Encoding": "gzip", "Accept": "text/html,application/xml;q=0.9,*/*;q=0.8"})
            r = conn.getresponse()
            t1 = time.time()
            raw = r.read()
            t2 = time.time()
            hdrs = {k.lower(): v for k, v in r.getheaders()}
            body = gzip.decompress(raw) if hdrs.get("content-encoding") == "gzip" else raw
            if hdrs.get("connection", "").lower() == "close":
                conn.close()
                conn = None
            return r.status, hdrs, body, round(t1 - t0, 3), round(t2 - t0, 3), len(raw)
        except Exception as e:  # reconnect and retry
            try:
                conn.close()
            except Exception:
                pass
            conn = None
            last = e
            time.sleep(2)
    raise last


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.in_title = False
        self.robots = []
        self.canonical = []
        self.h1 = 0
        self.ld = []
        self.in_ld = False
        self.buf = []
        self.imgs = 0
        self.img_noalt = 0
        self.links = []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "title":
            self.in_title = True
        elif tag == "meta" and (a.get("name") or "").lower() in ("robots", "googlebot"):
            self.robots.append(f'{a.get("name")}={a.get("content")}')
        elif tag == "link" and (a.get("rel") or "").lower() == "canonical":
            self.canonical.append(a.get("href"))
        elif tag == "h1":
            self.h1 += 1
        elif tag == "script" and (a.get("type") or "").lower() == "application/ld+json":
            self.in_ld = True
            self.buf = []
        elif tag == "img":
            self.imgs += 1
            if "alt" not in a:
                self.img_noalt += 1
        elif tag == "a" and a.get("href"):
            self.links.append(a.get("href"))

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        elif tag == "script" and self.in_ld:
            self.in_ld = False
            self.ld.append("".join(self.buf))

    def handle_data(self, data):
        if self.in_title:
            self.title += data
        if self.in_ld:
            self.buf.append(data)


def walk(node, types, flags, ids, refs):
    if isinstance(node, dict):
        t = node.get("@type")
        if t:
            for x in t if isinstance(t, list) else [t]:
                types.append(x)
                if x in ("AggregateRating", "Review", "Rating"):
                    flags.append(f"type:{x}")
        if "@id" in node:
            if set(node) - {"@id", "@type", "name", "url"}:
                ids.append(node["@id"])
            else:
                refs.append(node["@id"])
        for k, v in node.items():
            if k in ("aggregateRating", "review", "reviews", "ratingValue", "reviewCount", "ratingCount"):
                flags.append(f"key:{k}")
            walk(v, types, flags, ids, refs)
    elif isinstance(node, list):
        for v in node:
            walk(v, types, flags, ids, refs)


def parse_sitemap(xml_bytes):
    root = ET.fromstring(xml_bytes)
    ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    locs = []
    for u in root.findall("s:url", ns) + root.findall("s:sitemap", ns):
        loc = u.findtext("s:loc", default="", namespaces=ns).strip()
        lm = u.findtext("s:lastmod", default="", namespaces=ns).strip()
        locs.append((loc, lm))
    return locs


def main():
    log = open(f"{OUT}/fetch-log.tsv", "w")
    log.write("time_ist\tpath\tstatus\tttfb_s\ttotal_s\twire_bytes\thtml_bytes\tx_vercel_cache\tage\tcache_control\tx_robots_tag\n")

    def fetch(path):
        st, h, body, ttfb, tot, wire = get(path)
        log.write("\t".join(map(str, [time.strftime("%H:%M:%S"), path, st, ttfb, tot, wire, len(body), h.get("x-vercel-cache", ""), h.get("age", ""), h.get("cache-control", ""), h.get("x-robots-tag", "")])) + "\n")
        log.flush()
        time.sleep(PAUSE)
        return st, h, body, ttfb, tot, wire

    st, h, body, *_ = fetch("/robots.txt")
    open(f"{OUT}/robots.txt", "wb").write(body)
    st, h, body, *_ = fetch("/sitemap.xml")
    open(f"{OUT}/sitemap.xml", "wb").write(body)
    children = parse_sitemap(body)
    urls = []  # (url, lastmod, child)
    for loc, lm in children:
        p = urlsplit(loc).path
        st, h, b, *_ = fetch(p)
        open(f"{OUT}/{p.strip('/').replace('/', '_')}", "wb").write(b)
        if "videos" in p:
            continue
        for u, ulm in parse_sitemap(b):
            urls.append((u, ulm, p))
    json.dump({"children": children, "urls": urls}, open(f"{OUT}/sitemap-urls.json", "w"), indent=1)

    extra = sys.argv[2:] if len(sys.argv) > 2 else []
    rows = []
    seen = set()
    targets = [(u, lm, c) for u, lm, c in urls] + [(f"https://{HOST}{p}", "", "extra") for p in extra]
    for u, lm, child in targets:
        if u in seen:
            continue
        seen.add(u)
        sp = urlsplit(u)
        path = sp.path or "/"
        if sp.query:
            path += "?" + sp.query
        try:
            st, h, body, ttfb, tot, wire = fetch(path)
        except Exception as e:
            rows.append({"url": u, "child": child, "error": repr(e)})
            continue
        row = {"url": u, "child": child, "lastmod": lm, "status": st, "ttfb": ttfb, "total": tot, "wire": wire, "html": len(body),
               "cache": h.get("x-vercel-cache", ""), "age": h.get("age", ""), "xrobots": h.get("x-robots-tag", ""), "location": h.get("location", "")}
        if st == 200 and "html" in h.get("content-type", ""):
            pg = Page()
            try:
                pg.feed(body.decode("utf-8", "replace"))
            except Exception as e:
                row["parse_error"] = repr(e)
            types, flags, ids, refs, bad = [], [], [], [], []
            for blk in pg.ld:
                try:
                    data = json.loads(blk)
                except Exception as e:
                    bad.append(repr(e)[:120])
                    continue
                walk(data, types, flags, ids, refs)
            row.update({
                "title": re.sub(r"\s+", " ", pg.title).strip(),
                "robots": pg.robots,
                "canonical": pg.canonical,
                "h1": pg.h1,
                "ld_blocks": len(pg.ld),
                "ld_invalid": bad,
                "types": sorted(set(types)),
                "type_counts": {t: types.count(t) for t in sorted(set(types))},
                "rating_flags": sorted(set(flags)),
                "ids": sorted(set(ids)),
                "refs": sorted(set(refs) - set(ids)),
                "imgs": pg.imgs,
                "img_noalt": pg.img_noalt,
                "links_out": sorted({l for l in pg.links if l.startswith("http") and HOST not in urlsplit(l).netloc}),
            })
        rows.append(row)
    json.dump(rows, open(f"{OUT}/pages.json", "w"), indent=1)
    log.close()
    print("pages", len(rows))


if __name__ == "__main__":
    main()
