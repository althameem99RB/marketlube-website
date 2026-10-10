#!/usr/bin/env python3
"""Does each blog post link a money page (its `services:` pillar first) within its first 150 words?

Usage: python3 -I post_links.py <blog_dir>
Counts words of the body after the frontmatter, skipping the "Quick answer" blockquote marker,
and looks for a markdown link to /services/..., /industries/..., a location page or /.
"""
import os, re, sys

if len(sys.argv) < 2 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

d = sys.argv[1]
MONEY = re.compile(r'\]\((/services/[a-z0-9-]+|/industries/[a-z0-9-]+|/digital-marketing-agency-[a-z-]+|/web-design-company-calicut|/)(?:#[a-z0-9-]+)?\)')
rows = []
for f in sorted(os.listdir(d)):
    if not f.endswith('.md'):
        continue
    t = open(os.path.join(d, f), encoding='utf-8').read()
    m = re.match(r'(?s)^---\n(.*?)\n---\n(.*)$', t)
    if not m:
        continue
    fm, body = m.group(1), m.group(2)
    sv = re.search(r'^services:\s*\[(.*?)\]', fm, re.M)
    services = [s.strip().strip('"\'') for s in sv.group(1).split(',')] if sv and sv.group(1).strip() else []
    date = (re.search(r'^date:\s*"?([0-9-]+)', fm, re.M) or [None, ''])[1]
    words = body.split()
    first = ' '.join(words[:150])
    found = MONEY.findall(first)
    own = [x for x in found if any(x == f'/services/{s}' for s in services)]
    rows.append((f, date, services, found, own))

tot = len(rows)
any_money = sum(1 for r in rows if r[3])
own_pillar = sum(1 for r in rows if r[4])
print(f'posts {tot}; a money-page link in the first 150 words: {any_money}; its own services pillar: {own_pillar}')
for f, date, services, found, own in rows:
    if not found:
        print('  none:', f, date, services)
for f, date, services, found, own in rows:
    if found and not own and services:
        print('  other money page only:', f, date, services, found[:2])
