#!/usr/bin/env python3
"""Sweep of Marketlube blog posts: money links, internal links in and out, H2s, link targets.

Usage: python3 -I sweep.py <out_dir> <state_name>=<blog_dir> [<state_name>=<blog_dir> ...]
Read-only on the inputs. Writes <out_dir>/sweep-<state>.json for each state.

Rules mirrored from scripts/validate-posts.mjs (8 Oct 2026): words before the first
indexable money link (/services/*, /industries/*, /digital-marketing-agency-*), GATED set.
"""
import json
import os
import re
import sys

if len(sys.argv) < 3 or sys.argv[1] in ("-h", "--help"):
    print(__doc__)
    sys.exit(0 if len(sys.argv) > 1 and sys.argv[1] in ("-h", "--help") else 1)

GATED = {
    "/services/app-development", "/industries/healthcare", "/industries/jewellery",
    "/industries/beauty-wellness", "/industries/fashion-textiles",
    "/digital-marketing-agency-kochi", "/digital-marketing-agency-qatar", "/digital-marketing-agency-riyadh",
}
MONEY = re.compile(r"^/(services/[^/]+|industries/[^/]+(?:/[^/]+)?|digital-marketing-agency-[a-z-]+)$")
LINK = re.compile(r"(?<!!)\[([^\]]*)\]\((/[^)\s#]*)(#[^)\s]*)?(?:\s+\"[^\"]*\")?\)")
IMAGE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"([^\"]*)\")?\)")
WORDCH = re.compile(r"[^\W_]", re.UNICODE)


def parse(path):
    raw = open(path, encoding="utf-8").read()
    m = re.match(r"(?s)^---\n(.*?)\n---\n(.*)$", raw)
    if not m:
        return None
    fm_raw, body = m.group(1), m.group(2)
    fm = {}
    for line in fm_raw.split("\n"):
        mm = re.match(r"^([A-Za-z]+):\s*(.*)$", line)
        if not mm:
            continue
        k, v = mm.group(1), mm.group(2).strip()
        if v.startswith('"'):
            mq = re.match(r'^"([^"]*)"', v)
            v = '"' + mq.group(1) + '"' if mq else v
        else:
            v = re.sub(r"\s+#.*$", "", v)
        if v.startswith("["):
            items = re.findall(r'"([^"]*)"', v)
            fm[k] = items
        elif v.startswith("{"):
            fm[k] = v
        else:
            fm[k] = v.strip('"')
    return fm, body


def first_money(body):
    src = IMAGE.sub(" ", body)
    for m in re.finditer(r"\[[^\]]*\]\((/[^)\s#]*)", src):
        href = m.group(1).rstrip("/") or "/"
        if not MONEY.match(href) or href in GATED:
            continue
        words = len([w for w in src[: m.start()].split() if WORDCH.search(w)])
        return href, words
    return None, None


def headings(body):
    out = []
    fence = False
    for line in body.split("\n"):
        if line.strip().startswith("```"):
            fence = not fence
        if fence:
            continue
        m = re.match(r"^(#{2,3})\s+(.+?)\s*#*$", line)
        if m:
            text = re.sub(r"\*\*|__|`", "", m.group(2))
            text = re.sub(r"\[(.*?)\]\(.*?\)", r"\1", text).strip()
            out.append((len(m.group(1)), text))
    return out


def faq_questions(body):
    """Questions under an H2 containing FAQ or Frequently asked: ### headings or bold-only lines ending in ?"""
    qs = []
    in_faq = False
    for line in body.split("\n"):
        h2 = re.match(r"^##\s+(.+)$", line)
        if h2 and not line.startswith("###"):
            in_faq = bool(re.search(r"faq|frequently asked", h2.group(1), re.I))
            continue
        if not in_faq:
            continue
        h3 = re.match(r"^###\s+(.+\?)\s*$", line)
        b = re.match(r"^\*\*(.+\?)\*\*\s*$", line.strip())
        if h3:
            qs.append(h3.group(1).strip())
        elif b:
            qs.append(b.group(1).strip())
    return qs


def analyse(blog_dir):
    posts = {}
    for f in sorted(os.listdir(blog_dir)):
        if not f.endswith(".md"):
            continue
        p = parse(os.path.join(blog_dir, f))
        if not p:
            continue
        fm, body = p
        slug = f[:-3]
        src = IMAGE.sub(" ", body)
        words = len(body.split())
        links = []
        for m in LINK.finditer(src):
            href = m.group(2).rstrip("/") or "/"
            pos = len([w for w in src[: m.start()].split() if WORDCH.search(w)])
            links.append({"text": m.group(1), "href": href, "frag": m.group(3) or "", "word": pos})
        fhref, fwords = first_money(body)
        services = fm.get("services") or []
        industries = fm.get("industries") or []
        own = {f"/services/{s}" for s in services} | {f"/industries/{i}" for i in industries}
        own_first = None
        for l in links:
            if l["href"] in own:
                own_first = l
                break
        posts[slug] = {
            "title": fm.get("title", ""),
            "description": fm.get("description", ""),
            "keyword": fm.get("keyword", ""),
            "date": fm.get("date", ""),
            "updated": fm.get("updated", ""),
            "author": fm.get("author", ""),
            "category": fm.get("category", ""),
            "tags": fm.get("tags") or [],
            "services": services,
            "industries": industries,
            "words": words,
            "first_money": fhref,
            "first_money_word": fwords,
            "first_money_is_own": fhref in own if fhref else False,
            "own_first": own_first,
            "links": links,
            "h": headings(body),
            "faq": faq_questions(body),
        }
    # inbound links from other posts
    for slug, p in posts.items():
        p["in_posts"] = sorted({s for s, q in posts.items() if s != slug and any(l["href"] == f"/blog/{slug}" for l in q["links"])})
    return posts


def main():
    out = sys.argv[1]
    for arg in sys.argv[2:]:
        name, d = arg.split("=", 1)
        res = analyse(d)
        with open(os.path.join(out, f"sweep-{name}.json"), "w", encoding="utf-8") as fh:
            json.dump(res, fh, ensure_ascii=False, indent=1)
        print(name, len(res))


if __name__ == "__main__":
    main()
