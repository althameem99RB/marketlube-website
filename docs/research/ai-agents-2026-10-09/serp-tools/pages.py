"""Fetch ranking pages politely and extract on-page facts.
usage: python3 -I pages.py <urls_file> <out_dir>
urls_file: one URL per line. Saves HTML as <out_dir>/<slug>.html and facts to <out_dir>/facts.json (merged)."""
import sys, os, re, json, time, html, hashlib, datetime, subprocess, urllib.parse

urls_file, out_dir = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"
facts_path = os.path.join(out_dir, "facts.json")
facts = json.load(open(facts_path)) if os.path.exists(facts_path) else {}
last_hit = {}
BAD = re.compile(r"^(mailto:|tel:|sms:|whatsapp:)|wa\.me|api\.whatsapp\.com", re.I)

def slug(u):
    p = urllib.parse.urlparse(u)
    s = re.sub(r"[^a-z0-9]+", "-", (p.netloc + p.path).lower()).strip("-")[:90]
    return s + "-" + hashlib.md5(u.encode()).hexdigest()[:6]

def text_of(s):
    s = re.sub(r"(?is)<(script|style|noscript|svg|template)[^>]*>.*?</\1>", " ", s)
    s = re.sub(r"(?is)<!--.*?-->", " ", s)
    s = re.sub(r"(?is)<br\s*/?>|</(p|div|li|h[1-6]|tr|section|article)>", "\n", s)
    s = re.sub(r"(?s)<[^>]+>", " ", s)
    s = html.unescape(s)
    return re.sub(r"[ \t\r\f\v]+", " ", s)

def strip(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"(?s)<[^>]+>", " ", s))).strip()

def jsonld_types(s):
    types = []
    for m in re.finditer(r'(?is)<script[^>]+application/ld\+json[^>]*>(.*?)</script>', s):
        types += re.findall(r'"@type"\s*:\s*"([^"]+)"', m.group(1))
        for arr in re.findall(r'"@type"\s*:\s*\[([^\]]*)\]', m.group(1)):
            types += re.findall(r'"([^"]+)"', arr)
    return sorted(set(types))

PRICE = re.compile(r"(₹\s?[\d,.]+(?:\s?(?:k|lakh|lakhs|L))?(?:\s?(?:/|per)\s?(?:min(?:ute)?|month|mo|call|user|year|yr))?|Rs\.?\s?[\d,.]+(?:\s?(?:/|per)\s?(?:min(?:ute)?|month|mo))?|INR\s?[\d,.]+|\$\s?[\d,.]+(?:\s?(?:/|per)\s?(?:min(?:ute)?|month|mo|hr|hour))?|USD\s?[\d,.]+|AED\s?[\d,.]+|[\d,.]+\s?AED|QAR\s?[\d,.]+|SAR\s?[\d,.]+)", re.I)
LANGS = ["Malayalam","Manglish","Hindi","Hinglish","Tamil","Telugu","Kannada","Marathi","Bengali","Gujarati","Punjabi","Odia","Urdu","Arabic","English"]
COMPLIANCE = {"TRAI": r"\bTRAI\b", "DPDP": r"\bDPDP", "DLT": r"\bDLT\b", "DND/NCPR": r"\bDND\b|\bNCPR\b|do not disturb", "GDPR": r"\bGDPR\b", "HIPAA": r"\bHIPAA\b",
              "ISO 27001": r"ISO\s?/?(IEC)?\s?27001", "ISO 9001": r"ISO\s?9001", "SOC 2": r"SOC\s?-?2", "PCI": r"\bPCI[- ]?DSS\b", "consent": r"\bconsent\b",
              "call recording": r"call recording|recorded calls|records? (?:every|all|each) call", "data residency/India servers": r"data (?:residency|localisation|localization)|hosted in india|indian servers|servers in india|data stays in india",
              "UAE PDPL/TDRA": r"\bPDPL\b|\bTDRA\b", "AI disclosure": r"(?:says|discloses|identif(?:y|ies)) (?:it is|itself as|that it is) an? AI"}
DEMO = r"book a demo|free demo|request a demo|schedule a demo|get a demo|live demo|try (?:it )?(?:for )?free|free trial|talk to (?:our|the) (?:ai|agent|bot)|listen to|hear (?:a|our|it)|sample call|call (?:our|the) (?:ai|demo)|test call|try a call|demo call"
CASE = r"case stud(?:y|ies)|success stor(?:y|ies)|testimonial|our clients|trusted by|customers? (?:say|love)|client stories|results we"

def analyse(u, s, code, final_url):
    t = re.search(r"(?is)<title[^>]*>(.*?)</title>", s)
    md = re.search(r'(?is)<meta[^>]+name=["\']description["\'][^>]*content=["\']([^"\']*)', s) or re.search(r'(?is)<meta[^>]+content=["\']([^"\']*)["\'][^>]*name=["\']description', s)
    h1 = [strip(x) for x in re.findall(r"(?is)<h1[^>]*>(.*?)</h1>", s)]
    h2 = [strip(x) for x in re.findall(r"(?is)<h2[^>]*>(.*?)</h2>", s)]
    h3 = [strip(x) for x in re.findall(r"(?is)<h3[^>]*>(.*?)</h3>", s)]
    body = re.search(r"(?is)<body[^>]*>(.*)</body>", s)
    txt = text_of(body.group(1) if body else s)
    words = re.findall(r"[A-Za-zഀ-ൿऀ-ॿ؀-ۿ0-9₹$][\w'’\-ഀ-ൿऀ-ॿ؀-ۿ.,]*", txt)
    prices = []
    for m in PRICE.finditer(txt):
        v = m.group(0).strip()
        if re.search(r"\d", v) and v not in prices:
            prices.append(v)
    langs = {L: len(re.findall(r"\b" + L + r"\b", txt, re.I)) for L in LANGS}
    langs = {k: v for k, v in langs.items() if v}
    m = re.search(r"(\d{1,3})\+?\s*(?:Indian |regional |global )?languages", txt, re.I)
    comp = {k: len(re.findall(p, txt, re.I)) for k, p in COMPLIANCE.items()}
    comp = {k: v for k, v in comp.items() if v}
    demos = sorted(set(x.lower() for x in re.findall(DEMO, txt, re.I)))
    cases = sorted(set(x.lower() for x in re.findall(CASE, txt, re.I)))
    faq_q = [x for x in h2 + h3 if x.strip().endswith("?")]
    summ = re.findall(r"(?is)<summary[^>]*>(.*?)</summary>", s)
    faq_q += [strip(x) for x in summ if strip(x).endswith("?")]
    lt = jsonld_types(s)
    ml_chars = len(re.findall(r"[ഀ-ൿ]", txt))
    audio = len(re.findall(r"(?i)<audio|\.mp3|\.wav|\.m4a", s))
    video = len(re.findall(r"(?i)<video|youtube\.com/embed|player\.vimeo|wistia", s))
    return {
        "url": u, "final_url": final_url, "http": code, "fetched": datetime.datetime.now().strftime("%Y-%m-%d %H:%M IST"),
        "title": strip(t.group(1)) if t else "", "meta_description": html.unescape(md.group(1)).strip() if md else "",
        "h1": h1[:3], "h2_sample": h2[:14], "word_count": len(words), "prices": prices[:25],
        "languages": langs, "languages_claim": m.group(0) if m else "", "malayalam_script_chars": ml_chars,
        "compliance": comp, "demos": demos[:10], "case_study_signals": cases[:10], "faq_questions": faq_q[:20], "faq_count": len(faq_q),
        "jsonld_types": lt, "audio_refs": audio, "video_refs": video, "html_bytes": len(s),
    }

urls = [l.strip() for l in open(urls_file, encoding="utf-8") if l.strip() and not l.startswith("#")]
for u in urls:
    if BAD.search(u):
        print("skip (app link)", u); continue
    if u in facts and facts[u].get("http") == "200":
        continue
    host = urllib.parse.urlparse(u).netloc
    if host in last_hit:
        wait = 2.5 - (time.time() - last_hit[host])
        if wait > 0:
            time.sleep(wait)
    else:
        time.sleep(0.6)
    fn = os.path.join(out_dir, slug(u) + ".html")
    cmd = ["curl", "-s", "-L", "--max-redirs", "5", "--max-time", "25", "--compressed", "-o", fn, "-w", "%{http_code} %{url_effective}", "-A", UA,
           "-H", "Accept-Language: en-IN,en;q=0.9", "-H", "Accept: text/html,application/xhtml+xml", u]
    out = subprocess.run(cmd, capture_output=True, text=True).stdout.strip().split(" ", 1)
    last_hit[host] = time.time()
    code = out[0] if out else "000"
    final = out[1] if len(out) > 1 else u
    s = open(fn, encoding="utf-8", errors="replace").read() if os.path.exists(fn) else ""
    f = analyse(u, s, code, final)
    f["file"] = fn
    facts[u] = f
    print(code, f["word_count"], "w |", u[:90], "|", (f["h1"][0] if f["h1"] else "")[:60], flush=True)
    json.dump(facts, open(facts_path, "w"), indent=1, ensure_ascii=False)
json.dump(facts, open(facts_path, "w"), indent=1, ensure_ascii=False)
