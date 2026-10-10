#!/usr/bin/env python3
"""Per-page summary and in-link counts for the sweep-1 page types.

Usage: python3 -I summarise.py <pages.json> <out.txt> <inlinks.tsv>
In-links: distinct source pages (of the 173 fetched) linking to a target, by region:
  body    = <main>, outside any <nav>
  mainnav = a <nav> inside <main> (breadcrumbs, related-services lists)
  chrome  = header, footer or other nav outside <main> (sitewide)
Sources are split into indexable (robots meta without noindex) and noindex pages.
"""
import json, re, sys, collections

if len(sys.argv) < 4 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

recs = json.load(open(sys.argv[1], encoding="utf-8"))
by = {r["path"]: r for r in recs}

SCOPE_PREFIX = ("/services/", "/industries/", "/people/")
SCOPE_EXACT = {"/", "/services", "/industries", "/digital-marketing-agency-kerala", "/digital-marketing-agency-dubai",
               "/digital-marketing-agency-gcc", "/digital-marketing-agency-kochi", "/digital-marketing-agency-qatar",
               "/digital-marketing-agency-riyadh", "/web-design-company-calicut"}


def in_scope(p):
    return p in SCOPE_EXACT or p.startswith(SCOPE_PREFIX)


def kind(p):
    for k in ("/case-studies/", "/work/", "/blog/", "/services/", "/industries/", "/people/"):
        if p.startswith(k):
            return k.strip("/")
    return "other"


inl = collections.defaultdict(lambda: collections.defaultdict(set))
anchors = collections.defaultdict(list)
for r in recs:
    src_idx = "noindex" not in r["robots"]
    for l in r["links"]:
        reg = l["region"]
        cat = "body" if reg == "main" else "mainnav" if reg == "mainnav" else "chrome"
        if l["to"] == r["path"]:
            continue
        inl[l["to"]][cat].add(r["path"])
        inl[l["to"]][cat + ("_idx" if src_idx else "_noidx")].add(r["path"])
        if cat == "body":
            anchors[l["to"]].append((r["path"], l["text"]))

with open(sys.argv[3], "w", encoding="utf-8") as f:
    f.write("target\tbody_all\tbody_from_indexable\tbody_sources_by_type\tmainnav\tchrome\n")
    for p in sorted(x for x in inl if in_scope(x)):
        b = inl[p]["body"]
        types = collections.Counter(kind(s) for s in b)
        f.write(f"{p}\t{len(b)}\t{len(inl[p]['body_idx'])}\t{dict(types)}\t{len(inl[p]['mainnav'])}\t{len(inl[p]['chrome'])}\n")

out = open(sys.argv[2], "w", encoding="utf-8")
for p in sorted(x for x in by if in_scope(x)):
    r = by[p]
    body_out = sorted({l["to"] for l in r["links"] if l["region"] == "main" and l["to"] != p})
    out_types = collections.Counter(kind(t) for t in body_out)
    cs = [t for t in body_out if t.startswith("/case-studies/")]
    wk = [t for t in body_out if t.startswith("/work/")]
    bl = [t for t in body_out if t.startswith("/blog/")]
    sv = [t for t in body_out if t.startswith(("/services/", "/industries/", "/digital-marketing", "/web-design", "/people/"))]
    b = inl[p]["body"]
    out.write(f"\n===== {p}  [{'NOINDEX' if 'noindex' in r['robots'] else 'index'}] words={r['words_main']} bytes={r['bytes']}\n")
    out.write(f"TITLE ({r['title_len']}): {r['title']}\n")
    out.write(f"H1 x{r['h1_count']}: {r['h1']}\n")
    out.write(f"KICKER: {r['kicker']}\n")
    out.write(f"DESC ({r['desc_len']}): {r['desc']}\n")
    out.write(f"CAPSULE: {r['capsule'][:600]}\n")
    out.write(f"H2: {' | '.join(r['h2'])}\n")
    out.write(f"FAQ items {len(r['faq_items'])}; FAQPage questions {r['faq_ld_questions']}; LD: {', '.join(r['ld_types'])}\n")
    out.write(f"FAQ Qs: {' | '.join(r['faq_items'])}\n")
    out.write(f"CLIENTS: {r['clients']}\n")
    out.write(f"PLACES: {r['places']}\n")
    out.write(f"FIGURES ({r['n_figures']}): {r['figures'][:25]}\n")
    out.write(f"videos={r['videos']} imgs={r['imgs']} blockquotes={r['blockquotes']}\n")
    out.write(f"OUT body: {len(body_out)} distinct {dict(out_types)}\n  case studies: {cs}\n  work: {wk}\n  blog: {bl}\n  money/people: {sv}\n")
    out.write(f"IN body: {len(b)} (from indexable {len(inl[p]['body_idx'])}) types {dict(collections.Counter(kind(s) for s in b))}; mainnav {len(inl[p]['mainnav'])}; chrome {len(inl[p]['chrome'])}\n")
    out.write(f"  body sources: {sorted(b)}\n")
    out.write(f"  anchors in: {sorted(set(t for s, t in anchors[p]))[:40]}\n")
out.close()
print("ok")
