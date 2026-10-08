/**
 * Small shared helpers for the work-slider movers (no React).
 */

/**
 * The pointer's last two positions anywhere on the page (client px), from one capturing listener
 * (it runs before any element's own): `px, py` is where the event before this one was.
 */
const ptr = { x: NaN, y: NaN, px: NaN, py: NaN, on: false };
function trackPointer() {
  if (ptr.on) return;
  ptr.on = true;
  window.addEventListener(
    "pointermove",
    (e) => {
      ptr.px = ptr.x;
      ptr.py = ptr.y;
      ptr.x = e.clientX;
      ptr.y = e.clientY;
    },
    { capture: true, passive: true },
  );
}

/**
 * Mouse hover from the first real pointer MOVE over `el` (not pointerenter:
 * when the page scrolls an element under a resting cursor, Chrome fires
 * enter/over with no movement, and a mover would stop mid-scroll). A move
 * that didn't move doesn't count either: WebKit sends one as such a scroll
 * ends (fix 20, 7 Oct 2026: scrolling down to the closing card with the
 * pointer resting where its column or site tile came to a stop held them
 * there until the pointer moved again).
 */
export function onHover(el: HTMLElement, fn: (on: boolean) => void): () => void {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  trackPointer();
  let on = false;
  const move = (e: PointerEvent) => {
    if (on || e.pointerType !== "mouse" || !fine.matches) return;
    if (e.clientX === ptr.px && e.clientY === ptr.py) return;
    on = true;
    fn(true);
  };
  const leave = () => {
    if (!on) return;
    on = false;
    fn(false);
  };
  el.addEventListener("pointermove", move);
  el.addEventListener("pointerleave", leave);
  return () => {
    el.removeEventListener("pointermove", move);
    el.removeEventListener("pointerleave", leave);
  };
}

/** Keyboard focus inside `el` (focus-visible only: a mouse click on a link doesn't count) */
export function onFocusWithin(el: HTMLElement, fn: (on: boolean) => void): () => void {
  let on = false;
  const into = (e: FocusEvent) => {
    const t = e.target as HTMLElement | null;
    if (on || !t?.matches?.(":focus-visible")) return;
    on = true;
    fn(true);
  };
  const out = (e: FocusEvent) => {
    if (!on || el.contains(e.relatedTarget as Node | null)) return;
    on = false;
    fn(false);
  };
  el.addEventListener("focusin", into);
  el.addEventListener("focusout", out);
  return () => {
    el.removeEventListener("focusin", into);
    el.removeEventListener("focusout", out);
  };
}

/** Page visibility (hidden tab) */
export function onPageHidden(fn: (hidden: boolean) => void): () => void {
  const h = () => fn(document.hidden);
  document.addEventListener("visibilitychange", h);
  return () => document.removeEventListener("visibilitychange", h);
}

/** After window load (a mover never competes with the page's own first load) */
export function afterLoad(fn: () => void): () => void {
  if (document.readyState === "complete") {
    const id = setTimeout(fn, 0);
    return () => clearTimeout(id);
  }
  let live = true;
  const go = () => live && fn();
  window.addEventListener("load", go, { once: true });
  return () => {
    live = false;
    window.removeEventListener("load", go);
  };
}

/** Escape text for the HTML the movers build (layers are innerHTML, never React children) */
export function esc(v: string): string {
  return v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

/**
 * A caption chip's inner HTML: "Tagus Global · brand guidelines" becomes the client, then
 * <span class="kindCls"> · brand guidelines</span>. The kind part hides in a narrow tile
 * (work-slider.css .ws-chipKind), so a chip names the client instead of wrapping to three
 * lines over the picture or ending in an ellipsis. No " · " (or no class): the label as is.
 */
export function chipInner(label: string, kindCls?: string): string {
  const k = label.indexOf(" · ");
  if (k < 0 || !kindCls) return esc(label);
  return `${esc(label.slice(0, k))}<span class="${kindCls}">${esc(label.slice(k))}</span>`;
}

/**
 * Idle: no scroll, wheel, pointer, touch or key input anywhere for `ms`. Calls fn(true) then, and
 * fn(false) on the next input. One timestamp per event (no timer churn while the pointer moves).
 */
export function onIdle(ms: number, fn: (idle: boolean) => void): () => void {
  const EVENTS = ["scroll", "wheel", "pointermove", "pointerdown", "touchstart", "keydown"] as const;
  let last = performance.now();
  let idle = false;
  let t: ReturnType<typeof setTimeout> | undefined;
  const check = () => {
    const left = last + ms - performance.now();
    if (left > 16) {
      t = setTimeout(check, left);
      return;
    }
    t = undefined;
    idle = true;
    fn(true);
  };
  const onInput = () => {
    last = performance.now();
    if (idle) {
      idle = false;
      fn(false);
    }
    if (t === undefined) t = setTimeout(check, ms);
  };
  const opts = { passive: true, capture: true } as const;
  for (const e of EVENTS) window.addEventListener(e, onInput, opts);
  t = setTimeout(check, ms);
  return () => {
    clearTimeout(t);
    for (const e of EVENTS) window.removeEventListener(e, onInput, opts);
  };
}

/** An <img> tag string from next/image's getImageProps() output (same srcset as <Image>) */
export function imgTag(props: Record<string, unknown>, extra: { className: string; style?: string }): string {
  const attrs: string[] = [];
  const put = (k: string, v: unknown) => {
    if (v == null || v === false) return;
    attrs.push(v === true ? k : `${k}="${esc(String(v))}"`);
  };
  put("alt", props.alt ?? "");
  put("src", props.src);
  put("srcset", props.srcSet);
  put("sizes", props.sizes);
  put("width", props.width);
  put("height", props.height);
  put("loading", props.loading ?? "lazy");
  put("decoding", props.decoding ?? "async");
  put("fetchpriority", props.fetchPriority);
  put("draggable", "false");
  put("class", extra.className);
  if (extra.style) put("style", extra.style);
  return `<img ${attrs.join(" ")}>`;
}

/** An off-DOM image, decoded (never shows a blank layer). Resolves even on error (callers check naturalWidth). */
export function decodeImage(props: { src?: unknown; srcSet?: unknown; sizes?: unknown }, className: string, style?: string, priority: "low" | "auto" = "low"): { img: HTMLImageElement; ready: Promise<boolean> } {
  const img = new Image();
  img.decoding = "async";
  img.setAttribute("fetchpriority", priority);
  img.draggable = false;
  img.alt = "";
  img.className = className;
  if (style) img.setAttribute("style", style);
  if (props.sizes) img.sizes = String(props.sizes);
  if (props.srcSet) img.srcset = String(props.srcSet);
  img.src = String(props.src);
  const ready = img.decode().then(
    () => true,
    () => img.complete && img.naturalWidth > 0,
  );
  return { img, ready };
}

type Watcher = { io: IntersectionObserver; cbs: Map<Element, Set<(e: IntersectionObserverEntry) => void>> };
const watchers = new Map<string, Watcher>();

/**
 * One shared IntersectionObserver per option set for every mover on the
 * page (relay cells, living captures, drifts, "near" boot checks): the
 * browser computes intersections per observer on every frame the page
 * scrolls, so dozens of observers cost main-thread time that one does not.
 * Returns the unwatch.
 */
export function watch(
  el: Element,
  cb: (e: IntersectionObserverEntry) => void,
  { threshold = [0], rootMargin = "0px" }: { threshold?: number[]; rootMargin?: string } = {},
): () => void {
  const key = `${threshold.join(",")}|${rootMargin}`;
  let w = watchers.get(key);
  if (!w) {
    const cbs: Watcher["cbs"] = new Map();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) cbs.get(e.target)?.forEach((f) => f(e));
      },
      { threshold, rootMargin },
    );
    w = { io, cbs };
    watchers.set(key, w);
  }
  const ww = w;
  let set = ww.cbs.get(el);
  if (!set) {
    set = new Set();
    ww.cbs.set(el, set);
    ww.io.observe(el);
  } else {
    // a second watcher on the same element: hand it the current state on the next observer turn
    ww.io.unobserve(el);
    ww.io.observe(el);
  }
  set.add(cb);
  return () => {
    const s = ww.cbs.get(el);
    if (!s?.delete(cb) || s.size) return;
    ww.cbs.delete(el);
    ww.io.unobserve(el);
  };
}

/** Run `fn` once, the first time `el` comes within about a screen of the viewport */
export function whenNear(el: Element, fn: () => void): () => void {
  let done = false;
  const stop = watch(
    el,
    (e) => {
      if (done || !e.isIntersecting) return;
      done = true;
      stop();
      fn();
    },
    { rootMargin: "100% 0px" },
  );
  return () => {
    done = true;
    stop();
  };
}
