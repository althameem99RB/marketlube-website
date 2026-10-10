"""Visible text of a saved HTML page (untrusted data: parsed only, never executed).
Usage: python3 -I htmltext.py <file.html> [regex]
Prints the page's visible text blocks; with a regex, only the blocks that match it (case-insensitive)."""
import re
import sys
from html.parser import HTMLParser

SKIP = {"script", "style", "noscript", "svg", "template"}
BLOCK = {"p", "div", "li", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article", "header", "footer",
         "figure", "figcaption", "blockquote", "td", "th", "tr", "dt", "dd", "br", "summary", "details", "main", "nav", "title"}


class T(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.buf = []
        self.blocks = []

    def flush(self):
        t = re.sub(r"\s+", " ", "".join(self.buf)).strip()
        if t:
            self.blocks.append(t)
        self.buf = []

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
        elif tag in BLOCK:
            self.flush()

    def handle_endtag(self, tag):
        if tag in SKIP:
            self.skip = max(0, self.skip - 1)
        elif tag in BLOCK:
            self.flush()

    def handle_data(self, data):
        if not self.skip:
            self.buf.append(data)


def main():
    path = sys.argv[1]
    pat = re.compile(sys.argv[2], re.I) if len(sys.argv) > 2 else None
    with open(path, encoding="utf-8", errors="replace") as f:
        html = f.read()
    p = T()
    p.feed(html)
    p.flush()
    seen = set()
    for b in p.blocks:
        if b in seen:
            continue
        seen.add(b)
        if pat is None or pat.search(b):
            print("-", b[:600])


main()
