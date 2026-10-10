"""Read-only: list blog posts that touch AI, with frontmatter fields and AI-page link lines.
Usage: python3 -I posts.py <blog dir> [<second blog dir to compare>]"""
import os, re, sys

AI = re.compile(r"(\bAI agents?\b|\bchatbots?\b|\bXale AI\b|\btelecaller|\breceptionist|\bvoice agents?\b|\bAI assistants?\b|/services/ai-automation|\bAI automation\b|\bLLMs?\b|\blanguage models?\b|\bAI lead scoring\b|\bAI[- ]powered\b)", re.I)
FIELDS = ("date", "publishAt", "updated", "keyword", "category", "title")

def fm(path):
    raw = open(path, encoding="utf-8").read()
    m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
    out = {}
    if m:
        for line in m.group(1).splitlines():
            mm = re.match(r'^(\w+):\s*(.*)$', line)
            if mm and mm.group(1) in FIELDS:
                out[mm.group(1)] = mm.group(2).strip().strip('"')
    return raw, out

def scan(d):
    rows = {}
    for f in sorted(os.listdir(d)):
        if not f.endswith(".md"):
            continue
        raw, meta = fm(os.path.join(d, f))
        hits = len(AI.findall(raw))
        if not hits:
            continue
        links = [i + 1 for i, l in enumerate(raw.splitlines()) if "/services/ai-automation" in l]
        rows[f[:-3]] = (meta, hits, links)
    return rows

a = scan(sys.argv[1])
b = scan(sys.argv[2]) if len(sys.argv) > 2 else {}
for slug in sorted(set(a) | set(b), key=lambda s: -(a.get(s, b.get(s))[1])):
    meta, hits, links = a.get(slug, ({}, 0, []))
    m2, h2, l2 = b.get(slug, ({}, 0, []))
    diff = []
    for k in FIELDS:
        if b and meta.get(k) != m2.get(k):
            diff.append(f"{k}: {meta.get(k)!r} -> {m2.get(k)!r}")
    if b and links != l2:
        diff.append(f"links {links} -> {l2}")
    print(f"{slug} | hits {hits or h2} | date {meta.get('date', m2.get('date'))} | publishAt {meta.get('publishAt', m2.get('publishAt',''))} | updated {meta.get('updated', '')} | kw {meta.get('keyword', m2.get('keyword'))} | cat {meta.get('category', m2.get('category'))} | AI-page link lines {links}" + (f"\n    push25: {'; '.join(diff)}" if diff else ""))
