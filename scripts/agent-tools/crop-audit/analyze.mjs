// Crop analysis: every measured picture against its subject box.
// usage: node analyze.mjs  → crops.json (every record, classified) and flagged.json in the run's folder (config.mjs DIR)
import fs from 'fs';
import path from 'path';
import { canon } from './subjects.mjs';

import { DIR as ROOT, TOOL } from './config.mjs';
const DATA = path.join(ROOT, 'data');
const subjects = JSON.parse(fs.readFileSync(path.join(ROOT, 'subjects.json'), 'utf8'));
const mediaMap = JSON.parse(fs.readFileSync(path.join(TOOL, 'media-map.json'), 'utf8'));

const keyOf = (c) => {
  if (c.kind === 'cld' || c.kind === 'poster') {
    const k = c.key.replace(/\.jpg$/, '.mp4');
    return mediaMap[c.key]?.key || mediaMap[k]?.key || null;
  }
  if (c.kind === 'local') return mediaMap[c.key]?.key || null;
  return null;
};
const ratioFromMap = (c) => {
  const k = c.key.replace(/\.jpg$/, '.mp4');
  return mediaMap[c.key]?.ratio || mediaMap[k]?.ratio || null;
};

const r3 = (x) => +x.toFixed(3);
// Device mockups on busy scenes (concrete, rock): the edge detector sees the whole frame, so their
// device boxes are set by eye from the sources (src/sheet-mockups.png)
const MANUAL = {
  'image:v1738043366/skymarkMob_totqdl.jpg': { x0: 0.19, x1: 0.82, y0: 0.31, y1: 0.84 },
  'image:v1738043358/hilineMob_ytc9dj.jpg': { x0: 0.35, x1: 0.61, y0: 0.2, y1: 0.8 },
  'image:v1738040756/protienNutMob_tmqjih.jpg': { x0: 0.27, x1: 0.65, y0: 0.16, y1: 0.79 },
  'image:v1738043361/protienNutMob_um4pf8.jpg': { x0: 0.27, x1: 0.65, y0: 0.16, y1: 0.79 },
  'image:v1738043357/hilineLap_ricxmm.jpg': { x0: 0.23, x1: 0.77, y0: 0.25, y1: 0.83 },
  'image:v1738043363/skymarkLap_sigdsf.jpg': { x0: 0.18, x1: 0.93, y0: 0.23, y1: 0.79 },
  // re-audit, 8 Oct 2026: two more devices on busy scenes, set by eye. The Branch Accounts CRM laptop stands on a
  // glass shelf whose edges and reflection the edge finder takes for the subject (to 0.94; the laptop ends at 0.76),
  // and Hiline's square case cover is the same laptop on rock as hilineLap (the rock runs to the bottom edge)
  'image:v1738043356/accoundings2_j5m31v.jpg': { x0: 0.16, x1: 0.92, y0: 0.24, y1: 0.77 },
  'local:/case-studies/hiline/hiline-first-site-laptop-square.webp': { x0: 0.22, x1: 0.78, y0: 0.25, y1: 0.83 },
};
const out = [];
for (const f of fs.readdirSync(DATA).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(DATA, f), 'utf8'));
  for (const r of d.recs) {
    const c = canon(r.src);
    const sub = MANUAL[c.id] ? { ...MANUAL[c.id], manual: true } : subjects[c.id] && !subjects[c.id].error ? subjects[c.id] : null;
    let nr = r.nr;
    let win = r.fitWin;
    let note = '';
    if (!nr) {
      const mr = ratioFromMap(c) || sub?.ratio;
      if (!mr) continue;
      nr = mr;
      note = 'ratio from media.ts';
      // object-fit cover maths again from the ratio (centred unless the position says otherwise)
      const br = r.br;
      if (r.fit === 'cover') {
        const pos = (r.pos || '50% 50%').split(' ').map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : 0.5));
        if (br > nr) { const vis = nr / br; win = { x0: 0, x1: 1, y0: (1 - vis) * pos[1], y1: (1 - vis) * pos[1] + vis }; }
        else { const vis = br / nr; win = { x0: (1 - vis) * pos[0], x1: (1 - vis) * pos[0] + vis, y0: 0, y1: 1 }; }
      } else win = { x0: 0, x1: 1, y0: 0, y1: 1 };
    }
    if (!win) continue;
    // ancestors' clip counts for a tile (not for a drifting strip or the home wall's plane)
    if (!r.strip && r.win && r.win.x1 > r.win.x0 && r.win.y1 > r.win.y0) {
      const a = r.win;
      const tighter = a.x0 > win.x0 + 0.01 || a.x1 < win.x1 - 0.01 || a.y0 > win.y0 + 0.01 || a.y1 < win.y1 - 0.01;
      // an ancestor that clips most of the picture away is a scroller or a reveal, not the tile's frame
      if (tighter && (a.x1 - a.x0) > 0.35 && (a.y1 - a.y0) > 0.35) { win = a; note += (note ? '; ' : '') + 'ancestor clip: ' + (r.clipBy || []).join(' | ').slice(0, 120); }
    }
    if (win.x1 <= win.x0 || win.y1 <= win.y0) continue; // off view (a strip's hidden part)
    const s = sub || { x0: 0, x1: 1, y0: 0, y1: 1 };
    const sw = Math.max(0.01, s.x1 - s.x0), sh = Math.max(0.01, s.y1 - s.y0);
    const cut = {
      t: Math.max(0, win.y0 - s.y0) / sh,
      b: Math.max(0, s.y1 - win.y1) / sh,
      l: Math.max(0, win.x0 - s.x0) / sw,
      r: Math.max(0, s.x1 - win.x1) / sw,
    };
    const crop = { t: win.y0, b: 1 - win.y1, l: win.x0, r: 1 - win.x1 };
    const inset = sub && !sub.empty && (sw * sh < 0.82 || Math.min(s.x0, s.y0, 1 - s.x1, 1 - s.y1) > 0.035);
    const maxCut = Math.max(cut.t, cut.b, cut.l, cut.r);
    const maxCrop = Math.max(crop.t, crop.b, crop.l, crop.r);
    const live = /\/work\/scroll\/|\/scroll\/|-long\.webp/.test(r.src) || (nr < 0.3);
    let cls = 'ok';
    if (live) cls = 'live-capture';
    else if (r.fit === 'fill' && r.kind !== 'bg' && Math.abs(r.br / nr - 1) > 0.04) cls = 'distorted';
    else if (inset && maxCut > 0.03) cls = 'subject-cut';
    else if (!inset && (maxCrop > 0.12 || crop.t + crop.b > 0.22 || crop.l + crop.r > 0.22)) cls = 'heavy-crop';
    else if (maxCrop > 0.05) cls = 'mild-crop';
    if (r.fit === 'contain' && (r.fillW < 0.9 || r.fillH < 0.9)) cls = cls === 'ok' ? 'letterboxed' : cls;
    out.push({
      site: d.site, page: d.key, width: d.width, dpr: d.dpr, cls,
      key: keyOf(c), id: c.id, title: r.title, section: r.section, href: r.href,
      nr: r3(nr), br: r3(r.br), box: r.box, fit: r.fit, pos: r.pos,
      crop: Object.fromEntries(Object.entries(crop).map(([k, v]) => [k, r3(v)])),
      cut: Object.fromEntries(Object.entries(cut).map(([k, v]) => [k, r3(v)])),
      maxCut: r3(maxCut), maxCrop: r3(maxCrop), inset: !!inset,
      subject: sub ? { x0: s.x0, x1: s.x1, y0: s.y0, y1: s.y1, busy: sub.borderBusy } : null,
      win: { x0: r3(win.x0), x1: r3(win.x1), y0: r3(win.y0), y1: r3(win.y1) },
      sel: r.sel, data: r.data, boxCls: r.boxCls, liCls: r.liCls, parentCls: r.parentCls, visible: r.visible, strip: r.strip, note,
    });
  }
}
fs.writeFileSync(path.join(ROOT, 'crops.json'), JSON.stringify(out));
const flagged = out.filter((x) => x.cls === 'subject-cut' || x.cls === 'heavy-crop' || x.cls === 'distorted');
fs.writeFileSync(path.join(ROOT, 'flagged.json'), JSON.stringify(flagged, null, 1));
const by = {};
for (const x of out) by[x.cls] = (by[x.cls] || 0) + 1;
console.log(by, 'flagged', flagged.length);
