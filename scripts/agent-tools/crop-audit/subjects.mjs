// Subject boxes: for every unique picture the pages drew, fetch a small copy and find the box of
// its busy content (edges), so a crop can be judged against what the picture actually shows (a
// phone on a flat canvas, a print on a mat) rather than its whole frame.
// usage: node subjects.mjs  (reads data/*.json, writes subjects.json and src-cache/ in the run's folder, config.mjs DIR)
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const sharp = require('sharp');

import { DIR as ROOT, LOCAL } from './config.mjs';
const DATA = path.join(ROOT, 'data');
const CACHE = path.join(ROOT, 'src-cache');
fs.mkdirSync(CACHE, { recursive: true });
const OUT = path.join(ROOT, 'subjects.json');
const known = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};

export function canon(src) {
  let u = src || '';
  const local = /^https?:\/\/(localhost:\d+|marketlube\.in|www\.marketlube\.in)/;
  if (local.test(u)) u = u.replace(/^https?:\/\/[^/]+/, '');
  if (u.startsWith('/_next/image?')) {
    try { u = decodeURIComponent(new URL('http://x' + u).searchParams.get('url')); } catch {}
  }
  u = u.replace(/^\/_img\/\d+\//, '/');
  const m = u.match(/^https:\/\/res\.cloudinary\.com\/dihhxzfq3\/(image|video)\/upload\/(.*)$/);
  if (m) {
    const segs = m[2].split('/');
    let i = segs.findIndex((s) => /^v\d+$/.test(s));
    if (i < 0) i = segs.length - 1;
    const key = segs.slice(i).join('/');
    const poster = m[1] === 'video';
    return { id: `${m[1]}:${key}`, kind: poster ? 'poster' : 'cld', key };
  }
  if (u.startsWith('https://images.unsplash.com/')) return { id: 'unsplash:' + u.split('?')[0], kind: 'unsplash', key: u.split('?')[0] };
  if (u.startsWith('/')) return { id: 'local:' + u.split('?')[0], kind: 'local', key: u.split('?')[0] };
  return { id: 'other:' + u, kind: 'other', key: u };
}

function smallUrl(c, base) {
  if (c.kind === 'cld') return `https://res.cloudinary.com/dihhxzfq3/image/upload/w_400,c_limit,f_png/${c.key}`;
  if (c.kind === 'poster') return `https://res.cloudinary.com/dihhxzfq3/video/upload/so_1,w_400,c_limit,f_jpg/${c.key.replace(/\.mp4$/, '.jpg')}`;
  if (c.kind === 'unsplash') return `${c.key}?w=400&fm=png`;
  if (c.kind === 'local') return `${base}/_img/480${c.key}`;
  return null;
}

async function fetchBuf(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return Buffer.from(await r.arrayBuffer());
}

/** Busy-content box in normalised coordinates, from luminance edges */
export async function subjectOf(buf) {
  const img = sharp(buf).removeAlpha().greyscale();
  const { data, info } = await img.resize({ width: 320, height: 320, fit: 'inside' }).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const T = 16;
  const col = new Uint32Array(W), row = new Uint32Array(H);
  // the outer two pixels are resize and export artefacts (a light 1 px rim on several mockups)
  for (let y = 2; y < H - 3; y++) {
    for (let x = 2; x < W - 3; x++) {
      const v = data[y * W + x];
      const e = Math.abs(data[y * W + x + 1] - v) + Math.abs(data[(y + 1) * W + x] - v);
      if (e > T) { col[x]++; row[y]++; }
    }
  }
  const minC = Math.max(2, Math.round(H * 0.012)), minR = Math.max(2, Math.round(W * 0.012));
  let x0 = 2, x1 = W - 4, y0 = 2, y1 = H - 4;
  while (x0 < W && col[x0] < minC) x0++;
  while (x1 > 0 && col[x1] < minC) x1--;
  while (y0 < H && row[y0] < minR) y0++;
  while (y1 > 0 && row[y1] < minR) y1--;
  if (x1 <= x0 || y1 <= y0) return { x0: 0, x1: 1, y0: 0, y1: 1, empty: true, W, H };
  // border busyness: a photo edge-to-edge vs a mockup on a quiet canvas
  let border = 0, bn = 0;
  for (let x = 3; x < W - 4; x++) for (const y of [3, H - 5]) { const v = data[y * W + x]; border += Math.abs(data[y * W + x + 1] - v) + Math.abs(data[(y + 1) * W + x] - v); bn++; }
  for (let y = 3; y < H - 4; y++) for (const x of [3, W - 5]) { const v = data[y * W + x]; border += Math.abs(data[y * W + x + 1] - v) + Math.abs(data[(y + 1) * W + x] - v); bn++; }
  return {
    // a box that reaches the artefact rim reaches the edge
    x0: x0 <= 2 ? 0 : +(x0 / W).toFixed(4), x1: x1 >= W - 4 ? 1 : +((x1 + 1) / W).toFixed(4),
    y0: y0 <= 2 ? 0 : +(y0 / H).toFixed(4), y1: y1 >= H - 4 ? 1 : +((y1 + 1) / H).toFixed(4),
    borderBusy: +(border / bn).toFixed(2), W, H,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const RELAYS = path.join(ROOT, 'data-relays');
  const files = [
    ...fs.readdirSync(DATA).filter((f) => f.endsWith('.json')).map((f) => path.join(DATA, f)),
    ...(fs.existsSync(RELAYS) ? fs.readdirSync(RELAYS).filter((f) => f.endsWith('.json')).map((f) => path.join(RELAYS, f)) : []),
  ];
  const srcs = new Map();
  for (const f of files) {
    const d = JSON.parse(fs.readFileSync(f, 'utf8'));
    const base = d.site === 'prod' ? 'https://marketlube.in' : LOCAL;
    for (const r of d.recs) {
      if (!r.src) continue;
      const c = canon(r.src);
      if (!srcs.has(c.id)) srcs.set(c.id, { c, base, sample: r.src });
    }
  }
  let n = 0, fail = 0;
  for (const [id, { c, base, sample }] of srcs) {
    if (known[id] && !known[id].error) continue;
    const url = smallUrl(c, base);
    if (!url) { known[id] = { error: 'no url', sample }; continue; }
    try {
      let buf;
      try { buf = await fetchBuf(url); } catch (e) {
        // local file with no 480 variant: the original
        if (c.kind === 'local') buf = await fetchBuf(`${base}${c.key}`); else throw e;
      }
      const meta = await sharp(buf).metadata();
      const file = path.join(CACHE, id.replace(/[^a-z0-9._-]+/gi, '_').slice(-120) + '.png');
      await sharp(buf).png().toFile(file);
      const s = await subjectOf(buf);
      known[id] = { ...s, ratio: +(meta.width / meta.height).toFixed(4), file, url };
      n++;
    } catch (e) {
      known[id] = { error: String(e).slice(0, 200), sample };
      fail++;
    }
  }
  fs.writeFileSync(OUT, JSON.stringify(known, null, 1));
  console.log(`subjects: ${n} new, ${fail} failed, ${Object.keys(known).length} total`);
}
