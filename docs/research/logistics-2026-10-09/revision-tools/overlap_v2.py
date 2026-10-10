"""Revision 2 (Critic: SEO 8): the same test on revision 2's copy and wrapper. Template-swap test: 8-word shingles of the planned logistics copy against live industry pages,
with industry nouns masked. Usage: python3 -I overlap.py plan.md ind-*.html"""
import sys, re, html as H

def visible_main(path):
    s = open(path, encoding='utf-8', errors='replace').read()
    m = re.search(r'<main[^>]*>(.*)</main>', s, re.S)
    s = m.group(1) if m else s
    s = re.sub(r'<(script|style|noscript|svg)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    s = re.sub(r'<[^>]+>', ' ', s)
    s = H.unescape(s)
    return re.sub(r'\s+', ' ', s)

def plan_copy(path):
    s = open(path, encoding='utf-8').read()
    a = s.index('### 10.3')
    b = s.index('### 10.4')
    block = s[a:b]
    code = block[block.index('export const logistics'):block.index('art: {')]
    strs = re.findall(r'"((?:[^"\\]|\\.)*)"|`((?:[^`\\]|\\.)*)`', code)
    out = []
    for d, t in strs:
        x = d or t
        x = re.sub(r'\$\{[^}]*\}', 'PRICE', x)
        if len(x.split()) >= 3:
            out.append(x)
    # the template's own strings with "logistics" swapped in (page.tsx; plan §10.3's closing paragraph)
    # revision 2: the template's strings with logistics' overrides (eyebrow, solutionsLead, playbookLead)
    wrap = ["Logistics marketing · UAE, the Gulf & India", "Get your logistics plan", "See the work",
            "Where logistics marketing leaks.", "Four problems we plan around before a single rupee or dirham goes into media.",
            "What we do about it.", "Each fix maps to a service we run in-house in Calicut, on UAE hours for Gulf clients. Our logistics work so far is for one client, ZAJEL.",
            "The playbook", "Four steps. No guesswork.", "How we'd run a logistics engagement, from the first brief to quote requests you can trace back to a campaign.",
            "Targets we plan against", "Typical logistics planning goals, not guaranteed results",
            "Proof", "Logistics work.", "Case studies and real Marketlube projects for logistics and courier brands.",
            "Reading for logistics teams.", "FAQ", "Logistics marketing, answered.", "Neighbouring industries", "Markets we run it in",
            "Let's talk logistics.", "Tell us about your project, your market and your numbers. A strategist replies within one working day, and after a short call your plan, built on this playbook, follows in writing within 48 hours."]
    return ' '.join(out), ' '.join(wrap)

MASK = re.compile(r"\b(logistics?|couriers?|cargo|freight|forwarders?|forwarding|shippers?|shipping|shipments?|3pl|warehous\w*|hauliers?|education(al)?|academ(y|ies)|schools?|colleges?|institut\w+|universit(y|ies)|students?|admissions?|coaching|tuition|construction|interiors?|interior designers?|builders?|architects?|contractors?|real estate|propert(y|ies)|realtors?|homes?|plots?|developers?|brands?|firms?|companies|company)\b", re.I)

def words(t):
    t = MASK.sub('X', t.lower())
    t = re.sub(r"[^a-z0-9₹%x ]+", ' ', t)
    return t.split()

def shingles(ws, n=8):
    return {' '.join(ws[i:i+n]) for i in range(len(ws)-n+1)}

plan, wrap = plan_copy(sys.argv[1])
P = shingles(words(plan + ' ' + wrap))
W = shingles(words(wrap))
print(f"planned page: {len(words(plan))} words of its own + {len(words(wrap))} template words; {len(P)} 8-word shingles")
for f in sys.argv[2:]:
    T = visible_main(f)
    S = shingles(words(T))
    sh = P & S
    smaller = min(len(P), len(S))
    print(f"{f.split('/')[-1]}: live main text {len(words(T))} words; shared shingles {len(sh)} = {100*len(sh)/smaller:.1f}% of the smaller side; of which template {len(sh & W)}")
    for x in list(sh - W)[:6]:
        print('   non-template shared:', x)
