import sys, csv, io
def load(path):
    raw = open(path,'rb').read().decode('utf-16')
    lines = raw.splitlines()
    rdr = csv.reader(io.StringIO('\n'.join(lines[2:])), delimiter='\t')
    hdr = next(rdr); idx = {h:i for i,h in enumerate(hdr)}
    out = {}
    for row in rdr:
        if not row or not row[0]: continue
        try: avg = float(row[idx['Avg. monthly searches']] or 0)
        except: continue
        out[row[0].lower()] = (avg, row[idx['Three month change']], row[idx['YoY change']], row[idx['Top of page bid (high range)']])
    return out
loc, path = sys.argv[1], sys.argv[2]
d = load(path)
print(f'## {loc}: phrases at 100-1K or more with a falling 3-month change (one band down)')
for k,(avg,m3,yoy,bid) in sorted(d.items(), key=lambda x:-x[1][0]):
    if avg >= 500 and (m3.startswith('-') or yoy.startswith('-')):
        print(f'{k:<50} avg={avg:<8.0f} 3m={m3:<6} yoy={yoy:<6} bid={bid}')
print(f'## {loc}: rising (900%)')
for k,(avg,m3,yoy,bid) in sorted(d.items(), key=lambda x:-x[1][0]):
    if avg >= 500 and (m3=='900%' or yoy=='900%'):
        print(f'{k:<50} avg={avg:<8.0f} 3m={m3:<6} yoy={yoy:<6} bid={bid}')
