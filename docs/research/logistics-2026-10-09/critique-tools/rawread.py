import sys, csv, io
path = sys.argv[1]
filt = sys.argv[2:] if len(sys.argv) > 2 else None
raw = open(path, 'rb').read().decode('utf-16')
lines = raw.splitlines()
hdr_i = next(i for i, l in enumerate(lines) if l.startswith('Keyword\t'))
rdr = csv.reader(io.StringIO('\n'.join(lines[hdr_i:])), delimiter='\t')
hdr = next(rdr)
idx = {h: i for i, h in enumerate(hdr)}
months = [h for h in hdr if h.startswith('Searches:')]
for row in rdr:
    if not row or not row[0]:
        continue
    kw = row[0]
    if filt and not any(f in kw for f in filt):
        continue
    def g(h):
        i = idx.get(h)
        return row[i] if i is not None and i < len(row) else ''
    ms = [g(m) for m in months]
    print(f"{kw[:58]:58} avg={g('Avg. monthly searches'):6} 3m={g('Three month change'):6} yoy={g('YoY change'):6} comp={g('Competition'):6} bid={g('Top of page bid (low range)')}-{g('Top of page bid (high range)')} months={'|'.join(ms)}")
