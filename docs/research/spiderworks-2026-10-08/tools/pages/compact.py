"""Print a compact digest of chosen pages from the JSON that parse_pages.py writes.

Usage: python3 -I compact.py <pages.json> <path> [<path> ...]   (paths as "/services/seo")
"""
import json, re, sys, collections

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)
recs = json.load(open(sys.argv[1]))
by = {r['path']: r for r in recs}
CLIENTS = ["Kursii","Tea Today","Skymark","Proteinuts","Hiline","Moto Craze","Evergreen","Bosq","Tejori","Big Deals","Blaze","Tailor on Wheels","Defzen","Kuruva","Willmount","Shine On","Healthy Sugar","Furnixr","Clarix","Xale","ReelsBuddy","ZAJEL","VONA","Luxart","Yesjay","DiYES","TasHeel","Damascas","Ynad","Tagus","TBJ","Selvi","Klaan","Drillshore","Zealous","Welt","Lalsons","Easy Accounts"]
def body_text(r):
    t = r['text']
    i = t.rfind('Every rupee you spend with us has to earn its keep')
    if i > 0:
        j = t.rfind('Start a project', 0, i)
        t = t[:j if j > 0 else i]
    return t
for p in sys.argv[2:]:
    r = by[p]
    t = body_text(r)
    faqs = [q for q in r['faq_items'] if q.endswith('?')]
    body_out = sorted({l['to'] for l in r['links'] if l['region']=='main' and l['to']!=p})
    cl = {c: len(re.findall(r'(?i)\b'+re.escape(c), t)) for c in CLIENTS}
    cl = {k:v for k,v in cl.items() if v}
    print(f"\n===== {p} [{'NOINDEX' if 'noindex' in r['robots'] else 'index'}] words={r['words_main']} (before closing card {len(t.split())})")
    print("TITLE", r['title_len'], r['title'])
    print("H1:", r['h1'])
    print("DESC", r['desc_len'], r['desc'])
    print("CAPSULE:", r['capsule'][:450])
    print("H2:", ' | '.join(r['h2']))
    print("FAQ", len(faqs), "FAQPage", r['faq_ld_questions'], ':', ' | '.join(faqs))
    print("LD:", ', '.join(r['ld_types']))
    print("CLIENTS:", cl)
    print("PLACES:", r['places'], "FIG:", r['n_figures'], r['figures'][:14], "videos", r['videos'])
    print("OUT case:", [t for t in body_out if t.startswith('/case-studies/')])
    print("OUT work:", [t for t in body_out if t.startswith('/work/')])
    print("OUT blog:", [t for t in body_out if t.startswith('/blog/')])
    print("OUT money:", [t for t in body_out if t.startswith(('/services/','/industries/','/digital-marketing','/web-design','/people/'))])
    print("OUT other:", [t for t in body_out if not t.startswith(('/services/','/industries/','/digital-marketing','/web-design','/people/','/blog/','/work/','/case-studies/'))])
