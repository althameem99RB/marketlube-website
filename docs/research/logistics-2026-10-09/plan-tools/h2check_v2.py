"""Revision 2 (Critic: SEO 5, 6, 7; proof 2): the hub's new H2s, the new-business H2 removed. Pre-check the logistics family's H2s the way scripts/lib/buyer-lint.mjs counts them (Jaccard >= 0.6 = alike; max 2 alike per pair)."""
import re, itertools
NOUNS = re.compile(r"\b(logistics?|couriers?|cargo|freight|forwarders?|forwarding|shipping|shippers?|transport(?:ers)?|trucking|hauliers?|3pl|warehous(?:e|es|ing)|customs(?: brokers?)?|compan(?:y|ies)|firms?|uae|gulf|gcc|dubai|india|kerala)\b")
STOP = set("a an the and or of for to in on at by with your you do does did is are be can should what which how why when where who whom whose it its this that these those than from into before after not no our we us their they them i my me as so if then each every one more most much many just about over under there here".split())
def stem(t):
    if len(t) > 4 and t.endswith("ies"): return t[:-3] + "y"
    if len(t) > 4 and re.search(r"[sxz]es$", t): return t[:-2]
    if len(t) > 3 and t.endswith("s") and not t.endswith("ss"): return t[:-1]
    return t
def tokens(h):
    h = h.lower().replace("’", "'")
    h = re.sub(r"'s\b", "", h)
    h = NOUNS.sub(" ", h)
    h = re.sub(r"[^a-z0-9 ]", " ", h)
    return {stem(t) for t in h.split() if t and t not in STOP}
def jac(a, b):
    u = a | b
    return len(a & b) / len(u) if u else 0
pages = {
 "hub": ["What should you expect from a logistics web design agency?","When does a courier need a customer portal or an app?","How does SEO work for a logistics company?","What should logistics company branding and creatives cover?","How does marketing differ for couriers, forwarders, cargo firms and 3PLs?"],
 "LG1": ["What do your customers search before they call?","Which channels win a forwarder or courier new accounts?","What should you fix before you spend on ads?","How should a logistics company use LinkedIn and social media?","When do Google Ads pay for a logistics company?","How does a courier win its first business accounts?","What changed in Gulf logistics marketing in 2026?","What does a 90-day logistics marketing plan look like?"],
 "W7": ["What do people come to a logistics website to do?","What belongs in the first screen?","Which pages does a courier or freight site need?","How should tracking, quotes and booking work on a phone?","How does a logistics site earn trust?","What does search need from a logistics site?","How does zajel.com compare with 41 UAE logistics home pages?"],
 "LG2": ["What is a logistics company profile for?","What goes on each page of a company profile?","Which licences and memberships should it show, and how?","What do tender portals ask suppliers for?","Brochure or company profile: which do you need?","How should a profile work in print, as a PDF and on screen?"],
}
for a, b in itertools.combinations(pages, 2):
    alike = [(x, y, round(jac(tokens(x), tokens(y)), 2)) for x in pages[a] for y in pages[b] if jac(tokens(x), tokens(y)) >= 0.6]
    worst = max(jac(tokens(x), tokens(y)) for x in pages[a] for y in pages[b])
    print(a, b, "alike:", len(alike), "worst jaccard:", round(worst, 2), alike)
