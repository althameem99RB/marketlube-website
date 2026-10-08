// Browser-side measurement: every <img>, <video> and CSS background image bigger than an icon.
// Returns records with the element box, the drawn image rect (object-fit maths), the visible window
// in normalised image coordinates (after the element box and tight overflow-clipping ancestors),
// and identifying context (section, tile title, link, data-* path, a CSS selector).
// eslint-disable-next-line no-unused-vars
async function __measure(opts) {
  const MIN = opts && opts.min ? opts.min : 40;
  const sy = window.scrollY, sx = window.scrollX;

  const parseLen = (v, free) => {
    v = v.trim();
    if (v.endsWith('%')) return (parseFloat(v) / 100) * free;
    if (v.endsWith('px')) return parseFloat(v);
    if (v === 'left' || v === 'top') return 0;
    if (v === 'right' || v === 'bottom') return free;
    if (v === 'center') return free / 2;
    if (v.startsWith('calc(')) {
      // calc(A% + Bpx) / calc(A% - Bpx)
      const m = v.match(/calc\(\s*([-0-9.]+)%\s*([+-])\s*([-0-9.]+)px\s*\)/);
      if (m) return (parseFloat(m[1]) / 100) * free + (m[2] === '+' ? 1 : -1) * parseFloat(m[3]);
    }
    const n = parseFloat(v);
    return isNaN(n) ? free / 2 : n;
  };
  const parsePos = (pos, fx, fy) => {
    const parts = (pos || '50% 50%').trim().split(/\s+(?![^(]*\))/);
    const a = parts[0] || '50%';
    const b = parts[1] || '50%';
    return [parseLen(a, fx), parseLen(b, fy)];
  };
  const drawn = (bw, bh, nw, nh, fit, pos) => {
    let dw = bw, dh = bh;
    if (fit === 'cover') { const s = Math.max(bw / nw, bh / nh); dw = nw * s; dh = nh * s; }
    else if (fit === 'contain') { const s = Math.min(bw / nw, bh / nh); dw = nw * s; dh = nh * s; }
    else if (fit === 'none') { dw = nw; dh = nh; }
    else if (fit === 'scale-down') { const s = Math.min(1, Math.min(bw / nw, bh / nh)); dw = nw * s; dh = nh * s; }
    const [px, py] = parsePos(pos, bw - dw, bh - dh);
    return { x: px, y: py, w: dw, h: dh };
  };
  const bgDrawn = (bw, bh, nw, nh, size, pos) => {
    let dw, dh;
    size = (size || 'auto').trim();
    if (size === 'cover') { const s = Math.max(bw / nw, bh / nh); dw = nw * s; dh = nh * s; }
    else if (size === 'contain') { const s = Math.min(bw / nw, bh / nh); dw = nw * s; dh = nh * s; }
    else {
      const p = size.split(/\s+/);
      const W = p[0] === 'auto' ? null : parseLen(p[0], bw);
      const H = !p[1] || p[1] === 'auto' ? null : parseLen(p[1], bh);
      if (W != null && H != null) { dw = W; dh = H; }
      else if (W != null) { dw = W; dh = (W * nh) / nw; }
      else if (H != null) { dh = H; dw = (H * nw) / nh; }
      else { dw = nw; dh = nh; }
    }
    const [px, py] = parsePos(pos, bw - dw, bh - dh);
    return { x: px, y: py, w: dw, h: dh };
  };

  const short = (s, n = 90) => (s || '').replace(/\s+/g, ' ').trim().slice(0, n);
  const cssPath = (el) => {
    const parts = [];
    let e = el;
    let depth = 0;
    while (e && e.nodeType === 1 && e !== document.body && depth < 14) {
      let p = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(`${p}#${CSS.escape(e.id)}`); break; }
      const al = e.getAttribute('aria-label');
      if (al && /^(section|ul|ol|nav|div)$/.test(p)) { parts.unshift(`${p}[aria-label="${al.replace(/"/g, '\\"').slice(0, 60)}"]`); break; }
      const parent = e.parentElement;
      if (parent) {
        const same = [...parent.children].filter((c) => c.tagName === e.tagName);
        if (same.length > 1) p += `:nth-of-type(${same.indexOf(e) + 1})`;
      }
      parts.unshift(p);
      e = parent;
      depth++;
    }
    return parts.join(' > ');
  };
  const dataPath = (el) => {
    const out = [];
    let e = el;
    while (e && e !== document.body) {
      for (const a of e.getAttributeNames()) {
        if (a.startsWith('data-') && !out.includes(a) && !/^data-(nimg|in|armed|rd|ready)$/.test(a)) out.push(a);
      }
      e = e.parentElement;
    }
    return out.slice(0, 12).join(' ');
  };
  const sectionOf = (el) => {
    const s = el.closest('section, footer, header, nav, aside, [role=region]');
    if (!s) return '';
    const lab = s.getAttribute('aria-label');
    if (lab) return short(lab, 70);
    const by = s.getAttribute('aria-labelledby');
    if (by) { const h = document.getElementById(by.split(' ')[0]); if (h) return short(h.textContent, 70); }
    const h = s.querySelector('h1,h2');
    if (h) return short(h.textContent, 70);
    return s.id || s.tagName.toLowerCase();
  };
  const tileOf = (el) => {
    const a = el.closest('a');
    const li = el.closest('li');
    const host = a || li;
    let title = '';
    if (host) {
      const h = host.querySelector('h2,h3,h4,h5');
      if (h) title = short(h.textContent, 70);
      if (!title) { const chip = el.closest('[data-relay], [data-face], li, a')?.querySelector('[class*=chip]'); if (chip) title = short(chip.textContent, 70); }
      if (!title && a) title = short(a.getAttribute('aria-label') || a.textContent, 70);
    }
    return { href: a ? a.getAttribute('href') : (li?.querySelector('a')?.getAttribute('href') || ''), title };
  };
  const visibleStyle = (el) => {
    let e = el;
    while (e && e !== document.documentElement) {
      const s = getComputedStyle(e);
      if (s.display === 'none' || s.visibility === 'hidden' || s.visibility === 'collapse') return false;
      if (parseFloat(s.opacity) === 0) return 'transparent';
      e = e.parentElement;
    }
    return true;
  };
  // tight clipping ancestors: overflow hidden/clip (not scroll containers), no bigger than 3x the element's area
  const clipOf = (el, r) => {
    let c = { l: r.left, t: r.top, r: r.right, b: r.bottom };
    const area = Math.max(1, r.width * r.height);
    let e = el.parentElement;
    let hops = 0;
    const by = [];
    while (e && e !== document.body && hops < 8) {
      const s = getComputedStyle(e);
      const ox = s.overflowX, oy = s.overflowY;
      const clipX = ox === 'hidden' || ox === 'clip';
      const clipY = oy === 'hidden' || oy === 'clip';
      if (clipX || clipY) {
        const er = e.getBoundingClientRect();
        if (er.width * er.height <= area * 3.2) {
          const before = { ...c };
          if (clipX) { c.l = Math.max(c.l, er.left); c.r = Math.min(c.r, er.right); }
          if (clipY) { c.t = Math.max(c.t, er.top); c.b = Math.min(c.b, er.bottom); }
          if (before.l !== c.l || before.r !== c.r || before.t !== c.t || before.b !== c.b) by.push(e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(/\s+/).slice(0, 3).join('.') : ''));
        }
      }
      if (s.overflowX === 'auto' || s.overflowX === 'scroll' || s.overflowY === 'auto' || s.overflowY === 'scroll') break;
      e = e.parentElement;
      hops++;
    }
    return { c, by };
  };
  const loadDims = (src) => new Promise((res) => {
    const im = new Image();
    im.onload = () => res([im.naturalWidth, im.naturalHeight]);
    im.onerror = () => res([0, 0]);
    im.src = src;
    setTimeout(() => res([0, 0]), 4000);
  });

  const recs = [];
  const push = (el, kind, src, nw, nh, fit, pos, d) => {
    const r = el.getBoundingClientRect();
    const { c, by } = clipOf(el, r);
    // the element's own box clips the drawn image (object-fit), then the ancestors
    const L = Math.max(r.left + Math.max(0, d.x), c.l, r.left);
    const R = Math.min(r.left + d.x + d.w, c.r, r.right);
    const T = Math.max(r.top + Math.max(0, d.y), c.t, r.top);
    const B = Math.min(r.top + d.y + d.h, c.b, r.bottom);
    // object-fit only: the element's own box
    const fitWin = d.w > 0 && d.h > 0 ? {
      x0: +((Math.max(r.left, r.left + d.x) - (r.left + d.x)) / d.w).toFixed(4),
      x1: +((Math.min(r.right, r.left + d.x + d.w) - (r.left + d.x)) / d.w).toFixed(4),
      y0: +((Math.max(r.top, r.top + d.y) - (r.top + d.y)) / d.h).toFixed(4),
      y1: +((Math.min(r.bottom, r.top + d.y + d.h) - (r.top + d.y)) / d.h).toFixed(4),
    } : null;
    const strip = !!el.closest('[data-drift], [data-marquee], [class*=marquee], [data-wall-plane]');
    let boxCls = '';
    { let e = el.parentElement, k = 0; while (e && k < 4) { const st = getComputedStyle(e); if (st.overflowX === 'hidden' || st.overflowX === 'clip') { boxCls = (typeof e.className === 'string' ? e.className : '').slice(0, 220); break; } e = e.parentElement; k++; } }
    const liCls = (el.closest('li') && typeof el.closest('li').className === 'string' ? el.closest('li').className : '').slice(0, 160);
    const win = d.w > 0 && d.h > 0 ? {
      x0: (L - (r.left + d.x)) / d.w,
      x1: (R - (r.left + d.x)) / d.w,
      y0: (T - (r.top + d.y)) / d.h,
      y1: (B - (r.top + d.y)) / d.h,
    } : null;
    // the part of the box the image does not cover (contain / letterbox)
    const fillW = Math.min(r.width, d.w) / Math.max(1, r.width);
    const fillH = Math.min(r.height, d.h) / Math.max(1, r.height);
    const vis = visibleStyle(el);
    const t = tileOf(el);
    recs.push({
      kind,
      src: src.slice(0, 400),
      alt: el.getAttribute('alt') || el.getAttribute('aria-label') || '',
      nw, nh, nr: nh ? +(nw / nh).toFixed(4) : 0,
      box: { x: +(r.left + sx).toFixed(1), y: +(r.top + sy).toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) },
      clipBox: { x: +(c.l + sx).toFixed(1), y: +(c.t + sy).toFixed(1), w: +(c.r - c.l).toFixed(1), h: +(c.b - c.t).toFixed(1) },
      br: r.height ? +(r.width / r.height).toFixed(4) : 0,
      fit, pos,
      fitWin, strip, boxCls, liCls,
      win: win && { x0: +win.x0.toFixed(4), x1: +win.x1.toFixed(4), y0: +win.y0.toFixed(4), y1: +win.y1.toFixed(4) },
      fillW: +fillW.toFixed(3), fillH: +fillH.toFixed(3),
      clipBy: by,
      visible: vis,
      section: sectionOf(el),
      title: t.title, href: t.href,
      data: dataPath(el),
      sel: cssPath(el),
      cls: (typeof el.className === 'string' ? el.className : '').slice(0, 160),
      parentCls: (el.parentElement && typeof el.parentElement.className === 'string' ? el.parentElement.className : '').slice(0, 200),
    });
  };

  for (const img of document.querySelectorAll('img')) {
    const r = img.getBoundingClientRect();
    if (r.width < MIN || r.height < MIN) continue;
    const s = getComputedStyle(img);
    let nw = img.naturalWidth, nh = img.naturalHeight;
    const src = img.currentSrc || img.src || img.getAttribute('data-src') || '';
    if ((!nw || !nh) && src) [nw, nh] = await loadDims(src);
    if (!nw || !nh) { push(img, 'img-unloaded', src, 0, 0, s.objectFit, s.objectPosition, { x: 0, y: 0, w: 0, h: 0 }); continue; }
    const d = drawn(r.width, r.height, nw, nh, s.objectFit, s.objectPosition);
    push(img, 'img', src, nw, nh, s.objectFit, s.objectPosition, d);
  }
  for (const v of document.querySelectorAll('video')) {
    const r = v.getBoundingClientRect();
    if (r.width < MIN || r.height < MIN) continue;
    const s = getComputedStyle(v);
    let nw = v.videoWidth, nh = v.videoHeight;
    const src = v.currentSrc || v.getAttribute('src') || v.querySelector('source')?.getAttribute('src') || '';
    if ((!nw || !nh) && v.poster) [nw, nh] = await loadDims(v.poster);
    if (!nw || !nh) { push(v, 'video-unloaded', src || v.poster || '', 0, 0, s.objectFit, s.objectPosition, { x: 0, y: 0, w: 0, h: 0 }); continue; }
    const d = drawn(r.width, r.height, nw, nh, s.objectFit, s.objectPosition);
    push(v, 'video', src || v.poster, nw, nh, s.objectFit, s.objectPosition, d);
  }
  if (!opts || opts.bg !== false) {
    for (const el of document.querySelectorAll('body *')) {
      const s = getComputedStyle(el);
      const bi = s.backgroundImage;
      if (!bi || bi === 'none' || !bi.includes('url(')) continue;
      const m = bi.match(/url\(["']?([^"')]+)["']?\)/);
      if (!m || /noise\.png|data:image\/svg/.test(m[1])) continue;
      const r = el.getBoundingClientRect();
      if (r.width < MIN || r.height < MIN) continue;
      const [nw, nh] = await loadDims(m[1]);
      if (!nw || !nh) continue;
      const d = bgDrawn(r.width, r.height, nw, nh, s.backgroundSize.split(',')[0], s.backgroundPosition.split(',')[0]);
      push(el, 'bg', m[1], nw, nh, 'bg:' + s.backgroundSize, s.backgroundPosition, d);
    }
  }
  return recs;
}
