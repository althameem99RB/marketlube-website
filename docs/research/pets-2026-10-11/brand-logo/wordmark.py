import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
font=TTFont('src/components/layout/og/Poppins-SemiBold.ttf')  # run from the repo root: python3 docs/research/pets-2026-10-11/brand-logo/wordmark.py tailora -15
gs=font.getGlyphSet(); cmap=font.getBestCmap(); hmtx=font['hmtx']
text=sys.argv[1]; track=float(sys.argv[2]) if len(sys.argv)>2 else -20
x=0; paths=[]
upm=font['head'].unitsPerEm
for ch in text:
    g=cmap[ord(ch)]
    pen=SVGPathPen(gs)
    tp=TransformPen(pen,(1,0,0,-1,x,0))
    gs[g].draw(tp)
    paths.append(pen.getCommands())
    x+=hmtx[g][0]+track
x-=track
print("UPM",upm,"WIDTH",round(x),"ASC",font['hhea'].ascent, "xh", font['OS/2'].sxHeight, "cap", font['OS/2'].sCapHeight)
d=" ".join(paths)
# round numbers
import re
d=re.sub(r"-?\d+\.\d+",lambda m: str(round(float(m.group()),1)),d)
open('/tmp/wordmark.txt','w').write(d)
print(len(d))
# bbox
from fontTools.pens.boundsPen import BoundsPen
x=0;minx=miny=1e9;maxx=maxy=-1e9
for ch in text:
    g=cmap[ord(ch)]; bp=BoundsPen(gs); gs[g].draw(bp)
    if bp.bounds:
        a,b,c,dd=bp.bounds; minx=min(minx,a+x);maxx=max(maxx,c+x);miny=min(miny,b);maxy=max(maxy,dd)
    x+=hmtx[g][0]+track
print("bounds x",minx,maxx,"y",miny,maxy)
