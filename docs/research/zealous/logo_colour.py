"""Most common opaque, non-white colours in Zealous's logo (read-only)."""
from collections import Counter
from PIL import Image
im = Image.open("../web-raw/assets/logo.png").convert("RGBA")
c = Counter()
for r, g, b, a in im.getdata():
    if a < 200 or (r > 235 and g > 235 and b > 235):
        continue
    c[(r // 4 * 4, g // 4 * 4, b // 4 * 4)] += 1
for (r, g, b), n in c.most_common(8):
    print(f"#{r:02x}{g:02x}{b:02x}", n)
