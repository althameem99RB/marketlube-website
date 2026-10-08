/**
 * Edge colours (shared by nav-preview-colors.mjs and mat-colors.mjs): a picture's mat colour per edge, the
 * colour that continues the most of that edge (see nav-preview-colors.mjs, WHAT IT SAMPLES). Plain
 * functions over an RGBA buffer, no I/O.
 */
export const toLin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
export const toSrgb = (l) => 255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055);
export const hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

export function lab([r, g, b]) {
  const R = toLin(r), G = toLin(g), B = toLin(b);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047);
  const y = f(0.2126 * R + 0.7152 * G + 0.0722 * B);
  const z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** CIEDE2000 colour difference (about 1 = just noticeable side by side) */
export function deltaE([r1, g1, b1], [r2, g2, b2]) {
  const [L1, a1, B1] = lab([r1, g1, b1]);
  const [L2, a2, B2] = lab([r2, g2, b2]);
  const rad = Math.PI / 180;
  const Cm = (Math.hypot(a1, B1) + Math.hypot(a2, B2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const p1 = (1 + G) * a1, p2 = (1 + G) * a2;
  const C1 = Math.hypot(p1, B1), C2 = Math.hypot(p2, B2);
  const hue = (x, y) => ((Math.atan2(y, x) / rad) + 360) % 360;
  const h1 = hue(p1, B1), h2 = hue(p2, B2);
  let dh = C1 * C2 === 0 ? 0 : h2 - h1;
  if (dh > 180) dh -= 360;
  else if (dh < -180) dh += 360;
  const dH = 2 * Math.sqrt(C1 * C2) * Math.sin((dh / 2) * rad);
  const Lm = (L1 + L2) / 2, Cpm = (C1 + C2) / 2;
  let hm = h1 + h2;
  if (C1 * C2 !== 0) hm = Math.abs(h1 - h2) > 180 ? (h1 + h2 + (h1 + h2 < 360 ? 360 : -360)) / 2 : (h1 + h2) / 2;
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const SL = 1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2);
  const SC = 1 + 0.045 * Cpm;
  const SH = 1 + 0.015 * Cpm * T;
  const RT = -2 * Math.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * rad);
  return Math.sqrt(((L2 - L1) / SL) ** 2 + ((C2 - C1) / SC) ** 2 + (dH / SH) ** 2 + RT * ((C2 - C1) / SC) * (dH / SH));
}

/* ———————— sampling ———————— */

/** A pixel counts its difference from a candidate (CIE76) up to this: past it, the colour does not match */
export const CAP = 25;
/** "Continues" a pixel: within this difference (the share printed in the log) */
export const MATCH = 10;
/** How many of the strip's busiest colours compete (plus its average) */
export const CANDIDATES = 6;
/** Top and bottom closer than this are stored as one colour */
export const SAME = 2;

export const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** Average in linear light (sRGB in, sRGB out) */
export function mean(list) {
  const s = [0, 0, 0];
  for (const p of list) for (let c = 0; c < 3; c++) s[c] += toLin(p[c]);
  return s.map((v) => toSrgb(v / list.length));
}

/**
 * The mat colour for rows [y0, y1) of an RGBA buffer: the candidate (the strip's busiest colours,
 * 16 levels a channel with their neighbours, and its average) with the least total capped
 * difference from the strip's pixels. `share`: how much of the edge it continues.
 * null when the strip is mostly transparent.
 */
export function edgeColour(data, width, y0, y1) {
  return stripColour(data, width, { x0: 0, x1: width, y0, y1 });
}

/** The mat colour for the rectangle [x0, x1) × [y0, y1) of an RGBA buffer `width` pixels wide (edgeColour's rule) */
export function stripColour(data, width, { x0, x1, y0, y1 }) {
  const px = [];
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] >= 128) px.push([data[i], data[i + 1], data[i + 2]]);
    }
  const total = (y1 - y0) * (x1 - x0);
  if (px.length < total * 0.5) return { colour: null, share: 0, transparent: true };
  const q = (v) => v >> 4;
  const counts = new Map();
  for (const [r, g, b] of px) {
    const k = (q(r) << 8) | (q(g) << 4) | q(b);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const busiest = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, CANDIDATES);
  const candidates = busiest.map(([k]) => {
    // the bucket with its neighbours: a colour sitting on a bucket edge stays one colour
    const [r0, g0, b0] = [k >> 8, (k >> 4) & 15, k & 15];
    return mean(px.filter(([r, g, b]) => Math.abs(q(r) - r0) <= 1 && Math.abs(q(g) - g0) <= 1 && Math.abs(q(b) - b0) <= 1));
  });
  candidates.push(mean(px));
  const labs = px.map(lab);
  let colour = candidates[0];
  let best = Infinity;
  for (const c of candidates) {
    const lc = lab(c);
    let loss = 0;
    for (const l of labs) loss += Math.min(dist(l, lc), CAP);
    if (loss < best) (best = loss), (colour = c);
  }
  const lc = lab(colour);
  const share = labs.filter((l) => dist(l, lc) <= MATCH).length / labs.length;
  return { colour, share };
}

