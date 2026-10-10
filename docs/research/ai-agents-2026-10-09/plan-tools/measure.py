"""Measure the plan's titles and meta descriptions the way the site renders them.

Title rule (SEO-PRACTICES §3, CONTENT-AUTHORING §3): the page adds " | Marketlube" only while the whole string stays
at 60 characters or fewer, i.e. when the title is 47 characters or fewer; longer titles render on their own (max 60).
Meta descriptions: 140 to 160 characters. Also flags em dashes, spaced en dashes, "best", "top", "#1" and "studio".
Usage: python3 -I measure.py <file with lines "T|label|text" or "M|label|text">
"""
import re
import sys

bad = re.compile(r"—| – |\bbest\b|\btop\b|#1|\bstudio\b", re.I)
ok = True
for line in open(sys.argv[1], encoding="utf-8"):
    line = line.rstrip("\n")
    if not line or line.startswith("#"):
        continue
    kind, label, text = line.split("|", 2)
    n = len(text)
    flags = []
    if bad.search(text):
        flags.append("BANNED WORD OR DASH")
    if kind == "T":
        rendered = text + " | Marketlube" if n <= 47 else text
        r = len(rendered)
        if r > 60:
            flags.append("TOO LONG")
        print(f"T {label}: {n} chars; renders as '{rendered}' ({r}) {' '.join(flags)}")
    elif kind == "M":
        if not 140 <= n <= 160:
            flags.append("OUT OF RANGE")
        print(f"M {label}: {n} {' '.join(flags)}")
    elif kind == "H":
        print(f"H {label}: {n} {' '.join(flags)}")
    ok = ok and not flags
print("ALL OK" if ok else "FIX NEEDED")
