// Safe box-aspect range per media.ts item: object-cover keeps the whole subject while the box
// aspect A stays within [R * sw, R / sh] (R: picture ratio; sw, sh: subject box size, centred crop).
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
import { subjectOf } from './subjects.mjs';
import { DIR as ROOT, TOOL, LOCAL } from './config.mjs';
const map = JSON.parse(fs.readFileSync(path.join(TOOL, 'media-map.json'), 'utf8'));
const out = {};
for (const [p, m] of Object.entries(map)) {
  const url = p.startsWith('/') ? `${LOCAL}/_img/480${p}` : m.kind === 'vid'
    ? `https://res.cloudinary.com/dihhxzfq3/video/upload/so_1,w_400,c_limit,f_jpg/${p.replace(/\.mp4$/, '.jpg')}`
    : `https://res.cloudinary.com/dihhxzfq3/image/upload/w_400,c_limit,f_png/${p}`;
  try {
    let r = await fetch(url);
    if (!r.ok && p.startsWith('/')) r = await fetch(`${LOCAL}${p}`);
    if (!r.ok) throw new Error(r.status);
    const buf = Buffer.from(await r.arrayBuffer());
    const meta = await sharp(buf).metadata();
    const s = await subjectOf(buf);
    const R = meta.width / meta.height;
    const sw = s.x1 - s.x0, sh = s.y1 - s.y0;
    out[m.key] = { path: p, kind: m.kind, ratioTs: m.ratio, ratio: +R.toFixed(3), subject: [s.x0, s.y0, s.x1, s.y1], safeMin: +(R * sw).toFixed(2), safeMax: +(R / sh).toFixed(2) };
  } catch (e) { out[m.key] = { path: p, error: String(e) }; }
}
fs.writeFileSync(path.join(ROOT, 'media-safe.json'), JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) console.log(k.padEnd(26), v.error ? v.error : `R ${String(v.ratio).padEnd(6)} (ts ${v.ratioTs})  subject ${v.subject.map((x) => x.toFixed(2)).join(',')}  safe ${v.safeMin}-${v.safeMax}`);
