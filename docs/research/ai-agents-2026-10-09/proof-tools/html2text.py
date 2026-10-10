import sys, html, re
from html.parser import HTMLParser
BLOCK = {"p","div","li","h1","h2","h3","h4","h5","h6","tr","td","th","section","article","header","footer","nav","br","dt","dd","figcaption","summary","details","blockquote","main","aside","ul","ol","table","caption","button","a","span","label","option"}
INLINE_KEEP = {"a","span","strong","em","b","i","code","small","sup","sub","label","button","option"}
class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out=[]; self.skip=0; self.buf=[]
    def flush(self):
        t=" ".join("".join(self.buf).split())
        if t: self.out.append(t)
        self.buf=[]
    def handle_starttag(self, tag, attrs):
        if tag in ("script","style","noscript","svg","template"): self.skip+=1; return
        if tag in BLOCK and tag not in INLINE_KEEP: self.flush()
        if tag=="img":
            a=dict(attrs)
            if a.get("alt"): self.flush(); self.out.append("[img alt] "+a["alt"])
        if tag=="meta":
            a=dict(attrs)
            if a.get("name") in ("description",) or a.get("property") in ("og:description","og:title"):
                self.out.append("[meta %s] %s"%(a.get("name") or a.get("property"), a.get("content","")))
    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
    def handle_endtag(self, tag):
        if tag in ("script","style","noscript","svg","template"):
            self.skip=max(0,self.skip-1); return
        if tag in BLOCK and tag not in INLINE_KEEP: self.flush()
        if tag=="title": self.flush()
    def handle_data(self, d):
        if self.skip: return
        self.buf.append(d)
for path in sys.argv[1:]:
    raw=open(path,encoding="utf-8",errors="replace").read()
    m=re.search(r"<title[^>]*>(.*?)</title>", raw, re.S)
    p=P(); p.feed(raw); p.flush()
    out=path.rsplit(".",1)[0]+".txt"
    with open(out,"w",encoding="utf-8") as f:
        if m: f.write("[title] "+html.unescape(m.group(1)).strip()+"\n")
        prev=None
        for line in p.out:
            if line!=prev: f.write(line+"\n")
            prev=line
    print(out)
