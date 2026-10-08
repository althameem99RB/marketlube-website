// Browser-side: every relay cell's whole list of pieces (not only the first frame the DOM shows),
// read from the island's props through React's fiber, each piece's crop in the cell's box.
// eslint-disable-next-line no-unused-vars
async function __relays() {
  const unpack = (p) => p.replace(/^~i\//, 'https://res.cloudinary.com/dihhxzfq3/image/upload/').replace(/^~v\//, 'https://res.cloudinary.com/dihhxzfq3/video/upload/');
  const fiberKey = (el) => Object.keys(el).find((k) => k.startsWith('__reactFiber$'));
  const cellsUnder = (root) => {
    const fk = fiberKey(root);
    if (!fk) return null;
    const stack = [root[fk].child];
    let n = 0;
    while (stack.length && n < 50000) {
      const x = stack.pop(); n++;
      if (!x) continue;
      const p = x.memoizedProps;
      if (p && Array.isArray(p.cells) && p.cells.length && Array.isArray(p.cells[0])) return p.cells;
      if (x.sibling) stack.push(x.sibling);
      if (x.child) stack.push(x.child);
    }
    return null;
  };
  const dims = new Map();
  const loadDims = (src) => {
    if (dims.has(src)) return dims.get(src);
    const pr = new Promise((res) => {
      const im = new Image();
      im.onload = () => res([im.naturalWidth, im.naturalHeight]);
      im.onerror = () => res([0, 0]);
      // the loader's form for a Cloudinary still (a small copy is enough for the ratio)
      im.src = src.startsWith('https://res.cloudinary.com/') ? src.replace('/upload/', '/upload/w_200,c_limit,f_auto/') : src;
      setTimeout(() => res([0, 0]), 6000);
    });
    dims.set(src, pr);
    return pr;
  };
  const parsePos = (pos, fx, fy) => {
    const kw = { left: '0%', top: '0%', center: '50%', right: '100%', bottom: '100%' };
    let parts = (pos || '50% 50%').trim().split(/\s+/).map((v) => kw[v] || v);
    if (parts.length === 1) parts = [parts[0], '50%'];
    // "top" first (y keyword first) is rare here; "center top" maps to x center, y top
    const v = (s, free) => (s.endsWith('%') ? (parseFloat(s) / 100) * free : parseFloat(s) || free / 2);
    return [v(parts[0], fx), v(parts[1], fy)];
  };
  const sectionOf = (el) => {
    const s = el.closest('section, footer, [role=region]');
    if (!s) return '';
    const lab = s.getAttribute('aria-label');
    if (lab) return lab.slice(0, 70);
    const by = s.getAttribute('aria-labelledby');
    if (by) { const h = document.getElementById(by.split(' ')[0]); if (h) return h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70); }
    const h = s.querySelector('h1,h2');
    return h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70) : '';
  };
  const out = [];
  for (const frame of document.querySelectorAll('[data-relay][data-relay-i]')) {
    const i = Number(frame.getAttribute('data-relay-i'));
    let root = frame.parentElement, cells = null, hops = 0;
    while (root && !cells && hops < 14) { cells = cellsUnder(root); if (!cells) { root = root.parentElement; hops++; } }
    const r = frame.getBoundingClientRect();
    if (!cells || !cells[i] || r.width < 30 || r.height < 30) continue;
    const contain = frame.className.includes('contain');
    const a = frame.closest('a');
    const h = a?.querySelector('h2,h3,h4');
    for (const [k, sl] of cells[i].entries()) {
      const src = unpack(sl.src);
      const [nw, nh] = await loadDims(src);
      if (!nw || !nh) { out.push({ section: sectionOf(frame), cell: i, k, src, label: sl.label, focus: sl.focus || '', error: 'no dims', box: { w: r.width, h: r.height } }); continue; }
      const bw = r.width, bh = r.height;
      const s = contain ? Math.min(bw / nw, bh / nh) : Math.max(bw / nw, bh / nh);
      const dw = nw * s, dh = nh * s;
      const [px, py] = parsePos(sl.focus, bw - dw, bh - dh);
      const win = { x0: Math.max(0, -px) / dw, x1: Math.min(dw, bw - px) / dw, y0: Math.max(0, -py) / dh, y1: Math.min(dh, bh - py) / dh };
      out.push({
        section: sectionOf(frame), cell: i, k, src, label: sl.label, focus: sl.focus || '', title: h ? h.textContent.trim().slice(0, 60) : '',
        nr: +(nw / nh).toFixed(4), br: +(bw / bh).toFixed(4), box: { x: +(r.left + scrollX).toFixed(0), y: +(r.top + scrollY).toFixed(0), w: +bw.toFixed(1), h: +bh.toFixed(1) },
        fit: contain ? 'contain' : 'cover', win: Object.fromEntries(Object.entries(win).map(([kk, vv]) => [kk, +vv.toFixed(4)])),
      });
    }
  }
  return out;
}
