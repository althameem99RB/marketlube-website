"""Visible text of a saved HTML page, with optional keyword windows. Usage: python3 -I htmltext.py page.html [word ...]"""
import sys, re, html as H
s = open(sys.argv[1], encoding="utf-8", errors="replace").read()
s = re.sub(r"<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", s, flags=re.S | re.I)
s = re.sub(r"<[^>]+>", " ", s)
t = re.sub(r"\s+", " ", H.unescape(s))
words = sys.argv[2:]
if not words:
    print(t[:6000])
for w in words:
    for m in re.finditer(re.escape(w), t, re.I):
        print(f"[{w}] ...{t[max(0, m.start()-300):m.end()+300]}...\n")
