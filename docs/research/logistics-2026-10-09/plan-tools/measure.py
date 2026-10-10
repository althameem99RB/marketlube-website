"""Measure the plan's titles, metas and headings the way the site does.
Rule (src/app/industries/[slug]/page.tsx, src/app/blog/[slug]/page.tsx): " | Marketlube" is added
only while the whole title stays at 60 characters or fewer; longer titles render on their own.
Usage: python3 -I measure.py strings.tsv  (kind<TAB>name<TAB>text)
kinds: title (rendered rule), meta (140 to 160), h (heading, no limit), plain (length only)
"""
import sys, re
SUFFIX = " | Marketlube"
bad = re.compile(r"[—]|\s–\s|\b(best|top)\b|#1|studio", re.I)
fails = 0
for line in open(sys.argv[1], encoding="utf-8"):
    line = line.rstrip("\n")
    if not line.strip() or line.startswith("#"):
        continue
    kind, name, text = line.split("\t", 2)
    n = len(text)
    note = ""
    if kind == "title":
        rendered = text + SUFFIX if len(text + SUFFIX) <= 60 else text
        ok = len(rendered) <= 60
        note = f"renders {len(rendered)}" + (" (with suffix)" if rendered != text else " (on its own)")
    elif kind == "meta":
        ok = 140 <= n <= 160
    else:
        ok = True
    flag = bad.search(text)
    if kind in ("title", "h1") and flag and flag.group(0).lower() in ("best", "top", "#1"):
        ok = False
    if flag and flag.group(0) in ("—",) :
        ok = False
    if not ok:
        fails += 1
    print(f"{'OK ' if ok else 'BAD'} {kind:5} {n:4} {note:24} {name}: {text}")
print("fails:", fails)
