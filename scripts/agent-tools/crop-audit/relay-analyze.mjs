// Relay cells: every piece a cell cycles through (not only its first frame), against its subject box
import fs from 'fs';
import path from 'path';
import { canon } from './subjects.mjs';
import { DIR as ROOT, TOOL } from './config.mjs';
const subjects = JSON.parse(fs.readFileSync(path.join(ROOT, 'subjects.json'), 'utf8'));
const mediaMap = JSON.parse(fs.readFileSync(path.join(TOOL, 'media-map.json'), 'utf8'));
const MANUAL = {
  'image:v1738043366/skymarkMob_totqdl.jpg': { x0: 0.19, x1: 0.82, y0: 0.31, y1: 0.84 },
  'image:v1738043358/hilineMob_ytc9dj.jpg': { x0: 0.35, x1: 0.61, y0: 0.2, y1: 0.8 },
  'image:v1738040756/protienNutMob_tmqjih.jpg': { x0: 0.27, x1: 0.65, y0: 0.16, y1: 0.79 },
  'image:v1738043357/hilineLap_ricxmm.jpg': { x0: 0.23, x1: 0.77, y0: 0.25, y1: 0.83 },
  'image:v1738043363/skymarkLap_sigdsf.jpg': { x0: 0.18, x1: 0.93, y0: 0.23, y1: 0.79 },
};
const out = [];
const dir = path.join(ROOT, 'data-relays');
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const r of d.recs) {
    if (r.error || !r.win) continue;
    const c = canon(r.src);
    const sub = MANUAL[c.id] || (subjects[c.id] && !subjects[c.id].error ? subjects[c.id] : { x0: 0, x1: 1, y0: 0, y1: 1 });
    const sw = sub.x1 - sub.x0, sh = sub.y1 - sub.y0, w = r.win;
    const cut = { t: Math.max(0, w.y0 - sub.y0) / sh, b: Math.max(0, sub.y1 - w.y1) / sh, l: Math.max(0, w.x0 - sub.x0) / sw, r: Math.max(0, sub.x1 - w.x1) / sw };
    const inset = sw * sh < 0.82 || Math.min(sub.x0, sub.y0, 1 - sub.x1, 1 - sub.y1) > 0.035;
    const maxCut = Math.max(cut.t, cut.b, cut.l, cut.r);
    const crop = { t: w.y0, b: 1 - w.y1, l: w.x0, r: 1 - w.x1 };
    const maxCrop = Math.max(crop.t, crop.b, crop.l, crop.r);
    const cls = inset && maxCut > 0.03 ? 'subject-cut' : !inset && (maxCrop > 0.12 || crop.t + crop.b > 0.22 || crop.l + crop.r > 0.22) ? 'heavy-crop' : maxCrop > 0.05 ? 'mild-crop' : 'ok';
    const key = (c.kind === 'cld' || c.kind === 'poster') ? (mediaMap[c.key]?.key || mediaMap[c.key.replace(/\.jpg$/, '.mp4')]?.key) : mediaMap[c.key]?.key;
    out.push({ page: d.key, width: d.width, section: r.section, cell: r.cell, k: r.k, id: c.id, key: key || null, label: r.label, focus: r.focus, nr: r.nr, br: r.br, fit: r.fit, cls, maxCut: +maxCut.toFixed(3), cut: Object.fromEntries(Object.entries(cut).map(([a, b]) => [a, +b.toFixed(3)])), crop: Object.fromEntries(Object.entries(crop).map(([a, b]) => [a, +b.toFixed(3)])), win: w, title: r.title });
  }
}
fs.writeFileSync(path.join(ROOT, 'relay-crops.json'), JSON.stringify(out));
const by = {};
for (const x of out) by[x.cls] = (by[x.cls] || 0) + 1;
console.log(out.length, by);
// pieces seen only in later relay frames (k > 0), worst per (section kind, piece)
const g = new Map();
for (const x of out.filter((x) => x.k > 0 && (x.cls === 'subject-cut' || x.cls === 'heavy-crop'))) {
  const sec = x.page === 'home' ? 'home: ' + x.section.slice(0, 28) : /^(Work that|More work)/.test(x.section) ? 'service work' : /included/i.test(x.section) ? 'included' : 'hero wall';
  const k = sec + ' | ' + (x.key || x.id.replace(/^local:/, ''));
  if (!g.has(k) || g.get(k).maxCut < x.maxCut) g.set(k, x);
}
for (const [k, x] of [...g].sort((a, b) => b[1].maxCut - a[1].maxCut).slice(0, 60)) console.log(x.cls.padEnd(11), String(x.maxCut).padEnd(6), ('@' + x.width).padEnd(6), x.page.padEnd(34), k.slice(0, 95), 'box ' + x.br, 'pic ' + x.nr, x.focus);
