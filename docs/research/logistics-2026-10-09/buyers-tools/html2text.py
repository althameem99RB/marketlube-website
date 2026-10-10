import sys, re, html
from html.parser import HTMLParser
class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.out=[]; self.skip=0
    def handle_starttag(self, tag, attrs):
        if tag in ('script','style','noscript','svg'): self.skip+=1
        if tag in ('p','div','br','li','h1','h2','h3','h4','tr','section','article'): self.out.append('\n')
        if tag in ('h1','h2','h3','h4'): self.out.append('#'*int(tag[1])+' ')
    def handle_endtag(self, tag):
        if tag in ('script','style','noscript','svg') and self.skip: self.skip-=1
    def handle_data(self, d):
        if not self.skip: self.out.append(d)
for fn in sys.argv[1:]:
    t=open(fn,encoding='utf-8',errors='replace').read()
    p=P(); p.feed(t)
    s=''.join(p.out)
    s=re.sub(r'[ \t\r\f\v]+',' ',s); s=re.sub(r'\n\s*\n+','\n',s)
    m=re.search(r'<title[^>]*>(.*?)</title>',t,re.S|re.I)
    print('=====',fn,'| TITLE:',html.unescape(m.group(1).strip()) if m else '')
    print(s.strip())
