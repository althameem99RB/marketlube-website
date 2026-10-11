# Outlines a word in the site's own Poppins SemiBold (no network, no font download) for Lintora's wordmark.
# Adapted from docs/research/pets-2026-10-11/brand-logo/wordmark.py. From the repo root:
#   python3 docs/research/construction-2026-10-11/brand-logo/wordmark.py lintora -15 [out.txt]
# Prints the metrics and the ink bounds; writes the path (1,000 units to the em, baseline at 0, y down) to out.txt,
# or prints it when no file is given. Paste it into WORDMARK in src/components/proposals/construction/logo-art.ts.
import re
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

font = TTFont('src/components/layout/og/Poppins-SemiBold.ttf')
gs = font.getGlyphSet(); cmap = font.getBestCmap(); hmtx = font['hmtx']
text = sys.argv[1]
track = float(sys.argv[2]) if len(sys.argv) > 2 else -15
out = sys.argv[3] if len(sys.argv) > 3 else None
upm = font['head'].unitsPerEm

x = 0; paths = []
for ch in text:
    g = cmap[ord(ch)]
    pen = SVGPathPen(gs)
    gs[g].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
    paths.append(pen.getCommands())
    x += hmtx[g][0] + track
x -= track
print("UPM", upm, "ADVANCE", round(x), "ASC", font['hhea'].ascent, "xh", font['OS/2'].sxHeight, "cap", font['OS/2'].sCapHeight)

d = " ".join(paths)
d = re.sub(r"-?\d+\.\d+", lambda m: str(round(float(m.group()), 1)), d)
if out:
    open(out, 'w').write(d)
    print("path", len(d), "chars ->", out)
else:
    print(d)

# ink bounds (font units, y up)
x = 0; minx = miny = 1e9; maxx = maxy = -1e9
for ch in text:
    g = cmap[ord(ch)]; bp = BoundsPen(gs); gs[g].draw(bp)
    if bp.bounds:
        a, b, c, dd = bp.bounds
        minx = min(minx, a + x); maxx = max(maxx, c + x); miny = min(miny, b); maxy = max(maxy, dd)
    x += hmtx[g][0] + track
print("bounds x", minx, maxx, "y", miny, maxy)
