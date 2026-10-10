#!/usr/bin/env python3
"""Per money page: how many blog posts link it in their first 150 words, and anywhere in the body.

Usage: python3 -I post_targets.py <blog_dir> <max_date YYYY-MM-DD> <out.tsv>
Body = the markdown after the frontmatter. Posts dated after max_date are skipped (not public yet).
"""
import os, re, sys, collections

if len(sys.argv) < 4 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

d, max_date, out = sys.argv[1], sys.argv[2], sys.argv[3]
LINK = re.compile(r'\]\((/(?:services|industries|people)/[a-z0-9/-]+|/digital-marketing-agency-[a-z-]+|/web-design-company-calicut|/business-consultation)(?:#[a-z0-9-]+)?\)')
first = collections.defaultdict(set)
anyw = collections.defaultdict(set)
n = 0
for f in sorted(os.listdir(d)):
    if not f.endswith('.md'):
        continue
    t = open(os.path.join(d, f), encoding='utf-8').read()
    m = re.match(r'(?s)^---\n(.*?)\n---\n(.*)$', t)
    if not m:
        continue
    fm, body = m.group(1), m.group(2)
    date = (re.search(r'^date:\s*"?([0-9-]+)', fm, re.M) or [None, '9999'])[1]
    if date > max_date:
        continue
    n += 1
    slug = f[:-3]
    words = body.split()
    for x in LINK.findall(' '.join(words[:150])):
        first[x].add(slug)
    for x in LINK.findall(body):
        anyw[x].add(slug)
with open(out, 'w', encoding='utf-8') as o:
    o.write(f"# posts counted: {n} (dated on or before {max_date})\n")
    o.write("target\tposts_first150\tposts_anywhere\tfirst150_posts\n")
    for k in sorted(set(first) | set(anyw)):
        o.write(f"{k}\t{len(first[k])}\t{len(anyw[k])}\t{','.join(sorted(first[k]))}\n")
print(f"{n} posts; {len(anyw)} targets -> {out}")
