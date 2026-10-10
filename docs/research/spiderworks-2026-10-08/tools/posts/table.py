#!/usr/bin/env python3
"""Print per-post facts from sweep-<state>.json, one block per post (narrow, readable).

Usage: python3 -I table.py <dir> <state> [slug ...]
"""
import json
import os
import sys

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

d = sys.argv[1]
state = sys.argv[2]
only = set(sys.argv[3:])
posts = json.load(open(os.path.join(d, f"sweep-{state}.json"), encoding="utf-8"))

CS = "/case-studies/"
for slug, p in sorted(posts.items(), key=lambda kv: (kv[1]["date"], kv[0])):
    if only and slug not in only:
        continue
    hrefs = [l["href"] for l in p["links"]]
    cs = sorted({h[len(CS):] for h in hrefs if h.startswith(CS)})
    people = sorted({h for h in hrefs if h.startswith("/people/")})
    special = [x for x in ["/web-design-company-calicut", "/services/video-production", "/services/ai-video-production",
                           "/business-consultation", "/digital-marketing-agency-kerala", "/digital-marketing-agency-dubai",
                           "/digital-marketing-agency-gcc", "/digital-marketing-agency-kochi", "/", "/work", "/ai-videos"] if x in hrefs]
    blog_out = sorted({h[6:] for h in hrefs if h.startswith("/blog/")})
    money_out = sorted({h for h in hrefs if h.startswith("/services/") or h.startswith("/industries/")})
    own = p["own_first"]
    print(f"== {slug} | {p['date']}{' upd ' + p['updated'] if p['updated'] else ''} | {p['author']} | {p['category']} | {p['words']}w")
    print(f"   title: {p['title']}")
    print(f"   kw: {p['keyword']} | svc: {','.join(p['services'])} | ind: {','.join(p['industries'])}")
    print(f"   first money: {p['first_money']}@{p['first_money_word']} ({'own' if p['first_money_is_own'] else 'OTHER'}); own first: {own['href'] + '@' + str(own['word']) if own else '-'}")
    print(f"   in from posts ({len(p['in_posts'])}): {','.join(p['in_posts'])}")
    print(f"   out blog ({len(blog_out)}): {','.join(blog_out)}")
    print(f"   out money: {','.join(money_out)}")
    print(f"   case studies: {','.join(cs) or '-'} | people: {','.join(people) or '-'} | special: {','.join(special) or '-'}")
