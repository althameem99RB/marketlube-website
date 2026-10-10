#!/usr/bin/env python3
"""Parse saved marketlube.in pages into one JSON record per page.

Usage: python3 -I parse_pages.py <pages-dir> <out.json>
Reads <pages-dir>/index.tsv (status, x-robots, bytes, url, file) written by fetch_live.sh.

Per page: title, meta description, robots, canonical, H1 (and its kicker span), the first <p> after
the H1 (answer capsule), H2s, FAQ items (<summary> in <main>) and FAQPage questions in JSON-LD,
JSON-LD @types, words in <main> (nav, header, footer, script, style removed), place and client
mentions in <main>, and every internal link with its region:
  main     = inside <main> and not inside a <nav> there
  mainnav  = inside a <nav> inside <main> (breadcrumbs, in-page menus)
  header / footer / other = outside <main>
"""
import html, json, re, sys
from html.parser import HTMLParser
from urllib.parse import urlsplit

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

CLIENTS = [
    "Kursii", "Tea Today", "Skymark", "Proteinuts", "Hiline", "Moto Craze", "Evergreen", "Bosq",
    "Tejori", "Big Deals", "Blaze", "Tailor on Wheels", "Defzen", "Kuruva", "Willmount", "Shine On",
    "Healthy Sugar", "Furnixr", "Clarix", "Xale", "ReelsBuddy", "ZAJEL", "VONA", "Luxart", "Yesjay",
    "DiYES", "TasHeel", "Damascas", "Ynad", "Tagus", "TBJ", "Selvi", "Klaan", "Drillshore", "Zealous",
    "Welt",
]
PLACES = ["Calicut", "Kozhikode", "Kerala", "Kochi", "Cochin", "Ernakulam", "Malappuram", "Manjeri",
          "Wayanad", "Kannur", "Trivandrum", "Thrissur", "HiLITE", "Dubai", "UAE", "GCC", "Qatar",
          "Riyadh", "Saudi", "Bengaluru", "Bangalore", "India", "Malabar", "Aluva"]


def strip(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'(?s)<[^>]+>', ' ', s))).strip()


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.depth = {"main": 0, "header": 0, "footer": 0, "nav": 0}
        self.nav_in_main = 0
        self.links = []          # [href, region, text]
        self.cur = None          # index into links while inside <a>

    def region(self):
        if self.depth["main"] > 0:
            return "mainnav" if self.nav_in_main > 0 else "main"
        if self.depth["header"] > 0:
            return "header"
        if self.depth["footer"] > 0:
            return "footer"
        if self.depth["nav"] > 0:
            return "nav"
        return "other"

    def handle_starttag(self, tag, attrs):
        if tag in self.depth:
            if tag == "nav" and self.depth["main"] > 0:
                self.nav_in_main += 1
            self.depth[tag] += 1
        if tag == "a":
            href = dict(attrs).get("href")
            if href is not None:
                self.links.append([href, self.region(), ""])
                self.cur = len(self.links) - 1

    def handle_endtag(self, tag):
        if tag in self.depth and self.depth[tag] > 0:
            if tag == "nav" and self.depth["main"] > 0 and self.nav_in_main > 0:
                self.nav_in_main -= 1
            self.depth[tag] -= 1
        if tag == "a":
            self.cur = None

    def handle_data(self, data):
        if self.cur is not None:
            self.links[self.cur][2] += data


def norm(href):
    """Internal path, or None for external, mailto, tel, hash-only links."""
    if href.startswith(("mailto:", "tel:", "javascript:", "#", "whatsapp:")):
        return None
    u = urlsplit(href)
    if u.scheme and u.netloc not in ("marketlube.in", "www.marketlube.in"):
        return None
    p = u.path or "/"
    if p != "/" and p.endswith("/"):
        p = p[:-1]
    return p


def ld_types(t):
    types, faq_q = [], 0
    for blk in re.findall(r'(?is)<script[^>]+application/ld\+json[^>]*>(.*?)</script>', t):
        types += re.findall(r'"@type"\s*:\s*"([^"]+)"', blk)
        types += [x for arr in re.findall(r'"@type"\s*:\s*\[([^\]]+)\]', blk) for x in re.findall(r'"([^"]+)"', arr)]
        if re.search(r'"@type"\s*:\s*"FAQPage"', blk):
            faq_q += len(re.findall(r'"@type"\s*:\s*"Question"', blk))
    return types, faq_q


def main():
    d, out = sys.argv[1], sys.argv[2]
    rows = [l.rstrip("\n").split("\t") for l in open(f"{d}/index.tsv", encoding="utf-8") if l.strip()]
    recs = []
    for status, xr, nbytes, url, fname in rows:
        t = open(f"{d}/{fname}", encoding="utf-8", errors="replace").read()
        path = url.replace("https://marketlube.in", "") or "/"
        title = strip((re.findall(r'(?is)<title[^>]*>(.*?)</title>', t) or [""])[0])
        desc = html.unescape((re.findall(r'(?is)<meta[^>]+name="description"[^>]+content="([^"]*)"', t) or [""])[0])
        robots = (re.findall(r'(?i)<meta[^>]+name="robots"[^>]+content="([^"]+)"', t) or [""])[0]
        canon = (re.findall(r'(?i)<link[^>]+rel="canonical"[^>]+href="([^"]+)"', t) or [""])[0]
        h1s = re.findall(r'(?is)<h1\b[^>]*>(.*?)</h1>', t)
        h1 = strip(h1s[0]) if h1s else ""
        kicker = ""
        if h1s:
            spans = re.findall(r'(?is)<span[^>]*class="[^"]*text-h3[^"]*"[^>]*>(.*?)</span>', h1s[0])
            kicker = strip(spans[-1]) if spans else ""
        capsule = ""
        m = re.search(r'(?is)</h1>(.{0,6000})', t)
        if m:
            p = re.search(r'(?is)<p\b[^>]*>(.*?)</p>', m.group(1))
            capsule = strip(p.group(1)) if p else ""
        mm = re.search(r'(?is)<main\b.*?</main>', t)
        mainhtml = mm.group(0) if mm else ""
        body = re.sub(r'(?is)<script.*?</script>|<style.*?</style>|<nav\b.*?</nav>|<noscript.*?</noscript>|<template.*?</template>', ' ', mainhtml)
        text = strip(body)
        words = text.split()
        h2s = [strip(x) for x in re.findall(r'(?is)<h2\b[^>]*>(.*?)</h2>', mainhtml)]
        h3s = [strip(x) for x in re.findall(r'(?is)<h3\b[^>]*>(.*?)</h3>', mainhtml)]
        summaries = [strip(x) for x in re.findall(r'(?is)<summary\b[^>]*>(.*?)</summary>', mainhtml)]
        types, faq_ld = ld_types(t)
        lp = LinkParser()
        lp.feed(t)
        links = []
        for href, region, txt in lp.links:
            p = norm(href)
            if p is None:
                continue
            links.append({"to": p, "region": region, "text": re.sub(r'\s+', ' ', txt).strip()})
        ext = [href for href, region, txt in lp.links if href.startswith("http") and norm(href) is None and region == "main"]
        clients = {c: len(re.findall(r'(?i)\b' + re.escape(c), text)) for c in CLIENTS}
        clients = {k: v for k, v in clients.items() if v}
        places = {pl: len(re.findall(r'\b' + re.escape(pl) + r'\b', text)) for pl in PLACES}
        places = {k: v for k, v in places.items() if v}
        figures = re.findall(r'(?:₹|AED\s?)[\d,.]+(?:\s?(?:lakh|crore|K|k))?|\b\d[\d,.]*\s?%|\b\d[\d,]*\+|\b\d[\d,.]*\s(?:lakh|crore)', text)
        recs.append({
            "path": path, "status": status, "bytes": int(nbytes), "robots": robots, "canonical": canon,
            "title": title, "title_len": len(title), "desc": desc, "desc_len": len(desc),
            "h1": h1, "h1_count": len(h1s), "kicker": kicker, "capsule": capsule,
            "h2": h2s, "h3_count": len(h3s), "faq_items": summaries, "faq_ld_questions": faq_ld,
            "ld_types": sorted(set(types)), "words_main": len(words), "first100": " ".join(words[:100]),
            "clients": clients, "places": places, "figures": figures[:60], "n_figures": len(figures),
            "videos": len(re.findall(r'(?i)<video\b', mainhtml)), "imgs": len(re.findall(r'(?i)<img\b', mainhtml)),
            "blockquotes": len(re.findall(r'(?i)<blockquote\b', mainhtml)),
            "links": links, "ext_main": sorted(set(ext)), "text": text,
        })
    json.dump(recs, open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"{len(recs)} pages parsed -> {out}")


if __name__ == "__main__":
    main()
