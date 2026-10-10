import sys, re, zlib
data=open(sys.argv[1],'rb').read()
out=[]
for m in re.finditer(rb'stream\r?\n(.*?)\r?\nendstream', data, re.S):
    s=m.group(1)
    try:
        d=zlib.decompress(s)
    except Exception:
        continue
    # text show operators
    for t in re.findall(rb'\((.*?)(?<!\\)\)\s*Tj|\[(.*?)\]\s*TJ', d, re.S):
        if t[0]:
            out.append(t[0].decode('latin-1'))
        else:
            parts=re.findall(rb'\((.*?)(?<!\\)\)', t[1], re.S)
            out.append(''.join(p.decode('latin-1') for p in parts))
txt='\n'.join(out)
print(txt[:int(sys.argv[2]) if len(sys.argv)>2 else 20000])
