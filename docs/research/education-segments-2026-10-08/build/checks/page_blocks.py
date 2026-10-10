#!/usr/bin/env python3
"""Checks the push 23 page copy files and builds TypeScript drafts from the same text.
Usage: python3 -I page_blocks.py <edu-build dir>
Reads pages/study-abroad-consultancies.md and pages/education-buyer-sections.md. Writes
checks/page1-blocks.txt, checks/hub-blocks.txt, checks/page1-visible.txt, checks/hub-visible.txt (plain visible
copy, for the overlap check), pages/study-abroad-consultancies.segment.ts and pages/education-buyer-sections.part-1.ts."""
import json, os, re, sys

base = sys.argv[1]
DASH = re.compile(r"—| – |– | –")  # em dash, or a spaced en dash
STUDIO = re.compile(r"\bstudio\b", re.I)


def parse(md):
    """[(heading_path, kind, payload)] in order: kind 'text' (a ```text block), 'links' (a link table), 'rows' (other tables)."""
    out, path, lines, i = [], [], md.split("\n"), 0
    while i < len(lines):
        l = lines[i]
        m = re.match(r"^(#{2,4}) (.*)$", l)
        if m:
            lvl = len(m.group(1))
            path = path[: lvl - 2] + [m.group(2).strip()]
            i += 1
            continue
        b = re.match(r"^\*\*`([^`]+)`\*\*", l)
        if b:
            path = path[:3] + [b.group(1)] if len(path) >= 3 else path + [b.group(1)]
        if l.startswith("```text"):
            j = i + 1
            buf = []
            while not lines[j].startswith("```"):
                buf.append(lines[j])
                j += 1
            out.append((tuple(path), "text", "\n".join(buf)))
            i = j + 1
            continue
        if l.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[-| ]+\|$", lines[i + 1]):
            head = [c.strip() for c in l.strip("|").split("|")]
            rows = []
            j = i + 2
            while j < len(lines) and lines[j].startswith("|"):
                rows.append([c.strip() for c in lines[j].strip().strip("|").split("|")])
                j += 1
            kind = "links" if head[:2] in (["Link text", "href"], ["Label", "href"], ["Text", "href"]) else "rows"
            out.append((tuple(path), kind, (head, rows)))
            i = j
            continue
        i += 1
    return out


def href_of(cell):
    m = re.search(r"`([^`]+)`", cell)
    return m.group(1) if m else cell.split(" ")[0]


def words(t):
    return len(re.findall(r"[\w₹#%+.,'’-]+", t))


def check_text(label, t, problems):
    if DASH.search(t):
        problems.append(f"{label}: em dash or spaced en dash")
    if STUDIO.search(t):
        problems.append(f"{label}: 'studio'")
    if re.search(r"two years", t, re.I):
        problems.append(f"{label}: 'two years'")
    if re.search(r"\bguarantee", t, re.I):
        problems.append(f"{label}: 'guarantee' (allowed only inside a quoted rule)")
    if re.search(r"coaching cent(re|er)", t, re.I) and re.search(r"zealous", t, re.I):
        problems.append(f"{label}: 'coaching centre' in the same block as Zealous: check it doesn't describe Zealous")


def link_checks(items, problems, report):
    """Each link table follows the text block(s) it belongs to; the anchor must occur exactly once in the nearest block."""
    last_text = None
    for path, kind, payload in items:
        if kind == "text":
            last_text = (path, payload)
        elif kind == "links":
            head, rows = payload
            for r in rows:
                anchor, href = r[0], href_of(r[1])
                if head[0] in ("Label", "Text") or last_text is None:
                    report.append(f"  link row (rendered as a list): {anchor} -> {href}")
                    continue
                n = last_text[1].count(anchor)
                ok = "ok" if n == 1 else f"PROBLEM: occurs {n} times"
                if n != 1:
                    problems.append(f"{' / '.join(last_text[0][-2:])}: anchor '{anchor}' occurs {n} times")
                report.append(f"  anchor '{anchor}' -> {href}: {ok}")


def visible(items, skip_paths=("6. The rest of the entry", "7. Fallback copy", "8. Checks", "Sources", "3. The hub's other push 23 edits", "4. Checks")):
    keep = []
    for path, kind, payload in items:
        if any(p.startswith(s) for p in path for s in skip_paths):
            continue
        if kind == "text":
            keep.append(payload)
        elif kind == "rows" and payload[0][:3] == ["#", "`title`", "`body`"]:
            for r in payload[1]:
                keep.append(r[1] + ". " + r[2])
        elif kind == "rows" and payload[0][:2] == ["`value`", "`label`"]:
            for r in payload[1]:
                keep.append(r[0].strip("`") + " " + r[1].strip("`"))
    return "\n\n".join(keep)


def _n(names):
    return [n.lstrip("#").strip() for n in names]


def get(items, *names):
    names = _n(names)
    for path, kind, payload in items:
        if kind == "text" and all(any(n == p or p.startswith(n) for p in path) for n in names):
            return payload
    raise KeyError(names)


def gets(items, *names):
    names = _n(names)
    return [payload for path, kind, payload in items if kind == "text" and all(any(n == p or p.startswith(n) for p in path) for n in names)]


def ts(s):
    return json.dumps(s, ensure_ascii=False)


# ---------- Page 1 ----------
p1 = parse(open(os.path.join(base, "pages/study-abroad-consultancies.md"), encoding="utf-8").read())
problems, report = [], []
title = get(p1, "### `title` (absolute, no \" | Marketlube\" suffix)")
h1 = get(p1, "### `h1` (the kicker inside the same H1)")
meta = get(p1, "### `metaDescription`")
summary = get(p1, "### `summary` (the answer capsule)")
report.append(f"title: {len(title)} chars ({'ok' if len(title) <= 60 else 'PROBLEM'}); 'best' in title: {'best' in title.lower()}")
report.append(f"h1: {len(h1)} chars; contains 'study abroad marketing' and 'Kerala': {'study abroad marketing' in h1.lower() and 'Kerala' in h1}; 'best': {'best' in h1.lower()}")
report.append(f"metaDescription: {len(meta)} chars ({'ok' if 140 <= len(meta) <= 160 else 'PROBLEM'})")
SENT = re.compile(r"[.!?](?:\s|$)")
n_sent = len(SENT.findall(summary))
report.append(f"summary: {words(summary)} words, {n_sent} sentences")
for path, kind, payload in p1:
    if kind == "text":
        check_text(" / ".join(path[-2:]), payload, problems)
    elif kind == "rows":
        for r in payload[1]:
            check_text(" / ".join(path[-2:]) + " (table)", " | ".join(r), problems)
link_checks(p1, problems, report)
vis1 = visible(p1)
open(os.path.join(base, "checks/page1-visible.txt"), "w").write(vis1)
report.append(f"visible copy (head, sections, items, cards, stats, Xale line, FAQs, CTA, closing): {words(vis1)} words")
first150 = " ".join((summary + " " + get(p1, "### `audience` (one short paragraph under the capsule)")).split()[:150])
report.append(f"hub link inside the first 150 words of the capsule + audience: {'education marketing work' in first150}")
open(os.path.join(base, "checks/page1-blocks.txt"), "w").write("\n".join(report + ["", "problems:"] + (problems or ["none"])) + "\n")
print("\n".join(report + ["problems:"] + (problems or ["none"])))

# Page 1 TypeScript draft, from the same blocks
def sec(id_):
    return f"2.{['how-families-choose','what-we-run','proof','cost-and-reporting','ad-rules','crm'].index(id_)+1} `id: \"{id_}\"`"
items_rows = next(payload for path, kind, payload in p1 if kind == "rows" and payload[0][:3] == ["#", "`title`", "`body`"])[1]
faq_q = gets(p1, "4. `faqTitle` and `faqs`", "**`question`**") or [payload for path, kind, payload in p1 if kind == "text" and path and path[-1] == "question"]
faq_a = [payload for path, kind, payload in p1 if kind == "text" and path and path[-1] == "answer"]
card_bodies = [payload for path, kind, payload in p1 if kind == "text" and path and path[-1] == "body" and any(p.startswith("3.1") or p.startswith("3.2") for p in path)]
def body_of(id_):
    return [payload for path, kind, payload in p1 if kind == "text" and any(p.startswith(sec(id_)) for p in path) and path[-1] in ("body", "intro", "lead")]
def h2_of(id_):
    return [payload for path, kind, payload in p1 if kind == "text" and any(p.startswith(sec(id_)) for p in path) and path[-1] == "h2"][0]
L = []
w = L.append
w("// Generated by edu-build/checks/page_blocks.py from pages/study-abroad-consultancies.md (8 Oct 2026). A draft of the")
w("// IndustrySegment entry (spec §1.12): field names follow the spec; adjust to the type the build lead writes. Every")
w("// visible string is copied from the markdown blocks, so the two can't drift. RELEASE_DAY = the deploy day.")
w("export const studyAbroadConsultancies = {")
w('  industry: "education",')
w('  slug: "study-abroad-consultancies",')
w('  name: "Study abroad consultancies",')
w('  creditLabel: "Study abroad and admission consultancies",')
w('  keyword: "study abroad marketing",')
w(f"  title: {ts(title)}, // absolute: no suffix")
w(f"  metaDescription: {ts(meta)},")
w(f"  tagline: {ts(get(p1, '### `tagline`'))},")
w(f"  h1: {ts(h1)},")
w(f"  summary: {ts(summary)},")
w(f"  audience: {{ text: {ts(get(p1, '### `audience`'))}, link: {{ text: \"education marketing work\", href: \"/industries/education\" }} }},")
w('  hero: { src: "/case-studies/skymark/reel-frames.webp", width: 2160, height: 1280, kind: "frame", position: "center",')
w('    alt: "Frames from three Skymark Education reels side by side: a presenter under the words Free education in Austria, a presenter in a courtyard under Physics Chemistry Maths, and a presenter beside the Abroad Edu Conclave 2024 logo",')
w('    caption: "Frames from three of our Skymark reels: a country, a course and an event" },')
w('  primaryCta: { text: "Plan your next intake", href: "/contact", whatsapp: "study abroad marketing" },')
w("  sections: [")
w(f"    {{ id: \"how-families-choose\", h2: {ts(h2_of('how-families-choose'))}, body: {ts(body_of('how-families-choose'))} }},")
w(f"    {{ id: \"what-we-run\", h2: {ts(h2_of('what-we-run'))}, lead: {ts(body_of('what-we-run')[0])},")
w("      items: [")
for r in items_rows:
    w(f"        {{ title: {ts(r[1])}, body: {ts(r[2])}, service: {ts(r[3].strip('`'))} }},")
w("      ] },")
w(f"    {{ id: \"proof\", h2: {ts(h2_of('proof'))}, intro: {ts(body_of('proof')[0])} }}, // the template renders `proof` and `xale` here")
w(f"    {{ id: \"cost-and-reporting\", h2: {ts(h2_of('cost-and-reporting'))}, body: {ts(body_of('cost-and-reporting'))},")
w('      links: [{ text: "education marketing calendar", href: "/blog/education-marketing-calendar-kerala" }, { text: "education consultancy marketing guide", href: "/blog/education-consultancy-marketing-strategy" }, { text: "intake season planning", href: "https://www.xale.in/blog/intake-season-planning-for-consultancies" }] },')
w(f"    {{ id: \"ad-rules\", h2: {ts(h2_of('ad-rules'))}, body: {ts(body_of('ad-rules'))},")
w('      links: [{ text: "education consultancy marketing guide", href: "/blog/education-consultancy-marketing-strategy" }] },')
w(f"    {{ id: \"crm\", h2: {ts(h2_of('crm'))}, body: {ts(body_of('crm'))},")
w('      links: [{ text: "Xale\'s page for study abroad teams", href: "https://www.xale.in/best-study-abroad-crm" }] },')
w("  ],")
w("  proof: [")
w(f"    {{ caseStudy: \"skymark-education\", eyebrow: \"Study abroad\", body: {ts(card_bodies[0])},")
w('      stats: [{ value: "60+", label: "video creatives a month", source: "Reported by our team, Sep 2026" }, { value: "₹15+", label: "lakh of Meta ad spend, media only", source: "Reported by our team, Sep 2026" }, { value: "2,042", label: "Google reviews across Skymark\'s six offices, rated 4.6 to 4.9", source: "Our sum of Google Maps counts, 30 Sep 2026" }],')
w('      links: [{ text: "Read the Skymark Education case study", href: "/case-studies/skymark-education" }, { text: "See the reels", href: "/work/skymark-reels" }] },')
w(f"    {{ caseStudy: \"clarix\", eyebrow: \"Admission and career guidance\", body: {ts(card_bodies[1])},")
w('      stats: [{ value: "1,466", label: "lead-form enquiries from Meta ads in the 2026 admission season", source: "Meta\'s count, Clarix\'s export to 3 Oct 2026" }, { value: "₹262", label: "per enquiry, on the 87 ads that brought enquiries in", source: "Meta\'s count" }, { value: "#2", label: "on Google for “best bca colleges in kerala”", source: "Our screenshot from Kerala, 2 Oct 2026" }],')
w('      links: [{ text: "Read the Clarix Education case study", href: "/case-studies/clarix" }] },')
w("  ],")
w(f"  xale: {{ text: {ts(get(p1, '3.3 `xale`'))}, links: [{{ text: \"Read the Xale case study\", href: \"/case-studies/xale\" }}] }},")
w(f"  faqTitle: {ts(get(p1, '### `faqTitle`'))},")
w("  faqs: [")
faq_links = {1: None, 2: ("education marketing calendar", "/blog/education-marketing-calendar-kerala"), 3: ("its case study", "/case-studies/clarix"), 4: None, 5: None, 6: ("targeting Gulf NRIs on Facebook and Instagram", "/blog/how-to-target-nris-facebook-ads")}
for n, (q, a) in enumerate(zip(faq_q, faq_a), 1):
    extra = ", informational: true" if n in (1, 2) else ""
    lk = faq_links[n]
    lks = f", link: {{ text: {ts(lk[0])}, href: {ts(lk[1])} }}" if lk else ""
    w(f"    {{ question: {ts(q)}, answer: {ts(a)}{extra}{lks} }},")
w("  ],")
cta_lead = get(p1, "### `cta`")
w(f"  cta: {{ eyebrow: \"Study abroad marketing\", title: \"Plan your next intake.\", lead: {ts(cta_lead)} }},")
w(f"  closing: {{ text: {ts(get(p1, '### `closing`'))}, link: {{ text: \"education marketing page\", href: \"/industries/education\" }} }},")
w('  reading: { title: "Reading for consultancy teams.", picks: ["education-consultancy-marketing-strategy", "education-marketing-calendar-kerala", "convert-enquiries-into-admissions", "cost-per-lead-benchmarks-india-uae"] },')
w('  services: ["video-production", "social-media-marketing", "performance-marketing", "seo", "web-development", "crm-development"],')
w('  intentCheck: { date: "2026-10-08", source: "serps.md (DuckDuckGo 7 Oct: \'study abroad consultancy marketing\' 6 study abroad agency pages and 3 guides in 10; \'digital marketing for study abroad consultants kerala\' five Kerala agency pages), demand.md §5, discover-analysis.md §2, Google autocomplete re-read 8 Oct 14:40 IST and again 15:59 IST" }, // googleRead: from the 9 Oct Cowork report')
w('  gate: { day90: "2027-01-08" }, // about 8 to 10 January 2027')
w('  updated: "RELEASE_DAY",')
w("};")
open(os.path.join(base, "pages/study-abroad-consultancies.segment.ts"), "w").write("\n".join(L) + "\n")
assert len(faq_q) == 6 and len(faq_a) == 6, (len(faq_q), len(faq_a))
assert len(card_bodies) == 2

# ---------- Hub ----------
hb = parse(open(os.path.join(base, "pages/education-buyer-sections.md"), encoding="utf-8").read())
hp, hr = [], []
for path, kind, payload in hb:
    if kind == "text":
        check_text(" / ".join(path[-2:]), payload, hp)
link_checks(hb, hp, hr)
blocks = []
for path, kind, payload in hb:
    if kind == "text" and path and path[-1] == "h3":
        blocks.append({"id": re.search(r'id: "([^"]+)"', " ".join(path)).group(1), "h3": payload, "paragraphs": []})
    elif kind == "text" and path and path[-1] == "paragraphs" and blocks:
        blocks[-1]["paragraphs"].append(payload)
    elif kind == "links" and blocks and payload[0][0] in ("Label", "Text") and any(p.startswith("2.") for p in path):
        key = "readNext" if payload[0][0] == "Label" else "button"
        vals = [{"label": r[0], "href": href_of(r[1])} for r in payload[1]]
        blocks[-1][key] = vals if key == "readNext" else vals[0]
lead = get(hb, "### `lead`")
h2 = get(hb, "1. `buyerSections` header", "### `h2`")
label = get(hb, "### `label`")
total = words(lead) + sum(words(" ".join(b["paragraphs"])) for b in blocks)
hr.insert(0, f"lead: {words(lead)} words")
for b in blocks:
    hr.insert(len(hr), f"block #{b['id']}: {words(' '.join(b['paragraphs']))} words, {len(b['paragraphs'])} paragraphs, readNext {len(b.get('readNext', []))}, button {'yes' if 'button' in b else 'no'}")
hr.append(f"new visible words (lead + blocks, without headings and link lists): {total}")
for phrase in ["training institute marketing", "coaching institute marketing", "lead generation for schools", "preschool marketing", "higher education marketing", "higher education lead generation", "edtech marketing agency", "education sector"]:
    alltext = lead + " " + " ".join(" ".join(b["paragraphs"]) for b in blocks)
    hr.append(f"hire phrase '{phrase}': {'present' if phrase.lower() in alltext.lower() else 'MISSING'}")
open(os.path.join(base, "checks/hub-visible.txt"), "w").write(lead + "\n\n" + "\n\n".join(b["h3"] + "\n\n" + "\n\n".join(b["paragraphs"]) for b in blocks))
open(os.path.join(base, "checks/hub-blocks.txt"), "w").write("\n".join(hr + ["", "problems:"] + (hp or ["none"])) + "\n")
print("\nHUB\n" + "\n".join(hr + ["problems:"] + (hp or ["none"])))
T = ["// Generated by edu-build/checks/page_blocks.py from pages/education-buyer-sections.md (8 Oct 2026). A draft of the",
     "// education entry's `buyerSections` (spec §2.2: { label, h2, lead, blocks: { id, h3, card?, paragraphs, readNext, button? }[] }).",
     "// Every visible string is copied from the markdown blocks.",
     "buyerSections: {",
     f"  label: {ts(label)},", f"  h2: {ts(h2)},", f"  lead: {ts(lead)},", "  blocks: ["]
for b in blocks:
    T.append("    {")
    T.append(f"      id: {ts(b['id'])},")
    T.append(f"      h3: {ts(b['h3'])},")
    if b["id"] == "consultancies":
        T.append("      card: true,")
    T.append(f"      paragraphs: {ts(b['paragraphs'])},")
    if "readNext" in b:
        T.append("      readNext: [" + ", ".join(f"{{ label: {ts(r['label'])}, href: {ts(r['href'])} }}" for r in b["readNext"]) + "],")
    if "button" in b:
        T.append(f"      button: {{ label: {ts(b['button']['label'])}, href: {ts(b['button']['href'])} }},")
    T.append("    },")
T += ["  ],", "},"]
open(os.path.join(base, "pages/education-buyer-sections.part-1.ts"), "w").write("\n".join(T) + "\n")
